import json
import re

import httpx
from fastapi import APIRouter, Depends, HTTPException

from ..config import settings
from ..deps import get_current_user
from ..models import User
from ..schemas import AnalyzeIn, NLEditIn

router = APIRouter(prefix="/ai", tags=["ai"])

GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"

ANALYZE_PROMPT = """You are a professional photo editing assistant inside a photo editor called Lumina. Analyze this image's lighting, exposure, color balance, composition, subject positioning, background distraction and sharpness. Respond ONLY with strict JSON, no markdown fences, no preamble, exactly in this shape:
{"analysis":"1-2 sentence natural assessment of the photo's lighting, color tone, and composition","edits":{"exposure":0.2,"brightness":0,"contrast":0,"highlights":-15,"shadows":10,"temperature":6,"saturation":4,"sharpness":0}}
Values: exposure is EV stops between -1 and 1. brightness/contrast/highlights/shadows/temperature/saturation/sharpness are integers between -80 and 80 (sharpness 0-60 only, non-negative). Only propose non-zero values for things that genuinely need correcting; use 0 where the image is already fine."""

NL_EDIT_PROMPT_TEMPLATE = """You are Lumina's AI photo editing assistant. The user's photo currently has these adjustment values (all deltas from neutral, ranges: exposure -1..1, others -80..80, sharpness 0..60): {current}.
The user typed this instruction: "{instruction}"
Convert it into a JSON diff of adjustment CHANGES to apply on top of current values. Respond ONLY with strict JSON, no markdown, exactly:
{{"summary":"short phrase describing what you changed","edits":{{"exposure":0,"brightness":0,"contrast":0,"highlights":0,"shadows":0,"temperature":0,"saturation":0,"sharpness":0}}}}
Only set non-zero values for keys that should change; leave others at 0."""


def _parse_json_response(data: dict) -> dict:
    candidates = data.get("candidates") or []
    if not candidates:
        raise HTTPException(status_code=502, detail="Gemini returned no candidates")
    parts = candidates[0].get("content", {}).get("parts", [])
    text = "\n".join(p.get("text", "") for p in parts)
    clean = re.sub(r"```json|```", "", text).strip()
    try:
        return json.loads(clean)
    except json.JSONDecodeError:
        raise HTTPException(status_code=502, detail="Could not parse Gemini's response")


async def _call_gemini(parts: list[dict]) -> dict:
    if not settings.gemini_api_key:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY not configured on the server")
    async with httpx.AsyncClient(timeout=30) as client:
        res = await client.post(
            GEMINI_URL,
            params={"key": settings.gemini_api_key},
            json={"contents": [{"parts": parts}], "generationConfig": {"responseMimeType": "application/json"}},
        )
    data = res.json()
    if "error" in data:
        raise HTTPException(status_code=502, detail=data["error"].get("message", "Gemini error"))
    return _parse_json_response(data)


@router.post("/analyze")
async def analyze_photo(body: AnalyzeIn, user: User = Depends(get_current_user)):
    result = await _call_gemini([
        {"text": ANALYZE_PROMPT},
        {"inline_data": {"mime_type": "image/jpeg", "data": body.image_base64}},
    ])
    return result


@router.post("/nl-edit")
async def nl_edit(body: NLEditIn, user: User = Depends(get_current_user)):
    prompt = NL_EDIT_PROMPT_TEMPLATE.format(current=json.dumps(body.current_adjustments), instruction=body.instruction)
    result = await _call_gemini([{"text": prompt}])
    return result
