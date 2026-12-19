"""Restyle the numbered boxes printed on the card images (card*-front.png).

 - white boxes crossed with a red X ("no longer needed" lists) are erased (inpainted);
 - other white boxes become round "pastilles" (cyan gradient, white digits, halo + shadow);
 - green boxes become green pastilles.
Hotspot positions in the CSS stay valid: pastilles are centred on the former boxes.
"""
import sys, glob, re
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
from scipy import ndimage as ndi

def _merge(boxes, gap):
    """union of bboxes that overlap or are closer than `gap` px"""
    boxes = [list(b) for b in boxes]
    changed = True
    while changed:
        changed = False
        out = []
        while boxes:
            a = boxes.pop()
            k = 0
            while k < len(boxes):
                b = boxes[k]
                if a[0] - gap <= b[2] and b[0] - gap <= a[2] and a[1] - gap <= b[3] and b[1] - gap <= a[3]:
                    a = [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3])]
                    boxes.pop(k); changed = True
                else:
                    k += 1
            out.append(a)
        boxes = out
    return boxes

def _has_x(inner):
    """thin coloured lines (pink/red) running along both diagonals"""
    h, w, _ = inner.shape
    n = min(h, w)
    hits = []
    for flip in (False, True):
        c = 0
        for t in range(2, n - 2):
            y = int(t * h / n); x = int(t * w / n)
            if flip: x = w - 1 - x
            patch = inner[max(0, y - 1):y + 2, max(0, x - 1):x + 2].reshape(-1, 3)
            if ((patch[:, 0] - patch[:, 1:].min(axis=1)) > 30).any(): c += 1
        hits.append(c / max(1, n - 4))
    return min(hits) > 0.55

def find_boxes(rgb, digit_min=0.2):
    """White (or green) squares holding a number, optionally crossed with thin red lines.
    Detected from their fill, since the printed border is not always distinguishable from the background."""
    H, W, _ = rgb.shape
    ri = rgb.astype(int)
    r, g, b = ri[..., 0], ri[..., 1], ri[..., 2]
    boxes = []
    for fill_kind, mask in (("white", ri.min(axis=2) >= 248), ("green", (g > r + 40) & (g > b + 15) & (g > 110))):
        lab, n = ndi.label(mask, structure=np.ones((3, 3)))
        cand = []
        for sl in ndi.find_objects(lab):
            h = sl[0].stop - sl[0].start; w = sl[1].stop - sl[1].start
            if w > 0.13 * W or h > 0.13 * W: continue
            if w * h < 12: continue
            cand.append((sl[1].start, sl[0].start, sl[1].stop - 1, sl[0].stop - 1))
        for x0, y0, x1, y1 in _merge(cand, 3 if W < 1000 else 4):
            w, h = x1 - x0 + 1, y1 - y0 + 1
            if not (0.025 * W <= w <= 0.125 * W and 0.025 * W <= h <= 0.125 * W): continue
            if not 0.8 <= w / h <= 1.25: continue
            bt = 2 + (W >= 1000) + (W >= 1400)
            inner = ri[y0:y1 + 1, x0:x1 + 1]
            ir, ig, ib = inner[..., 0], inner[..., 1], inner[..., 2]
            white_f = (inner.min(axis=2) >= 235)
            dark_f = (inner.max(axis=2) < 130) if fill_kind == "green" else (inner.mean(axis=2) < 130)
            reddish = (ir - np.maximum(ig, ib) > 25) & (ir > 140)
            greenish = (ig > ir + 40) & (ig > ib + 15)
            neutral = (inner.max(axis=2) - inner.min(axis=2)) < 30          # anti-aliased glyph / line edges
            fill_ok = (white_f | dark_f | reddish | neutral) if fill_kind == "white" else (greenish | white_f | dark_f | neutral)
            if fill_ok.mean() < 0.93: continue
            # a real box holds a digit: a dark glyph taller than a third of the box
            def tall_glyph(mask):
                lab_, _ = ndi.label(mask, structure=np.ones((3, 3)))
                return any(
                    (digit_min * h <= (t[0].stop - t[0].start) <= 0.95 * h) and (t[1].stop - t[1].start) >= 0.05 * w
                    for t in ndi.find_objects(lab_)
                )
            # black digits (max<130) or coloured ones (mean<130); the latter can merge with red cross lines
            has_digit = tall_glyph(inner.max(axis=2) < 130) or tall_glyph(dark_f)
            if not has_digit and not (fill_kind == "green"): continue
            if fill_kind == "white":
                if white_f.mean() < 0.40 or (dark_f.mean() + reddish.mean()) < 0.015: continue
                if reddish.mean() > 0.25: continue            # a red background, not a crossed box
                kind = "crossed" if _has_x(inner) else "plain"
            else:
                if greenish.mean() < 0.35: continue
                kind = "green"
            boxes.append(dict(kind=kind, x0=x0 - bt, y0=y0 - bt, x1=x1 + 1 + bt, y1=y1 + 1 + bt, b=bt + 1))
    return boxes

