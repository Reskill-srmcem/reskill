"""
Fix Futuristic Neon Orbital Assembly.png — it was over-erased.
Use original to re-extract with gentler threshold for the neon elements.
Neon orbitals: bright COLOURED rings on dark background.
Strategy: colour saturation + minimum brightness for neon colours.
"""

import os
import numpy as np
from PIL import Image
from scipy.ndimage import binary_fill_holes, binary_dilation, gaussian_filter
from collections import deque

ORIG_DIR = r"c:\Users\LENOVO\Desktop\Reskill\assests"
CUTOUT_DIR = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\cutouts"
SHADOW_DIR = r"c:\Users\LENOVO\Desktop\Reskill\public\assets\processed\shadows"

TARGET = "Futuristic Neon Orbital Assembly.png"

def corner_flood_fill(alpha_arr, seed_thresh=30, border_px=3):
    """Remove background bleed from borders using BFS from border opaque pixels."""
    h, w = alpha_arr.shape
    visited = np.zeros((h, w), dtype=bool)
    queue = deque()
    # Only seed from actual border (1px ring) with low alpha (semi-transparent BG)
    for x in range(w):
        for y in range(border_px):
            if y < h and 0 < alpha_arr[y, x] < 180:
                queue.append((y, x)); visited[y, x] = True
            if (h-1-y) >= 0 and 0 < alpha_arr[h-1-y, x] < 180:
                queue.append((h-1-y, x)); visited[h-1-y, x] = True
    for y in range(h):
        for x in range(border_px):
            if x < w and 0 < alpha_arr[y, x] < 180 and not visited[y, x]:
                queue.append((y, x)); visited[y, x] = True
            if (w-1-x) >= 0 and 0 < alpha_arr[y, w-1-x] < 180 and not visited[y, w-1-x]:
                queue.append((y, w-1-x)); visited[y, w-1-x] = True
    dirs = [(-1,0),(1,0),(0,-1),(0,1)]
    while queue:
        cy, cx = queue.popleft()
        alpha_arr[cy, cx] = 0
        for dy, dx in dirs:
            ny, nx = cy+dy, cx+dx
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and 0 < alpha_arr[ny, nx] < 180:
                visited[ny, nx] = True
                queue.append((ny, nx))
    return alpha_arr

orig_path = os.path.join(ORIG_DIR, TARGET)
out_path = os.path.join(CUTOUT_DIR, TARGET)
shd_path = os.path.join(SHADOW_DIR, TARGET)

print(f"Opening original: {orig_path}")
img = Image.open(orig_path).convert("RGBA")
arr = np.array(img, dtype=np.float32)
r, g, b = arr[:,:,0], arr[:,:,1], arr[:,:,2]

lum = 0.299*r + 0.587*g + 0.114*b
max_rgb = np.maximum.reduce([r, g, b])
min_rgb = np.minimum.reduce([r, g, b])
saturation = np.where(max_rgb > 1, (max_rgb - min_rgb) / max_rgb, 0.0)

# Neon assets: coloured, bright rings on pure black background
# Foreground = any pixel that is:
#   (a) bright (lum > 40), OR
#   (b) has colour saturation > 0.25 AND lum > 15
fg_mask = (lum > 40) | ((saturation > 0.25) & (lum > 15))

# Fill holes
fg_filled = binary_fill_holes(fg_mask)
fg_dilated = binary_dilation(fg_filled, iterations=2)

new_alpha = np.where(fg_dilated, 255.0, 0.0).astype(float)

# Feather
feathered = gaussian_filter(new_alpha, sigma=0.8)
feathered = feathered.clip(0, 255).astype(np.uint8)

# Remove corner/border bleed
feathered = corner_flood_fill(feathered.copy())

out_arr = np.zeros(arr.shape, dtype=np.uint8)
out_arr[:,:,:3] = arr[:,:,:3].clip(0,255).astype(np.uint8)
out_arr[:,:,3] = feathered

total = feathered.size
transparent_pct = (feathered == 0).sum() / total * 100
opaque_pct = (feathered > 128).sum() / total * 100
print(f"transparent={transparent_pct:.1f}%  opaque={opaque_pct:.1f}%")

Image.fromarray(out_arr, "RGBA").save(out_path, "PNG", optimize=True)
print(f"Saved cutout: {os.path.getsize(out_path)//1024}KB")

# Shadow
alpha_f = feathered.astype(float)
blurred = gaussian_filter(alpha_f, sigma=18)
if blurred.max() > 0:
    blurred = (blurred / blurred.max() * 160).clip(0,255).astype(np.uint8)
else:
    blurred = blurred.astype(np.uint8)
h, w = blurred.shape
shd_arr = np.zeros((h, w, 4), dtype=np.uint8)
shd_arr[:,:,3] = blurred
Image.fromarray(shd_arr, "RGBA").save(shd_path, "PNG", optimize=True)
print(f"Saved shadow: {os.path.getsize(shd_path)//1024}KB")
print("Done ✅")
