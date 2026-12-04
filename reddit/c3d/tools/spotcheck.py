"""numeric spot check of stills: mean luma, % near-black (<12), % blown (>250) per frame. usage: spotcheck.py DIR"""
import sys, os
import numpy as np
from PIL import Image
bad = 0
for f in sorted(x for x in os.listdir(sys.argv[1]) if x.endswith(".png")):
    a = np.asarray(Image.open(os.path.join(sys.argv[1], f)).convert("L"), dtype=np.float32)
    m, blk, hi, sd = a.mean(), (a < 12).mean() * 100, (a > 250).mean() * 100, a.std()
    flag = "BLACK" if m < 15 or blk > 60 else "BLOWN" if hi > 20 else "FLAT" if sd < 8 else "ok"
    bad += flag != "ok"
    print(f"{f} mean {m:5.1f} std {sd:5.1f} black {blk:4.1f}% blown {hi:4.1f}% {flag}")
print("flags", bad)
