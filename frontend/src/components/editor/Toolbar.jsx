import { SlidersHorizontal, Wand2, Crop as CropIcon, Type, PenTool } from "lucide-react";

const TOOLS = [
  { id: "adjust", label: "Adjust", icon: SlidersHorizontal },
  { id: "filters", label: "Filters", icon: Wand2 },
  { id: "crop", label: "Crop", icon: CropIcon },
  { id: "text", label: "Text", icon: Type },
  { id: "draw", label: "Draw", icon: PenTool },
];

export default function Toolbar({ T, activeTool, setActiveTool }) {
  return (
    <div style={{ width: 66, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 14, gap: 4 }}>
      {TOOLS.map((tl) => {
        const Icon = tl.icon;
        const active = activeTool === tl.id;
        return (
          <button key={tl.id} className="apc-btn" onClick={() => setActiveTool(tl.id)} style={{
            width: 52, padding: "9px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            background: active ? T.panelAlt : "none", color: active ? T.accent : T.muted, borderRadius: 10, fontSize: 10,
          }}>
            <Icon size={17} /> {tl.label}
          </button>
        );
      })}
    </div>
  );
}
