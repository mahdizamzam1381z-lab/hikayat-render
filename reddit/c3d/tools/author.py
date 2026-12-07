"""Reusable authoring library for cartoon-3d Reddit stories.

A story file (e.g. story1.py) uses these helpers to write story/<name>.json, which the engine (src/c3d/generic.ts)
plays. Everything per-story lives in the story file; this module holds the presets:
  - word timing from timeline.json (reactions keyed 2 f before their word, inside the 0-3 f rule)
  - camera framing presets (ECU/CU/MCU/MED/WIDE) and moves (push, pull, truck, arc, creep, rise)
  - head-bbox framing QA by pinhole projection (same maths as three.js PerspectiveCamera), no render needed
  - lip-sync envelope from the voice wav, caption phrases (4 words max, break on punctuation, "(pause ...)" dropped)
"""
import json, math, re, wave, struct
import numpy as np

FPS = 30
SET_X = {"party": 0, "kitchen": 60, "night": 120, "car": 180, "apt": 240, "bakery": 300, "driveway": 360, "bedroom": 420, "cabin": 480, "field": 540, "coast": 600,
         # WWI pack (h04_lawrence, src/c3d/sets_ww1.ts): two names may share one set (light/dress differ)
         "trench_night": 660, "trench_day": 660, "no_mans_land": 720, "dugout": 780, "tunnel": 840, "interrogation": 900, "room": 960,
         "haystack_night": 1020, "french_road": 1080, "somme_road": 1080, "paris_cafe": 1140, "london_street": 1200, "news_office": 1260, "asylum": 1320,
         # WWII pack (h05_pilecki, src/c3d/sets_ww2.ts)
         "camp": 1380, "camp_night": 1380, "barracks": 1440, "warsaw": 1500, "warsaw_ruins": 1500, "warsaw_night": 1500, "cellar": 1560,
         "bakery_in": 1620, "forest": 1680, "forest_dawn": 1680, "safehouse": 1740, "prison": 1800, "court": 1860,
         # h06 carrots pack (src/c3d/sets_c6.ts)
         "sky": 1920, "cockpit": 1980, "kitchen40": 2040, "kitchen_now": 2040, "street40": 2100, "street40_night": 2100, "cave": 2160, "farm": 2220, "airfield": 2280, "spyroom": 2340}
HEAD = {"stand": 1.44, "sit": 0.86, "kid": 1.07}
KIDS = {"baby", "nb0", "nb1", "boy40", "girl40", "kidc", "kidnow"}  # build "kid" cast keys (h06: framing QA used adult head heights for them)
LEAD = 2  # reactions land 2 f before their word


class Words:
    def __init__(self, timeline_path):
        t = json.load(open(timeline_path))
        self.shots = []
        self.lines = []
        for s in t["shots"]:
            ws = []
            for l in s["lines"]:
                lw = [(w[0], round(w[1] * FPS), round(w[2] * FPS)) for w in l["words"] if not w[0].startswith("(")]
                self.lines.append({"spk": l["spk"], "words": lw})
                ws += lw
            self.shots.append(ws)

    def at(self, shot, word, n=0, lead=LEAD):
        """frame where `word` (n-th match, prefix match ignoring punctuation) of script shot `shot` starts, minus lead"""
        key = re.sub(r"[^\w']", "", word.lower())
        hits = [w for w in self.shots[shot] if re.sub(r"[^\w']", "", w[0].lower()).startswith(key)]
        if len(hits) <= n:
            raise KeyError(f"shot {shot}: '{word}' #{n} not found in {[w[0] for w in self.shots[shot]]}")
        return hits[n][1] - lead

    def end(self, shot, word, n=0):
        key = re.sub(r"[^\w']", "", word.lower())
        hits = [w for w in self.shots[shot] if re.sub(r"[^\w']", "", w[0].lower()).startswith(key)]
        return hits[n][2]

    def talk(self, spk):
        """[a, b] frame windows of every line spoken by `spk` (on-screen lip sync)"""
        return [[l["words"][0][1], l["words"][-1][2]] for l in self.lines if l["spk"] == spk and l["words"]]

    def phrases(self):
        out, cur = [], []
        for l in self.lines:
            for w in l["words"]:
                cur.append([w[0], w[1], w[2]])
                if len(cur) == 4 or re.search(r"[.?!,…]$|\.\.\.$", w[0]):
                    out.append({"w": cur}); cur = []
            if cur:
                out.append({"w": cur}); cur = []
        return out


