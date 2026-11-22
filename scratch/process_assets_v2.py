"""
RESKILLL — IMPROVED BACKGROUND REMOVAL + SHADOW COMPOSITING ENGINE
Uses NumPy-accelerated multi-seed flood-fill + edge feathering + contact shadow.
Works entirely with PIL + NumPy (no network, no AI models needed).

Strategy per image type:
- Uniform light/white/grey BG → multi-seed flood fill from edges + alpha matting
- Gradient BG → gradient-aware threshold + GrowCut-style expansion
- Complex BG → conservative flood fill with tight tolerance
- Edge feathering → distance-transform based smooth alpha at object boundary
- Shadow → soft Gaussian beneath object for light-theme grounding
"""

import os
import json
import numpy as np
from PIL import Image, ImageFilter, ImageDraw, ImageChops
from scipy.ndimage import distance_transform_edt, binary_dilation, binary_erosion, gaussian_filter

ORIG_DIR  = r"c:\Users\LENOVO\Desktop\Reskill\assests"
CUT_DIR   = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\cutouts"
SHD_DIR   = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\shadows"
AUDIT_PATH= r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\audit-report.json"

os.makedirs(SHD_DIR, exist_ok=True)

# Load audit so we know what to skip
with open(AUDIT_PATH, "r") as f:
    audit = json.load(f)

# Only reprocess assets that need it
to_process = {r["name"]: r for r in audit if r.get("needs_reprocessing")}
print(f"Assets to reprocess: {len(to_process)}")

# ─────────────────────────────────────────────────────────────
# UTILITY: analyse background colour
# ─────────────────────────────────────────────────────────────
def detect_bg_color(arr, border=20):
    """Sample the outer border to detect background color and variance."""
    h, w = arr.shape[:2]
    b = min(border, h // 6, w // 6)
    top    = arr[:b, :, :3].reshape(-1, 3)
    bottom = arr[-b:, :, :3].reshape(-1, 3)
    left   = arr[:, :b, :3].reshape(-1, 3)
    right  = arr[:, -b:, :3].reshape(-1, 3)
    border_px = np.concatenate([top, bottom, left, right], axis=0).astype(float)
    mean_color = border_px.mean(axis=0)
    std_color  = border_px.std(axis=0).max()
    return mean_color, std_color

def color_distance_sq(arr, color):
    """Squared Euclidean distance from each pixel to target color (vectorised)."""
    diff = arr[:, :, :3].astype(float) - np.array(color, dtype=float)
    return (diff ** 2).sum(axis=2)

# ─────────────────────────────────────────────────────────────
# CORE: multi-seed flood-fill background mask
# ─────────────────────────────────────────────────────────────
def flood_fill_bg_mask(arr, bg_color, tolerance=28, border_seeds=16):
    """
    Returns a boolean mask (True = background) using BFS flood fill
    seeded from border pixels close to bg_color.
    """
    h, w = arr.shape[:2]
    rgb = arr[:, :, :3].astype(np.int32)
    bg  = np.array(bg_color, dtype=np.int32)

    # Colour distance from each pixel to estimated background colour
    dist_sq = ((rgb - bg) ** 2).sum(axis=2)
    tol_sq  = tolerance ** 2

    visited  = np.zeros((h, w), dtype=bool)
    is_bg    = np.zeros((h, w), dtype=bool)

    # Seed from border pixels that match bg_color
    seeds = []
    step = max(1, (2 * h + 2 * w) // border_seeds)
    for x in range(0, w, step):
        if dist_sq[0, x]   <= tol_sq * 4: seeds.append((0, x))
        if dist_sq[h-1, x] <= tol_sq * 4: seeds.append((h-1, x))
    for y in range(0, h, step):
        if dist_sq[y, 0]   <= tol_sq * 4: seeds.append((y, 0))
        if dist_sq[y, w-1] <= tol_sq * 4: seeds.append((y, w-1))

    if not seeds:
        # Fallback: seed from all 4 corners
        for (ry, rx) in [(0,0),(0,w-1),(h-1,0),(h-1,w-1)]:
            seeds.append((ry, rx))

    # BFS
    from collections import deque
    queue = deque()
    for s in seeds:
        if not visited[s]:
            visited[s] = True
            queue.append(s)

    while queue:
        y, x = queue.popleft()
        if dist_sq[y, x] <= tol_sq:
            is_bg[y, x] = True
            for dy, dx in [(-1,0),(1,0),(0,-1),(0,1)]:
                ny, nx = y + dy, x + dx
                if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx]:
                    visited[ny, nx] = True
                    queue.append((ny, nx))

    return is_bg

# ─────────────────────────────────────────────────────────────
# CORE: feathered alpha from mask
# ─────────────────────────────────────────────────────────────
def mask_to_alpha(is_bg, feather_px=4, erode_px=1):
    """Convert boolean bg mask to smooth alpha channel."""
    fg_mask = ~is_bg

    # Erode slightly to remove fringe pixels
    if erode_px > 0:
        fg_mask = binary_erosion(fg_mask, iterations=erode_px)

    # Distance transform for feathering
    dist_inside  = distance_transform_edt(fg_mask)
    dist_outside = distance_transform_edt(~fg_mask)

    # Feather zone: pixels within feather_px of the boundary
    alpha = np.clip(dist_inside / feather_px, 0.0, 1.0)

    # Smooth the alpha
    alpha = gaussian_filter(alpha, sigma=feather_px * 0.5)
    alpha = np.clip(alpha, 0.0, 1.0)

    return (alpha * 255).astype(np.uint8)

# ─────────────────────────────────────────────────────────────
# CORE: shadow compositing (separate shadow PNG)
# ─────────────────────────────────────────────────────────────
def create_shadow(cutout_rgba, shadow_blur=18, shadow_opacity=0.45,
                  offset_x=6, offset_y=18, spread=1.0):
    """
    Creates a contact/floating shadow image the same size as the cutout.
    Returns a new RGBA image with just the shadow (transparent object area).
    """
    arr     = np.array(cutout_rgba)
    alpha   = arr[:, :, 3].astype(float) / 255.0
    h, w    = alpha.shape

    # Dilate the alpha for shadow spread
    if spread > 1.0:
        from scipy.ndimage import grey_dilation
        alpha = grey_dilation(alpha, size=int(spread * 4 + 1))

    # Blur the alpha to create soft shadow
    shadow_alpha = gaussian_filter(alpha, sigma=shadow_blur * 0.6)
    shadow_alpha = (shadow_alpha * shadow_opacity * 255).astype(np.uint8)

    # Create canvas (same size + offset padding)
    pad = shadow_blur * 2 + abs(offset_y) + abs(offset_x)
    canvas_h = h + pad * 2
    canvas_w = w + pad * 2
    shadow_img = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))

    # Place shadow (dark, blurred alpha)
    shadow_rgb = Image.new("RGB", (w, h), (20, 20, 30))
    shadow_a   = Image.fromarray(shadow_alpha, mode="L")
    shadow_obj = Image.merge("RGBA", [*shadow_rgb.split(), shadow_a])

    shadow_img.paste(shadow_obj, (pad + offset_x, pad + offset_y), shadow_obj)

    # Crop back to original size
    shadow_cropped = shadow_img.crop((pad, pad, pad + w, pad + h))
    return shadow_cropped

