import { useState } from "react";
import { Sparkles, Loader2, ScanEye } from "lucide-react";
import ThemeToggle from "./shared/ThemeToggle.jsx";
import GoogleG from "./shared/GoogleG.jsx";

export default function LoginScreen({ T, theme, setTheme, onLogin }) {
  const [loading, setLoading] = useState(false);

  const demoLogin = () => {
    setLoading(true);
    setTimeout(() => onLogin({ name: "Aarav Mehta", email: "aarav.mehta@gmail.com" }), 800);
  };

  return (
    <div style={{ minHeight: 600, display: "flex", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-8%", left: "8%", width: 340, height: 340, borderRadius: "50%", background: T.accent, opacity: theme === "dark" ? 0.22 : 0.16, filter: "blur(90px)", animation: "apcOrb1 9s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "-10%", left: "28%", width: 300, height: 300, borderRadius: "50%", background: T.accent2, opacity: theme === "dark" ? 0.18 : 0.14, filter: "blur(90px)", animation: "apcOrb2 11s ease-in-out infinite" }} />
      </div>

      <ThemeToggle T={T} theme={theme} setTheme={setTheme} style={{ position: "absolute", top: 20, right: 20, zIndex: 5 }} />

      <div style={{ flex: 1.15, display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px 44px", position: "relative", zIndex: 2 }}>
        <div className="apc-fade-in" style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 30 }}>
          <div style={{ width: 30, height: 30, borderRadius: 9, background: `linear-gradient(135deg, ${T.accent}, ${T.accent2})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Sparkles size={15} color="#fff" />
          </div>
          <span style={{ fontFamily: "Fraunces, serif", fontSize: 17, fontWeight: 600 }}>Lumina</span>
        </div>

        <h1 className="apc-fade-in" style={{ fontFamily: "Fraunces, serif", fontSize: 40, lineHeight: 1.08, fontWeight: 560, letterSpacing: "-0.01em", margin: "0 0 14px", maxWidth: 420, animationDelay: ".05s" }}>
          Your photo, <em style={{ color: T.accent, fontStyle: "italic" }}>understood</em> before you edit it.
        </h1>
        <p className="apc-fade-in" style={{ color: T.muted, fontSize: 14.5, lineHeight: 1.6, maxWidth: 380, margin: "0 0 30px", animationDelay: ".1s" }}>
          Lumina reads the light, the color balance, the composition — then hands you exact adjustments instead of guesswork.
        </p>

        <div className="apc-fade-in" style={{ animationDelay: ".16s", background: T.panel, border: `1px solid ${T.border}`, borderRadius: 14, padding: 14, maxWidth: 400, boxShadow: theme === "dark" ? "0 30px 70px rgba(0,0,0,.45)" : "0 24px 50px rgba(20,20,30,.1)" }}>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ width: 150, height: 108, borderRadius: 9, flexShrink: 0, background: "linear-gradient(135deg, #E8A15C 0%, #C6597A 45%, #5C4A9E 100%)", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(0,0,0,.35), transparent 55%)" }} />
              <div style={{ position: "absolute", bottom: 6, left: 7, right: 7, height: 2, background: "rgba(255,255,255,.35)", borderRadius: 2 }}>
                <div style={{ width: "64%", height: "100%", background: "#fff", borderRadius: 2 }} />
              </div>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 7, justifyContent: "center" }}>
              {[["Exposure", "+0.2", T.accent2], ["Highlights", "−15", "#E5654C"], ["Temperature", "+6", T.accent2]].map(([label, val, col]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 10.5 }}>
                  <span style={{ color: T.muted }}>{label}</span>
                  <span style={{ fontFamily: "JetBrains Mono, monospace", color: col, fontWeight: 500 }}>{val}</span>
                </div>
              ))}
              <div style={{ marginTop: 2, display: "flex", alignItems: "center", gap: 5, background: T.panelAlt, borderRadius: 6, padding: "5px 8px" }}>
                <ScanEye size={11} color={T.accent} />
                <span style={{ fontSize: 9.5, color: T.text }}>slightly underexposed, cool tone</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="apc-glass" style={{ width: 340, flexShrink: 0, background: theme === "dark" ? "rgba(27,29,34,.55)" : "rgba(255,255,255,.6)", borderLeft: `1px solid ${T.border}`, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 32, position: "relative", zIndex: 2 }}>
        <div className="apc-fade-in" style={{ animationDelay: ".1s", textAlign: "center", width: "100%" }}>
          <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 21, fontWeight: 560, margin: "0 0 6px" }}>Sign in</h2>
          <p style={{ color: T.muted, fontSize: 12.5, margin: "0 0 26px" }}>to start editing with Lumina</p>

          <button className="apc-btn" onClick={demoLogin} disabled={loading} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, background: T.panel, color: T.text, border: `1px solid ${T.border}`, borderRadius: 10, padding: "12px 18px", fontSize: 13.5, fontWeight: 500 }}>
            {loading ? <Loader2 size={16} style={{ animation: "apcSpin .8s linear infinite" }} /> : <GoogleG />}
            {loading ? "Signing in…" : "Continue with Google"}
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "20px 0" }}>
            <div style={{ flex: 1, height: 1, background: T.border }} />
            <span style={{ fontSize: 10.5, color: T.muted }}>DEMO MODE</span>
            <div style={{ flex: 1, height: 1, background: T.border }} />
          </div>
          <p style={{ color: T.muted, fontSize: 11, lineHeight: 1.6 }}>
            This button signs you in locally for now — no real Google account needed. Wire up real OAuth later once the rest of the app is working the way you want.
          </p>
        </div>
      </div>
    </div>
  );
}
