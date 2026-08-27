import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, Undo2, Redo2, Eye, Download } from "lucide-react";
import ThemeToggle from "../shared/ThemeToggle.jsx";
import IconBtn from "../shared/IconBtn.jsx";
import Toolbar from "./Toolbar.jsx";
import AdjustPanel from "./AdjustPanel.jsx";
import FiltersPanel from "./FiltersPanel.jsx";
import CropPanel from "./CropPanel.jsx";
import TextPanel from "./TextPanel.jsx";
import DrawPanel from "./DrawPanel.jsx";
import CanvasArea from "./CanvasArea.jsx";
import AIPanel from "./AIPanel.jsx";
import { DEFAULT_ADJ, PRESETS, ADJ_META } from "../../constants.js";
import { drawScaled, renderToCanvas, uid } from "../../lib/canvas.js";
import { analyzePhoto, naturalLanguageEdit } from "../../lib/gemini.js";
import { useStore } from "../../store/useStore.js";

export default function Editor({ T, theme, setTheme, project, onBack, onSave, showToast }) {
  const canvasRef = useRef(null);
  const origCanvasRef = useRef(null);
  const workRef = useRef(null);
  const wrapRef = useRef(null);

  const [imgLoaded, setImgLoaded] = useState(!!project._fullImage);
  const [adj, setAdj] = useState(project.adjustments || DEFAULT_ADJ);
  const [rotate, setRotate] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [aspect, setAspect] = useState("Original");
  const [activeTool, setActiveTool] = useState("adjust");
  const [texts, setTexts] = useState([]);
  const [strokes, setStrokes] = useState([]);
  const [drawing, setDrawing] = useState(false);
  const [drawColor, setDrawColor] = useState("#8B7CF6");
  const [drawMode, setDrawMode] = useState("draw");
  const [brushSize, setBrushSize] = useState(4);
  const [showCompare, setShowCompare] = useState(false);

  const [history, setHistory] = useState([{ adj: project.adjustments || DEFAULT_ADJ, rotate: 0, flipH: false, texts: [], strokes: [], aspect: "Original" }]);
  const [hIdx, setHIdx] = useState(0);

  const geminiApiKey = useStore((s) => s.geminiApiKey);
  const setGeminiApiKey = useStore((s) => s.setGeminiApiKey);

  const [aiLoading, setAiLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [recs, setRecs] = useState(null);
  const [appliedKeys, setAppliedKeys] = useState({});
  const [chat, setChat] = useState([]);
  const [nlInput, setNlInput] = useState("");
  const [nlLoading, setNlLoading] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);

  useEffect(() => {
    if (project._fullImage) {
      workRef.current = drawScaled(project._fullImage, 1100);
      setImgLoaded(true);
    } else if (project.thumbnail) {
      const img = new Image();
      img.onload = () => { workRef.current = drawScaled(img, 1100); setImgLoaded(true); };
      img.src = project.thumbnail;
    }
  }, [project]);

  const commit = useCallback((patch) => {
    setHistory((h) => {
      const cur = h[hIdx];
      const next = { ...cur, ...patch };
      const trimmed = h.slice(0, hIdx + 1).concat([next]);
      setHIdx(trimmed.length - 1);
      return trimmed;
    });
  }, [hIdx]);

  useEffect(() => {
    const cur = history[hIdx];
    if (!cur) return;
    setAdj(cur.adj); setRotate(cur.rotate); setFlipH(cur.flipH);
    setTexts(cur.texts); setStrokes(cur.strokes); setAspect(cur.aspect);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hIdx]);

  const undo = () => hIdx > 0 && setHIdx(hIdx - 1);
  const redo = () => hIdx < history.length - 1 && setHIdx(hIdx + 1);

  const doRender = useCallback((targetCanvas, workCanvas, useAdj, useRotate, useFlip, useTexts, useStrokes, aspectMode) => {
    renderToCanvas(targetCanvas, workCanvas, { adj: useAdj, rotate: useRotate, flipH: useFlip, texts: useTexts, strokes: useStrokes, aspect: aspectMode });
  }, []);

  useEffect(() => {
    if (!imgLoaded) return;
    doRender(canvasRef.current, workRef.current, adj, rotate, flipH, texts, strokes, aspect);
    doRender(origCanvasRef.current, workRef.current, DEFAULT_ADJ, rotate, flipH, [], [], aspect);
  }, [imgLoaded, adj, rotate, flipH, texts, strokes, aspect, doRender]);

  const setAdjLive = (key, val) => setAdj((a) => ({ ...a, [key]: val }));
  const commitAdj = () => commit({ adj });

  const applyPreset = (name) => {
    const merged = { ...DEFAULT_ADJ, ...PRESETS[name] };
    setAdj(merged);
    commit({ adj: merged });
  };

  const doExport = () => {
    const full = project._fullImage ? drawScaled(project._fullImage, 3000) : workRef.current;
    const tmp = document.createElement("canvas");
    doRender(tmp, full, adj, rotate, flipH, texts, strokes, aspect);
    const a = document.createElement("a");
    a.download = `${project.name || "lumina-edit"}.jpg`;
    a.href = tmp.toDataURL("image/jpeg", 0.94);
    a.click();
    showToast("Exported ✓");
  };

  const doSaveProject = async () => {
    const thumb = canvasRef.current?.toDataURL("image/jpeg", 0.8) || project.thumbnail;
    await onSave({ ...project, adjustments: adj, thumbnail: thumb, updatedAt: Date.now() });
    showToast("Project saved");
  };

  /* ------------------------------- AI ------------------------------- */

  const runAnalysis = async () => {
    if (!geminiApiKey) { setShowKeyModal(true); return; }
    setAiLoading(true); setAnalysis(null); setRecs(null); setAppliedKeys({});
    try {
      const base64 = canvasRef.current.toDataURL("image/jpeg", 0.85).split(",")[1];
      const result = await analyzePhoto(base64, geminiApiKey);
      setAnalysis(result.analysis);
      setRecs(result.edits);
    } catch (e) {
      showToast(e.message === "missing_key" ? "Add your Gemini API key first" : "AI analysis failed — check your API key / connection");
      if (e.message !== "missing_key") setShowKeyModal(true);
    } finally { setAiLoading(false); }
  };

  const clampAdjKey = (key, v) => {
    const meta = ADJ_META.find((m) => m.key === key);
    if (!meta) return v;
    return Math.max(meta.min, Math.min(meta.max, v));
  };

  const applyRec = (key) => {
    const val = recs[key];
    if (val === undefined) return;
    const next = { ...adj, [key]: adj[key] + val };
    setAdj(next); commit({ adj: next });
    setAppliedKeys((k) => ({ ...k, [key]: true }));
  };

  const applyAllRecs = () => {
    if (!recs) return;
    const next = { ...adj };
    Object.entries(recs).forEach(([k, v]) => { if (v) next[k] = (next[k] || 0) + v; });
    setAdj(next); commit({ adj: next });
    const all = {}; Object.keys(recs).forEach((k) => (all[k] = true));
    setAppliedKeys(all);
  };

  const sendNL = async () => {
    if (!geminiApiKey) { setShowKeyModal(true); return; }
    if (!nlInput.trim()) return;
    const instruction = nlInput.trim();
    setChat((c) => [...c, { role: "user", text: instruction }]);
    setNlInput(""); setNlLoading(true);
    try {
      const result = await naturalLanguageEdit(instruction, adj, geminiApiKey);
      const next = { ...adj };
      Object.entries(result.edits || {}).forEach(([k, v]) => { if (v) next[k] = clampAdjKey(k, (next[k] || 0) + v); });
      setAdj(next); commit({ adj: next });
      setChat((c) => [...c, { role: "ai", text: result.summary || "Applied your changes." }]);
    } catch (e) {
      setChat((c) => [...c, { role: "ai", text: "Sorry, I couldn't process that — check your API key." }]);
    } finally { setNlLoading(false); }
  };

  /* ------------------------- draw & text interaction ------------------------- */
  const activeStroke = useRef(null);
  const onCanvasPointerDown = (e) => {
    if (activeTool !== "draw") return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width, y = (e.clientY - rect.top) / rect.height;
    activeStroke.current = { id: uid(), color: drawColor, size: brushSize, mode: drawMode, points: [{ x, y }] };
    setDrawing(true);
  };
  const onCanvasPointerMove = (e) => {
    if (!drawing || !activeStroke.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width, y = (e.clientY - rect.top) / rect.height;
    activeStroke.current.points.push({ x, y });
    const snapshot = { ...activeStroke.current, points: [...activeStroke.current.points] };
    setStrokes((s) => [...s.filter((st) => st.id !== snapshot.id), snapshot]);
  };
  const onCanvasPointerUp = () => {
    if (activeStroke.current) commit({ strokes: [...strokes] });
    activeStroke.current = null; setDrawing(false);
  };

  const addText = () => {
    const t = { id: uid(), text: "Your text", x: 0.5, y: 0.5, size: 32, color: "#FFFFFF" };
    const next = [...texts, t];
    setTexts(next); commit({ texts: next });
  };
  const updateText = (id, patch) => setTexts((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  const commitTexts = () => commit({ texts });
  const removeText = (id) => { const next = texts.filter((t) => t.id !== id); setTexts(next); commit({ texts: next }); };

  const [dragText, setDragText] = useState(null);
  const onWrapPointerMove = (e) => {
    if (!dragText) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    updateText(dragText, { x, y });
  };

  return (
    <div style={{ minHeight: 600, display: "flex", flexDirection: "column" }}>
      <div className="apc-glass" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 18px",
        borderBottom: `1px solid ${T.border}`, background: theme === "dark" ? "rgba(27,29,34,.7)" : "rgba(255,255,255,.7)",
        position: "relative", zIndex: 3,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="apc-btn" onClick={onBack} style={{ background: "none", color: T.muted, display: "flex", alignItems: "center", gap: 4, fontSize: 13 }}>
            <ChevronLeft size={16} /> Dashboard
          </button>
          <div style={{ width: 1, height: 18, background: T.border }} />
          <span style={{ fontSize: 13.5, fontWeight: 600 }}>{project.name}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <IconBtn T={T} onClick={undo} disabled={hIdx === 0} tip="Undo"><Undo2 size={15} /></IconBtn>
          <IconBtn T={T} onClick={redo} disabled={hIdx === history.length - 1} tip="Redo"><Redo2 size={15} /></IconBtn>
          <div style={{ width: 1, height: 18, background: T.border }} />
          <button className="apc-btn" onMouseDown={() => setShowCompare(true)} onMouseUp={() => setShowCompare(false)} onMouseLeave={() => setShowCompare(false)}
            style={{ display: "flex", alignItems: "center", gap: 6, background: T.panelAlt, color: T.text, padding: "7px 12px", borderRadius: 8, fontSize: 12.5, border: `1px solid ${T.border}` }}>
            <Eye size={14} /> Hold to compare
          </button>
          <button className="apc-btn" onClick={doSaveProject} style={{ background: T.panelAlt, color: T.text, padding: "7px 14px", borderRadius: 8, fontSize: 12.5, fontWeight: 500, border: `1px solid ${T.border}` }}>Save</button>
          <button className="apc-btn" onClick={doExport} style={{ display: "flex", alignItems: "center", gap: 6, background: `linear-gradient(135deg, ${T.accent}, ${T.accent2})`, color: "#fff", padding: "7px 14px", borderRadius: 8, fontSize: 12.5, fontWeight: 600, boxShadow: `0 4px 14px ${T.accent}44` }}>
            <Download size={14} /> Export
          </button>
          <ThemeToggle T={T} theme={theme} setTheme={setTheme} />
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, minHeight: 560 }}>
        <Toolbar T={T} activeTool={activeTool} setActiveTool={setActiveTool} />

        <div className="apc-scroll" style={{ width: 260, borderRight: `1px solid ${T.border}`, padding: 16, overflowY: "auto" }}>
          {activeTool === "adjust" && <AdjustPanel T={T} adj={adj} setAdjLive={setAdjLive} commitAdj={commitAdj} resetAll={(d) => { setAdj(d); commit({ adj: d }); }} />}
          {activeTool === "filters" && <FiltersPanel T={T} applyPreset={applyPreset} />}
          {activeTool === "crop" && (
            <CropPanel
              T={T} aspect={aspect} setAspectAndCommit={(a) => { setAspect(a); commit({ aspect: a }); }}
              rotate={rotate} setRotateAndCommit={(r) => { setRotate(r); commit({ rotate: r }); }}
              flipH={flipH} setFlipAndCommit={(f) => { setFlipH(f); commit({ flipH: f }); }}
            />
          )}
          {activeTool === "text" && <TextPanel T={T} texts={texts} addText={addText} updateText={updateText} commitTexts={commitTexts} removeText={removeText} />}
          {activeTool === "draw" && (
            <DrawPanel
              T={T} drawColor={drawColor} setDrawColor={setDrawColor}
              drawMode={drawMode} setDrawMode={setDrawMode}
              brushSize={brushSize} setBrushSize={setBrushSize}
              clearDrawing={() => { setStrokes([]); commit({ strokes: [] }); }}
            />
          )}
        </div>

        <CanvasArea
          T={T} imgLoaded={imgLoaded} canvasRef={canvasRef} origCanvasRef={origCanvasRef} wrapRef={wrapRef}
          activeTool={activeTool} onCanvasPointerDown={onCanvasPointerDown} onCanvasPointerMove={onCanvasPointerMove}
          onCanvasPointerUp={onCanvasPointerUp} showCompare={showCompare} texts={texts}
          dragText={dragText} setDragText={setDragText} onWrapPointerMove={onWrapPointerMove}
        />

        <AIPanel
          T={T} theme={theme} apiKey={geminiApiKey} setShowKeyModal={setShowKeyModal} showKeyModal={showKeyModal}
          saveApiKey={(k) => { setGeminiApiKey(k); setShowKeyModal(false); }}
          aiLoading={aiLoading} analysis={analysis} recs={recs} appliedKeys={appliedKeys}
          applyRec={applyRec} applyAllRecs={applyAllRecs} runAnalysis={runAnalysis}
          chat={chat} nlLoading={nlLoading} nlInput={nlInput} setNlInput={setNlInput} sendNL={sendNL}
        />
      </div>
    </div>
  );
}