def envelope(wav_path, frames):
    w = wave.open(wav_path)
    sr, n, ch, sw = w.getframerate(), w.getnframes(), w.getnchannels(), w.getsampwidth()
    raw = w.readframes(n)
    a = np.frombuffer(raw, dtype=np.int16 if sw == 2 else np.int32).astype(np.float32)
    if ch > 1:
        a = a.reshape(-1, ch).mean(1)
    if not np.any(a):
        return [0.0] * frames  # silent track (no-voice Shorts)
    hop = sr / FPS
    a = np.concatenate([a, np.zeros(max(0, int(frames * hop) + 1 - len(a)), np.float32)])  # story may run past the end of the voice
    rms = np.array([np.sqrt(np.mean(a[int(i * hop):int((i + 1) * hop)] ** 2) + 1e-9) for i in range(frames)])
    ref = np.percentile(rms[rms > np.percentile(rms, 40)], 90)
    e = np.clip((rms / ref - 0.08) / 0.92, 0, 1)
    return [round(float(x), 3) for x in e]


# ---------------- cameras ----------------
SIZE = {"ECU": (0.36, 0.42), "CU": (0.95, 0.38), "MCU": (1.15, 0.31), "MED": (1.75, 0.27), "MW": (2.5, 0.28), "WIDE": (3.6, 0.32)}
FOV = {"ECU": 26, "CU": 28, "MCU": 32, "MED": 34, "MW": 38, "WIDE": 40}

# ---- vertical mode (Short3D 1080x1920, SHORTS_GUIDE.md section 5) ----
# Call vertical() once at the top of a Short's story file. Then frame() uses a 9:16 frame: SIZE height grows so the
# horizontal coverage is right for a phone (narrower horizontal FOV), heads sit in the upper-middle third (frac ~0.36 of
# the height from the top), WIDE becomes MW, and qa_framing() checks 1080x1920 with the Shorts safe zone (no face in the
# bottom 20 % or the right 15 %, none in the caption band 58-74 %).
VERT = False
OUT_W, OUT_H = 1920, 1080
VSIZE = {"ECU": (0.9, 0.40), "CU": (2.15, 0.36), "MCU": (2.7, 0.35), "MED": (3.6, 0.34), "MW": (4.6, 0.34)}
V_DX = -0.05  # vertical: subject a little left of centre, away from the Shorts UI on the right
VFOV = {"ECU": 30, "CU": 34, "MCU": 36, "MED": 38, "MW": 40}
V_SWAP = {"WIDE": "MW"}
CAP_BAND = (0.58, 0.74)


def vertical(on=True):
    """switch the authoring presets to Short3D (1080x1920) or back to Cake3D (1920x1080)"""
    global VERT, OUT_W, OUT_H
    VERT = bool(on)
    OUT_W, OUT_H = (1080, 1920) if VERT else (1920, 1080)


def vsize(size):
    """the size actually used: WIDE becomes MW in vertical mode"""
    return V_SWAP.get(size, size) if VERT else size


