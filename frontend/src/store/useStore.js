import { create } from "zustand";

export const useStore = create((set) => ({
  theme: localStorage.getItem("lumina_theme") || "dark",
  setTheme: (theme) => {
    localStorage.setItem("lumina_theme", theme);
    set({ theme });
  },

  user: null,
  setUser: (user) => set({ user }),

  geminiApiKey: localStorage.getItem("lumina_gemini_key") || "",
  setGeminiApiKey: (key) => {
    localStorage.setItem("lumina_gemini_key", key);
    set({ geminiApiKey: key });
  },
}));
