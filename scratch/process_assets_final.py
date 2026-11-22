"""
RESKILLL — FINAL BACKGROUND REMOVAL: HSV HUE-BASED SEGMENTATION
Correctly separates cobalt-blue sculptures from warm tan/gradient backgrounds.

For warm-bg images: hue discrimination (blue ≠ tan)
For dark-bg images: luminance threshold (already working from v2, skip)
For ambiguous images: conservative approach with fallback
"""

import os, json
import numpy as np
from PIL import Image
from scipy.ndimage import (
    distance_transform_edt, binary_dilation, binary_erosion,
    gaussian_filter, label as nd_label, binary_fill_holes
)
from collections import deque

ORIG_DIR = r"c:\Users\LENOVO\Desktop\Reskill\assests"
CUT_DIR  = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\cutouts"
SHD_DIR  = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\shadows"

os.makedirs(SHD_DIR, exist_ok=True)

# Assets that are ALREADY GOOD — skip reprocessing
ALREADY_GOOD = {
    "Futuristic Neon Cybersecurity Lock.png",
    "Glowing Blue Network Globe.png",
    "Neon Geometric Sci-Fi Sculpture.png",
    "Futuristic Chrome Shield Emblem.png",  # 47% transparent from v2
    "Glossy Orbital Blue Sphere Sculpture.png",  # 42% from v2
    "Neon Blue Maze with Green Pathways.png",  # 40% from v2
    "Neon Lime Network Lattice.png",  # 42% from v2
}

def rgb_to_hsv(arr):
    """Vectorised RGB→HSV. arr shape (H,W,3), values 0-255. Returns H 0-360, S 0-1, V 0-1."""
    r = arr[:,:,0].astype(float) / 255
    g = arr[:,:,1].astype(float) / 255
    b = arr[:,:,2].astype(float) / 255
    maxc = np.maximum(np.maximum(r, g), b)
    minc = np.minimum(np.minimum(r, g), b)
    v = maxc
    s = np.where(maxc == 0, 0.0, (maxc - minc) / (maxc + 1e-9))
    delta = maxc - minc + 1e-9
    h = np.zeros_like(r)
    # Red max
    mask = maxc == r
    h[mask] = 60 * (((g - b) / delta)[mask] % 6)
    # Green max
    mask = maxc == g
    h[mask] = 60 * (((b - r) / delta)[mask] + 2)
    # Blue max
    mask = maxc == b
    h[mask] = 60 * (((r - g) / delta)[mask] + 4)
    h = h % 360
    return h, s, v

