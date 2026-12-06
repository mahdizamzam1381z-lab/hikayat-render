"""Short h04_lawrence: "Dorothy Lawrence, 1915" (true history), 73.25 s, 53 shots from the owner-approved shot list
(shorts/work/h04_lawrence/shotlist.json). Cuts land exactly on the shot-list starts (round(start * 30)); last frame = ceil(last end * 30).
Sets: WWI pack (src/c3d/sets_ww1.ts). Whips: right-to-left only (camera swings right, sign +1). Zoom-dissolves = zoom + dark dip at the
4 time/place jumps (shots 8, 15, 51, 52). Voice: public/voice_h04_lawrence.wav (Gemini TTS Puck, 208 wpm).
Run from reddit/c3d: python3 tools/h04_lawrence.py"""
import json, math, os
from short_lib import Short, K, H, frame, ROOT

SL = json.load(open(os.path.join(ROOT, "..", "..", "..", "..", "work", "h04_lawrence", "shotlist.json")))
FR = math.ceil(SL[-1]["end"] * 30 - 1e-6)
S = Short("h04_lawrence", FR)
A, shot = S.A, S.shot
CUT = [round(r["start"] * 30) for r in SL] + [FR]
TN, TD, NM, DG, TU, IR, RM, HY, FRD, SOM, CF, LN, NO, AS = ("trench_night", "trench_day", "no_mans_land", "dugout", "tunnel", "interrogation", "room",
                                                          "haystack_night", "french_road", "somme_road", "paris_cafe", "london_street", "news_office", "asylum")
DS = 0.92  # Dorothy is drawn a little smaller than the men (she was 5 ft 2 in)
WHIP_IN = {r["n"] for r in SL if r["transition"].startswith("whip")}      # 6 14 20 31 35 44
ZOOM_IN = {r["n"] for r in SL if r["transition"] == "zoom-dissolve"}      # 8 15 51 52
MOVE = {"push": "push", "punch-in": "punch", "pull": "pull", "static": "static", "rise": "rise", "truck": "truckR", "drift": "drift", "shake": "shake", "dutch": "dutch"}


# ---------------- round 2 (2026-12-06): camera angles + moves matched to the rival (ref/squire/motion_analysis.md) ----------------
# Round 1 cameras were almost all frontal (yaw within +-8 deg) at eye level, which reads as a flat stage. The rival films its 3D
# sets from 3/4 angles, low hero angles on faces and high establishing angles. ANG orbits each shot's camera around its own look
# point: (extra yaw in degrees, positive = camera swings to +x; extra camera height in metres, negative = low angle looking up).
ANG = {1: (14, 0), 2: (-14, -0.22), 4: (10, -0.12), 5: (-6, 0), 6: (16, -0.18), 7: (-14, 0), 8: (-16, 0.9), 9: (-14, 0.15),
       10: (12, -0.15), 11: (0, -0.15), 12: (16, 0), 14: (-14, 0), 15: (-6, 0), 16: (-12, -0.12), 17: (14, 0), 19: (-10, 0),
       20: (-12, 0.8), 21: (-14, 0), 23: (-16, -0.15), 24: (20, 0), 25: (-6, 0), 28: (-14, 0), 29: (14, -0.3), 32: (-16, -0.22),
       33: (14, 0), 35: (-6, 0), 38: (-18, 0), 39: (14, 0), 43: (-10, -0.15), 44: (16, 0), 45: (22, 1.0), 46: (14, 0.12),
       47: (-18, 0), 48: (14, 0.25), 49: (14, 0), 51: (14, 0), 52: (12, -0.3)}
# push-in speed by tension (rival median 6.3 %/s, p90 15.7 %/s): image scale grows by RATE * seconds over the shot
RATE = {"H": 0.09, "T": 0.09, "M": 0.065, "C": 0.05}
DRIFT = [(0.0, 1.0), (-1.0, 0.0), (0.0, 1.0), (1.0, 0.0)]  # push-ins also drift slowly (tilt up / sideways), ~5 % of frame width per second
PUNCH = {}  # n -> [(frame, zoom)], filled below once the word timings are known


def orbit(k, dyaw, dlift):
    px, py, pz = k["p"]; lx, ly, lz = k["l"]; a = math.radians(dyaw)
    rx, rz = px - lx, pz - lz
    return {"p": [round(lx + rx * math.cos(a) + rz * math.sin(a), 4), round(py + dlift, 4), round(lz - rx * math.sin(a) + rz * math.cos(a), 4)], "l": k["l"], "fov": k["fov"]}


def sh(n, set_, light, grade, size, k0, actors=(), amt=1.0, **kw):
    """one shot-list row n (1-based): times, set and camera move come from the shot list. Round 2: whips are 2D slides drawn by
    Film.tsx (no in-camera yaw), each shot's camera is orbited by ANG, push-ins are paced by tension and drift slowly."""
    r = SL[n - 1]
    assert r["set"] == set_, (n, r["set"], set_)
    a, b = CUT[n - 1], CUT[n]
    kw.setdefault("whip_in", 0)
    kw.setdefault("whip_out", 0)
    if n in ANG:
        k0 = orbit(k0, *ANG[n])
    mv = MOVE[r["camera"]]
    if mv == "push" and amt == 1.0:
        dur = (b - a) / 30
        amt = (1 - 1 / (1 + RATE[r["tension"]] * dur)) / 0.12
        dist = math.dist(k0["p"], k0["l"])
        dx, dy = DRIFT[n % 4]
        kw.setdefault("drift", (round(dx * 0.018 * dist * dur, 4), round(dy * 0.018 * dist * dur, 4)))
    if n in PUNCH:
        kw.setdefault("punch", PUNCH[n])
    shot("s%02d" % n, a, b, set_, light, grade, size, k0, mv, amt, list(actors), **kw)
    return a, b


