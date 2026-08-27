import { useRef, useState } from "react";
import { Sparkles, Plus, Upload, ImageOff, MoreVertical, Pencil, Trash2 } from "lucide-react";
import ThemeToggle from "./shared/ThemeToggle.jsx";
import { loadImageFromFile, drawScaled, uid } from "../lib/canvas.js";
import { DEFAULT_ADJ } from "../constants.js";

export default function Dashboard({ T, theme, setTheme, user, projects, onOpen, onLogout, onDelete, onRename, onNewUpload }) {
  const fileRef = useRef(null);
  const [menuFor, setMenuFor] = useState(null);
  const [renaming, setRenaming] = useState(null);

  const handleFile = async (file) => {
    const img = await loadImageFromFile(file);
    const thumbCanvas = drawScaled(img, 480);
    const proj = {
      id: uid(),
      name: file.name.replace(/\.[^.]+$/, "") || "Untitled",
      thumbnail: thumbCanvas.toDataURL("image/jpeg", 0.82),
      adjustments: DEFAULT_ADJ,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    onNewUpload(proj, img);
  };

  return (
    <div className="apc-scroll" style={{ minHeight: 600, maxHeight: 720, overflowY: "auto", padding: "22px 28px 40px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: `linear-gradient(135deg, ${T.accent}, ${T.accent2})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Sparkles size={15} color="#fff" />
          </div>
          <span style={{ fontFamily: "Fraunces, serif", fontSize: 18, fontWeight: 600 }}>Lumina</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <ThemeToggle T={T} theme={theme} setTheme={setTheme} />
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: T.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600 }}>
            {user.name[0]}
          </div>
          <button className="apc-btn" onClick={onLogout} style={{ fontSize: 12, color: T.muted, background: "none" }}>Sign out</button>
        </div>
      </div>

      <h1 style={{ fontFamily: "Fraunces, serif", fontSize: 26, fontWeight: 500, margin: "0 0 4px" }}>Welcome back, {user.name.split(" ")[0]} 👋</h1>
      <p style={{ color: T.muted, fontSize: 14, margin: "0 0 22px" }}>Pick up a project, or start something new.</p>

      <div style={{ display: "flex", gap: 12, marginBottom: 34 }}>
        <button className="apc-btn" onClick={() => fileRef.current?.click()} style={{ display: "flex", alignItems: "center", gap: 8, background: T.accent, color: "#fff", padding: "11px 18px", borderRadius: 10, fontSize: 13.5, fontWeight: 600 }}>
          <Plus size={16} /> New Project
        </button>
        <button className="apc-btn" onClick={() => fileRef.current?.click()} style={{ display: "flex", alignItems: "center", gap: 8, background: T.panel, color: T.text, border: `1px solid ${T.border}`, padding: "11px 18px", borderRadius: 10, fontSize: 13.5, fontWeight: 500 }}>
          <Upload size={16} /> Upload Photo
        </button>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" hidden
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ""; }} />
      </div>

      <h3 style={{ fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: T.muted, marginBottom: 14 }}>Recent Projects</h3>

      {projects.length === 0 ? (
        <div onClick={() => fileRef.current?.click()} className="apc-fade-in" style={{ border: `1.5px dashed ${T.border}`, borderRadius: 16, padding: "56px 20px", textAlign: "center", cursor: "pointer", color: T.muted }}>
          <div style={{ width: 54, height: 54, borderRadius: 14, margin: "0 auto 16px", background: T.panelAlt, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${T.border}` }}>
            <ImageOff size={22} style={{ opacity: 0.5 }} />
          </div>
          <div style={{ fontSize: 14, fontWeight: 500, color: T.text, marginBottom: 4 }}>No projects yet</div>
          <div style={{ fontSize: 12.5 }}>Upload a photo to get your first AI analysis.</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
          {projects.map((p, i) => (
            <div key={p.id} className="apc-fade-in apc-card" style={{ position: "relative", borderRadius: 13, overflow: "hidden", background: T.panel, border: `1px solid ${T.border}`, cursor: "pointer", animationDelay: `${Math.min(i * 0.04, 0.3)}s` }} onClick={() => onOpen(p)}>
              <div style={{ position: "relative", overflow: "hidden" }}>
                <img src={p.thumbnail} alt={p.name} style={{ width: "100%", height: 130, objectFit: "cover", display: "block" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(0,0,0,.35), transparent 45%)", pointerEvents: "none" }} />
              </div>
              <div style={{ padding: "9px 11px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                {renaming === p.id ? (
                  <input autoFocus defaultValue={p.name} onClick={(e) => e.stopPropagation()}
                    onBlur={(e) => { onRename(p, e.target.value || p.name); setRenaming(null); }}
                    onKeyDown={(e) => { if (e.key === "Enter") e.target.blur(); }}
                    style={{ background: T.panelAlt, border: `1px solid ${T.border}`, borderRadius: 6, color: T.text, fontSize: 12.5, padding: "3px 6px", width: "100%" }} />
                ) : (
                  <span style={{ fontSize: 12.5, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
                )}
                <button className="apc-btn" onClick={(e) => { e.stopPropagation(); setMenuFor(menuFor === p.id ? null : p.id); }} style={{ background: "none", color: T.muted, padding: 3, borderRadius: 6, display: "flex" }}>
                  <MoreVertical size={14} />
                </button>
              </div>
              {menuFor === p.id && (
                <div onClick={(e) => e.stopPropagation()} className="apc-glass apc-fade-in" style={{ position: "absolute", top: 8, right: 8, background: theme === "dark" ? "rgba(34,36,42,.9)" : "rgba(255,255,255,.92)", border: `1px solid ${T.border}`, borderRadius: 9, overflow: "hidden", zIndex: 5, fontSize: 12.5, boxShadow: "0 10px 24px rgba(0,0,0,.25)" }}>
                  <button className="apc-btn" onClick={() => { setRenaming(p.id); setMenuFor(null); }} style={{ display: "flex", alignItems: "center", gap: 7, width: "100%", padding: "8px 12px", background: "none", color: T.text, textAlign: "left" }}><Pencil size={12} /> Rename</button>
                  <button className="apc-btn" onClick={() => { onDelete(p.id); setMenuFor(null); }} style={{ display: "flex", alignItems: "center", gap: 7, width: "100%", padding: "8px 12px", background: "none", color: "#E5654C", textAlign: "left" }}><Trash2 size={12} /> Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