def detect_bg_type(arr):
    """Detect background type from corners."""
    h_img, w_img = arr.shape[:2]
    n = min(20, h_img//5, w_img//5)
    corners = np.concatenate([
        arr[:n,:n,:3], arr[:n,-n:,:3],
        arr[-n:,:n,:3], arr[-n:,-n:,:3]
    ], axis=0).reshape(-1,3).astype(float)
    mean_rgb = corners.mean(axis=0)
    # Is it dark background?
    is_dark = mean_rgb.mean() < 80
    # Is it warm/tan?
    r, g, b = mean_rgb
    is_warm = (r > g) and (r > b) and (r > 150)
    # Is it blue-grey?
    is_bluegrey = (b > r - 20) and mean_rgb.mean() > 100 and mean_rgb.mean() < 200
    return mean_rgb, is_dark, is_warm, is_bluegrey

def fg_mask_warm_bg(arr):
    """
    For warm tan/beige backgrounds with cobalt/blue objects.
    Uses HSV hue isolation: blue hue pixels = foreground.
    """
    h_hsv, s_hsv, v_hsv = rgb_to_hsv(arr)
    r = arr[:,:,0].astype(float)
    g = arr[:,:,1].astype(float)
    b = arr[:,:,2].astype(float)

    # --- FOREGROUND INDICATORS ---
    # 1. Blue hue (cobalt: 180-275°)
    blue_hue = ((h_hsv >= 175) & (h_hsv <= 285)) & (s_hsv > 0.18)

    # 2. Very dark pixels (deep shadows, outlines) — luminance < 20%
    lum = 0.299*r + 0.587*g + 0.114*b
    very_dark = (lum < 50) & (s_hsv < 0.5)

    # 3. High-saturation non-tan pixels (orange accent objects, etc.)
    orange_hue = (h_hsv >= 15) & (h_hsv <= 50)
    high_sat_fg = (s_hsv > 0.55) & ~orange_hue  # orange is bg-like

    # 4. Chrome/silver — mid-grey with high value, NOT warm-tinted
    grey = (s_hsv < 0.12) & (v_hsv > 0.35) & (v_hsv < 0.85)
    # Chrome is neutral grey (r≈g≈b), not warm-tinted
    warmth = (r - b) / (np.maximum(r, 1))  # positive = warm
    chrome = grey & (warmth < 0.08)

    fg_color = blue_hue | very_dark | high_sat_fg | chrome

    # --- BACKGROUND INDICATORS ---
    # Warm tan hue (H: 15-55°) with low-ish saturation
    warm_tan = ((h_hsv >= 12) & (h_hsv <= 60)) & (s_hsv < 0.55) & (v_hsv > 0.55)
    # Very light areas (overexposed BG highlights)
    very_light = (v_hsv > 0.92) & (s_hsv < 0.12)

    # Combined FG guess
    fg_mask = fg_color & ~warm_tan & ~very_light

    return fg_mask

def fg_mask_dark_bg(arr):
    """
    For dark charcoal/black backgrounds with bright/neon objects.
    Simple luminance + saturation threshold.
    """
    h_hsv, s_hsv, v_hsv = rgb_to_hsv(arr)
    lum = 0.299*arr[:,:,0] + 0.587*arr[:,:,1] + 0.114*arr[:,:,2]
    # FG: brighter than very dark, OR highly saturated
    fg_lum = lum.astype(float) > 45
    fg_sat = s_hsv > 0.25
    return fg_lum | fg_sat

def fg_mask_bluegrey_bg(arr):
    """
    For blue-grey backgrounds (harder case).
    Looks for high-saturation objects + dark shadows.
    """
    h_hsv, s_hsv, v_hsv = rgb_to_hsv(arr)
    r = arr[:,:,0].astype(float)
    b = arr[:,:,2].astype(float)

    # High saturation foreground
    high_sat = s_hsv > 0.45
    # Very dark shadows
    lum = 0.299*r + 0.587*arr[:,:,1] + 0.114*b
    dark_shadow = lum.astype(float) < 40
    return high_sat | dark_shadow

def grow_fg_mask(fg_seed, arr, iterations_grow=8, iterations_erode=2):
    """
    Grow the foreground seed mask using region growing.
    Prevents growing into pixels that are too dissimilar to the seed boundary.
    """
    # Dilate the seed to find candidate expansion pixels
    grown = binary_dilation(fg_seed, iterations=iterations_grow)
    # Remove pixels that look like BG (very warm, very light)
    h_hsv, s_hsv, v_hsv = rgb_to_hsv(arr)
    warm_tan = ((h_hsv >= 12) & (h_hsv <= 60)) & (s_hsv < 0.45) & (v_hsv > 0.65)
    very_light = (v_hsv > 0.93) & (s_hsv < 0.1)
    grown = grown & ~warm_tan & ~very_light
    # Clean up with erosion to remove fringe
    if iterations_erode > 0:
        grown = binary_erosion(grown, iterations=iterations_erode)
    return grown

def flood_fill_bg_from_border(fg_initial, h_img, w_img):
    """
    BFS flood fill from the image borders to find connected background.
    Anything border-connected and NOT fg_initial = background.
    """
    not_fg = ~fg_initial
    visited = np.zeros((h_img, w_img), dtype=bool)
    is_bg   = np.zeros((h_img, w_img), dtype=bool)
    queue   = deque()

    # Seed all border pixels that are not foreground
    for x in range(w_img):
        if not fg_initial[0, x] and not visited[0, x]:
            visited[0, x] = True; queue.append((0, x))
        if not fg_initial[h_img-1, x] and not visited[h_img-1, x]:
            visited[h_img-1, x] = True; queue.append((h_img-1, x))
    for y in range(h_img):
        if not fg_initial[y, 0] and not visited[y, 0]:
            visited[y, 0] = True; queue.append((y, 0))
        if not fg_initial[y, w_img-1] and not visited[y, w_img-1]:
            visited[y, w_img-1] = True; queue.append((y, w_img-1))

    while queue:
        y, x = queue.popleft()
        if not_fg[y, x]:
            is_bg[y, x] = True
            for dy, dx in [(-1,0),(1,0),(0,-1),(0,1)]:
                ny, nx = y+dy, x+dx
                if 0<=ny<h_img and 0<=nx<w_img and not visited[ny,nx]:
                    visited[ny,nx] = True
                    queue.append((ny,nx))
    return is_bg

def feathered_alpha(fg_mask, feather=4):
    """Convert boolean FG mask to smooth feathered alpha."""
    eroded = binary_erosion(fg_mask, iterations=1)
    dist   = distance_transform_edt(eroded)
    alpha  = np.clip(dist / feather, 0.0, 1.0)
    return gaussian_filter(alpha, sigma=feather * 0.35)

def remove_largest_bg_component(fg_mask, h_img, w_img):
    """Keep only the largest connected foreground component (and large ones)."""
    labeled, num = nd_label(fg_mask)
    if num <= 1:
        return fg_mask
    sizes = np.bincount(labeled.ravel())
    sizes[0] = 0
    main_lbl  = sizes.argmax()
    min_size  = h_img * w_img * 0.015  # 1.5% of image
    result    = np.zeros_like(fg_mask)
    for lbl in range(1, num+1):
        if sizes[lbl] >= min_size:
            result |= (labeled == lbl)
    return result

def create_shadow(alpha_arr, blur=22, opacity=0.42, offset_y=16):
    """Create soft contact/floating shadow image (RGBA)."""
    h, w = alpha_arr.shape
    alpha_f = alpha_arr.astype(float) / 255.0
    shd_a   = gaussian_filter(alpha_f, sigma=blur * 0.55)
    shd_a   = np.clip(shd_a * opacity, 0, 1)
    canvas  = np.zeros((h, w, 4), dtype=np.uint8)
    shift   = min(offset_y, h // 8)
    effective_h = h - shift
    if effective_h > 0:
        canvas[shift:, :, :3] = [15, 15, 25]
        canvas[shift:, :, 3]  = (shd_a[:effective_h, :] * 255).clip(0,255).astype(np.uint8)
    return Image.fromarray(canvas, "RGBA")

# ─── PROCESS ALL ASSETS ──────────────────────────────────────────────────────
all_names = sorted(os.listdir(ORIG_DIR))
all_names = [n for n in all_names if n.lower().endswith(".png")]

results = []
for fname in all_names:
    if fname in ALREADY_GOOD:
        print(f"  [SKIP ✅] {fname}")
        results.append({"name": fname, "status": "already_good"})
        continue

    orig_path = os.path.join(ORIG_DIR, fname)
    out_path  = os.path.join(CUT_DIR,  fname)
    shd_path  = os.path.join(SHD_DIR,  fname)

    try:
        orig = Image.open(orig_path).convert("RGBA")
        arr  = np.array(orig)
        h_img, w_img = arr.shape[:2]

        mean_rgb, is_dark, is_warm, is_bluegrey = detect_bg_type(arr)
        print(f"  [{fname[:48]}]  dark={is_dark} warm={is_warm} bluegrey={is_bluegrey}")

        # 1. Generate initial FG seed based on background type
        if is_dark:
            fg_seed = fg_mask_dark_bg(arr)
        elif is_warm:
            fg_seed = fg_mask_warm_bg(arr)
        elif is_bluegrey:
            fg_seed = fg_mask_bluegrey_bg(arr)
        else:
            # Generic: try warm approach as default
            fg_seed = fg_mask_warm_bg(arr)

        fg_ratio = fg_seed.sum() / fg_seed.size
        print(f"    seed={fg_ratio:.1%}", end="")

        # 2. If seed is too sparse, loosen criteria
        if fg_ratio < 0.03:
            # Very sparse — try dark approach as fallback
            fg_seed = fg_mask_dark_bg(arr)
            fg_ratio = fg_seed.sum() / fg_seed.size
            print(f" → fallback={fg_ratio:.1%}", end="")

        # 3. Grow FG region
        fg_grown = grow_fg_mask(fg_seed, arr, iterations_grow=6, iterations_erode=1)
        fg_grown = binary_fill_holes(fg_grown)  # fill internal holes

        # 4. Flood-fill BG from border to separate connected bg
        is_bg_connected = flood_fill_bg_from_border(fg_grown, h_img, w_img)
        fg_final = ~is_bg_connected

        # 5. Keep only significant components
        fg_final = remove_largest_bg_component(fg_final, h_img, w_img)
        fg_final = binary_fill_holes(fg_final)

        # 6. Final coverage check
        final_ratio = fg_final.sum() / fg_final.size
        print(f" → final={final_ratio:.1%}")

        # Safety: if we're eating > 95% of the image as FG, something went wrong
        if final_ratio > 0.95:
            print(f"    ⚠ Too much FG ({final_ratio:.1%}) — tightening to seed only")
            fg_final = fg_seed
            fg_final = binary_fill_holes(fg_final)
            fg_final = remove_largest_bg_component(fg_final, h_img, w_img)

        # 7. Feathered alpha
        alpha_f   = feathered_alpha(fg_final, feather=4)
        alpha_u8  = (np.clip(alpha_f, 0, 1) * 255).astype(np.uint8)

        # 8. Apply alpha to original
        result = arr.copy()
        result[:, :, 3] = alpha_u8
        result_img = Image.fromarray(result, "RGBA")

        # 9. Quality metrics
        transp_ratio  = (alpha_u8 < 10).sum() / alpha_u8.size
        opaque_ratio  = (alpha_u8 > 128).sum() / alpha_u8.size
        n = min(15, h_img//4, w_img//4)
        corner_alphas = np.concatenate([
            alpha_u8[:n,:n].ravel(), alpha_u8[:n,-n:].ravel(),
            alpha_u8[-n:,:n].ravel(), alpha_u8[-n:,-n:].ravel()
        ])
        corner_opaque = (corner_alphas > 100).mean()

        # 10. Save cutout
        result_img.save(out_path)
        file_kb = os.path.getsize(out_path) // 1024

        # 11. Save shadow
        shadow_img = create_shadow(alpha_u8, blur=22, opacity=0.42, offset_y=16)
        shadow_img.save(shd_path)
        shd_kb = os.path.getsize(shd_path) // 1024

        ok = transp_ratio > 0.25 and corner_opaque < 0.25
        status = "✅" if ok else "⚠"
        print(f"    {status} transparent={transp_ratio:.1%} opaque={opaque_ratio:.1%} corners={corner_opaque:.1%} {file_kb}KB shd={shd_kb}KB")

        results.append({
            "name": fname, "status": "processed",
            "transparent_ratio": round(float(transp_ratio), 4),
            "opaque_ratio": round(float(opaque_ratio), 4),
            "corner_opaque": round(float(corner_opaque), 4),
            "quality": status,
            "output_kb": file_kb,
            "shadow_kb": shd_kb,
        })

    except Exception as e:
        import traceback; traceback.print_exc()
        print(f"  ❌ {fname}: {e}")
        results.append({"name": fname, "status": "error", "error": str(e)})

# Summary
good  = sum(1 for r in results if "✅" in r.get("quality","") or r.get("status")=="already_good")
part  = sum(1 for r in results if "⚠"  in r.get("quality",""))
err   = sum(1 for r in results if r.get("status")=="error")
print(f"\n{'='*55}")
print(f"FINAL: {good} ✅  {part} ⚠  {err} ❌  ({len(results)} total)")

with open(r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\processing-final.json","w") as f:
    json.dump(results, f, indent=2)
print("Saved → processing-final.json")