def word_at(word, after):
    """first frame of `word` (prefix match, case-insensitive) spoken at or after frame `after`"""
    import re
    key = re.sub(r"[^\w']", "", word.lower())
    for ws in S.W.shots:
        for w in ws:
            if w[1] >= after and re.sub(r"[^\w']", "", w[0].lower()).startswith(key):
                return w[1]
    raise KeyError(word)


# same-setup punch-in cuts on stressed words (rival: 12 of 136 transitions, x1.10-1.31)
for n, wd, z in [(9, "refuses", 1.18), (17, "ordinary", 1.15), (23, "corset", 1.2), (45, "interrogate", 1.12), (48, "prostitute", 1.3),
                 (50, "word", 1.2), (52, "asylum", 1.2)]:
    c = word_at(wd, CUT[n - 1])
    assert CUT[n - 1] + 8 <= c <= CUT[n] - 8, (n, wd, CUT[n - 1], c, CUT[n])
    PUNCH[n] = [(c, z)]


def D(a, **k):  # Dorothy keys helper
    k.setdefault("scale", DS); return K(a, **k)


def tommies(a, n, xs, y=0.45, z=-2.9, expr="stern"):
    return [A("t%d" % i, K(a, x=x, z=z, y=y, expr=expr if i % 3 else "tired", facing=1 if x < 0 else -1, look=0.4 if x < 0 else -0.4, armL="rest"), main=False) for i, x in zip(range(n), xs)]


# ================= COLD OPEN: the trench =================
# 1 "You're the only woman in the British trenches..." - night trench, soldiers on the fire-step, small Dorothy among them; low WIDE push
a, b = CUT[0], CUT[1]
DOR1 = dict(x=0.1, z=-2.85, y=0.45)
sh(1, TN, "trenchNight", "cold", "WIDE", frame([H(TN, 0.1, -2.85, y=0.45, s=DS)], "WIDE", lift=-0.3, yaw=3),
   [A("dsol", D(a, **DOR1, expr="nervous", facing=0, look=0.3, armL="rest", armR="rest"), D(40, look=-0.3))] + tommies(a, 6, [-2.7, -1.7, -0.8, 1.0, 1.9, 2.9]), dof=4)
# 2 "and the army thinks you're" - MCU under a too-big helmet, eyes darting
a, b = CUT[1], CUT[2]
sh(2, TN, "trenchNight", "cold", "MCU", frame([H(TN, 0.1, -2.85, y=0.45, s=DS)], "MCU", yaw=-6),
   [A("dsol", D(a, **DOR1, expr="worried", facing=0, look=-0.5, armL="rest", armR="rest"), D(a + 10, look=0.5), D(a + 20, look=-0.2))] + tommies(a, 2, [-0.8, 1.0]), dof=12)
# 3 "Private Denis Smith." - INSERT paybook, punch-in
a, b = CUT[2], CUT[3]
sh(3, TN, "trenchNight", "cold", "ECU", frame([(660 + 0.1, 1.2, -2.2)], "ECU", frac=0.4),
   [], dress={"ins": {"k": "paybook", "x": 0.1, "y": 1.2, "z": -2.2, "s": 0.8}}, dof=6, focus=[660.1, 1.2, -2.2])
# 4 "If you faint" - CU, she sways, vision blurs (focus pulled far behind her)
a, b = CUT[3], CUT[4]
sh(4, TN, "trenchNight", "cold", "CU", frame([H(TN, 0.1, -2.85, y=0.45, s=DS)], "CU", yaw=4),
   [A("dsol", D(a, **DOR1, expr="dazed", facing=0, armL="rest", armR="rest", tilt=7), D(a + 10, tilt=-8, tw=True), D(b, tilt=6, tw=True))], dof=16, focus=[660.1, 1.2, -9.0])
# 5 "and a medic opens your uniform," - MCU: she slumps on the step, a medic kneels and reaches for her tunic buttons
a, b = CUT[4], CUT[5]
sh(5, TN, "trenchNight", "cold", "MCU", frame([H(TN, 0.2, -2.85, "sit", s=DS), H(TN, 0.68, -2.4, "sit")], "MCU", yaw=-8, dx=-0.025, H=3.1),
   [A("dsol", D(a, x=0.2, z=-2.85, mode="sit", expr="dazed", facing=1, look=0.3, armL="rest", armR="rest", tilt=8), D(S.w(1, "opens"), expr="panic", tilt=2)),
    A("medic", K(a, x=0.68, z=-2.4, mode="sit", expr="worried", facing=-1, look=-0.5, armL="rest", armR="rest"), K(a + 14, armR="reach"))], dof=10, drift=(0, 0.06))
# 6 (whip in) "every man who helped you" - two Tommies who helped her freeze in alarm
a, b = CUT[5], CUT[6]
sh(6, TN, "trenchNight", "cold", "MED", frame([H(TN, -0.3, -1.8), H(TN, 0.3, -1.9)], "MED", yaw=6),
   [A("t1", K(a, x=-0.3, z=-1.8, expr="neutral", facing=1, armL="rest", armR="rest"), K(a + 6, expr="shock", look=0.5)),
    A("t2", K(a, x=0.3, z=-1.9, expr="neutral", facing=-1, armL="rest", armR="rest"), K(a + 8, expr="panic", look=0.4, armR="raise"))], dof=8)
# 7 "gets punished." - low WIDE punch-in: the officer points; the two are marched off
a, b = CUT[6], CUT[7]
sh(7, TN, "trenchNight", "cold", "WIDE", frame([H(TN, 0.0, -1.8)], "WIDE", lift=-0.35, yaw=-4),
   [A("officer", K(a, x=-1.5, z=-1.4, expr="stern", facing=1, armL="hip", armR="rest"), K(a + 3, armR="point")),
    A("t1", K(a, x=-0.2, z=-1.9, expr="crushed", facing=1, armL="rest", armR="rest"), K(a + 8), K(b, x=1.6, z=-2.0, walk=True)),
    A("t2", K(a, x=0.6, z=-2.0, expr="sad", facing=1, armL="rest", armR="rest"), K(a + 6), K(b, x=2.3, z=-2.1, walk=True)),
    A("dsol", D(a, x=1.6, z=-2.85, mode="sit", expr="crushed", facing=-1, look=-0.4, armL="rest", armR="rest"), main=False)], dof=4)