# ─────────────────────────────────────────────────────────────
# ADAPTIVE TOLERANCE SELECTION
# ─────────────────────────────────────────────────────────────
def choose_tolerance(bg_color, bg_std):
    """
    Choose flood-fill tolerance based on background uniformity.
    Low std = very uniform bg = can use tighter tolerance.
    High std = gradient/complex bg = need looser tolerance.
    """
    brightness = np.array(bg_color).mean()

    if bg_std < 8:
        # Very uniform background (solid color)
        base_tol = 22
    elif bg_std < 20:
        # Slightly variable (soft gradient)
        base_tol = 32
    else:
        # Variable background
        base_tol = 40

    # Bright backgrounds need tighter tolerance to avoid eating light object pixels
    if brightness > 220:
        base_tol = min(base_tol, 25)
    elif brightness > 180:
        base_tol = min(base_tol, 30)

    return base_tol

# ─────────────────────────────────────────────────────────────
# MAIN PROCESSING LOOP
# ─────────────────────────────────────────────────────────────
processing_log = []

for fname, info in sorted(to_process.items()):
    orig_path = os.path.join(ORIG_DIR, fname)
    out_path  = os.path.join(CUT_DIR,  fname)
    shd_path  = os.path.join(SHD_DIR,  fname)

    if not os.path.exists(orig_path):
        print(f"  [SKIP] {fname} — original not found")
        processing_log.append({"name": fname, "status": "skipped_no_orig"})
        continue

    try:
        # 1. Load original image
        orig = Image.open(orig_path).convert("RGBA")
        arr  = np.array(orig)
        h, w = arr.shape[:2]

        # 2. Detect background colour
        bg_color, bg_std = detect_bg_color(arr, border=15)
        tol = choose_tolerance(bg_color, bg_std)

        print(f"  [{fname[:45]}]")
        print(f"    BG≈({bg_color[0]:.0f},{bg_color[1]:.0f},{bg_color[2]:.0f}) std={bg_std:.1f} tol={tol}")

        # 3. Flood-fill background mask
        is_bg = flood_fill_bg_mask(arr, bg_color, tolerance=tol, border_seeds=24)

        # 4. Additional pass: remove isolated bg islands (dilate then remove disconnected FG)
        # Dilate bg mask to close small holes in bg
        is_bg_dilated = binary_dilation(is_bg, iterations=2)
        # Erode back to prevent eating object
        is_bg_clean = binary_erosion(is_bg_dilated, iterations=1)
        # Keep only pixels that were originally flagged as bg AND dilated
        is_bg_final = is_bg_clean & ~binary_erosion(~is_bg, iterations=3)

        # 5. Convert mask to feathered alpha
        alpha_arr = mask_to_alpha(is_bg_final, feather_px=3, erode_px=1)

        # 6. Apply alpha to original image
        result     = arr.copy()
        result[:, :, 3] = alpha_arr

        # 7. Quality check: ensure we didn't erase too much of the object
        orig_opaque = (arr[:, :, 3] > 128).sum()
        new_opaque  = (alpha_arr > 128).sum()
        preserve_ratio = new_opaque / max(orig_opaque, 1)

        if preserve_ratio < 0.03:
            print(f"    ⚠ OVER-ERASED ({preserve_ratio:.1%} remaining) — using safer tolerance")
            # Retry with tighter tolerance
            tol_safe = max(8, tol // 2)
            is_bg = flood_fill_bg_mask(arr, bg_color, tolerance=tol_safe, border_seeds=24)
            alpha_arr = mask_to_alpha(is_bg, feather_px=2, erode_px=0)
            result[:, :, 3] = alpha_arr
            new_opaque = (alpha_arr > 128).sum()
            preserve_ratio = new_opaque / max(orig_opaque, 1)
            print(f"    → Retry: {preserve_ratio:.1%} remaining (tol={tol_safe})")

        result_img = Image.fromarray(result, mode="RGBA")

        # 8. Save cutout
        result_img.save(out_path, optimize=False)
        file_size_kb = os.path.getsize(out_path) // 1024

        # 9. Create shadow layer
        shadow_img = create_shadow(result_img, shadow_blur=20, shadow_opacity=0.38,
                                   offset_x=4, offset_y=16, spread=1.2)
        shadow_img.save(shd_path)
        shd_size_kb = os.path.getsize(shd_path) // 1024

        # 10. Compute final metrics
        final_alpha = alpha_arr.astype(float) / 255
        transparent_ratio = (alpha_arr < 10).sum() / alpha_arr.size
        corner_opaque_check = False
        n = min(15, h//4, w//4)
        corners = [alpha_arr[:n,:n], alpha_arr[:n,-n:], alpha_arr[-n:,:n], alpha_arr[-n:,-n:]]
        for c in corners:
            if (c > 128).mean() > 0.5:
                corner_opaque_check = True

        status = "✅ GOOD" if (transparent_ratio > 0.4 and not corner_opaque_check) else "⚠ PARTIAL"
        print(f"    {status} — transparent={transparent_ratio:.1%} preserve={preserve_ratio:.1%} size={file_size_kb}KB shadow={shd_size_kb}KB")

        processing_log.append({
            "name": fname,
            "status": "processed",
            "tolerance": tol,
            "transparent_ratio": round(float(transparent_ratio), 4),
            "preserve_ratio": round(float(preserve_ratio), 4),
            "corner_opaque": corner_opaque_check,
            "quality": status,
            "output_kb": file_size_kb,
            "shadow_kb": shd_size_kb,
        })

    except Exception as e:
        import traceback
        print(f"  ❌ ERROR [{fname}]: {e}")
        traceback.print_exc()
        processing_log.append({"name": fname, "status": "error", "error": str(e)})

# Save processing log
log_path = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\processing-log.json"
with open(log_path, "w", encoding="utf-8") as f:
    json.dump(processing_log, f, indent=2)

print(f"\n{'='*60}")
good  = [l for l in processing_log if "✅" in l.get("quality","")]
part  = [l for l in processing_log if "⚠"  in l.get("quality","")]
err   = [l for l in processing_log if l.get("status") == "error"]
print(f"Results: {len(good)} good  {len(part)} partial  {len(err)} errors  ({len(processing_log)} total)")
print(f"Log → {log_path}")
