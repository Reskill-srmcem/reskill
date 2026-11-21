"""
Reskilll — 2.5D Asset Background Removal
Algorithmic approach using PIL for dark-background sculptural images.
"""
import os
import json
from pathlib import Path
from PIL import Image, ImageFilter
import struct

SRC_DIR = Path(r"C:\Users\LENOVO\Desktop\Reskill\assests")
OUT_DIR = Path(r"C:\Users\LENOVO\Desktop\Reskill\public\assets\processed\cutouts")
OUT_DIR.mkdir(parents=True, exist_ok=True)

def sample_corners(img_rgb, size=20):
    """Sample average color of image corners to detect background color."""
    w, h = img_rgb.size
    corners = [
        img_rgb.crop((0, 0, size, size)),
        img_rgb.crop((w-size, 0, w, size)),
        img_rgb.crop((0, h-size, size, h)),
        img_rgb.crop((w-size, h-size, w, h)),
    ]
    total_r = total_g = total_b = 0
    total_px = 0
    for c in corners:
        pixels = list(c.getdata())
        for p in pixels:
            total_r += p[0]; total_g += p[1]; total_b += p[2]
            total_px += 1
    return (total_r//total_px, total_g//total_px, total_b//total_px)

def remove_dark_background(img_path, out_path):
    """Remove dark background from a sculptural 3D object image."""
    img = Image.open(img_path).convert("RGBA")
    r_data, g_data, b_data, a_data = img.split()

    # Sample corners to understand background
    img_rgb = img.convert("RGB")
    corner_color = sample_corners(img_rgb)
    corner_brightness = sum(corner_color) / 3
    
    # For dark backgrounds (most of these assets): threshold at ~45
    # For medium backgrounds: ~80
    if corner_brightness < 50:
        threshold = 50
    elif corner_brightness < 100:
        threshold = max(60, int(corner_brightness * 0.8))
    else:
        threshold = max(80, int(corner_brightness * 0.75))

    pixels = list(img.getdata())
    new_pixels = []
    
    for px in pixels:
        r, g, b, a = px
        brightness = (r + g + b) / 3
        
        # Dark pixel detection — these are background
        is_dark = brightness < threshold
        
        # Also check for near-corner-color pixels (background color matching)
        cr, cg, cb = corner_color
        color_diff = abs(r-cr) + abs(g-cg) + abs(b-cb)
        is_bg_color = color_diff < 40 and brightness < (corner_brightness + 30)
        
        # Preserve colorful/bright pixels (the actual objects)
        # Sculptural objects are typically colorful or have high contrast
        saturation_proxy = max(r,g,b) - min(r,g,b)
        is_colorful = saturation_proxy > 30 and brightness > 30
        
        if is_dark and not is_colorful:
            # Background — fade to transparent
            # Soft edge: partial transparency based on how dark it is
            if brightness < threshold * 0.4:
                new_a = 0
            else:
                # Transition zone
                ratio = (brightness - threshold * 0.4) / (threshold * 0.6)
                new_a = int(ratio * 255)
            new_pixels.append((r, g, b, new_a))
        elif is_bg_color and not is_colorful:
            new_pixels.append((r, g, b, 0))
        else:
            new_pixels.append((r, g, b, a))
    
    result = Image.new("RGBA", img.size)
    result.putdata(new_pixels)
    
    # Apply a slight erosion to remove edge fringing
    # Blur the alpha channel slightly for smooth edges
    r2, g2, b2, a2 = result.split()
    a2_smooth = a2.filter(ImageFilter.GaussianBlur(radius=0.8))
    result = Image.merge("RGBA", (r2, g2, b2, a2_smooth))
    
    result.save(out_path, "PNG", optimize=True)
    return True

def process_all():
    png_files = list(SRC_DIR.glob("*.png"))
    inventory = []
    
    for img_path in sorted(png_files):
        out_path = OUT_DIR / img_path.name
        print(f"Processing: {img_path.name}")
        try:
            remove_dark_background(img_path, out_path)
            # Get file size
            size_kb = out_path.stat().st_size // 1024
            inventory.append({
                "filename": img_path.name,
                "original_path": f"/assests/{img_path.name}",
                "processed_path": f"/assets/processed/cutouts/{img_path.name}",
                "status": "success",
                "output_size_kb": size_kb,
                "notes": "Background removed via luminance threshold + color sampling"
            })
            print(f"  ✓ Done ({size_kb}KB)")
        except Exception as e:
            inventory.append({
                "filename": img_path.name,
                "original_path": f"/assests/{img_path.name}",
                "processed_path": None,
                "status": "failed",
                "notes": str(e)
            })
            print(f"  ✗ FAILED: {e}")
    
    # Write inventory
    inv_path = Path(r"C:\Users\LENOVO\Desktop\Reskill\public\assets\processed\asset-map.json")
    inv_path.parent.mkdir(parents=True, exist_ok=True)
    with open(inv_path, "w") as f:
        json.dump(inventory, f, indent=2)
    
    success = sum(1 for i in inventory if i["status"] == "success")
    print(f"\n✓ Processed {success}/{len(png_files)} images")
    print(f"✓ Inventory: {inv_path}")

if __name__ == "__main__":
    process_all()