# ================= FLASHBACK: London 1915 (zoom-dissolve) =================
# 8 "Weeks earlier, in 1915," - London street, newsboys, red bus; rise
a, b = CUT[7], CUT[8]
sh(8, LN, "london", "ww1", "WIDE", frame([H(LN, 0.2, -1.0, s=DS)], "WIDE", yaw=-6),
   [A("dorothy", D(a, x=0.3, z=-1.0, expr="hopeful", facing=-1, look=-0.3, armL="rest", armR="hold", holdR="papers"), D(b, x=-0.5, z=-1.1, walk=True)),
    A("nb0", K(a, x=-1.2, z=-0.75, expr="laugh", facing=1, armL="rest", armR="raise", holdR="papers"), main=False),
    A("nb1", K(a, x=1.8, z=-1.2, expr="grin", facing=-1, armL="rest", armR="cheer"), main=False),
    A("ld0", K(a, x=3.2, z=-1.5, expr="neutral", facing=-1, armL="rest", armR="rest"), K(b, x=1.0, z=-1.6, walk=True), main=False),
    A("ld1", K(a, x=-4.0, z=-6.4, expr="neutral", facing=1, armL="rest", armR="rest"), K(b, x=-1.0, z=-6.4, walk=True), main=False)],
   dress={"bus": [a, b]}, dof=4)
# 9 "every London newspaper refuses" - editor behind his desk shakes his head; Dorothy hopeful with her papers
a, b = CUT[8], CUT[9]
shake = [K(a + 6 + 5 * i, facing=(-1 if i % 2 else 1)) for i in range(8)]
sh(9, NO, "officeLamp", "day", "MED", frame([H(NO, 0.35, -2.35, "sit"), H(NO, -0.35, -1.15, s=DS)], "MED", yaw=4),
   [A("editor", K(a, x=0.35, z=-2.35, mode="sit", expr="cold", facing=0, armL="rest", armR="rest"), *shake, K(a + 46, facing=0, expr="stern")),
    A("dorothy", D(a, x=-0.35, z=-1.15, expr="hopeful", facing=1, look=0.4, armL="rest", armR="offer", holdR="papers"), D(a + 34, expr="worried"))], dof=8)
# 10 "send a woman to the war." - MCU punch-in: the door slams in her face
a, b = CUT[9], CUT[10]
SLAM = a + 18
sh(10, NO, "officeLamp", "day", "MCU", frame([H(NO, -1.05, -1.3, s=DS)], "MCU", yaw=0),
   [A("dorothy", D(a, x=-1.05, z=-1.3, expr="hopeful", facing=0, armL="rest", armR="rest"), D(SLAM - 4, expr="shock"))],
   dress={"door": [a + 6, SLAM]}, dof=10)

# ================= France: the road (cut) =================
# 11 "So you cross to France alone," - cycling a French country road, poplars, sunset; truck
a, b = CUT[10], CUT[11]
sh(11, FRD, "sunset", "golden", "WIDE", frame([H(FRD, -0.6, -2.05, "sit", y=0.35, s=DS)], "WIDE", yaw=0), amt=6.0,
   actors=[A("dorothy", D(a, x=-2.1, z=-2.08, y=0.35, mode="sit", expr="confident", facing=1, armL="reach", armR="reach"), D(b, x=1.2, z=-2.08, walk=True, ride=True))],
   dress={"bike": {"x": -2.0, "z": -2.0, "x1": 1.3, "f0": a, "f1": b}}, dof=3, lin=True)
# 12 "until French police arrest you" - two gendarmes step out, hand raised; she brakes
a, b = CUT[11], CUT[12]
sh(12, FRD, "sunset", "golden", "MED", frame([H(FRD, -0.45, -2.05, "sit", y=0.35, s=DS), H(FRD, 0.25, -2.4)], "MED", yaw=-4),
   [A("dorothy", D(a, x=-0.95, z=-2.08, y=0.35, mode="sit", expr="confident", facing=1, armL="reach", armR="reach"), D(a + 14, x=-0.45, walk=True, ride=True), D(a + 15, expr="worried")),
    A("ge0", K(a, x=0.9, z=-2.8, expr="stern", facing=-1, armL="rest", armR="rest"), K(a + 10, x=0.25, z=-2.4, walk=True), K(a + 11, armR="raise")),
    A("ge1", K(a, x=1.3, z=-3.1, expr="suspicious", facing=-1, armL="hip", armR="rest"), main=False)],
   dress={"bike": {"x": -0.85, "z": -2.0, "x1": -0.35, "f0": a, "f1": a + 14}}, dof=6)
# 13 "arrest you" - CU punch-in: her wrist grabbed, the bicycle falls
a, b = CUT[12], CUT[13]
sh(13, FRD, "sunset", "golden", "CU", frame([(1080 - 0.3, 1.25, -2.0)], "CU", yaw=6, dx=0.1),  # fix 6b: dx 0.04 clears the EDGE flag on Dorothy
   [A("dorothy", D(a, x=-0.52, z=-2.05, expr="shock", facing=1, armL="rest", armR="reach"), D(a + 6, tilt=6)),
    A("ge0", K(a, x=-0.08, z=-1.95, expr="stern", facing=-1, armL="rest", armR="reach"), main=False)],
   dress={"bike": {"x": -0.75, "z": -2.25, "fall": a + 2}}, dof=8)