def inpaint(rgb, x0, y0, x1, y1, margin=6, iters=500):
    H, W, _ = rgb.shape
    X0, Y0, X1, Y1 = max(0, x0 - margin), max(0, y0 - margin), min(W, x1 + margin), min(H, y1 + margin)
    out = rgb.astype(float)
    mask = np.zeros((H, W), bool); mask[Y0:Y1, X0:X1] = True
    # ring just outside the mask, used for the boundary values and the noise level
    ring = ndi.binary_dilation(mask, iterations=4) & ~mask
    vals = out[ring]
    ring1 = ndi.binary_dilation(mask, iterations=3) & ~ndi.binary_dilation(mask, iterations=1)
    mean = out[ring1].mean(axis=0)
    lum = out[ring1].mean(axis=1)
    std = np.full(3, min(2.5, float(np.std(lum - ndi.uniform_filter1d(lum, 9)))))   # small, grey grain
    # initialise with the ring's local mean, then relax (Laplace) from the boundary
    reg = out[Y0 - 6 if Y0 >= 6 else 0:Y1 + 6, X0 - 6 if X0 >= 6 else 0:X1 + 6].copy()
    ry0 = Y0 - (Y0 - 6 if Y0 >= 6 else 0); rx0 = X0 - (X0 - 6 if X0 >= 6 else 0)
    m = np.zeros(reg.shape[:2], bool); m[ry0:ry0 + (Y1 - Y0), rx0:rx0 + (X1 - X0)] = True
    reg[m] = mean
    for _ in range(iters):
        p = np.pad(reg, ((1, 1), (1, 1), (0, 0)), mode="edge")
        avg = (p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4
        reg[m] = avg[m]
    # fine texture: noise of the same level as the surroundings, smoothly blended (kept low)
    g = np.random.default_rng(1).normal(0, 1, reg.shape[:2])[..., None]
    noise = g * std
    reg[m] += noise[m]
    y_a = Y0 - ry0; x_a = X0 - rx0
    out[y_a:y_a + reg.shape[0], x_a:x_a + reg.shape[1]][m] = reg[m]
    return np.clip(out, 0, 255).astype(np.uint8)

def glyph_mask(rgb, bx):
    x0, y0, x1, y1, b = bx["x0"], bx["y0"], bx["x1"], bx["y1"], bx["b"]
    inner = rgb[y0 + b:y1 - b, x0 + b:x1 - b].astype(float)
    lum = inner.mean(axis=2)
    fill = float(np.percentile(lum, 90))                       # 255 on white boxes, ~85 on green ones
    if bx["kind"] == "green":
        lum = inner.max(axis=2); fill = float(np.percentile(lum, 90))
    ink = np.clip((fill - lum) / max(fill, 1) / 0.75, 0, 1)    # digits are (nearly) black
    ys, xs = np.where(ink > 0.25)
    if len(ys) == 0: return None
    return ink[ys.min():ys.max() + 1, xs.min():xs.max() + 1]

PALETTES = {
    "plain": ((170, 250, 255), (20, 200, 245), (0, 120, 200), (0, 212, 255)),
    "green": ((190, 255, 200), (40, 205, 110), (10, 130, 70), (60, 235, 130)),
}

def pastille(rgb, bx, ink, ss=4):
    H, W, _ = rgb.shape
    cx = (bx["x0"] + bx["x1"]) / 2; cy = (bx["y0"] + bx["y1"]) / 2
    D = (bx["x1"] - bx["x0"] + bx["y1"] - bx["y0"]) / 2 * 1.02
    pad = D * 0.7
    S = int(D + 2 * pad)
    ox, oy = int(round(cx - S / 2)), int(round(cy - S / 2))
    c1, c2, c3, glow = PALETTES[bx["kind"]]
    n = S * ss
    yy, xx = np.mgrid[0:n, 0:n] / ss
    r = np.hypot(xx - S / 2, yy - S / 2)
    # body: radial gradient lit from the upper left
    gx, gy = S / 2 - D * 0.18, S / 2 - D * 0.22
    t = np.clip(np.hypot(xx - gx, yy - gy) / (D * 0.78), 0, 1)[..., None]
    c1, c2, c3 = (np.array(c, float) for c in (c1, c2, c3))
    body = np.where(t < 0.5, c1 + (c2 - c1) * (t / 0.5), c2 + (c3 - c2) * ((t - 0.5) / 0.5))
    disc = np.clip((D / 2 - r) * ss + 0.5, 0, 1)                    # anti-aliased disc
    ring = np.clip((r - (D / 2 - D * 0.085)) * ss + 0.5, 0, 1) * disc   # light rim
    rgba = np.zeros((n, n, 4), float)
    rgba[..., :3] = body * (1 - 0.92 * ring[..., None]) + 255 * 0.92 * ring[..., None]
    rgba[..., 3] = disc * 255
    layer = Image.fromarray(np.clip(rgba, 0, 255).astype(np.uint8), "RGBA")
    # digits (white, with a soft shadow)
    if ink is not None:
        gh, gw = ink.shape
        target_h = D * 0.5; sc = target_h / gh
        if gw * sc > D * 0.62: sc = D * 0.62 / gw
        tw, th = max(1, int(gw * sc * ss)), max(1, int(gh * sc * ss))
        m = Image.fromarray((ink * 255).astype(np.uint8)).resize((tw, th), Image.LANCZOS)
        px, py = int(n / 2 - tw / 2), int(n / 2 - th / 2)
        shadow = Image.new("RGBA", (n, n), (0, 0, 0, 0))
        shadow.paste((0, 30, 60, 120), (px + ss, py + ss), m)
        shadow = shadow.filter(ImageFilter.GaussianBlur(ss * 0.8))
        layer = Image.alpha_composite(layer, shadow)
        white = Image.new("RGBA", (n, n), (0, 0, 0, 0)); white.paste((255, 255, 255, 255), (px, py), m)
        layer = Image.alpha_composite(layer, white)
    layer = layer.resize((S, S), Image.LANCZOS)
    # halo + drop shadow underneath
    base = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    halo = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(halo).ellipse([S / 2 - D / 2 * 1.12, S / 2 - D / 2 * 1.12, S / 2 + D / 2 * 1.12, S / 2 + D / 2 * 1.12], fill=glow + (190,))
    halo = halo.filter(ImageFilter.GaussianBlur(D * 0.16))
    shad = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(shad).ellipse([S / 2 - D / 2, S / 2 - D / 2 + D * 0.07, S / 2 + D / 2, S / 2 + D / 2 + D * 0.07], fill=(0, 0, 0, 110))
    shad = shad.filter(ImageFilter.GaussianBlur(D * 0.07))
    base = Image.alpha_composite(base, halo); base = Image.alpha_composite(base, shad); base = Image.alpha_composite(base, layer)
    return base, ox, oy

# false positives that the detector cannot tell from boxes (table cells, letters, ...)
SKIP_KINDS = {9: {"plain"}, 22: {"plain", "crossed", "green"}, 58: {"plain"}, 67: {"plain"}, 71: {"plain"}, 75: {"plain", "crossed", "green"}, 14: {"plain"}}

# cards whose boxes hold very small digits (relative height of the tallest dark glyph)
DIGIT_MIN = {97: 0.1}

# individual false positives (holes of icons / gears), by top-left corner of the detected box
REJECT_AT = {50: [(309, 180), (443, 223)], 88: [(306, 179), (440, 222)], 13: [(656, 106)],
             96: [(192, 603), (353, 676), (319, 509)], 16: [(242, 731)], 31: [(120, 348)]}

def process(path, out_path, log=True):
    im = Image.open(path); mode = im.mode
    rgb = np.array(im.convert("RGB"))
    m = re.search(r"card(\d+)-", path)
    boxes = find_boxes(rgb, DIGIT_MIN.get(int(m.group(1)), 0.2) if m else 0.2)
    skip = SKIP_KINDS.get(int(m.group(1)), set()) if m else set()
    boxes = [b for b in boxes if b["kind"] not in skip]
    if m:
        rej = REJECT_AT.get(int(m.group(1)), [])
        boxes = [b for b in boxes if not any(abs(b["x0"] - x) < 6 and abs(b["y0"] - y) < 6 for x, y in rej)]
    if not boxes: return []
    glyphs = [glyph_mask(rgb, b) if b["kind"] != "crossed" else None for b in boxes]
    work = rgb
    for b in boxes:                                   # erase every box first
        work = inpaint(work, b["x0"], b["y0"], b["x1"], b["y1"])
    canvas = Image.fromarray(work).convert("RGBA")
    for b, g in zip(boxes, glyphs):
        if b["kind"] == "crossed": continue
        layer, ox, oy = pastille(rgb, b, g)
        canvas.alpha_composite(layer, (max(0, ox), max(0, oy)), (max(0, -ox), max(0, -oy)))
    res = canvas.convert("RGBA" if mode == "RGBA" else "RGB")
    res.save(out_path, optimize=True)
    return boxes

if __name__ == "__main__":
    # usage: restyle-card-images.py SRC_DIR [DST_DIR]   (DST defaults to SRC: in place)
    # Run it once on the ORIGINAL images (they are in git history): it is not meant to be re-applied.
    import os
    src = sys.argv[1]; dst = sys.argv[2] if len(sys.argv) > 2 else src
    os.makedirs(dst, exist_ok=True)
    for path in sorted(glob.glob(f"{src}/card*-front.png"), key=lambda p: int(re.search(r"card(\d+)-", p).group(1))):
        name = os.path.basename(path)
        boxes = process(path, f"{dst}/{name}")
        if boxes:
            print(name, ", ".join(f"{k}:{sum(1 for b in boxes if b['kind'] == k)}" for k in ("plain", "crossed", "green") if any(b["kind"] == k for b in boxes)))
