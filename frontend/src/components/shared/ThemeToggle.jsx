import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ T, theme, setTheme, style }) {
  return (
    <button
      className="apc-btn"
      style={{
        ...style, width: 38, height: 38, borderRadius: 10, background: T.panel,
        border: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: T.text,
      }}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      title="Toggle theme"
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
