/**
 * Thin client for Google's Gemini API (free tier, vision-capable).
 * Get a key at https://aistudio.google.com/apikey — no credit card needed.
 *
 * NOTE: calling this directly from the browser (as done here for local
 * prototyping) exposes the key to anyone who opens devtools. For a real
 * deployment, move these two functions server-side (see
 * backend/app/routers/ai_router.py) and call your own /api/ai/* routes
 * from the frontend instead.
 */

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

async function callGemini(parts, apiKey) {
  if (!apiKey) throw new Error("missing_key");
  const res = await fetch(`${ENDPOINT}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: { responseMimeType: "application/json" },
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || "gemini_error");
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("\n") || "";
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

export async function analyzePhoto(base64Jpeg, apiKey) {
  return callGemini(
    [
      {
        text: `You are a professional photo editing assistant inside a photo editor called Lumina. Analyze this image's lighting, exposure, color balance, composition, subject positioning, background distraction and sharpness. Respond ONLY with strict JSON, no markdown fences, no preamble, exactly in this shape:
{"analysis":"1-2 sentence natural assessment of the photo's lighting, color tone, and composition","edits":{"exposure":0.2,"brightness":0,"contrast":0,"highlights":-15,"shadows":10,"temperature":6,"saturation":4,"sharpness":0}}
Values: exposure is EV stops between -1 and 1. brightness/contrast/highlights/shadows/temperature/saturation/sharpness are integers between -80 and 80 (sharpness 0-60 only, non-negative). Only propose non-zero values for things that genuinely need correcting; use 0 where the image is already fine.`,
      },
      { inline_data: { mime_type: "image/jpeg", data: base64Jpeg } },
    ],
    apiKey
  );
}

export async function naturalLanguageEdit(instruction, currentAdj, apiKey) {
  return callGemini(
    [
      {
        text: `You are Lumina's AI photo editing assistant. The user's photo currently has these adjustment values (all deltas from neutral, ranges: exposure -1..1, others -80..80, sharpness 0..60): ${JSON.stringify(currentAdj)}.
The user typed this instruction: "${instruction}"
Convert it into a JSON diff of adjustment CHANGES to apply on top of current values. Respond ONLY with strict JSON, no markdown, exactly:
{"summary":"short phrase describing what you changed","edits":{"exposure":0,"brightness":0,"contrast":0,"highlights":0,"shadows":0,"temperature":0,"saturation":0,"sharpness":0}}
Only set non-zero values for keys that should change; leave others at 0.`,
      },
    ],
    apiKey
  );
}
