import { Loader2 } from "lucide-react";

export default function CanvasArea({
  T, imgLoaded, canvasRef, origCanvasRef, wrapRef, activeTool,
  onCanvasPointerDown, onCanvasPointerMove, onCanvasPointerUp,
  showCompare, texts, dragText, setDragText, onWrapPointerMove,
}) {
  return (
    <div style={{ flex: 1, background: T.canvasBg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: 24 }}>
      {!imgLoaded ? (
        <Loader2 style={{ animation: "apcSpin 1s linear infinite" }} color={T.muted} />
      ) : (
        <div
          ref={wrapRef}
          onPointerMove={onWrapPointerMove}
          onPointerUp={() => setDragText(null)}
          style={{ position: "relative", maxWidth: "100%", maxHeight: 480, boxShadow: "0 20px 60px rgba(0,0,0,.35)" }}
        >
          <canvas ref={origCanvasRef} style={{ display: "none" }} />
          <canvas
            ref={canvasRef}
            onPointerDown={onCanvasPointerDown}
            onPointerMove={onCanvasPointerMove}
            onPointerUp={onCanvasPointerUp}
            style={{ maxWidth: "100%", maxHeight: 480, display: "block", borderRadius: 6, cursor: activeTool === "draw" ? "crosshair" : "default" }}
          />
          {showCompare && (
            <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 6 }}>
              <img src={origCanvasRef.current?.toDataURL()} alt="original" style={{ width: "100%", height: "100%", objectFit: "contain", position: "absolute", inset: 0 }} />
            </div>
          )}
          {showCompare && (
            <span style={{ position: "absolute", bottom: 8, left: 8, background: "rgba(0,0,0,.55)", color: "#fff", fontSize: 10, padding: "3px 8px", borderRadius: 6 }}>ORIGINAL</span>
          )}
          {texts.map((t) => (
            <div
              key={t.id}
              onPointerDown={(e) => { e.stopPropagation(); setDragText(t.id); }}
              style={{
                position: "absolute", left: `${t.x * 100}%`, top: `${t.y * 100}%`, transform: "translate(-2px,-2px)",
                fontSize: t.size * 0.55, color: t.color, fontWeight: 600, cursor: "move", userSelect: "none",
                textShadow: "0 1px 4px rgba(0,0,0,.4)", border: activeTool === "text" ? "1px dashed rgba(255,255,255,.5)" : "none", padding: 2,
              }}
            >
              {t.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
