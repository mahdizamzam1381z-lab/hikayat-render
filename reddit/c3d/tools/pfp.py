"""Brand stills (2026-12-24): Instagram profile picture for the AnimCode brand (انیم‌کد), composition Square3D (1080x1080).
The channel MASCOT (curly ginger hair, beard, round glasses, teal blazer) head-and-shoulders, holding a small clapperboard whose
slate shows "</>" (toon.ts Hold "clap"). 2 poses x 2 flat backgrounds = 4 one-shot variants, 8 frames each (frames 0-31 are
blink-free for the mascot's seed 71). Look = h06 bright toon (light toonDay, grade "pfp" = c6day without vignette), lens + bloom
off. Background: dress.bare hides every set; bareBg = LINEAR rgb solved through NEUTRAL tone map + grade so the output pixel is
exactly #FFC93C / #14213D (solver below). Square framing (round 2): visible height 1.36 m, centre y 1.32 m; hair top and slate
corners stay inside the inscribed circle (radius 0.68 m), so a circle crop keeps the whole subject.
Render on Actions only: mode=stills, story=pfp, comp=Square3D (stills.mjs PFP MODE also renders the circle-preview sheet).
Run from reddit/c3d: python3 tools/pfp.py"""
import json, math, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SETX, Z, FOV, VIS, YC = 1200.0, -1.0, 52.0, 1.36, 1.32  # london_street slot (hidden by bare), card at z -1
D = (VIS / 2) / math.tan(math.radians(FOV / 2))  # ~1.54 m: closer than 1.6 m -> 1440x2400 card canvas (sharpest tier)

# ---- background solver: final sRGB = grade_pfp(encode(neutral(x))) ----
KX = [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1]
GP = dict(ky=[0.02, 0.15, 0.33, 0.62, 0.86, 0.96, 1], sat=[1.12, 1.22, 1.18], tS=(0.012, -0.004), tM=(-0.006, 0.006), tH=(-0.01, 0.006))


def mono(ky):
    n = len(KX); h = [KX[k + 1] - KX[k] for k in range(n - 1)]; d = [(ky[k + 1] - ky[k]) / h[k] for k in range(n - 1)]; m = [0.0] * n
    m[0], m[-1] = d[0], d[-2]
    for k in range(1, n - 1):
        if d[k - 1] * d[k] <= 0: continue
        w1, w2 = 2 * h[k] + h[k - 1], h[k] + 2 * h[k - 1]; m[k] = (w1 + w2) / (w1 / d[k - 1] + w2 / d[k])
    return m


KM = mono(GP["ky"])


def curve(v):
    v = min(max(v, 0.0), 1.0)
    for i in range(6):
        if v < KX[i + 1] or i == 5:
            x0, x1, y0, y1, m0, m1 = KX[i], KX[i + 1], GP["ky"][i], GP["ky"][i + 1], KM[i], KM[i + 1]
            hh = x1 - x0; t = (v - x0) / hh; t2, t3 = t * t, t * t * t
            return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * hh * m0 + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * hh * m1