# 14 (whip in) "two miles from the front." - high WIDE pull: the road, smoke of the front on the horizon; she is led away
a, b = CUT[13], CUT[14]
sh(14, FRD, "sunset", "golden", "WIDE", frame([H(FRD, 0.8, -2.2)], "WIDE", lift=2.8, yaw=-10), amt=1.6,
   actors=[A("dorothy", D(a, x=0.4, z=-2.0, expr="crushed", facing=1, armL="rest", armR="rest"), D(b, x=1.6, walk=True)),
           A("ge0", K(a, x=0.9, z=-2.1, expr="stern", facing=1, armL="rest", armR="rest"), K(b, x=2.1, walk=True), main=False),
           A("ge1", K(a, x=-0.2, z=-2.2, expr="stern", facing=1, armL="rest", armR="rest"), K(b, x=1.0, walk=True), main=False)],
   dress={"front": True, "bike": {"x": -0.75, "z": -2.25, "fall": 0}}, dof=0)

# ================= That night: the haystack (zoom-dissolve) =================
# fix 6b (stills round 1): Dorothy used to sit at z -2.45, i.e. INSIDE the haystack cylinder (x -0.9, z -3.4, r 1.75), so the
# hay hid her in s15-s19. She now sits in the hay at the front of the mound (mound front edge z -1.18), in the clear in front
# of the stack, in her civilian look; s19 stands her up in front of the mound with the bicycle beside her.
HD = dict(x=0.3, z=-1.25, mode="sit")
# 15 "That night, in a haystack," - haystack under the moon, Dorothy small at its base
a, b = CUT[14], CUT[15]
sh(15, HY, "moon", "cold", "WIDE", frame([(1020 - 0.3, 1.45, -2.6)], "WIDE", yaw=4, frac=0.30),
   [A("dorothy", D(a, **HD, expr="sad", facing=-1, armL="rest", armR="rest", tilt=10), main=False)], dress={"bike": {"x": 1.25, "z": -1.05, "ry": 0.15}}, dof=2)
# 16 "you decide:" - CU static: in the hay, her eyes harden
a, b = CUT[15], CUT[16]
sh(16, HY, "moon", "cold", "CU", frame([H(HY, 0.3, -1.25, "sit", s=DS)], "CU", yaw=-4),
   [A("dorothy", D(a, **HD, expr="sad", facing=0, look=-0.3, armL="rest", armR="rest", tilt=8), D(a + 9, expr="stern", look=0.0, tilt=2))], dof=14)
# 17 "I'll see what an ordinary English girl..." - MCU push: she sits up and says it
a, b = CUT[16], CUT[17]
sh(17, HY, "moon", "cold", "MCU", frame([H(HY, 0.3, -1.25, "sit", s=DS)], "MCU", yaw=6),
   [A("dorothy", D(a, **HD, expr="stern", facing=0, armL="rest", armR="rest", lean=12, y=-0.08), D(a + 12, lean=0, y=0, tw=True), D(a + 14, expr="confident"))], dof=12)
# 18 "without credentials or money," - INSERT: a few coins in her palm, no papers
a, b = CUT[17], CUT[18]
sh(18, HY, "moon", "cold", "ECU", frame([(1020 + 0.25, 1.05, -0.7)], "ECU", frac=0.4),
   [], dress={"ins": {"k": "coins", "x": 0.25, "y": 1.05, "z": -0.7, "s": 0.8}}, dof=6, focus=[1020.25, 1.05, -0.7])
# 19 "can accomplish." - low angle rise: she stands in front of the hay, bicycle beside her, moonlight
a, b = CUT[18], CUT[19]
sh(19, HY, "moon", "cold", "MED", frame([H(HY, 0.3, -0.85, s=DS)], "MED", lift=-0.55, yaw=-8, dx=-0.06),
   [A("dorothy", D(a, x=0.3, z=-0.85, expr="confident", facing=1, armL="rest", armR="hip"))], dress={"bike": {"x": 1.05, "z": -1.0, "ry": 0.15}}, dof=6)

# ================= Paris (whip) =================
CT = [A("tc0", K(0, x=1.6, z=-2.6, mode="sit", expr="grin", facing=-1, armL="rest", armR="rest")), A("tc1", K(0, x=2.2, z=-2.15, mode="sit", expr="smug", facing=-1, armL="rest", armR="rest"))]
# 20 (whip in) "In Paris," - café terrace, Eiffel Tower far
a, b = CUT[19], CUT[20]
sh(20, CF, "paris", "day", "WIDE", frame([H(CF, 1.4, -2.3, "sit")], "WIDE", yaw=-16),
   [A("dorothy", D(a, x=0.85, z=-1.95, mode="sit", expr="polite", facing=1, armL="rest", armR="rest"), main=False),
    A("tc0", K(a, x=1.6, z=-2.6, mode="sit", expr="grin", facing=-1, armL="rest", armR="rest"), main=False),
    A("tc1", K(a, x=2.2, z=-2.15, mode="sit", expr="smug", facing=-1, armL="rest", armR="rest"), main=False)], dof=2)
# 21 "two British soldiers smuggle you a uniform" - they lean in and slide a laundry bundle under the table
a, b = CUT[20], CUT[21]
sh(21, CF, "paris", "day", "MED", frame([H(CF, 1.05, -1.95, "sit", s=DS), H(CF, 1.6, -2.6, "sit")], "MED", yaw=-8),
   [A("dorothy", D(a, x=1.05, z=-1.95, mode="sit", expr="suspicious", facing=1, look=0.4, armL="rest", armR="rest"), D(a + 34, expr="smile")),
    A("tc0", K(a, x=1.6, z=-2.6, mode="sit", expr="grin", facing=-1, look=-0.3, armL="rest", armR="rest", lean=0), K(a + 12, lean=-8, tw=True), K(a + 13, expr="smug")),
    A("tc1", K(a, x=2.2, z=-2.15, mode="sit", expr="smug", facing=-1, armL="rest", armR="rest"), K(a + 8, armR="reach"), K(a + 30, armR="rest"), main=False)],
   dress={"bundle": [2.1, 1.05, a + 10, a + 40, -2.05]}, dof=8)

