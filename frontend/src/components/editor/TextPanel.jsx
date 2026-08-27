import { Plus, Trash2 } from "lucide-react";
import { PanelTitle } from "./AdjustPanel.jsx";

export default function TextPanel({ T, texts, addText, updateText, commitTexts, removeText }) {
  return (
    <div>
      <PanelTitle T={T}>Text</PanelTitle>
      <button className="apc-btn" onClick={addText} style={{ display: "flex", alignItems: "center", gap: 6, background: T.accent, color: "#fff", padding: "9px 12px", borderRadius: 8, fontSize: 12.5, marginBottom: 14, width: "100%", justifyContent: "center" }}>
        <Plus size={14} /> Add text
      </button>
      {texts.map((t) => (
        <div key={t.id} style={{ background: T.panelAlt, borderRadius: 8, padding: 10, marginBottom: 8 }}>
          <input value={t.text} onChange={(e) => updateText(t.id, { text: e.target.value })} onBlur={commitTexts}
            style={{ width: "100%", background: "none", border: `1px solid ${T.border}`, borderRadius: 6, color: T.text, fontSize: 12.5, padding: "5px 7px", marginBottom: 6 }} />
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <input type="color" value={t.color} onChange={(e) => { updateText(t.id, { color: e.target.value }); commitTexts(); }} style={{ width: 26, height: 26, border: "none", borderRadius: 6, background: "none" }} />
            <input type="range" min={12} max={80} value={t.size} onChange={(e) => updateText(t.id, { size: parseInt(e.target.value) })} onMouseUp={commitTexts} style={{ flex: 1 }} />
            <button className="apc-btn" onClick={() => removeText(t.id)} style={{ background: "none", color: "#E5654C" }}><Trash2 size={13} /></button>
          </div>
        </div>
      ))}
      {texts.length === 0 && <p style={{ fontSize: 12, color: T.muted }}>Add text, then drag it directly on the canvas.</p>}
    </div>
  );
}
