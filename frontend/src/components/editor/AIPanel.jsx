import { ScanEye, KeyRound, Sparkle, Check, Plus, Send } from "lucide-react";

export default function AIPanel({
  T, theme, apiKey, setShowKeyModal, showKeyModal, saveApiKey,
  aiLoading, analysis, recs, appliedKeys, applyRec, applyAllRecs, runAnalysis,
  chat, nlLoading, nlInput, setNlInput, sendNL,
}) {
  return (
    <div className="apc-scroll" style={{ width: 300, borderLeft: `1px solid ${T.border}`, display: "flex", flexDirection: "column", position: "relative" }}>
      <div style={{ padding: "16px 16px 10px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <ScanEye size={16} color={T.accent} />
          <span style={{ fontSize: 13.5, fontWeight: 600 }}>AI Photo Assistant</span>
        </div>
        <button className="apc-btn apc-tooltip" data-tip={apiKey ? "Change API key" : "Add Gemini API key"} onClick={() => setShowKeyModal(true)} style={{
          width: 26, height: 26, borderRadius: 7, background: T.panelAlt, color: apiKey ? T.accent2 : T.muted,
          display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${T.border}`,
        }}>
          <KeyRound size={13} />
        </button>
      </div>

      {showKeyModal && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 20, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={() => setShowKeyModal(false)}>
          <div onClick={(e) => e.stopPropagation()} className="apc-fade-in" style={{ background: T.panel, border: `1px solid ${T.border}`, borderRadius: 14, padding: 20, width: 280, boxShadow: "0 20px 50px rgba(0,0,0,.4)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <KeyRound size={15} color={T.accent} />
              <span style={{ fontSize: 13.5, fontWeight: 600 }}>Gemini API Key</span>
            </div>
            <p style={{ fontSize: 11.5, color: T.muted, lineHeight: 1.5, marginBottom: 12 }}>
              Get a free key at <span style={{ color: T.accent }}>aistudio.google.com/apikey</span> — no credit card needed. Stored only in your browser.
            </p>
            <input id="apc-key-input" type="password" defaultValue={apiKey} placeholder="AIzaSy…"
              style={{ width: "100%", background: T.panelAlt, border: `1px solid ${T.border}`, borderRadius: 8, color: T.text, fontSize: 12.5, padding: "9px 11px", marginBottom: 12 }} />
            <div style={{ display: "flex", gap: 8 }}>
              <button className="apc-btn" onClick={() => setShowKeyModal(false)} style={{ flex: 1, background: T.panelAlt, color: T.text, padding: "9px", borderRadius: 8, fontSize: 12.5 }}>Cancel</button>
              <button className="apc-btn" onClick={() => saveApiKey(document.getElementById("apc-key-input").value.trim())} style={{ flex: 1, background: T.accent, color: "#fff", padding: "9px", borderRadius: 8, fontSize: 12.5, fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      <div className="apc-scroll" style={{ flex: 1, overflowY: "auto", padding: 16 }}>
        {!analysis && !aiLoading && (
          <button className="apc-btn" onClick={runAnalysis} style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            background: `linear-gradient(135deg, ${T.accent}, ${T.accent2})`, color: "#fff", padding: "12px", borderRadius: 10, fontSize: 13, fontWeight: 600,
          }}>
            <Sparkle size={15} /> Analyze Photo
          </button>
        )}

        {aiLoading && (
          <div className="apc-fade-in">
            <div style={{ position: "relative", height: 74, border: `1px solid ${T.border}`, borderRadius: 10, overflow: "hidden", background: T.panelAlt, marginBottom: 10 }}>
              <div style={{ position: "absolute", left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${T.accent}, transparent)`, boxShadow: `0 0 14px ${T.accent}`, animation: "apcScan 1.7s ease-in-out infinite" }} />
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 7, height: "100%", fontSize: 12, color: T.muted }}>
                <ScanEye size={13} style={{ animation: "apcPulse 1.4s ease-in-out infinite" }} /> Reading light, color & composition…
              </div>
            </div>
            <div className="apc-shimmer" style={{ height: 12, borderRadius: 6, marginBottom: 6, width: "70%" }} />
            <div className="apc-shimmer" style={{ height: 30, borderRadius: 8, marginBottom: 6 }} />
            <div className="apc-shimmer" style={{ height: 30, borderRadius: 8 }} />
          </div>
        )}

        {analysis && (
          <div className="apc-fade-in">
            <div style={{ background: T.panelAlt, borderRadius: 10, padding: 12, fontSize: 12.5, lineHeight: 1.5, marginBottom: 12, color: T.text }}>
              <span style={{ color: T.accent, fontWeight: 600 }}>Analysis — </span>{analysis}
            </div>
            <div style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: 0.5, color: T.muted, marginBottom: 8 }}>Recommended Edits</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 10 }}>
              {Object.entries(recs || {}).filter(([, v]) => v).map(([k, v]) => (
                <div key={k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: T.panelAlt, borderRadius: 8, padding: "7px 10px" }}>
                  <span style={{ fontSize: 12, color: T.text, textTransform: "capitalize" }}>{k}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11.5, color: v > 0 ? T.accent2 : "#E5654C" }}>{v > 0 ? "+" : ""}{k === "exposure" ? v.toFixed(2) : v}</span>
                    <button className="apc-btn" onClick={() => applyRec(k)} disabled={appliedKeys[k]} style={{
                      background: appliedKeys[k] ? T.accent2 : "none", border: `1px solid ${appliedKeys[k] ? T.accent2 : T.border}`,
                      color: appliedKeys[k] ? "#fff" : T.muted, borderRadius: 6, width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {appliedKeys[k] ? <Check size={12} /> : <Plus size={12} />}
                    </button>
                  </div>
                </div>
              ))}
              {Object.values(recs || {}).every((v) => !v) && <p style={{ fontSize: 12, color: T.muted }}>Already well balanced — no major corrections needed.</p>}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="apc-btn" onClick={applyAllRecs} style={{ flex: 1, background: T.accent, color: "#fff", padding: "8px", borderRadius: 8, fontSize: 12, fontWeight: 600 }}>Apply All</button>
              <button className="apc-btn" onClick={runAnalysis} style={{ background: T.panelAlt, color: T.text, padding: "8px 10px", borderRadius: 8, fontSize: 12 }}>Re-analyze</button>
            </div>
          </div>
        )}

        {chat.length > 0 && (
          <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
            {chat.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                background: m.role === "user" ? T.accent : T.panelAlt, color: m.role === "user" ? "#fff" : T.text,
                borderRadius: 10, padding: "7px 11px", fontSize: 12, maxWidth: "88%",
              }}>
                {m.text}
              </div>
            ))}
            {nlLoading && <div style={{ fontSize: 11.5, color: T.muted }}>thinking…</div>}
          </div>
        )}
      </div>

      <div style={{ padding: 12, borderTop: `1px solid ${T.border}` }}>
        <div style={{ display: "flex", gap: 8 }}>
          <input value={nlInput} onChange={(e) => setNlInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendNL()}
            placeholder="Make this cinematic…" style={{ flex: 1, background: T.panelAlt, border: `1px solid ${T.border}`, borderRadius: 8, color: T.text, fontSize: 12.5, padding: "9px 11px" }} />
          <button className="apc-btn" onClick={sendNL} style={{ background: T.accent, color: "#fff", borderRadius: 8, width: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