# ================= The lodging room =================
# 22 "piece by piece, hidden in their laundry." - TOP: uniform pieces laid out on the bed
a, b = CUT[21], CUT[22]
sh(22, RM, "lodging", "day", "ECU", {"p": [960 + 1.4, 2.75, -1.45], "l": [960 + 1.4, 0.7, -1.98], "fov": 44},
   [], dress={"ins": {"k": "uniform", "x": 1.4, "y": 0.735, "z": -1.95, "s": 1.6, "flat": True}}, dof=4, focus=[961.4, 0.73, -1.95])
# 23 "You crush your chest with a homemade corset," - MCU: corset pulled tight, she winces
a, b = CUT[22], CUT[23]
sh(23, RM, "lodging", "day", "MCU", frame([H(RM, -0.4, -1.45, s=DS)], "MCU", yaw=5),
   [A("dshirt", D(a, x=-0.4, z=-1.45, expr="nervous", facing=0, armL="hip", armR="hip"), D(a + 12, expr="pained", tilt=-5), D(a + 40, expr="tired", tilt=0))], dof=12)
# 24 "pad your shoulders," - MED pull: stuffing pads into the shoulders by the mirror
a, b = CUT[23], CUT[24]
sh(24, RM, "lodging", "day", "MED", frame([H(RM, -0.5, -2.0, s=DS)], "MED", yaw=-4),
   [A("dshirt", D(a, x=-0.5, z=-2.0, expr="thoughtful", facing=-1, look=-0.4, armL="rest", armR="flex", holdR="pad"))], dof=8)
# 25 "and let military policemen cut your hair." - MED: two MPs flank her chair, one with scissors
# fix 6b: all three heads are framed now (mp1 used to sit on the left edge, half out of frame)
a, b = CUT[24], CUT[25]
sh(25, RM, "lodging", "day", "MED", frame([H(RM, -1.3, -1.6, "sit", s=DS), H(RM, -0.88, -1.9), H(RM, -1.72, -1.95)], "MED", yaw=6, frac=0.27, H=3.9),
   [A("dshirt", D(a, x=-1.3, z=-1.6, mode="sit", expr="nervous", facing=1, look=0.3, armL="rest", armR="rest")),
    A("mp0", K(a, x=-0.88, z=-1.9, expr="smug", facing=-1, armL="rest", armR="show", holdR="scissors")),
    A("mp1", K(a, x=-1.72, z=-1.95, expr="stern", facing=1, cross=True), main=False)], dof=8)
# 26 "cut your hair." - punch-in to a tight three-shot: mp0 snips over her head, hair falls, mp1 holds her still
# fix 6b: was a CU of Dorothy with mp0 standing 0.3 m behind her, so his torso filled the right half of the frame, head cut off
a, b = CUT[25], CUT[26]
sh(26, RM, "lodging", "day", "MED", frame([H(RM, -1.3, -1.6, "sit", s=DS), H(RM, -0.88, -1.9), H(RM, -1.72, -1.95)], "MED", yaw=-5, frac=0.25, H=3.5, dx=-0.03), amt=0.3,
   actors=[A("dshirt", D(a, x=-1.3, z=-1.6, mode="sit", expr="frozen", facing=0, armL="rest", armR="rest"), D(a + 8, expr="worried")),
           A("mp0", K(a, x=-0.88, z=-1.9, expr="smug", facing=-1, look=-0.4, armL="rest", armR="raise", holdR="scissors")),
           A("mp1", K(a, x=-1.72, z=-1.95, expr="stern", facing=1, look=0.4, armL="rest", armR="reach"), main=False)],
   dress={"hairfall": [a + 5, -1.24, 1.12, -1.45]}, dof=10)
# 27 "You stain your face with shoe polish" - INSERT: finger dips into the tin of black shoe polish
# fix 6b: the insert card now fills the frame (s 2.1, opaque painted background, see drawInsert "polish"), so the tin, the
# label and the finger read on their own instead of floating in front of the washstand
a, b = CUT[26], CUT[27]
sh(27, RM, "lodging", "day", "ECU", frame([(960 - 0.4, 1.1, -1.4)], "ECU", frac=0.5),
   [], dress={"ins": {"k": "polish", "x": -0.4, "y": 1.1, "z": -1.4, "s": 2.1, "f0": a, "f1": b}}, dof=4, focus=[959.6, 1.1, -1.4])
# 28 "scrape your cheeks raw" - CU punch-in: razor scraping her cheek
a, b = CUT[27], CUT[28]
sh(28, RM, "lodging", "day", "CU", frame([H(RM, -0.5, -1.9, s=DS)], "CU", yaw=4),
   [A("dshirt2", D(a, x=-0.5, z=-1.9, expr="pained", facing=-1, armL="rest", armR="chin", holdR="razor"), D(a + 6, tilt=-4), D(a + 14, tilt=2))], dof=12)
# 29 "to fake a shaving rash." - MED pull: the mirror reveal, she is a soldier
a, b = CUT[28], CUT[29]
sh(29, RM, "lodging", "day", "MED", frame([H(RM, -0.5, -1.7, s=DS)], "MED", yaw=0),
   [A("dkhaki", D(a, x=-0.5, z=-1.7, expr="thoughtful", facing=0, armL="rest", armR="rest"), D(a + 14, expr="smug", armL="hip", armR="hip"))], dof=8)
# 30 "With forged papers," - INSERT punch-in: the stamp slams onto the forged pass
a, b = CUT[29], CUT[30]
STAMP = a + (b - a) // 2
sh(30, RM, "lodging", "day", "ECU", frame([(960 + 0.3, 1.0, -1.6)], "ECU", frac=0.4),
   [], dress={"ins": {"k": "stamp", "x": 0.3, "y": 1.0, "z": -1.6, "s": 0.8, "f0": a, "f1": b}}, dof=6, focus=[960.3, 1.0, -1.6])