def frame(heads, size, yaw=0.0, fov=None, lift=None, dx=0.0, H=None, frac=None, pitch_up=0.0):
    """camera {p,l,fov} framing world head centres `heads` [(x,y,z)] at shot size `size`.
    yaw: degrees around the subject (0 = from +z); dx: horizontal screen offset of the subject in frame widths."""
    size = vsize(size)
    asp = OUT_W / OUT_H  # frame width / height (16:9 or 9:16)
    fov = fov or (VFOV if VERT else FOV)[size]
    h0, fr = (VSIZE if VERT else SIZE)[size]
    H = H or h0
    frac = frac if frac is not None else fr
    xs = [h[0] for h in heads]; zs = [h[2] for h in heads]
    c = np.array([np.mean(xs), max(h[1] for h in heads), np.mean(zs)])
    span = max(xs) - min(xs) if len(heads) > 1 else 0
    if span:
        H = max(H, (span + (0.7 if VERT else 1.0)) / asp)
    d = H / (2 * math.tan(math.radians(fov / 2)))
    look_y = c[1] - (0.5 - frac) * H
    lift = lift if lift is not None else {"ECU": 0.0, "CU": 0.03, "MCU": 0.06, "MED": 0.1, "MW": 0.3, "WIDE": 0.55}[size]
    if VERT:
        lift *= 0.6  # flatter angle in the tall frame (less floor)
    yr = math.radians(yaw)
    fwd = np.array([-math.sin(yr), 0, -math.cos(yr)])
    right = np.array([math.cos(yr), 0, -math.sin(yr)])
    if VERT:
        dx += V_DX
    look = np.array([c[0], look_y, c[2]]) - right * dx * H * asp
    p = look - fwd * d + np.array([0, lift, 0])
    return {"p": [round(float(v), 4) for v in p], "l": [round(float(v), 4) for v in look], "fov": fov}


def move(k, kind="creep", amt=1.0):
    """end camera from start camera k: push/pull (dolly along view), truckL/R, arc (yaw around look), rise, creep"""
    p, l = np.array(k["p"]), np.array(k["l"])
    v = l - p; d = np.linalg.norm(v); f = v / d
    r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r)
    fov = k["fov"]
    if kind == "push":
        p = p + f * d * 0.12 * amt
    elif kind == "pull":
        p = p - f * d * 0.14 * amt
    elif kind == "creep":
        p = p + f * d * 0.035 * amt
    elif kind in ("truckL", "truckR"):
        s = -1 if kind == "truckL" else 1
        p = p + r * 0.25 * amt * s; l = l + r * 0.25 * amt * s
    elif kind == "arc":
        a = math.radians(8 * amt); rel = p - l
        p = l + np.array([rel[0] * math.cos(a) - rel[2] * math.sin(a), rel[1], rel[0] * math.sin(a) + rel[2] * math.cos(a)])
    elif kind == "rise":
        p = p + np.array([0, 0.18 * amt, 0])
    elif kind == "snap":
        p = p + f * d * 0.35 * amt; fov = fov * 0.9
    elif kind == "punch":  # punch-in: fast push + lens tighten (use with a short shot; eased keys make it land hard)
        p = p + f * d * 0.22 * amt; fov = fov * 0.88
    elif kind == "static":  # locked-off: a barely visible creep so the frame never freezes
        p = p + f * d * 0.012 * amt
    elif kind == "drift":  # handheld-ish sideways drift + slight push
        p = p + r * 0.12 * amt + f * d * 0.03 * amt; l = l + r * 0.06 * amt
    elif kind in ("dutch", "shake"):  # camera roll / kicks are added by the caller; the move itself is a small push
        p = p + f * d * 0.06 * amt
    return {"p": [round(float(x), 4) for x in p], "l": [round(float(x), 4) for x in l], "fov": round(fov, 2)}


def key(f, k, lin=False, roll=0):
    o = {"f": int(f), "p": k["p"], "l": k["l"], "fov": k["fov"]}
    if lin: o["lin"] = True
    if roll: o["roll"] = roll
    return o


# ---------------- projection QA ----------------
def project(cam, pt, W=None, Hh=None):
    W = W or OUT_W; Hh = Hh or OUT_H
    p, l = np.array(cam["p"]), np.array(cam["l"])
    f = l - p; f /= np.linalg.norm(f)
    r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r)
    u = np.cross(r, f)
    v = np.array(pt) - p
    z = v @ f
    if z <= 0.01:
        return None
    t = math.tan(math.radians(cam["fov"] / 2))
    x = (v @ r) / (z * t * W / Hh); y = (v @ u) / (z * t)
    return ((x + 1) / 2 * W, (1 - y) / 2 * Hh, z)


def cam_at(cams, f):
    ks = cams
    if f <= ks[0]["f"]: return ks[0]
    for a, b in zip(ks, ks[1:]):
        if a["f"] <= f < b["f"]:
            t = (f - a["f"]) / (b["f"] - a["f"])
            e = t if b.get("lin") else t * t * t * (t * (t * 6 - 15) + 10)
            L = lambda u, v: [u[i] + (v[i] - u[i]) * e for i in range(3)]
            return {"p": L(a["p"], b["p"]), "l": L(a["l"], b["l"]), "fov": a["fov"] + (b["fov"] - a["fov"]) * e}
    return ks[-1]


