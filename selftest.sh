#!/bin/sh
# Renders 3 frames of the Aflaj reference film and compares them with ref_stills/ (expect mean abs diff ≈ 0.0; < 1.0 is fine across GPUs/fonts).
set -e; ROOT=$(cd "$(dirname "$0")" && pwd); F=$ROOT/films/aflaj-short
cd "$F" && "$ROOT/.venv/bin/python" assemble.py times.json index.html
cd "$ROOT/engine" && node core/render/still.mjs "$F" --size 1080x1920 --out /tmp/aflaj_selftest 0.35 40.05 64.05
"$ROOT/.venv/bin/python" - <<P
from PIL import Image; import numpy as np
for t in ['0.35','40.05','64.05']:
    a=np.asarray(Image.open(f'/tmp/aflaj_selftest/t_{t}.jpg')).astype(int); b=np.asarray(Image.open(f'$ROOT/ref_stills/t_{t}.jpg')).astype(int)
    print(t, 'mean abs diff', round(float(np.abs(a-b).mean()),3))
P
