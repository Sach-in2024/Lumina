export const THEMES = {
  dark: {
    bg: "#121317", panel: "#1B1D22", panelAlt: "#22242A", border: "#2E3038",
    text: "#F1F0EC", muted: "#8B8D97", accent: "#8B7CF6", accent2: "#3ED6A8",
    canvasBg: "#0B0C0F",
  },
  light: {
    bg: "#F7F6F3", panel: "#FFFFFF", panelAlt: "#F0EFEA", border: "#E4E2DB",
    text: "#1A1B1F", muted: "#75767E", accent: "#6E56CF", accent2: "#1E9E77",
    canvasBg: "#EAE8E2",
  },
};

export const DEFAULT_ADJ = {
  exposure: 0, brightness: 0, contrast: 0, saturation: 0,
  temperature: 0, highlights: 0, shadows: 0, sharpness: 0,
};

export const PRESETS = {
  Original: {},
  Vivid: { saturation: 28, contrast: 14, exposure: 0.08 },
  Cinematic: { contrast: 18, saturation: -12, temperature: -8, shadows: 14, highlights: -12 },
  Mono: { saturation: -100, contrast: 10 },
  Vintage: { temperature: 14, saturation: -18, highlights: -8, shadows: 10, contrast: -6 },
  Cool: { temperature: -18, saturation: 6 },
  Warm: { temperature: 18, saturation: 6 },
};

export const ADJ_META = [
  { key: "exposure", label: "Exposure", min: -1, max: 1, step: 0.01 },
  { key: "brightness", label: "Brightness", min: -80, max: 80, step: 1 },
  { key: "contrast", label: "Contrast", min: -60, max: 60, step: 1 },
  { key: "saturation", label: "Saturation", min: -100, max: 100, step: 1 },
  { key: "temperature", label: "Temperature", min: -60, max: 60, step: 1 },
  { key: "highlights", label: "Highlights", min: -80, max: 80, step: 1 },
  { key: "shadows", label: "Shadows", min: -80, max: 80, step: 1 },
  { key: "sharpness", label: "Sharpness", min: 0, max: 60, step: 1 },
];
