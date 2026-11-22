"""
RESKILLL — PHASE 3 REPAIR: Advanced background removal for warm-gradient backgrounds.
Uses colour channel analysis + gradient-aware segmentation.

For warm (tan/beige) backgrounds with cobalt/blue objects:
  - Blue channel ratio isolation: pixels where B > R*0.7 AND B > G*0.8 = likely cobalt FG
  - Luminance gradient detection for smooth background separation
  - Multi-pass flood fill with gradient model
  - Better alpha matting at edges

For dark backgrounds with neon objects:
  - Luminance threshold: pixels brighter than local bg estimate = FG
  - Already working OK from pass 1

For complex/varied backgrounds:
  - Dominant BG color model from corners + edges
  - Per-pixel probability score (Gaussian distance from BG model)
"""

import os
import json
import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import (
    distance_transform_edt, binary_dilation, binary_erosion,
    gaussian_filter, label as nd_label
)

ORIG_DIR = r"c:\Users\LENOVO\Desktop\Reskill\assests"
CUT_DIR  = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\cutouts"
SHD_DIR  = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\shadows"

# Load processing log
with open(r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\processing-log.json") as f:
    prev_log = {item["name"]: item for item in json.load(f)}

# Assets that are "partial" and need a better pass
PARTIAL = [name for name, info in prev_log.items() if "PARTIAL" in info.get("quality", "")]
print(f"Re-processing {len(PARTIAL)} partial assets with improved algorithm\n")

# ─── UTILITY: gather edge colour statistics ───────────────────────────────────
def edge_stats(arr, border=18):
    h, w = arr.shape[:2]
    b = min(border, h // 5, w // 5)
    regions = [arr[:b, :], arr[-b:, :], arr[:, :b], arr[:, -b:]]
    edge_px = np.concatenate([r.reshape(-1, arr.shape[2]) for r in regions], axis=0)
    rgb = edge_px[:, :3].astype(float)
    mean = rgb.mean(axis=0)
    cov  = np.cov(rgb.T) + np.eye(3) * 0.01  # regularize
    return mean, cov

def mahalanobis_sq(pixels_rgb, mean, inv_cov):
    """Vectorised squared Mahalanobis distance from bg model."""
    diff = pixels_rgb.astype(float) - mean
    return np.einsum("ni,ij,nj->n", diff, inv_cov, diff)

def bg_probability_map(arr, border=18, threshold_chi2=18):
    """
    Returns a float map [0,1] where 1=background, 0=foreground.
    Uses Mahalanobis distance from edge colour distribution.
    """
    h, w = arr.shape[:2]
    mean, cov = edge_stats(arr, border)
    inv_cov = np.linalg.inv(cov)

    rgb_flat = arr[:, :, :3].reshape(-1, 3)
    mah_sq = mahalanobis_sq(rgb_flat, mean, inv_cov).reshape(h, w)

    # Gaussian probability (chi-squared with 3 DOF)
    # Smooth the map so there aren't sharp transitions
    prob_bg = np.exp(-mah_sq / (2 * threshold_chi2))
    prob_bg = gaussian_filter(prob_bg, sigma=2.0)
    return np.clip(prob_bg, 0, 1)

# ─── CHANNEL ANALYSIS for warm-bg/cobalt-object images ───────────────────────
def cobalt_object_mask(arr):
    """
    For warm-tan backgrounds with cobalt/blue objects:
    FG pixels tend to have high Blue or high saturation or low luminance vs BG.
    Returns bool mask where True = likely foreground.
    """
    r = arr[:, :, 0].astype(float)
    g = arr[:, :, 1].astype(float)
    b = arr[:, :, 2].astype(float)

    # Luminance
    lum = 0.299 * r + 0.587 * g + 0.114 * b

    # Blue dominance (cobalt pixels have b >> r and b >> g relative)
    blue_dom = (b > r * 0.75) & (b > g * 0.75) & (b > 60)

    # Chroma (saturation proxy) — saturated pixels are FG, desaturated = BG
    max_ch = np.maximum(np.maximum(r, g), b)
    min_ch = np.minimum(np.minimum(r, g), b)
    chroma = (max_ch - min_ch) / (max_ch + 1e-5)

    # Dark objects against warm light BG
    edge_lum = np.percentile(lum, 85)  # estimate light background luminance
    dark_obj = lum < edge_lum * 0.65

    # High saturation
    high_sat = chroma > 0.25

    # Combine: cobalt blue OR dark objects OR high saturation
    fg_hint = blue_dom | dark_obj | high_sat
    return fg_hint

# ─── FLOOD FILL WITH GRADIENT BACKGROUND ─────────────────────────────────────
def adaptive_flood_fill(arr, bg_prob_map, fg_hint_mask, threshold=0.65):
    """
    Builds foreground mask by combining:
    - Mahalanobis BG probability (< threshold = likely FG)
    - FG hint from colour analysis
    - Flood fill from edges to handle enclosed background regions
    """
    h, w = arr.shape[:2]

    # Initial FG: pixels unlikely to be BG
    fg_initial = (bg_prob_map < threshold) | fg_hint_mask

    # Connect edge-adjacent BG pixels (flood fill BG from borders)
    is_potential_bg = bg_prob_map >= threshold * 0.6
    # Seed from border
    border_seed = np.zeros((h, w), dtype=bool)
    border_seed[0, :] = True; border_seed[-1, :] = True
    border_seed[:, 0] = True; border_seed[:, -1] = True

    # BFS flood fill for BG
    from collections import deque
    visited = np.zeros((h, w), dtype=bool)
    is_bg = np.zeros((h, w), dtype=bool)
    queue = deque()
    seeds = list(zip(*np.where(border_seed & is_potential_bg)))
    for s in seeds:
        if not visited[s]:
            visited[s] = True
            queue.append(s)

    while queue:
        y, x = queue.popleft()
        if is_potential_bg[y, x]:
            is_bg[y, x] = True
            for dy, dx in [(-1,0),(1,0),(0,-1),(0,1)]:
                ny, nx = y + dy, x + dx
                if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx]:
                    visited[ny, nx] = True
                    queue.append((ny, nx))

    # Final FG = not BG (even if BG prob was high, if it's FG-hinted, keep it)
    fg_final = (~is_bg) | (fg_hint_mask & ~border_seed)
    return fg_final

# ─── ALPHA MATTING ────────────────────────────────────────────────────────────
def feathered_alpha(fg_mask, feather=4):
    """Convert boolean FG mask to feathered alpha."""
    # Clean up small isolated fg blobs
    eroded = binary_erosion(fg_mask, iterations=1)
    dist   = distance_transform_edt(eroded)
    alpha  = np.clip(dist / feather, 0.0, 1.0)
    alpha  = gaussian_filter(alpha, sigma=feather * 0.4)
    return np.clip(alpha, 0, 1)

# ─── SHADOW ───────────────────────────────────────────────────────────────────
def create_shadow(result_arr, blur=22, opacity=0.42, offset_y=18):
    h, w = result_arr.shape[:2]
    alpha = result_arr[:, :, 3].astype(float) / 255.0
    shd_a = gaussian_filter(alpha, sigma=blur * 0.55)
    shd_a = np.clip(shd_a * opacity, 0, 1)

    canvas = np.zeros((h, w, 4), dtype=np.uint8)
    # Place shadow shifted down
    shift = min(offset_y, h // 8)
    canvas[shift:, :, 0] = 15
    canvas[shift:, :, 1] = 15
    canvas[shift:, :, 2] = 25
    canvas[shift:, :, 3] = (shd_a[:-shift if shift else h, :] * 255).clip(0, 255).astype(np.uint8)[:h-shift]
    return Image.fromarray(canvas, "RGBA")

# ─── PROCESS EACH PARTIAL ASSET ───────────────────────────────────────────────
results = []
for fname in sorted(PARTIAL):
    orig_path = os.path.join(ORIG_DIR, fname)
    out_path  = os.path.join(CUT_DIR,  fname)
    shd_path  = os.path.join(SHD_DIR,  fname)

    if not os.path.exists(orig_path):
        print(f"  [SKIP] {fname} — original missing"); continue

    try:
        orig = Image.open(orig_path).convert("RGBA")
        arr  = np.array(orig)
        h, w = arr.shape[:2]

        print(f"  [{fname[:48]}]")

        # 1. Background probability map (Mahalanobis distance from edge colours)
        bg_prob = bg_probability_map(arr, border=20, threshold_chi2=20)

        # 2. Colour-based FG hint
        fg_hint = cobalt_object_mask(arr)

        # 3. Adaptive flood fill
        fg_mask = adaptive_flood_fill(arr, bg_prob, fg_hint, threshold=0.60)

        # 4. Post-process: remove tiny isolated FG blobs
        labeled, num = nd_label(fg_mask)
        if num > 1:
            sizes = np.bincount(labeled.ravel())
            sizes[0] = 0
            main_label = sizes.argmax()
            # Keep main object + anything within 50px of main
            main_mask = labeled == main_label
            # Include other large components (> 2% of image)
            min_size = h * w * 0.02
            for lbl in range(1, num + 1):
                if sizes[lbl] >= min_size and lbl != main_label:
                    main_mask |= (labeled == lbl)
            fg_mask = main_mask

        # 5. Feathered alpha
        alpha = feathered_alpha(fg_mask, feather=4)
        alpha_u8 = (alpha * 255).astype(np.uint8)

        # 6. Apply alpha
        result = arr.copy()
        result[:, :, 3] = alpha_u8

        # 7. Quality metrics
        transparent_ratio = (alpha_u8 < 10).sum() / alpha_u8.size
        opaque_ratio      = (alpha_u8 > 128).sum() / alpha_u8.size
        orig_opaque = (arr[:, :, 3] > 128).sum()
        preserve    = opaque_ratio * alpha_u8.size / max(orig_opaque, 1)

        # Sanity check — if we over-erased, use a looser threshold
        if opaque_ratio < 0.03:
            print(f"    ⚠ OVER-ERASED — retrying with loose threshold")
            fg_mask = adaptive_flood_fill(arr, bg_prob, fg_hint, threshold=0.80)
            alpha   = feathered_alpha(fg_mask, feather=3)
            alpha_u8 = (alpha * 255).astype(np.uint8)
            result[:, :, 3] = alpha_u8
            transparent_ratio = (alpha_u8 < 10).sum() / alpha_u8.size
            opaque_ratio      = (alpha_u8 > 128).sum() / alpha_u8.size

        result_img = Image.fromarray(result, "RGBA")

        # 8. Save cutout
        result_img.save(out_path)
        file_size_kb = os.path.getsize(out_path) // 1024

        # 9. Save shadow
        shadow_img = create_shadow(result, blur=22, opacity=0.40, offset_y=16)
        shadow_img.save(shd_path)
        shd_size_kb = os.path.getsize(shd_path) // 1024

        # 10. Corner check
        n = min(15, h//4, w//4)
        corners_alpha = np.concatenate([
            alpha_u8[:n,:n].ravel(), alpha_u8[:n,-n:].ravel(),
            alpha_u8[-n:,:n].ravel(), alpha_u8[-n:,-n:].ravel()
        ])
        corner_opaque = (corners_alpha > 100).mean()
        status = "✅" if (transparent_ratio > 0.3 and corner_opaque < 0.2) else "⚠"
        print(f"    {status} transparent={transparent_ratio:.1%} opaque={opaque_ratio:.1%} corners={corner_opaque:.1%} {file_size_kb}KB")

        results.append({
            "name": fname, "status": "processed",
            "transparent_ratio": round(float(transparent_ratio), 4),
            "opaque_ratio": round(float(opaque_ratio), 4),
            "corner_opaque": round(float(corner_opaque), 4),
            "quality": status,
        })

    except Exception as e:
        import traceback
        print(f"  ❌ {fname}: {e}")
        traceback.print_exc()
        results.append({"name": fname, "status": "error", "error": str(e)})

# Summary
good  = [r for r in results if "✅" in r.get("quality","")]
part  = [r for r in results if "⚠"  in r.get("quality","")]
err   = [r for r in results if r.get("status") == "error"]
print(f"\n{'='*55}")
print(f"Phase 3 repair: {len(good)} ✅  {len(part)} ⚠  {len(err)} ❌  ({len(results)} total)")
