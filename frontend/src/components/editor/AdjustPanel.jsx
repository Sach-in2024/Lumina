import { ADJ_META, DEFAULT_ADJ } from "../../constants.js";

export default function AdjustPanel({ T, adj, setAdjLive, commitAdj, resetAll }) {
  return (
    <div>
      <PanelTitle T={T}>Adjust</PanelTitle>
      {ADJ_META.map((m) => (
        <div key={m.key} style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
            <span style={{ color: T.muted }}>{m.label}</span>
            <span style={{ fontFamily: "JetBrains Mono, monospace", color: T.text }}>
              {adj[m.key] > 0 ? "+" : ""}{m.key === "exposure" ? adj[m.key].toFixed(2) : Math.round(adj[m.key])}
            </span>
          </div>
          <input
            type="range" min={m.min} max={m.max} step={m.step} value={adj[m.key]}
            onChange={(e) => setAdjLive(m.key, parseFloat(e.target.value))}
            onMouseUp={commitAdj} onTouchEnd={commitAdj} style={{ width: "100%" }}
          />
        </div>
      ))}
      <button className="apc-btn" onClick={() => resetAll(DEFAULT_ADJ)} style={{ fontSize: 12, color: T.muted, background: "none", marginTop: 4 }}>
        Reset all
      </button>
    </div>
  );
}

export function PanelTitle({ T, children }) {
  return <div style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: 1, color: T?.muted ?? "inherit", marginBottom: 14 }}>{children}</div>;
}
