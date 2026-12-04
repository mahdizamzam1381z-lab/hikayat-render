#!/usr/bin/env python3
"""Story 3 "The Lock Screen" YouTube thumbnails (1280x720 JPG, A/B).
Same style/script as make_story2_thumb.py. Art = real frames of
reddit/episodes/ep01/out/c3d/story3_c3d_sfx.mp4 (library characters only, story3.json shots):
  f166 (5.53 s, shot s1 ECU) = husband's lock screen on the nightstand, 6:00, notification
       from "Brooke": "So... I'm guessing you still haven't told her about us?"
  f215 (7.17 s, shot s2 CU)  = Megan (Nora library model) "hurt" face: worried brows, wavy mouth,
       his phone in her hand, husband asleep behind her
Both crops stay above the burned-in captions (source y < 930).
Text kept above y~670 and left of x~1190 so YouTube's duration badge (bottom-right) never covers it.
Run: python3 make_story3_thumb.py   (re-extracts frames with ffmpeg if missing)
"""
import os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

P = "/workspace/projects/d2ba7820-2a3c-4077-a31c-21538e8110b5"
VID = f"{P}/reddit/episodes/ep01/out/c3d/story3_c3d_sfx.mp4"
OUT = f"{P}/reddit/branding"
TMP = f"{P}/work/thumb3"
FONT = f"{OUT}/fonts/Anton-Regular.ttf"
W, H = 1280, 720
CAR_DX, CAR_DY = -244, -420   # lock-screen frame offset (scale 1.25)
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
    # background: the lock screen. f166: clock + Brooke notification ~x720-1166, y334-613; captions >= y940
    src = frame(166).crop((0, 0, 1920, 930))
    sc = 1.25
    car = src.resize((int(1920 * sc), int(930 * sc)), Image.LANCZOS)
    car = ImageEnhance.Contrast(car).enhance(1.12)
    car = ImageEnhance.Color(car).enhance(1.15)
    canvas = Image.new("RGBA", (W, H), (10, 12, 40, 255))
    canvas.paste(car, (CAR_DX, CAR_DY))   # 930*sc+CAR_DY = 742 > 720, caption row never on canvas
    # dark gradient on the left so the face panel and text pop
    grad = Image.new("L", (W, H))
    gd = ImageDraw.Draw(grad)
    for x in range(W):
        gd.line([(x, 0), (x, H)], fill=int(max(0, 170 - x * 0.22)))
    canvas.alpha_composite(Image.merge("RGBA", (*[Image.new("L", (W, H), 0)] * 3, grad)))

    # face panel (left, slanted edge)
    face = frame(215).crop((290, 10, 1230, 930))          # head + hurt face + his phone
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
    # ring the Brooke notification card (source ~x720-1166, y492-612 -> canvas ~x656-1213, y195-345)
    hx0, hx1 = 720 * 1.25 + CAR_DX, 1166 * 1.25 + CAR_DX
    hy0, hy1 = 492 * 1.25 + CAR_DY, 612 * 1.25 + CAR_DY
    red_ring(c, (hx0 - 62, hy0 - 38, min(hx1 + 55, W - 14), hy1 + 34))
    tx, max_w = 890, 600
    s1 = fit_size(line1, max_w, 104)
    s2 = fit_size(line2, max_w, 150)
    stroke_text(c, (tx, 540), line1, s1, col1, stroke=12, anchor="ms")
    stroke_text(c, (tx, 668), line2, s2, col2, stroke=14, anchor="ms")
    out = c.convert("RGB")
    p = f"{OUT}/story3_thumb_{name}.jpg"
    out.save(p, "JPEG", quality=90, optimize=True)
    out.resize((320, 180), Image.LANCZOS).save(f"{TMP}/{name}_320.png")
    print(p, os.path.getsize(p) // 1024, "KB")

if __name__ == "__main__":
    build("A", "6 AM. HIS PHONE.", "MY BEST FRIEND")      # when + who sent it, outcome withheld
    build("B", "6 MONTHS PREGNANT", "THEN THIS TEXT")      # stakes + points at the ring, outcome withheld
