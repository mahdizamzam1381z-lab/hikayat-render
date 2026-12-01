#!/usr/bin/env python3
"""NabeehTV-style thumbnail: clean video frame + 2 short lines (white, then yellow), Tajawal ExtraBold, thick black outline, 1280x720.
usage: python3 scripts/thumbnail.py frame.jpg out.jpg "السطر الأبيض" "السطر الأصفر" [--side right|left]
Needs Pillow with libraqm (Arabic shaping). Text sits on one side so the host's face stays clear."""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
src, out, l1, l2 = sys.argv[1:5]
side = sys.argv[sys.argv.index('--side') + 1] if '--side' in sys.argv else 'right'
FONT = __file__.rsplit('/', 2)[0] + '/fonts/Tajawal-ExtraBold.ttf'
im = Image.open(src).convert('RGB').resize((1280, 720), Image.LANCZOS)
im = ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.18)).enhance(1.08)
d = ImageDraw.Draw(im)
def fit(t, maxw, size):
    while size > 40:
        f = ImageFont.truetype(FONT, size); b = d.textbbox((0, 0), t, font=f, direction='rtl', language='ar')
        if b[2] - b[0] <= maxw: return f, b
        size -= 4
    return f, b
y = 70
for t, col in ((l1, (255, 255, 255)), (l2, (255, 214, 0))):
    f, b = fit(t, 640, 128); w = b[2] - b[0]
    x = (1280 - 40 - w - b[0]) if side == 'right' else (40 - b[0])
    d.text((x, y - b[1]), t, font=f, fill=col, stroke_width=11, stroke_fill=(0, 0, 0), direction='rtl', language='ar')
    y += (b[3] - b[1]) + 34
im.save(out, quality=92); print('thumbnail', out)
