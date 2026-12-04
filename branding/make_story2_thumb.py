#!/usr/bin/env python3
"""Story 2 "The Driveway" YouTube thumbnails (1280x720 JPG, A/B).
Art = real frames of reddit/episodes/ep01/out/c3d/story2_c3d.mp4 (library characters only):
  f188 (6.27 s) = the car at the end of the driveway, two silhouettes kissing in the lit window
  f240 (8.00 s) = Claire (Nora library model) shock face, glasses, open mouth, holding the dish
Both crops stay above the burned-in captions (y < 940).
Note: text kept above y~670 and left of x~1190 so YouTube's duration badge (bottom-right) never covers it.
Run: python3 make_story2_thumb.py   (re-extracts frames with ffmpeg if missing)
"""
import os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

P = "/workspace/projects/d2ba7820-2a3c-4077-a31c-21538e8110b5"
VID = f"{P}/reddit/episodes/ep01/out/c3d/story2_c3d.mp4"
OUT = f"{P}/reddit/branding"
TMP = f"{P}/work/thumb2"
FONT = f"{OUT}/fonts/Anton-Regular.ttf"
W, H = 1280, 720
CAR_DX, CAR_DY = 124, -60
os.makedirs(TMP, exist_ok=True)

def frame(n):
    p = f"{TMP}/f{n}.png"
    if not os.path.exists(p):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{n/30:.4f}", "-i", VID,
                        "-frames:v", "1", p], check=True)
    return Image.open(p).convert("RGB")

def stroke_text(img, xy, text, size, fill, stroke=14, anchor="la", shadow=True):
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(FONT, size)
    if shadow:
        sh = Image.new("RGBA", img.size, (0, 0, 0, 0))
        ImageDraw.Draw(sh).text((xy[0] + 8, xy[1] + 10), text, font=f, fill=(0, 0, 0, 200),
                                stroke_width=stroke, stroke_fill=(0, 0, 0, 200), anchor=anchor)
        img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6)))
    d.text(xy, text, font=f, fill=fill, stroke_width=stroke, stroke_fill=(0, 0, 0), anchor=anchor)
    return d.textbbox(xy, text, font=f, stroke_width=stroke, anchor=anchor)

def fit_size(text, max_w, start, stroke=14):
    s = start
    while s > 40:
        f = ImageFont.truetype(FONT, s)
        b = f.getbbox(text, stroke_width=stroke)
        if b[2] - b[0] <= max_w:
            return s
        s -= 4
    return s

def base():
    # background: the car + silhouettes, punched up
    # f214: two silhouettes centred ~x960,y380-720 in the lit car window; captions start ~y940
    src = frame(214)
    sc = 0.85
    car = src.resize((int(1920 * sc), int(1080 * sc)), Image.LANCZOS)
    car = ImageEnhance.Contrast(car).enhance(1.12)
    car = ImageEnhance.Color(car).enhance(1.15)
    canvas = Image.new("RGBA", (W, H), (10, 12, 40, 255))
    canvas.paste(car, (CAR_DX, CAR_DY))   # caption row (y>=940*sc+CAR_DY) lands off-canvas
    # dark gradient on the left so the face panel and text pop
    grad = Image.new("L", (W, H))
    gd = ImageDraw.Draw(grad)
    for x in range(W):
        gd.line([(x, 0), (x, H)], fill=int(max(0, 170 - x * 0.22)))
    canvas.alpha_composite(Image.merge("RGBA", (*[Image.new("L", (W, H), 0)] * 3, grad)))

    # face panel (left, slanted edge)
    face = frame(240).crop((250, 10, 1190, 930))          # head + glasses + O-mouth + dish
    fh = H + 40
    face = face.resize((int(face.width * fh / face.height), fh), Image.LANCZOS)
    face = ImageEnhance.Contrast(face).enhance(1.1)
    face = ImageEnhance.Brightness(face).enhance(1.08)
    pw = 580
    mask = Image.new("L", (pw, H), 0)
    ImageDraw.Draw(mask).polygon([(0, 0), (pw, 0), (pw - 150, H), (0, H)], fill=255)
    fx = (face.width - pw) // 2 - 20
    panel = face.crop((fx, 0, fx + pw, H))
    # white + red divider stripe
    stripe = Image.new("L", (pw + 24, H), 0)
    ImageDraw.Draw(stripe).polygon([(0, 0), (pw + 24, 0), (pw - 126, H), (0, H)], fill=255)
    canvas.paste((255, 255, 255, 255), (0, 0), stripe)
    stripe2 = Image.new("L", (pw + 12, H), 0)
    ImageDraw.Draw(stripe2).polygon([(0, 0), (pw + 12, 0), (pw - 138, H), (0, H)], fill=255)
    canvas.paste((220, 20, 30, 255), (0, 0), stripe2)
    canvas.paste(panel, (0, 0), mask)
    return canvas

def red_ring(canvas, box, width=12):
    # hand-drawn-ish ellipse around the kissing silhouettes (one accent only)
    ring = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ring)
    d.ellipse(box, outline=(0, 0, 0, 255), width=width + 8)
    d.ellipse(box, outline=(235, 25, 35, 255), width=width)
    canvas.alpha_composite(ring)

def build(name, line1, line2, col1=(255, 255, 255), col2=(255, 214, 0)):
    c = base()
    # silhouettes sit in the window at roughly x 760-1110, y 210-420 of the bg crop
    hx0, hx1 = 780 * 0.85 + CAR_DX, 1140 * 0.85 + CAR_DX
    hy0, hy1 = 380 * 0.85 + CAR_DY, 600 * 0.85 + CAR_DY
    red_ring(c, (hx0 - 45, hy0 - 40, hx1 + 45, hy1 + 5))
    tx, max_w = 890, 600
    s1 = fit_size(line1, max_w, 104)
    s2 = fit_size(line2, max_w, 150)
    stroke_text(c, (tx, 540), line1, s1, col1, stroke=12, anchor="ms")
    stroke_text(c, (tx, 668), line2, s2, col2, stroke=14, anchor="ms")
    out = c.convert("RGB")
    p = f"{OUT}/story2_thumb_{name}.jpg"
    out.save(p, "JPEG", quality=90, optimize=True)
    out.resize((320, 180), Image.LANCZOS).save(f"{TMP}/{name}_320.png")
    print(p, os.path.getsize(p) // 1024, "KB")

if __name__ == "__main__":
    build("A", "MY HUSBAND &", "MY BEST FRIEND")      # who (relationship), outcome withheld
    build("B", "AT THE END OF", "MY DRIVEWAY")         # where (setting), outcome withheld
