const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

function authHeaders() {
  const token = localStorage.getItem("lumina_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function loginWithGoogle(idToken) {
  const res = await fetch(`${BASE}/auth/google`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id_token: idToken }),
  });
  if (!res.ok) throw new Error("Login failed");
  const data = await res.json();
  localStorage.setItem("lumina_token", data.access_token);
  return data.user;
}

export function logout() {
  localStorage.removeItem("lumina_token");
}

export async function fetchProjects() {
  const res = await fetch(`${BASE}/projects`, { headers: authHeaders() });
  if (!res.ok) throw new Error("Could not load projects");
  return res.json();
}

export async function createProject(payload) {
  const res = await fetch(`${BASE}/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Could not create project");
  return res.json();
}

export async function updateProject(id, payload) {
  const res = await fetch(`${BASE}/projects/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Could not update project");
  return res.json();
}

export async function deleteProjectApi(id) {
  const res = await fetch(`${BASE}/projects/${id}`, { method: "DELETE", headers: authHeaders() });
  if (!res.ok) throw new Error("Could not delete project");
}

// --- AI, proxied through the backend so the Gemini key never reaches the browser ---

export async function analyzePhotoApi(base64Jpeg) {
  const res = await fetch(`${BASE}/ai/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ image_base64: base64Jpeg }),
  });
  if (!res.ok) throw new Error("Analysis failed");
  return res.json();
}

export async function naturalLanguageEditApi(instruction, currentAdj) {
  const res = await fetch(`${BASE}/ai/nl-edit`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ instruction, current_adjustments: currentAdj }),
  });
  if (!res.ok) throw new Error("Edit failed");
  return res.json();
}