def tint(cb, cr): return [cr * 1.5748, cb * -0.18733 + cr * -0.46813, cb * 1.8556]
def sst(a, b, x): t = min(max((x - a) / (b - a), 0.0), 1.0); return t * t * (3 - 2 * t)
def enc(c): c = min(max(c, 0.0), 1.0); return c * 12.92 if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055
def dec(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def neutral(c):
    x = min(c); off = x - 6.25 * x * x if x < 0.08 else 0.04; c = [v - off for v in c]; pk = max(c)
    if pk < 0.76: return c
    d = 0.24; npk = 1 - d * d / (pk + d - 0.76); c = [v * npk / pk for v in c]; g = 1 - 1 / (0.15 * (pk - npk) + 1)
    return [v * (1 - g) + npk * g for v in c]


def out(x):
    c = [curve(enc(v)) for v in neutral(x)]; y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
    wS = 1 - sst(0, 0.55, y); wH = sst(0.45, 1, y); wM = 1 - wS - wH; s = GP["sat"][1] + (GP["sat"][0] - GP["sat"][1]) * wS + (GP["sat"][2] - GP["sat"][1]) * wH
    tS, tM, tH = tint(*GP["tS"]), tint(*GP["tM"]), tint(*GP["tH"])
    return [min(max(y + s * (c[i] - y) + wS * tS[i] + wM * tM[i] + wH * tH[i], 0.0), 1.0) for i in range(3)]


def solve(hexc):
    t = [int(hexc[i:i + 2], 16) / 255 for i in (1, 3, 5)]; x = [dec(v) for v in t]
    for _ in range(400):  # damped fixed-point / Newton-ish per channel on a monotone map
        o = out(x); e = [t[i] - o[i] for i in range(3)]
        if max(abs(v) for v in e) < 1e-5: break
        J = []
        for i in range(3):
            xp = list(x); xp[i] += 1e-4; J.append((out(xp)[i] - o[i]) / 1e-4)
        x = [max(0.0, x[i] + 0.8 * e[i] / max(J[i], 1e-3)) for i in range(3)]
    o = out(x); got = "#" + "".join(f"{round(v * 255):02X}" for v in o)
    assert got == hexc.upper(), (hexc, got, x)
    return [round(v, 5) for v in x]


BG = {"yellow": solve("#FFC93C"), "navy": solve("#14213D")}

# ---- poses (arm specs in head-heights from the shoulder, x outward; front = in front of the body) ----
# round 2 (after render 51580752507): a slate raised beside the face (old pose B) hides its "<" behind the head and cannot move
# further out without leaving the 600-unit card canvas, so both poses hold the slate under the chin; the free arm makes the pose.
ARM_CHEST = {"e": [0.24, 0.46], "h": [-0.34, 0.69], "front": True, "hold": "clap"}  # slate in front of the chest, top just under the chin
POSES = {
    "A": dict(x=0.0, expr="grin", look=0.0, tilt=0, armL="hip", armR=ARM_CHEST),   # hand on hip
    "B": dict(x=0.0, expr="grin", look=0.0, tilt=3, armL="wave", armR=ARM_CHEST),  # waving hello
}
# v2 (2026-12-24, owner: "make it look like me"): cast "me" (black curls, black stubble, no glasses) / "meBrown" (dark-brown curls),
# waving pose B only; label = <who>_<bg>
# v3 (fix round): raised hairline + visible brows, clear black stubble; render me_yellow only
VARIANTS = [("B", "yellow", "me")]
N = 8
shots, dof, pfp = [], [], {}
for i, (pose, bg, who) in enumerate(VARIANTS):
    a, b = i * N, (i + 1) * N
    P = POSES[pose]
    cam = {"p": [SETX, YC, round(Z + D, 4)], "l": [SETX, YC, Z], "fov": FOV}
    key = {"f": a, "x": P["x"], "z": Z, "expr": P["expr"], "facing": 0, "look": P["look"], "tilt": P["tilt"], "armL": P["armL"], "armR": P["armR"]}
    shots.append({"id": f"{who}_{bg}", "a": a, "b": b, "set": "london_street", "light": "toonDay", "grade": "pfp", "size": "CU",
                  "cams": [dict(cam, f=a), dict(cam, f=b)], "actors": [{"who": who, "keys": [key], "main": True, "blob": False}],
                  "dress": {"bare": True, "bareBg": BG[bg]}})
    dof += [{"f": a, "c": 0, "at": cam["l"]}, {"f": b - 1, "c": 0, "at": cam["l"]}]
    pfp[str(a + N // 2)] = f"{who}_{bg}"

FR = N * len(VARIANTS)
story = {"fps": 30, "frames": FR, "voice": "voice_h04_lawrence.wav", "legacyEnd": 0, "vertical": False, "shots": shots, "dof": dof,
         "dips": [], "kicks": [], "phrases": [], "env": [0] * FR, "whips": [], "post": {"lens": False, "bloom": False}}
json.dump(story, open(os.path.join(ROOT, "story", "pfp.json"), "w"), separators=(",", ":"))
# stills workflow: parts get frames[part::3]; PFP MODE renders everything in the part holding frames[0]
json.dump({"frames": [0, 1, 2], "labels": {}, "pfp": pfp}, open(os.path.join(ROOT, "story", "qa_frames_pfp.json"), "w"))
print("ok", "cam dist %.3f" % D, BG, pfp)
