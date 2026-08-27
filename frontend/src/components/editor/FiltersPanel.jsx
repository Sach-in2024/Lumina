import { PRESETS } from "../../constants.js";
import { PanelTitle } from "./AdjustPanel.jsx";

export default function FiltersPanel({ T, applyPreset }) {
  return (
    <div>
      <PanelTitle T={T}>Filters</PanelTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {Object.keys(PRESETS).map((name) => (
          <button key={name} className="apc-btn" onClick={() => applyPreset(name)} style={{ background: T.panelAlt, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 6px", fontSize: 12, color: T.text }}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
