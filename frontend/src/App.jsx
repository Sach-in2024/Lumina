import { useCallback, useEffect, useState } from "react";
import { useStore } from "./store/useStore.js";
import { THEMES } from "./constants.js";
import LoginScreen from "./components/LoginScreen.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Editor from "./components/editor/Editor.jsx";
import { logout as apiLogout } from "./lib/api.js";

export default function App() {
  const theme = useStore((s) => s.theme);
  const setTheme = useStore((s) => s.setTheme);
  const user = useStore((s) => s.user);
  const setUser = useStore((s) => s.setUser);

  const [page, setPage] = useState("login"); // login | dashboard | editor
  const [projects, setProjects] = useState([]);
  const [activeProject, setActiveProject] = useState(null);
  const [toast, setToast] = useState(null);

  const T = THEMES[theme];

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  }, []);

  // Local project persistence (swap for lib/api.js fetchProjects() once the
  // backend + database are wired up — see backend/app/routers/projects_router.py)
  const refreshProjects = useCallback(() => {
    const raw = localStorage.getItem("lumina_projects");
    setProjects(raw ? JSON.parse(raw) : []);
  }, []);

  const persistProjects = (list) => {
    localStorage.setItem("lumina_projects", JSON.stringify(list));
    setProjects(list);
  };

  useEffect(() => { if (page === "dashboard") refreshProjects(); }, [page, refreshProjects]);

  const handleLogin = (u) => { setUser(u); setPage("dashboard"); };
  const handleLogout = () => { apiLogout(); setUser(null); setPage("login"); };

  const openEditor = (project) => { setActiveProject(project); setPage("editor"); };

  const saveProjectMeta = async (proj) => {
    const raw = localStorage.getItem("lumina_projects");
    const list = raw ? JSON.parse(raw) : [];
    const idx = list.findIndex((p) => p.id === proj.id);
    const clean = { ...proj }; delete clean._fullImage;
    if (idx >= 0) list[idx] = clean; else list.unshift(clean);
    persistProjects(list.sort((a, b) => b.updatedAt - a.updatedAt));
  };

  const deleteProject = (id) => {
    const raw = localStorage.getItem("lumina_projects");
    const list = (raw ? JSON.parse(raw) : []).filter((p) => p.id !== id);
    persistProjects(list);
  };

  return (
    <div style={{
      minHeight: "600px", background: T.bg, color: T.text,
      fontFamily: "Inter, ui-sans-serif, system-ui", transition: "background .35s ease, color .35s ease",
      position: "relative", overflow: "hidden", borderRadius: 12,
      "--apc-border": T.border, "--apc-panel-alt": T.panelAlt, "--apc-accent": T.accent,
    }}>
      {toast && (
        <div className="apc-fade-in" style={{
          position: "absolute", top: 14, left: "50%", transform: "translateX(-50%)",
          background: T.panelAlt, border: `1px solid ${T.border}`, color: T.text,
          padding: "8px 16px", borderRadius: 999, fontSize: 13, zIndex: 100,
        }}>
          {toast}
        </div>
      )}

      {page === "login" && <LoginScreen T={T} theme={theme} setTheme={setTheme} onLogin={handleLogin} />}

      {page === "dashboard" && user && (
        <Dashboard
          T={T} theme={theme} setTheme={setTheme} user={user} projects={projects}
          onOpen={openEditor} onLogout={handleLogout} onDelete={deleteProject}
          onRename={(p, name) => saveProjectMeta({ ...p, name, updatedAt: Date.now() })}
          onNewUpload={async (proj, fullImage) => { await saveProjectMeta(proj); openEditor({ ...proj, _fullImage: fullImage }); }}
        />
      )}

      {page === "editor" && activeProject && (
        <Editor T={T} theme={theme} setTheme={setTheme} project={activeProject} onBack={() => setPage("dashboard")} onSave={saveProjectMeta} showToast={showToast} />
      )}
    </div>
  );
}
