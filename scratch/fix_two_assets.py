"""
Fix the two assets that had corner bleed-through:
  - Futuristic Chrome Cube Sculpture.png   (dark bg, corners=27.8%)
  - Futuristic Neon Orbital Assembly.png   (dark bg, corners=31.8%)

Strategy:
  - These are dark-background images (classified dark=True).
  - Use luminance threshold: dark pixels (R+G+B < threshold) → transparent.
  - Grow foreground mask (medium-brightness & coloured pixels = object).
  - Apply feathered alpha to edges.
  - Flood-fill from all 4 corners to clean corner remnants.
"""

import os
import numpy as np
from PIL import Image
from scipy.ndimage import binary_fill_holes, binary_dilation, gaussian_filter

CUTOUT_DIR = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\cutouts"
SHADOW_DIR = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\shadows"

TARGETS = [
    "Futuristic Chrome Cube Sculpture.png",
    "Futuristic Neon Orbital Assembly.png",
]

def flood_fill_bg(alpha_arr, border_px=5):
    """BFS from border pixels where alpha > 0 — force them transparent."""
    from collections import deque
    h, w = alpha_arr.shape
    visited = np.zeros((h, w), dtype=bool)
    queue = deque()
    # Seed from all border pixels that are currently opaque
    for x in range(w):
        for y in [0, 1, 2, 3, 4]:
            if y < h and alpha_arr[y, x] > 0:
                queue.append((y, x)); visited[y, x] = True
            if (h-1-y) >= 0 and alpha_arr[h-1-y, x] > 0:
                queue.append((h-1-y, x)); visited[h-1-y, x] = True
    for y in range(h):
        for x in [0, 1, 2, 3, 4]:
            if x < w and alpha_arr[y, x] > 0 and not visited[y, x]:
                queue.append((y, x)); visited[y, x] = True
            if (w-1-x) >= 0 and alpha_arr[y, w-1-x] > 0 and not visited[y, w-1-x]:
                queue.append((y, w-1-x)); visited[y, w-1-x] = True

    dirs = [(-1,0),(1,0),(0,-1),(0,1)]
    while queue:
        cy, cx = queue.popleft()
        alpha_arr[cy, cx] = 0
        for dy, dx in dirs:
            ny, nx = cy+dy, cx+dx
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and alpha_arr[ny, nx] > 0:
                visited[ny, nx] = True
                queue.append((ny, nx))
    return alpha_arr

def make_shadow(rgba_arr, out_path):
    """Create a soft contact shadow from the alpha channel."""
    alpha = rgba_arr[:, :, 3].astype(float)
    blurred = gaussian_filter(alpha, sigma=18)
    blurred = (blurred / blurred.max() * 160).clip(0, 255).astype(np.uint8)
    h, w = blurred.shape
    shadow_img = np.zeros((h, w, 4), dtype=np.uint8)
    shadow_img[:, :, 3] = blurred
    Image.fromarray(shadow_img, "RGBA").save(out_path, "PNG", optimize=True)
    print(f"  Shadow → {os.path.basename(out_path)} ({os.path.getsize(out_path)//1024}KB)")

def process_dark_bg(name):
    path = os.path.join(CUTOUT_DIR, name)
    if not os.path.exists(path):
        print(f"  ❌ Not found: {path}")
        return

    img = Image.open(path).convert("RGBA")
    arr = np.array(img, dtype=np.float32)
    r, g, b, a_orig = arr[:,:,0], arr[:,:,1], arr[:,:,2], arr[:,:,3]

    # Luminance of RGB
    lum = 0.299*r + 0.587*g + 0.114*b

    # Dark background mask: low luminance AND low saturation
    # For dark BG: lum < 35 → definitely background
    # For mid-dark: lum 35-70 — check saturation
    max_rgb = np.maximum.reduce([r, g, b])
    min_rgb = np.minimum.reduce([r, g, b])
    saturation = np.where(max_rgb > 0, (max_rgb - min_rgb) / max_rgb, 0.0)

    # Foreground: bright (lum > 70) OR highly saturated (sat > 0.3 AND lum > 25)
    fg_mask = (lum > 70) | ((saturation > 0.3) & (lum > 25))

    # Fill holes in foreground
    fg_filled = binary_fill_holes(fg_mask)

    # Dilate slightly to preserve edges
    fg_dilated = binary_dilation(fg_filled, iterations=3)

    # Build alpha from foreground mask
    new_alpha = np.where(fg_dilated, 255.0, 0.0)

    # Feather edges using gaussian
    feathered = gaussian_filter(new_alpha, sigma=1.2)
    feathered = feathered.clip(0, 255).astype(np.uint8)

    # Flood-fill corner bleed removal on the feathered alpha
    feathered = flood_fill_bg(feathered.copy())

    # Build output
    out_arr = np.zeros(arr.shape, dtype=np.uint8)
    out_arr[:,:,:3] = arr[:,:,:3].clip(0,255).astype(np.uint8)
    out_arr[:,:,3] = feathered

    # Metrics
    total = feathered.size
    transparent_pct = (feathered == 0).sum() / total * 100
    opaque_pct = (feathered > 128).sum() / total * 100

    out_img = Image.fromarray(out_arr, "RGBA")
    out_img.save(path, "PNG", optimize=True)
    size_kb = os.path.getsize(path) // 1024
    print(f"  ✅ {name}")
    print(f"     transparent={transparent_pct:.1f}%  opaque={opaque_pct:.1f}%  {size_kb}KB")

    # Make shadow
    shd_path = os.path.join(SHADOW_DIR, name)
    make_shadow(out_arr, shd_path)

print("=" * 60)
print("FIXING 2 problematic dark-bg assets")
print("=" * 60)
for t in TARGETS:
    print(f"\n[{t}]")
    process_dark_bg(t)

print("\nDone.")