# ================= To the Somme (whip) =================
SM = {"somme": True}
# 31 (whip in) "you cycle to the Somme," - cycling past shattered trees; truck
a, b = CUT[30], CUT[31]
sh(31, SOM, "somme", "ww1", "WIDE", frame([H(SOM, -0.5, -2.05, "sit", y=0.35, s=DS)], "WIDE", yaw=0), amt=6.0,
   actors=[A("dsol", D(a, x=-2.1, z=-2.08, y=0.35, mode="sit", expr="confident", facing=1, armL="reach", armR="reach"), D(b, x=1.2, walk=True, ride=True))],
   dress=dict(SM, bike={"x": -2.0, "z": -2.0, "x1": 1.3, "f0": a, "f1": b}), dof=3, lin=True)
# 32 "where a sapper named Tom Dunn" - MCU: Dunn grins and beckons
a, b = CUT[31], CUT[32]
sh(32, SOM, "somme", "ww1", "MCU", frame([H(SOM, 0.3, -2.3)], "MCU", yaw=-6),
   [A("dunn", K(a, x=0.3, z=-2.3, expr="grin", facing=-1, look=-0.3, armL="rest", armR="rest"), K(a + 6, armR="wave"), K(a + 18, armR="point"), K(a + 26, armR="wave"))], dress=SM, dof=12)
# 33 "sneaks you into a tunnelling company." - MED: they slip past a sentry
a, b = CUT[32], CUT[33]
sh(33, SOM, "somme", "ww1", "MED", frame([H(SOM, 4.2, -1.8), H(SOM, 4.9, -2.6)], "MED", yaw=-6),
   [A("t0", K(a, x=5.6, z=-2.6, expr="tired", facing=-1, look=-0.6, armL="rest"), main=False),
    A("dunn", K(a, x=4.0, z=-1.75, expr="nervous", facing=1, armL="rest", armR="rest"), K(b, x=4.8, walk=True)),
    A("dsol", D(a, x=3.5, z=-1.85, expr="nervous", facing=1, armL="rest", armR="rest"), D(b, x=4.2, walk=True))], dress=SM, dof=6)
# 34 "tunnelling company." - inside the tunnel: candles, timber props
a, b = CUT[33], CUT[34]
sh(34, TU, "candle", "golden", "WIDE", frame([H(TU, 0.0, -5.0)], "WIDE", yaw=0, lift=0.1),
   [A("dunn", K(a, x=-0.18, z=-5.6, expr="grin", facing=0, armL="rest", armR="rest", holdR="candle"), K(b, z=-4.4, walk=True)),
    A("dsol", D(a, x=0.22, z=-6.8, expr="worried", facing=0, look=0.3, armL="rest", armR="rest"), D(b, z=-5.6, walk=True))], dof=4)

# ================= The front (whip) =================
# 35 (whip in) "Now you're four hundred yards from the Germans," - high WIDE: no man's land, wire, craters
a, b = CUT[34], CUT[35]
sh(35, NM, "somme", "ww1", "WIDE", frame([(720 + 0.0, 0.6, -8.0)], "WIDE", lift=2.6, yaw=-6), [], dof=0)
# 36 "from the Germans," - MED punch-in: German helmets rise over the far parapet
# fix 6b: the old camera sat 0.6 m below the parapet top (sandbags top y 1.33), so only the spike tips cleared it. Now the
# camera is above the parapet (y 1.7) and looks down at the helmet line, the helmets are packed 0.75 m apart (sets_ww1.ts)
# and rise 0.55 m (dress germans [f0, rise]) so domes, brims and the tops of the faces clear the sandbags.
a, b = CUT[35], CUT[36]
sh(36, NM, "somme", "ww1", "MED", {"p": [720 - 0.05, 1.7, -16.7 + 6.6], "l": [720 - 0.05, 1.38, -16.7], "fov": 30}, [], amt=0.6,
   dress={"germans": [a + 2, 0.55]}, dof=3, focus=[719.95, 1.4, -16.7])
# 37 "in mud and shellfire." - low close shot: her puttee'd legs and boots sinking into the trench mud
# fix 6b: was an ECU 1.6 m from a full-size card, framing her belly and legs from inside the body. Now a low camera 1.6 m
# away pitched down at her boots: mud fills the bottom of the frame, boots sit just above the caption band, legs run up to
# the hem of the tunic; a second Tommy's legs stand behind her. Nothing is closer than 1.2 m to the lens.
a, b = CUT[36], CUT[37]
sh(37, TD, "trenchDay", "ww1", "ECU", {"p": [660 + 0.06, 0.45, -0.5 + 1.55], "l": [660.0, 0.05, -0.5], "fov": 34},
   [A("dsol", D(a, x=0.0, z=-0.5, y=-0.01, expr="worried", facing=0, armL="rest", armR="rest"), D(b, y=-0.06, tw=True), main=False),
    A("t3", K(a, x=0.36, z=-1.7, expr="tired", facing=-1, armL="rest", armR="rest"), main=False)], dress={"day": True}, dof=8, focus=[660.0, 0.15, -0.5])
# 38 "and shellfire." - MED shake: shell bursts, earth rains, she ducks
a, b = CUT[37], CUT[38]
sh(38, TD, "trenchDay", "ww1", "MED", frame([H(TD, 0.0, -1.7, s=DS)], "MED", yaw=5),
   [A("dsol", D(a, x=0.0, z=-1.7, expr="worried", facing=0, armL="rest", armR="rest"), D(a + 2, expr="panic", armL="chin", armR="chin"), D(a + 10, y=-0.32, tilt=10, tw=True)),
    A("t3", K(a, x=1.1, z=-2.1, expr="shock", facing=-1, armL="rest", armR="rest"), K(a + 3, armR="chin"), main=False)],
   dress={"day": True, "burst": [[a + 1, 2.2, -6.0], [a + 13, -2.6, -7.0]]}, dof=6)

