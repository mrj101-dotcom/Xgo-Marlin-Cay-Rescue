#!/usr/bin/env python3
"""Generate original Marlin Cay Rescue store art with PIL — no copied assets.
Draws the same code-drawn style as the game: sand island, turquoise sea,
red/white lighthouse, palm, gold shells. Outputs:
  resources/icon-512.png (512x512 Play icon), icon-192.png,
  resources/feature-graphic-1024x500.png, resources/splash-1080x1920.png
"""
import math, os
from PIL import Image, ImageDraw, ImageFont

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "android-wrapper", "resources")
os.makedirs(OUT, exist_ok=True)
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
SEA = (63, 167, 196); SEA2 = (37, 96, 126); SAND = (232, 210, 138)
NAVY = (46, 134, 171); GOLD = (255, 183, 3); RED = (255, 107, 53)

def font(sz):
    return ImageFont.truetype(FONT, sz)

def waves(d, w, h, n=5):
    for i in range(n):
        y = 30 + i * (h // n)
        for x in range(0, w, 8):
            yy = y + int(6 * math.sin(x / 40 + i))
            d.ellipse([x, yy, x + 26, yy + 5], fill=(255, 255, 255, 70))

def lighthouse(d, cx, base_y, h):
    w = int(h * 0.30)
    d.polygon([(cx - w // 2, base_y), (cx + w // 2, base_y),
               (cx + w // 4, base_y - h), (cx - w // 4, base_y - h)], fill=(232, 226, 208))
    d.rectangle([cx - w // 2, base_y - int(h * 0.55), cx + w // 2, base_y - int(h * 0.38)], fill=RED)
    d.rectangle([cx - w // 2, base_y - int(h * 0.18), cx + w // 2, base_y], fill=RED)
    d.polygon([(cx - w // 4 - 4, base_y - h), (cx + w // 4 + 4, base_y - h),
               (cx, base_y - h - int(h * 0.28))], fill=RED)
    d.ellipse([cx - w // 4, base_y - h - int(h * 0.12), cx + w // 4, base_y - h + int(h * 0.12)],
              fill=(255, 233, 168))
    # light beams
    d.polygon([(cx, base_y - h), (cx - w * 3, base_y - h - 30), (cx - w * 3, base_y - h + 30)],
              fill=(255, 233, 168, 90))
    d.polygon([(cx, base_y - h), (cx + w * 3, base_y - h - 30), (cx + w * 3, base_y - h + 30)],
              fill=(255, 233, 168, 90))

def palm(d, x, y, s):
    d.line([x, y, x + 4, y - int(52 * s)], fill=(122, 74, 33), width=max(3, int(7 * s)))
    for k in range(5):
        a = -math.pi / 2 + (k - 2) * 0.5
        ex, ey = x + 4 + math.cos(a) * 34 * s, y - int(52 * s) + math.sin(a) * 16 * s
        d.ellipse([ex - 20 * s, ey - 7 * s, ex + 20 * s, ey + 7 * s], fill=(62, 142, 79))

def shell(d, x, y, s):
    d.pieslice([x - 12 * s, y - 12 * s, x + 12 * s, y + 12 * s], 180, 360, fill=GOLD)
    d.line([x - 12 * s, y, x + 12 * s, y], fill=(201, 143, 27), width=2)

def icon(size, path):
    img = Image.new("RGB", (size, size), SEA)
    d = ImageDraw.Draw(img, "RGBA")
    waves(d, size, size, 5)
    # sand island
    d.ellipse([size * 0.08, size * 0.30, size * 0.92, size * 0.98], fill=SAND)
    d.ellipse([size * 0.14, size * 0.36, size * 0.86, size * 0.92], fill=(240, 222, 160))
    lighthouse(d, int(size * 0.56), int(size * 0.86), int(size * 0.44))
    palm(d, int(size * 0.24), int(size * 0.80), size / 512)
    shell(d, int(size * 0.80), int(size * 0.82), size / 512 * 1.1)
    # ranger dot (Tilly)
    d.ellipse([size * 0.36, size * 0.68, size * 0.44, size * 0.76], fill=NAVY)
    d.ellipse([size * 0.385, size * 0.645, size * 0.415, size * 0.685], fill=(242, 200, 155))
    img.save(path)
    print("wrote", path, img.size)

def feature(path):
    W, H = 1024, 500
    img = Image.new("RGB", (W, H), SEA)
    d = ImageDraw.Draw(img, "RGBA")
    waves(d, W, H, 6)
    d.ellipse([-80, 180, 620, 620], fill=SAND)
    lighthouse(d, 300, 470, 220)
    palm(d, 120, 430, 1.4)
    shell(d, 520, 430, 1.4)
    d.ellipse([430, 380, 470, 420], fill=NAVY)
    d.text((560, 110), "MARLIN CAY", font=font(64), fill=(255, 233, 168))
    d.text((560, 190), "RESCUE", font=font(64), fill=(255, 255, 255))
    d.text((564, 290), "Collect. Rescue.", font=font(32), fill=(223, 242, 248))
    d.text((564, 335), "Light the beacon.", font=font(32), fill=(223, 242, 248))
    img.save(path)
    print("wrote", path, img.size)

def splash(path):
    W, H = 1080, 1920
    img = Image.new("RGB", (W, H), (11, 46, 61))
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([140, 700, 940, 1500], fill=SAND)
    lighthouse(d, 540, 1380, 420)
    palm(d, 300, 1320, 2.2)
    shell(d, 800, 1330, 2.0)
    d.text((540, 300), "MARLIN CAY", font=font(92), fill=(255, 233, 168), anchor="ma")
    d.text((540, 420), "RESCUE", font=font(92), fill=(255, 255, 255), anchor="ma")
    d.text((540, 1560), "An original island rescue game", font=font(38), fill=(191, 227, 238), anchor="ma")
    img.save(path)
    print("wrote", path, img.size)

icon(512, os.path.join(OUT, "icon-512.png"))
icon(192, os.path.join(OUT, "icon-192.png"))
feature(os.path.join(OUT, "feature-graphic-1024x500.png"))
splash(os.path.join(OUT, "splash-1080x1920.png"))