def actor_state(spec, f):
    st, acc = [], {}
    for k in spec["keys"]:
        acc = {**acc, **k}; st.append(dict(acc))
    i = 0
    for j, k in enumerate(spec["keys"]):
        if f >= k["f"]: i = j
    cur = st[i]
    x, z = cur.get("x", 0), cur.get("z", 0)
    if i + 1 < len(st) and spec["keys"][i + 1].get("walk"):
        a, b = st[i], st[i + 1]
        t = min(1, max(0, (f - a["f"]) / max(1, b["f"] - a["f"]))); e = t * t * t * (t * (t * 6 - 15) + 10)
        x = a.get("x", 0) + (b.get("x", a.get("x", 0)) - a.get("x", 0)) * e
        z = a.get("z", 0) + (b.get("z", a.get("z", 0)) - a.get("z", 0)) * e
    return cur, x, z


def head_of(who, cur, x, z, sx):
    kid = who in KIDS
    hy = (HEAD["kid"] if cur.get("mode", "stand") != "sit" else HEAD["sit"] * HEAD["kid"] / HEAD["stand"]) if kid else HEAD[cur.get("mode", "stand")]
    s = cur.get("scale", 1)
    return (sx + x, cur.get("y", 0) + hy * s, z), 0.27 * s


def qa_framing(story, out_path):
    """head bbox per on-screen actor at each shot's first/mid/last frame; flags cut-offs, caption overlap, tiny heads"""
    lines, flags = [], 0
    for s in story["shots"]:
        sx = SET_X[s["set"]]
        for f in sorted({s["a"] + 2, (s["a"] + s["b"]) // 2, s["b"] - 2}):
            cam = cam_at(s["cams"], f)
            row = []
            for a in s["actors"]:
                cur, x, z = actor_state(a, f)
                if cur.get("hide"): continue
                c, r = head_of(a["who"], cur, x, z, sx)
                pc = project(cam, c)
                if not pc:
                    row.append(f"{a['who']}:behind"); continue
                top = project(cam, (c[0], c[1] + r, c[2])); bot = project(cam, (c[0], c[1] - r, c[2]))
                if not top or not bot: continue
                hpx = bot[1] - top[1]
                msg = f"{a['who']}:({pc[0]:.0f},{pc[1]:.0f}) h{hpx:.0f}"
                bad = []
                W, Hh = OUT_W, OUT_H
                inside = -hpx / 2 < pc[0] < W + hpx / 2 and top[1] < Hh
                if inside and a.get("main", True):
                    if top[1] < -0.12 * hpx and s.get("size") not in ("ECU",): bad.append("TOPCUT")
                    if VERT:
                        # Shorts safe zone: faces out of the bottom 20 % and the right 15 %, not under the caption band
                        if bot[1] > 0.80 * Hh: bad.append("BOTTOM20")
                        if pc[0] + hpx * 0.5 > 0.85 * W: bad.append("RIGHT15")
                        if pc[0] - hpx * 0.5 < 0.02 * W: bad.append("EDGE")
                        if bot[1] > CAP_BAND[0] * Hh and top[1] < CAP_BAND[1] * Hh: bad.append("CAPTION")
                        if s.get("size") not in ("ECU",) and not (0.18 * Hh <= pc[1] <= 0.52 * Hh): bad.append("NOT_UPPER_MID")
                    else:
                        if pc[1] > 0.80 * Hh: bad.append("CAPTION")
                        if pc[0] < 0.04 * W or pc[0] > 0.96 * W: bad.append("EDGE")
                if bad:
                    flags += 1; msg += " !" + ",".join(bad)
                row.append(msg)
            lines.append(f"{s['id']:>6} f{f:<5} " + "  ".join(row))
    hdr = f"# framing {OUT_W}x{OUT_H} {'vertical Short3D' if VERT else 'landscape Cake3D'}\n"
    open(out_path, "w").write(hdr + "\n".join(lines) + f"\nFLAGS {flags}\n")
    return flags