# ================= Breaking down: the dugout =================
DUG = dict(x=-0.2, z=-1.25, mode="sit")  # fix 6b: was z -1.5, inside the crate stool (z -1.7..-1.3) that hid her lower half; now just in front of it
tremble = lambda a, n, k=3: [D(a + 2 * i, tilt=(k if i % 2 else -k)) for i in range(1, n)]
# 39 "But after ten days," - MCU: shivering in a dugout
a, b = CUT[38], CUT[39]
sh(39, DG, "candle", "ww1", "MCU", frame([H(DG, -0.2, -1.25, "sit", s=DS)], "MCU", yaw=6),
   [A("dsol", D(a, **DUG, expr="tired", facing=0, armL="fold", armR="fold"), *tremble(a, 14))], dof=12)
# 40 "the chills turn into fainting fits." - CU: hands trembling (insert)
a, b = CUT[39], CUT[40]
sh(40, DG, "candle", "ww1", "ECU", frame([(780 - 0.2, 0.95, -1.0)], "ECU", frac=0.4),
   [], dress={"ins": {"k": "hands", "x": -0.2, "y": 0.95, "z": -1.0, "s": 0.8}}, dof=6, focus=[779.8, 0.95, -1.0])
# 41 "fainting fits." - WIDE dutch: she collapses
# fix 6b: she used to stand at (-0.2, -1.6), inside the crate stool, and fall out of the left edge of frame. She now stands in
# the clear at (0.45, -0.9), in front of stool, table and bunk, and topples to screen-left (lean 76, pivot at her feet) inside the
# frame; the camera is raised and pitched down so the floor where she lands sits above the caption band.
a, b = CUT[40], CUT[41]
sh(41, DG, "candle", "ww1", "WIDE", frame([H(DG, 0.45, -0.9, s=DS), (780 + 0.45 - 1.25, 0.45, -0.9)], "WIDE", yaw=-6, frac=0.215, lift=1.6), roll=(0, -12),
   actors=[A("dsol", D(a, x=0.45, z=-0.9, expr="dazed", facing=0, armL="rest", armR="rest", lean=0), D(a + 4, lean=0), D(a + 16, lean=76, tw=True), D(a + 17, expr="crushed"))], dof=3)
# 42 "So you confess to a sergeant." - MED two-shot from a 3/4 angle: she (sitting on the crate) confesses, the sergeant listens
# round 2: was an over-the-shoulder with Dorothy as a foreground card cut by the left edge of the frame (owner saw her clipped);
# both heads are now framed (cards have no back view, so a true over-the-shoulder cannot be drawn).
a, b = CUT[41], CUT[42]
sh(42, DG, "candle", "ww1", "MED", frame([H(DG, -0.45, -0.95, "sit", s=DS), H(DG, 0.7, -2.0)], "MED", yaw=-15, frac=0.3),
   [A("dkhaki", D(a, x=-0.45, z=-0.95, mode="sit", expr="sad", facing=1, look=0.5, armL="rest", armR="rest")),
    A("sergeant", K(a, x=0.7, z=-2.0, expr="neutral", facing=-1, look=-0.4, armL="hip", armR="rest"), K(a + 30, expr="thoughtful"))], dof=10)
# 43 "Instead of a hero, the army sees a spy." - CU punch-in: shock turns to suspicion
a, b = CUT[42], CUT[43]
sh(43, DG, "candle", "ww1", "CU", frame([H(DG, 0.7, -2.0)], "CU", yaw=-10),
   [A("sergeant", K(a, x=0.7, z=-2.0, expr="shock", facing=-1, armL="hip", armR="rest"), K(a + 14, expr="suspicious", tilt=-4))], dof=14)

# ================= Arrest and interrogation (whip) =================
# 44 (whip in) "the army sees a spy." - MED push: military police grab her arms (trench, day)
a, b = CUT[43], CUT[44]
sh(44, TD, "trenchDay", "ww1", "MED", frame([H(TD, 0.0, -1.65, s=DS), H(TD, -0.45, -1.75), H(TD, 0.45, -1.75)], "MED", yaw=4),
   [A("dkhaki", D(a, x=0.0, z=-1.65, expr="panic", facing=0, armL="rest", armR="rest"), D(a + 26), D(b, x=0.4, walk=True)),
    A("mp0", K(a, x=-0.45, z=-1.75, expr="stern", facing=1, armL="rest", armR="reach"), K(a + 26), K(b, x=-0.05, walk=True)),
    A("mp1", K(a, x=0.45, z=-1.75, expr="cold", facing=-1, armL="rest", armR="reach"), K(a + 26), K(b, x=0.85, walk=True), main=False)], dress={"day": True}, dof=8)
GX = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]
OX = [-2.9, -1.95, -1.0, 1.0, 1.95, 2.9]
gens = lambda a, expr="stern": [A("gen%d" % i, K(a, x=x, z=-2.85, mode="sit", expr=expr if i % 2 else "suspicious", facing=(1 if x < 0 else -1), look=0.3 * (1 if x < 0 else -1), armL="rest", armR="rest"), main=False) for i, x in enumerate(GX)]
offs = lambda a: [A("so%d" % i, K(a, x=x, z=-3.3, expr="cold" if i % 2 else "stern", facing=(1 if x < 0 else -1), cross=bool(i % 2), armL="rest", armR="rest"), main=False) for i, x in enumerate(OX)]
DCH = dict(x=0.0, z=-0.95)  # round 2 (owner 2026-12-05 16:00): the chair is gone, Dorothy STANDS before the table
# fix 6b: the witness chair used to stand at z -0.9 turned to the table, so its back sat between the camera and Dorothy (and
# in front of the generals / the affidavit). sets_ww1.ts now puts it BEHIND her (centre z -1.2, back at z -1.4, facing the
# camera); shots without her hide it with dress nochair so it never cuts into the generals, the officers or the insert.
NOCH = {}  # round 2: the chair is hidden in every shot (sets_ww1.ts), so no per-shot dress is needed
# 45 "Six generals and twenty officers interrogate you." - WIDE: the long table, she is tiny in the chair
a, b = CUT[44], CUT[45]
sh(45, IR, "chateau", "ww1", "WIDE", frame([(900 - 0.45, 1.05, -2.4)], "WIDE", yaw=0, lift=0.4),
   gens(a) + offs(a) + [A("dkhaki", D(a, **DCH, scale=0.84, expr="nervous", facing=0, armL="rest", armR="rest"), main=False)], dof=2)
