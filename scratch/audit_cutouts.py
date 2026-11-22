"""
RESKILLL — PHASE 1 & 2: COMPREHENSIVE CUTOUT QUALITY AUDIT
Analyzes every cutout PNG for alpha channel quality, background remnants,
halo artifacts, transparency coverage, and light-theme visibility.
"""
import os
import json
import numpy as np
from PIL import Image, ImageStat

ORIG_DIR = r"c:\Users\LENOVO\Desktop\Reskill\assests"
CUT_DIR  = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\cutouts"
LIGHT_BG = (244, 242, 236)   # --bg: #F4F2EC warm ivory
DARK_BG  = (12, 13, 16)      # --bg: #0C0D10 near-black

results = []

def sample_corners(arr, n=12):
    """Sample n×n pixels from each corner to detect background colour."""
    h, w = arr.shape[:2]
    n = min(n, h//4, w//4)
    patches = [
        arr[:n, :n],
        arr[:n, -n:],
        arr[-n:, :n],
        arr[-n:, -n:],
    ]
    return np.concatenate([p.reshape(-1, arr.shape[2]) for p in patches], axis=0)

def alpha_quality(img_rgba):
    """
    Returns a dict of quality metrics:
    - opaque_ratio : fraction of pixels that are fully opaque
    - transparent_ratio : fraction of pixels that are fully transparent
    - semi_ratio : fraction of pixels that are semi-transparent (good for edges)
    - border_opaque : fraction of border pixels that are opaque (bad if high)
    - coverage : bounding box of opaque content vs full image
    - corner_opaque : fraction of corner 12×12 blocks that are opaque (bad)
    - white_halo : estimate of white halo (semi-transparent pixels near white)
    """
    arr = np.array(img_rgba)
    alpha = arr[:, :, 3].astype(float) / 255.0
    rgb   = arr[:, :, :3].astype(float)

    total = alpha.size
    opaque_mask      = alpha > 0.95
    transparent_mask = alpha < 0.05
    semi_mask        = (alpha >= 0.05) & (alpha <= 0.95)

    opaque_ratio      = opaque_mask.sum() / total
    transparent_ratio = transparent_mask.sum() / total
    semi_ratio        = semi_mask.sum() / total

    # Border pixels (1 pixel thick frame around image)
    h, w = alpha.shape
    border_mask = np.zeros_like(opaque_mask)
    border_mask[0, :] = True;  border_mask[-1, :] = True
    border_mask[:, 0] = True;  border_mask[:, -1] = True
    border_opaque = (opaque_mask & border_mask).sum() / border_mask.sum()

    # Content bounding box vs image size
    if opaque_mask.any():
        rows = np.any(opaque_mask, axis=1)
        cols = np.any(opaque_mask, axis=0)
        rmin, rmax = np.where(rows)[0][[0, -1]]
        cmin, cmax = np.where(cols)[0][[0, -1]]
        coverage = ((rmax - rmin) * (cmax - cmin)) / total
    else:
        coverage = 0.0

    # Corner opacity
    corners = sample_corners(arr)
    corner_alpha = corners[:, 3].astype(float) / 255.0
    corner_opaque = (corner_alpha > 0.5).mean()

    # White halo detection: semi-transparent pixels that are very bright
    if semi_mask.any():
        semi_rgb = rgb[semi_mask]
        brightness = semi_rgb.mean(axis=1)
        white_halo = (brightness > 230).mean()
    else:
        white_halo = 0.0

    # Dark halo detection: semi-transparent pixels that are very dark
    if semi_mask.any():
        dark_halo = (brightness < 30).mean()  # noqa: F821 - reuse from above
    else:
        dark_halo = 0.0

    return {
        "opaque_ratio": round(float(opaque_ratio), 4),
        "transparent_ratio": round(float(transparent_ratio), 4),
        "semi_ratio": round(float(semi_ratio), 4),
        "border_opaque": round(float(border_opaque), 4),
        "coverage": round(float(coverage), 4),
        "corner_opaque": round(float(corner_opaque), 4),
        "white_halo": round(float(white_halo), 4),
        "dark_halo": round(float(dark_halo), 0),
    }

def classify(metrics, orig_has_alpha):
    """Classify cutout quality based on metrics."""
    issues = []
    category = "A"  # start optimistic

    # Corner opacity — background remnants
    if metrics["corner_opaque"] > 0.3:
        issues.append(f"Corner opacity {metrics['corner_opaque']:.0%} — background likely not removed")
        category = "B"

    # Too little transparency — image is basically opaque
    if metrics["transparent_ratio"] < 0.05 and metrics["coverage"] > 0.9:
        issues.append("Very little transparency — background may still be present")
        if category == "A":
            category = "B"

    # Border opacity — solid border frame still present
    if metrics["border_opaque"] > 0.1:
        issues.append(f"Border opacity {metrics['border_opaque']:.0%} — edges not transparent")
        if category == "A":
            category = "B"

    # White halo
    if metrics["white_halo"] > 0.3:
        issues.append(f"White halo detected ({metrics['white_halo']:.0%} of edge pixels)")
        if category == "A":
            category = "C"

    # Too much transparency — object was partially destroyed
    if metrics["opaque_ratio"] < 0.05:
        issues.append("Very little opaque content — object may have been over-erased")
        category = "D"

    # Good semi-transparency (indicates proper edge feathering)
    if metrics["semi_ratio"] < 0.002 and metrics["opaque_ratio"] > 0.1:
        issues.append("No semi-transparent edge pixels — edges are hard (jaggy)")

    return category, issues

def compute_light_contrast(img_rgba):
    """Estimate how visible the object is on the warm ivory light background."""
    arr = np.array(img_rgba)
    alpha = arr[:, :, 3] > 128  # opaque pixels only
    if not alpha.any():
        return 0.0
    obj_rgb = arr[:, :, :3][alpha].astype(float)
    # mean luminance of object
    obj_lum = 0.299 * obj_rgb[:, 0] + 0.587 * obj_rgb[:, 1] + 0.114 * obj_rgb[:, 2]
    obj_mean = obj_lum.mean()
    # luminance of ivory background
    bg_lum = 0.299 * LIGHT_BG[0] + 0.587 * LIGHT_BG[1] + 0.114 * LIGHT_BG[2]
    contrast = abs(obj_mean - bg_lum) / 255.0
    return round(float(contrast), 4)

def compute_dominant_color(img_rgba):
    """Get the dominant RGB of opaque pixels."""
    arr = np.array(img_rgba)
    alpha = arr[:, :, 3] > 128
    if not alpha.any():
        return (0, 0, 0)
    rgb = arr[:, :, :3][alpha]
    return tuple(np.median(rgb, axis=0).astype(int).tolist())

for fname in sorted(os.listdir(CUT_DIR)):
    if not fname.lower().endswith(".png"):
        continue

    cut_path  = os.path.join(CUT_DIR, fname)
    orig_path = os.path.join(ORIG_DIR, fname)

    orig_exists = os.path.exists(orig_path)

    # Load cutout
    try:
        img = Image.open(cut_path).convert("RGBA")
    except Exception as e:
        results.append({"name": fname, "error": str(e), "category": "F"})
        continue

    w, h = img.size
    file_size_kb = os.path.getsize(cut_path) // 1024
    orig_size_kb = os.path.getsize(orig_path) // 1024 if orig_exists else 0

    # Check if original has alpha
    orig_has_alpha = False
    if orig_exists:
        try:
            orig_img = Image.open(orig_path)
            orig_has_alpha = orig_img.mode in ("RGBA", "LA", "PA")
        except:
            pass

    metrics = alpha_quality(img)
    category, issues = classify(metrics, orig_has_alpha)
    light_contrast = compute_light_contrast(img)
    dominant_color = compute_dominant_color(img)

    # Light visibility check
    light_visible = light_contrast > 0.15
    if not light_visible and category == "A":
        issues.append(f"LOW LIGHT CONTRAST ({light_contrast:.2f}) — object may be invisible on ivory bg")
        category = "C"  # needs enhancement even if extraction was OK

    result = {
        "name": fname,
        "cutout_path": cut_path.replace("c:\\Users\\LENOVO\\Desktop\\Reskill\\", ""),
        "original_path": orig_path.replace("c:\\Users\\LENOVO\\Desktop\\Reskill\\", "") if orig_exists else None,
        "dimensions": f"{w}×{h}",
        "aspect_ratio": round(w / h, 3),
        "cutout_size_kb": file_size_kb,
        "original_size_kb": orig_size_kb,
        "original_has_alpha": orig_has_alpha,
        "alpha_metrics": metrics,
        "light_contrast": light_contrast,
        "dominant_color_rgb": dominant_color,
        "light_visible": light_visible,
        "category": category,
        "issues": issues,
        "needs_reprocessing": category in ("B", "C", "D"),
        "needs_light_enhancement": not light_visible or light_contrast < 0.25,
    }
    results.append(result)

# Summary
categories = {k: [r for r in results if r.get("category") == k] for k in "ABCDEF"}
print(f"\n{'='*60}")
print(f"RESKILLL CUTOUT QUALITY AUDIT — {len(results)} assets")
print(f"{'='*60}")
for cat, label in [("A","GOOD"), ("B","BACKGROUND NOT REMOVED"), ("C","PARTIAL/ENHANCEMENT NEEDED"), ("D","DAMAGED"), ("E","NO BG REMOVAL"), ("F","ERROR")]:
    items = categories[cat]
    if items:
        print(f"\n[CAT {cat} — {label}] ({len(items)} assets)")
        for r in items:
            print(f"  {'⚠' if r.get('needs_reprocessing') else '✓'} {r['name']}")
            if r.get("issues"):
                for iss in r["issues"]:
                    print(f"    → {iss}")
            print(f"    contrast={r.get('light_contrast','?'):.3f} opaque={r['alpha_metrics']['opaque_ratio']:.2%} corners={r['alpha_metrics']['corner_opaque']:.2%}")

print(f"\n{'='*60}")
needs_reprocess = [r for r in results if r.get("needs_reprocessing")]
needs_light     = [r for r in results if r.get("needs_light_enhancement")]
print(f"Needs reprocessing: {len(needs_reprocess)}")
print(f"Needs light enhancement: {len(needs_light)}")

# Save manifest
manifest_path = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\audit-report.json"
with open(manifest_path, "w", encoding="utf-8") as f:
    json.dump(results, f, indent=2)
print(f"\nManifest saved → {manifest_path}")
