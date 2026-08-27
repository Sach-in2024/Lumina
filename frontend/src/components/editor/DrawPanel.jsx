import { Pencil, Eraser } from "lucide-react";
import { PanelTitle } from "./AdjustPanel.jsx";

export default function DrawPanel({ T, drawColor, setDrawColor, drawMode, setDrawMode, brushSize, setBrushSize, clearDrawing }) {
  return (
    <div>
      <PanelTitle T={T}>Draw</PanelTitle>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
        <button
          className="apc-btn"
          onClick={() => setDrawMode("draw")}
          style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            background: drawMode === "draw" ? T.accent : T.panelAlt, color: drawMode === "draw" ? "#fff" : T.text,
            border: `1px solid ${T.border}`, borderRadius: 8, padding: "9px 6px", fontSize: 12.5,
          }}
        >
          <Pencil size={13} /> Draw
        </button>
        <button
          className="apc-btn"
          onClick={() => setDrawMode("erase")}
          style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            background: drawMode === "erase" ? T.accent : T.panelAlt, color: drawMode === "erase" ? "#fff" : T.text,
            border: `1px solid ${T.border}`, borderRadius: 8, padding: "9px 6px", fontSize: 12.5,
          }}
        >
          <Eraser size={13} /> Erase
        </button>
      </div>

      {drawMode === "draw" && (
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ fontSize: 12, color: T.muted }}>Color</span>
          <input type="color" value={drawColor} onChange={(e) => setDrawColor(e.target.value)} style={{ width: 30, height: 30, border: "none", borderRadius: 8, background: "none" }} />
        </div>
      )}

      <div style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
          <span style={{ color: T.muted }}>{drawMode === "erase" ? "Eraser size" : "Brush size"}</span>
          <span style={{ fontFamily: "JetBrains Mono, monospace", color: T.text }}>{brushSize}px</span>
        </div>
        <input type="range" min={2} max={60} step={1} value={brushSize} onChange={(e) => setBrushSize(parseInt(e.target.value))} style={{ width: "100%" }} />
      </div>

      <p style={{ fontSize: 12, color: T.muted, marginBottom: 10 }}>
        {drawMode === "erase" ? "Click and drag on the canvas to erase your drawing." : "Click and drag on the canvas to sketch freehand."}
      </p>
      <button className="apc-btn" onClick={clearDrawing} style={{ fontSize: 12, color: T.muted, background: "none" }}>Clear drawing</button>
    </div>
  );
}
