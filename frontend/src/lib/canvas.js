export const clamp = (v, lo = 0, hi = 255) => (v < lo ? lo : v > hi ? hi : v);
export const uid = () => Math.random().toString(36).slice(2, 10);

export function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function drawScaled(img, maxDim) {
  let { width: w, height: h } = img;
  if (w > maxDim || h > maxDim) {
    const scale = maxDim / Math.max(w, h);
    w = Math.round(w * scale);
    h = Math.round(h * scale);
  }
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  c.getContext("2d").drawImage(img, 0, 0, w, h);
  return c;
}

/**
 * Applies exposure/brightness/contrast/temperature/saturation/highlights/shadows
 * as a single per-pixel pass. Mutates and returns the given ImageData.
 */
export function applyPixelAdjustments(imageData, adj) {
  const d = imageData.data;
  const expFactor = Math.pow(2, adj.exposure || 0);
  const contrastF = (100 + (adj.contrast || 0)) / 100;
  const satF = (100 + (adj.saturation || 0)) / 100;
  const bright = adj.brightness || 0;
  const temp = adj.temperature || 0;
  const hi = adj.highlights || 0;
  const sh = adj.shadows || 0;

  for (let i = 0; i < d.length; i += 4) {
    let r = d[i] * expFactor, g = d[i + 1] * expFactor, b = d[i + 2] * expFactor;
    r += bright; g += bright; b += bright;
    r = (r - 128) * contrastF + 128;
    g = (g - 128) * contrastF + 128;
    b = (b - 128) * contrastF + 128;
    r += temp; b -= temp;
    const gray = 0.299 * r + 0.587 * g + 0.114 * b;
    r = gray + (r - gray) * satF;
    g = gray + (g - gray) * satF;
    b = gray + (b - gray) * satF;
    const lum = (r + g + b) / 3;
    if (lum > 128) {
      const t = (lum - 128) / 127;
      r += hi * t; g += hi * t; b += hi * t;
    } else {
      const t = (128 - lum) / 128;
      r += sh * t; g += sh * t; b += sh * t;
    }
    d[i] = clamp(r); d[i + 1] = clamp(g); d[i + 2] = clamp(b);
  }
  return imageData;
}

/**
 * Full render pipeline: rotate/flip -> crop -> pixel adjustments -> sharpen
 * fake-pass -> freehand strokes -> text overlays.
 */
export function renderToCanvas(targetCanvas, workCanvas, opts) {
  const { adj, rotate, flipH, texts, strokes, aspect } = opts;
  if (!workCanvas || !targetCanvas) return;

  const swap = rotate % 180 !== 0;
  let sx = 0, sy = 0, sw = workCanvas.width, sh = workCanvas.height;
  const ratios = { "1:1": 1, "4:5": 4 / 5, "16:9": 16 / 9 };
  if (ratios[aspect]) {
    const target = ratios[aspect];
    const cur = workCanvas.width / workCanvas.height;
    if (cur > target) { sw = workCanvas.height * target; sx = (workCanvas.width - sw) / 2; }
    else { sh = workCanvas.width / target; sy = (workCanvas.height - sh) / 2; }
  }
  const w = swap ? sh : sw, h = swap ? sw : sh;

  targetCanvas.width = w; targetCanvas.height = h;
  const ctx = targetCanvas.getContext("2d");
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate((rotate * Math.PI) / 180);
  if (flipH) ctx.scale(-1, 1);
  ctx.drawImage(workCanvas, sx, sy, sw, sh, -sw / 2, -sh / 2, sw, sh);
  ctx.restore();

  try {
    const imageData = ctx.getImageData(0, 0, w, h);
    applyPixelAdjustments(imageData, adj);
    ctx.putImageData(imageData, 0, 0);
  } catch (e) { /* canvas tainted by cross-origin image, ignore in dev */ }

  if (adj.sharpness > 0) {
    ctx.save();
    ctx.globalAlpha = Math.min(adj.sharpness / 60, 1) * 0.35;
    ctx.filter = "contrast(140%)";
    ctx.drawImage(targetCanvas, 0, 0);
    ctx.restore();
  }

  // Freehand strokes are composited on their own transparent layer first,
  // so an "erase" stroke only removes earlier strokes — never the photo
  // underneath — then that layer is drawn on top of the photo once.
  if (strokes.length > 0) {
    const strokeLayer = document.createElement("canvas");
    strokeLayer.width = w; strokeLayer.height = h;
    const sctx = strokeLayer.getContext("2d");
    strokes.forEach((s) => {
      sctx.save();
      sctx.globalCompositeOperation = s.mode === "erase" ? "destination-out" : "source-over";
      sctx.strokeStyle = s.color || "#000000";
      sctx.lineWidth = s.size; sctx.lineJoin = "round"; sctx.lineCap = "round";
      sctx.beginPath();
      s.points.forEach((p, i) => {
        const px = p.x * w, py = p.y * h;
        if (i === 0) sctx.moveTo(px, py); else sctx.lineTo(px, py);
      });
      sctx.stroke();
      sctx.restore();
    });
    ctx.drawImage(strokeLayer, 0, 0);
  }

  texts.forEach((t) => {
    ctx.font = `600 ${t.size}px Inter, sans-serif`;
    ctx.fillStyle = t.color;
    ctx.textBaseline = "top";
    ctx.fillText(t.text, t.x * w, t.y * h);
  });
}
