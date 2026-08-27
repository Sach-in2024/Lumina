import { RotateCw, FlipHorizontal } from "lucide-react";
import { PanelTitle } from "./AdjustPanel.jsx";

const ASPECTS = ["Original", "1:1", "4:5", "16:9"];

export default function CropPanel({ T, aspect, setAspectAndCommit, rotate, setRotateAndCommit, flipH, setFlipAndCommit }) {
  return (
    <div>
      <PanelTitle T={T}>Crop & Rotate</PanelTitle>
      <div style={{ fontSize: 12, color: T.muted, marginBottom: 6 }}>Aspect ratio</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
        {ASPECTS.map((a) => (
          <button key={a} className="apc-btn" onClick={() => setAspectAndCommit(a)} style={{
            background: aspect === a ? T.accent : T.panelAlt, color: aspect === a ? "#fff" : T.text,
            border: `1px solid ${T.border}`, borderRadius: 8, padding: "9px 6px", fontSize: 12,
          }}>{a}</button>
        ))}
      </div>
      <div style={{ fontSize: 12, color: T.muted, marginBottom: 6 }}>Rotate / Flip</div>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="apc-btn" onClick={() => setRotateAndCommit((rotate + 90) % 360)} style={smallBtn(T)}><RotateCw size={14} /></button>
        <button className="apc-btn" onClick={() => setFlipAndCommit(!flipH)} style={smallBtn(T)}><FlipHorizontal size={14} /></button>
      </div>
    </div>
  );
}

function smallBtn(T) {
  return { flex: 1, background: T.panelAlt, border: `1px solid ${T.border}`, borderRadius: 8, padding: "9px 0", color: T.text, display: "flex", alignItems: "center", justifyContent: "center" };
}
