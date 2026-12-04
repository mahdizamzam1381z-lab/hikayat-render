"""python3 tools/sheet.py <dir of fNNNNN.png> <out.jpg> [cols] [labels.json]  -- labelled contact sheet"""
import sys, os, json
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 6
lab = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else {}
fs = sorted(x for x in os.listdir(d) if x.endswith(".png"))
ims = [Image.open(os.path.join(d, x)).convert("RGB") for x in fs]
w, h = (480, 270) if not ims or ims[0].width >= ims[0].height else (270, 480)  # landscape or vertical (Short3D) stills
rows = (len(ims) + cols - 1) // cols
S = Image.new("RGB", (cols * w, rows * h), "black"); D = ImageDraw.Draw(S)
for i, (n, im) in enumerate(zip(fs, ims)):
    x, y = (i % cols) * w, (i // cols) * h
    S.paste(im.resize((w, h)), (x, y))
    t = n[1:-4].lstrip("0") or "0"; t = f"{t} {lab.get(t, '')}"
    D.rectangle([x, y, x + 8 * len(t) + 8, y + 18], fill="black"); D.text((x + 4, y + 3), t, fill="yellow")
S.save(out, quality=85)
