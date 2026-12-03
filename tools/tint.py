"""Apply the ISC house tints to a photo.

Usage:
    python3 tint.py input.jpg output.jpg plum
    python3 tint.py input.jpg output.jpg orange

Needs Pillow (pip install pillow).
"""
import sys
from PIL import Image, ImageOps, ImageEnhance

TINTS = {
    # shadows, midtones, highlights
    "plum": ("#2A0818", "#8B3C6E", "#FBE8F0"),   # house tint, most photos
    "orange": ("#3A1206", "#E0733F", "#FFF0E6"),  # accent tint, use sparingly
}

def tint(src, dst, name="plum", amount=0.55, contrast=1.06, max_px=1400):
    im = Image.open(src).convert("RGB")
    im.thumbnail((max_px, max_px))
    dark, mid, light = TINTS[name]
    duo = ImageOps.colorize(ImageOps.grayscale(im), black=dark, mid=mid, white=light)
    out = ImageEnhance.Contrast(Image.blend(im, duo, amount)).enhance(contrast)
    out.save(dst, quality=82, optimize=True)

if __name__ == "__main__":
    tint(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "plum")