# 46 "They keep asking if you're a 'camp follower'," - CU punch-in: a general leans in
a, b = CUT[45], CUT[46]
sh(46, IR, "chateau", "ww1", "CU", frame([H(IR, -0.5, -2.85, "sit")], "CU", yaw=4),
   [A("gen2", K(a, x=-0.5, z=-2.85, mode="sit", expr="suspicious", facing=0, armL="rest", armR="rest", lean=0, scale=1.0), K(a + 18, lean=-7, tw=True), K(a + 20, armR="point"))], dress=NOCH, dof=14)
# 47 "and you don't know" - MED static: officers whisper to each other
a, b = CUT[46], CUT[47]
sh(47, IR, "chateau", "ww1", "MED", frame([H(IR, -1.25, -3.3), H(IR, -0.75, -3.3)], "MED", yaw=-4),
   [A("so1", K(a, x=-1.25, z=-3.3, expr="smug", facing=1, look=0.5, tilt=9, armL="rest", armR="chin")),
    A("so2", K(a, x=-0.75, z=-3.3, expr="suspicious", facing=-1, look=-0.4, tilt=-7, armL="rest", armR="rest"))], dress=NOCH, dof=8)
# 48 "it means prostitute." - MCU push: Dorothy blinks, confused
a, b = CUT[47], CUT[48]
sh(48, IR, "chateau", "ww1", "MCU", frame([H(IR, 0.0, -0.95, s=0.84)], "MCU", yaw=-5),
   [A("dkhaki", D(a, **DCH, scale=0.84, expr="dazed", facing=0, look=-0.4, armL="rest", armR="rest"), D(a + 16, look=0.4), D(a + 30, expr="nervous", look=0))], dof=12)
# 49 "So I often appeared to be telling lies." - high WIDE pull: she shrinks, standing alone before the table
a, b = CUT[48], CUT[49]
sh(49, IR, "chateau", "ww1", "WIDE", frame([(900 + 0.0, 0.9, -1.4)], "WIDE", lift=3.0, yaw=8), amt=1.4,
   actors=gens(a, "cold") + [A("dkhaki", D(a, **DCH, scale=0.84, expr="sad", facing=0, armL="rest", armR="rest", tilt=0, y=0), D(b, tilt=-10, y=-0.06, tw=True), main=False)], dof=2)
# 50 "They make you swear never to write a word." - CU push: the pen signs the affidavit
a, b = CUT[49], CUT[50]
sh(50, IR, "chateau", "ww1", "ECU", frame([(900 + 0.2, 0.95, -1.5)], "ECU", frac=0.4),
   [], dress=dict(NOCH, ins={"k": "affidavit", "x": 0.2, "y": 0.95, "z": -1.5, "s": 0.8, "f0": a, "f1": b}), dof=6, focus=[900.2, 0.95, -1.5])

# ================= Payoff (zoom-dissolves) =================
# 51 "And the woman who fooled the entire British Army?" - her silhouette alone on the fire-step, like the first shot
a, b = CUT[50], CUT[51]
sh(51, TN, "trenchNight", "cold", "WIDE", frame([H(TN, 0.1, -2.85, y=0.45, s=DS)], "WIDE", lift=-0.3, yaw=3),
   [A("dsol", D(a, **DOR1, expr="thoughtful", facing=0, look=0.3, armL="rest", armR="rest"), D(a + 40, look=-0.2))], dof=4)
# 52 "Ten years later, she's locked in an asylum," - asylum gates in the rain, 1925
a, b = CUT[51], CUT[52]
sh(52, AS, "rain", "cold", "WIDE", frame([(1320 + 0.0, 1.5, -4.2)], "WIDE", yaw=0, lift=0.2), [], dof=2)
# 53 "and she never comes out." - MCU slow pull out: Dorothy at a barred window; the pull ends wide on a lone small figure in the
#    dark-blue frame, echoing frame 0 (lone small figure, upper-middle, cold grade) for the loop
a, b = CUT[52], CUT[53]
sh(53, AS, "rain", "cold", "MCU", frame([H(AS, 14.0, -2.6, s=DS)], "MCU", yaw=0), amt=3.0,
   actors=[A("dold", D(a, x=14.0, z=-2.6, expr="sad", facing=0, look=0.2, armL="rest", armR="rest"), D(a + 30, look=-0.1))], dof=8)

# ---------------- transitions ----------------
# round 2: whip-slides and zoom-dissolves are real two-picture transitions drawn by Film.tsx (story keys slides / xfades), 6 frames
# at 30 fps centred on the cut (rival 12 / 11 frames at 60 fps). No dark dips any more (the rival's dissolves do not dip).
slides = [[CUT[n - 1], 6] for n in sorted(WHIP_IN)]
xfades = [[CUT[n - 1], 6] for n in sorted(ZOOM_IN)]
kicks = [[SLAM, 0.016], [CUT[12] + 9, 0.012], [STAMP, 0.016], [CUT[37] + 1, 0.02], [CUT[37] + 13, 0.018], [CUT[40] + 16, 0.014]]
st = S.write(kicks=kicks, dips=[], whips=[], voice="voice_h04_lawrence.wav", slides=slides, xfades=xfades)
print("cuts", CUT[:5], "...", CUT[-3:], "slides", slides, "xfades", xfades, "punch", PUNCH)
