import sys, numpy as np, soundfile as sf
from scipy.ndimage import uniform_filter1d
a, sr = sf.read(sys.argv[1], always_2d=True); m = a.mean(1)
env = uniform_filter1d(np.abs(m), int(.02 * sr)); thr = max(env.max() * .02, 1e-3)
quiet = env < thr; keep = np.ones(len(m), bool); i = 0; MAXP = int(float(sys.argv[3]) * sr)
while i < len(m):
    if quiet[i]:
        j = i
        while j < len(m) and quiet[j]: j += 1
        if j - i > MAXP: keep[i + MAXP // 2: j - MAXP // 2] = False
        i = j
    else: i += 1
out = a[keep]; sf.write(sys.argv[2], out, sr); print(len(a) / sr, '->', len(out) / sr)
