"""Short h06_carrots: "Why Britain Told Everyone to Eat CARROTS" (WWII carrot myth that hid A.I. radar, John Cunningham).
75.0 s = 2250 f, 58 shots. New style (owner 2026-12-07, reference @claudeguyo): bright, saturated, cel, kid-friendly, comic beats
get punchy timing; engine features kept from h05 (push-ins, punch-ins, R->L whip-slides, zoom-dissolves + light leaks on time
jumps, whip-tilts, high / top-down / aerial angle changes). Sets: h06 pack (src/c3d/sets_c6.ts, SET 32..39).
Cameras in spherical form orb(set, look, dist, yaw, ELEVATION, fov, up) like h05. Captions: 1-2 words, centre 65 % (capMax/capY).
Run from reddit/c3d: python3 tools/h06_carrots.py"""
import json, math, os, re
from short_lib import Short, K, punch_cut, ROOT
from author import key, SET_X, cam_at

FR = 2250  # voice_h06_carrots.wav padded to exactly 75.0 s
S = Short("h06_carrots", FR)
A = S.A
V = -0.35  # sky: planes and chase cameras drift toward -z at 0.35 m/frame


def word_at(word, after=0):
    k = re.sub(r"[^\w']", "", word.lower())
    for ws in S.W.shots:
        for w in ws:
            if w[1] >= after and re.sub(r"[^\w']", "", w[0].lower()).startswith(k):
                return w[1]
    raise KeyError(word)


def cut(word, after=0, lead=2):
    return word_at(word, after) - lead


def orb(set_, look, dist, yaw=0.0, elev=8.0, fov=34.0, up=0.0):
    cx = SET_X[set_]; lx, ly, lz = look
    y, e = math.radians(yaw), math.radians(elev)
    p = [cx + lx + dist * math.sin(y) * math.cos(e), ly + dist * math.sin(e), lz + dist * math.cos(y) * math.cos(e)]
    ly2 = ly - up * 2 * dist * math.tan(math.radians(fov / 2))
    return {"p": [round(v, 4) for v in p], "l": [round(cx + lx, 4), round(ly2, 4), round(lz, 4)], "fov": fov}


def shiftz(c, dz):
    return {"p": [c["p"][0], c["p"][1], round(c["p"][2] + dz, 4)], "l": [c["l"][0], c["l"][1], round(c["l"][2] + dz, 4)], "fov": c["fov"]}


HEIGHT, PUNCH = {}, {}


def shot(n, a, b, set_, light, grade, cams, actors=(), dress=None, dof=8, focus=None, label="", tip=None):
    ks = [key(f, c, lin=(len(x) > 2 and x[2])) for x in cams for f, c in [x[:2]]]
    for c, z in PUNCH.get(n, []):
        ks = punch_cut(ks, int(c), z)
    o = {"id": "s%02d" % n, "a": int(a), "b": int(b), "set": set_, "light": light, "grade": grade, "size": "MED", "cams": ks, "actors": list(actors)}
    if dress: o["dress"] = dress
    if tip is not None: o["tipMax"] = tip
    S.SHOTS.append(o)
    fc = focus or cams[0][1]["l"]
    S.DOF.append({"f": int(a), "c": dof, "at": fc}); S.DOF.append({"f": int(b) - 1, "c": dof, "at": fc})
    e = lambda c: round(math.degrees(math.asin((c["p"][1] - c["l"][1]) / math.dist(c["p"], c["l"]))))
    HEIGHT[n] = (e(cams[0][1]), e(cams[-1][1]), label)


def P(who, a, x, z, main=True, **k):
    k.setdefault("armL", "rest"); k.setdefault("armR", "rest")
    return A(who, K(a, x=x, z=z, **k), main=main)


def fly(kind, a, b, x, y, z, yaw=0.0, pitch=0.0, roll=0.0, v=V, i=None, **kw):
    """straight flight: position at frame a = (x, y, z); drifts v m/f along -z (nose -z)"""
    o = {"k": kind, "p": [[a, x, y, z, yaw, pitch, roll], [b, x, y, round(z + v * (b - a), 3), yaw, pitch, roll]]}
    if i is not None: o["i"] = i
    o.update(kw); return o


def chase(set_, a, b, look, dist, yaw, elev, fov, push=0.0, v=V, up=0.0, dyaw=0.0, delev=0.0):
    c0 = orb(set_, look, dist, yaw, elev, fov, up)
    c1 = shiftz(orb(set_, look, dist * (1 - push), yaw + dyaw, elev + delev, fov, up), v * (b - a))
    return [(a, c0), (b, c1, True)]


# ---------------- cut frames (word starts - 2 f) ----------------
C = {1: 0}
CW = [(2, "German", 20), (3, "in", 40), (4, "and", 95), (5, "carrots", 140), (6, "It's", 170), (7, "and", 198), (8, "when", 248),
      (9, "Then", 288), (10, "John", 316), (11, "starts", 340), (12, "In", 390), (13, "and", 455), (14, "Then", 489), (15, "And", 510),
      (16, "The", 532), (17, "and", 570), (18, '"Cat', 612), (19, "So", 630), (20, "The", 690), (21, "he", 720), (22, "And", 765),
      (23, "Posters", 805), (24, "telling", 838), (25, "carrots", 866), (26, "in", 898), (27, "There's", 930), (28, "Doctor", 975),
      (29, "with", 998), (30, "Families", 1048), (31, "carrot", 1098), (32, "even", 1118), (33, "Now", 1150), (34, "reading", 1185),
      (35, "vegetables", 1240), (36, "But", 1270), (37, "Hidden", 1320), (38, "brand", 1352), (39, "radar", 1390), (40, "It", 1422),
      (41, "bounce", 1475), (42, "It's", 1540), (43, "and", 1580), (44, "The", 1638), (45, "where", 1672), (46, "long", 1705),
      (47, "And", 1748), (48, "Just", 1765), (49, "Nineteen", 1828), (50, "come", 1868), (51, "Britain", 1905), (52, "by", 1950),
      (53, "thousand", 2008), (54, "And", 2048), (55, "eighty", 2095), (56, '"Eat', 2150), (57, "see", 2183), (58, "Nope", 2205)]
for n, w, after in CW:
    C[n] = cut(w, after)
C[59] = FR
N = 58
for i in range(1, N + 1):
    assert C[i + 1] - C[i] >= 14, (i, C[i], C[i + 1])
T = lambda n: (C[n], C[n + 1])

for n, wd, z in [(13, "down", 1.2), (21, "carrots", 1.22), (32, "jam", 1.18), (53, "too", 1.15)]:
    c = word_at(wd, C[n] + 4)
    assert C[n] + 6 <= c <= C[n + 1] - 6, (n, wd, C[n], c, C[n + 1])
    PUNCH[n] = [(c, z)]

SKY, CK, KIT, KNOW, ST, CAVE, FARM, AIR, SPY = "sky", "cockpit", "kitchen40", "kitchen_now", "street40", "cave", "farm", "airfield", "spyroom"
NIGHT = ("toonNight", "c6night")
DAY = ("toonDay", "c6day")
NOPOP = [99999] * 4
POPPED = [0] * 4

# insert spot: card at kitchen local (0, 1.4, 3.5), camera straight on; frame height ~0.95 x card
INS_Y, INS_Z, INS_S = 1.4, 3.5, 2.2


def insert(n, k, f0=None, f1=None, d0=2.05, d1=1.82, label="insert"):
    a, b = T(n)
    ins = {"k": k, "x": 0.0, "y": INS_Y, "z": INS_Z, "s": INS_S, "f0": a if f0 is None else f0, "f1": b if f1 is None else f1}
    shot(n, a, b, KIT, "toonKitchen", "c6warm", [(a, orb(KIT, (0, INS_Y, INS_Z), d0, 0, 0, 30)), (b, orb(KIT, (0, INS_Y, INS_Z), d1, 0, 0, 30))],
         [], dress={"ins": ins}, dof=0, label=label)


def cun_sit(a, **k):
    k.setdefault("expr", "confident"); k.setdefault("facing", 0)
    return P("cun", a, 0.0, 0.0, y=0.38, mode="sit", **k)


# ======================= HOOK: night fighter =======================
# 1 "He's shooting down" - chase behind the black night fighter, a bomber ahead in the moonlight, guns firing (loop target)
a, b = T(1)
F1 = lambda a, b: fly("f", a, b, 0, 0, 0)
B1 = lambda a, b: fly("b", a, b, 2.0, 3.2, -30)
CAM1 = orb(SKY, (0.4, 0.64, -6), 40, 0, 18, 38)
shot(1, a, b, SKY, *NIGHT, [(a, CAM1), (b, shiftz(orb(SKY, (0.4, 0.64, -6), 37, 0, 17, 38), V * (b - a)), True)], [],
     dress={"planes": [F1(a, b), B1(a, b)], "tracers": [a + 6, b + 1]}, dof=0, label="chase behind, eye+9")
# 2 "German bombers" - LOW angle: three bombers in a V pass overhead against the moonlit sky
a, b = T(2)
shot(2, a, b, SKY, *NIGHT, chase(SKY, a, b, (3.0, -0.2, -18), 54, 25, -13, 44, push=0.08),
     [], dress={"planes": [fly("b", a, b, 0, 0, -20, i=0), fly("b", a, b, -15, -1.5, -8, i=1), fly("b", a, b, 15, -1.0, -10, i=2)]}, dof=0, label="LOW -26")
# 3 (whip-tilt) "in pitch-black skies," - AERIAL 74 deg high over the formation, moonlit fields far below; push down
a, b = T(3)
shot(3, a, b, SKY, *NIGHT, chase(SKY, a, b, (3.0, -0.2, -18), 110, -10, 62, 40, push=0.2),
     [], dress={"planes": [fly("b", a, b, 0, 0, -20, i=0), fly("b", a, b, -15, -1.5, -8, i=1), fly("b", a, b, 15, -1.0, -10, i=2)]}, dof=0, label="AERIAL 74, push")
# 4 "and Britain says his secret is..." - cockpit CU: Cunningham in flying helmet + goggles, smug on "secret"
a, b = T(4)
sec = word_at("secret", a)
shot(4, a, b, CK, "toonCockpit", "c6night", [(a, orb(CK, (0, 1.24, 0), 2.75, 14, 7, 34, up=0.16)), (b, orb(CK, (0, 1.24, 0), 2.4, 10, 6, 34, up=0.16))],
     [A("cun", K(a, x=0, z=0, y=0.38, mode="sit", expr="confident", facing=0, look=0.2, armL="rest", armR="rest"), K(sec - 2, expr="smug", look=0.0))], dof=10, label="eye CU")
# 5 "carrots." - comic sting: hero carrot spins in on sun rays
insert(5, "c6_carrot", label="insert carrot")

# ======================= 1940 =======================
# 6 (dissolve + leak) "It's nineteen forty," - AERIAL over moonlit Britain, bombers tiny far ahead
a, b = T(6)
shot(6, a, b, SKY, *NIGHT, chase(SKY, a, b, (0, -60, -120), 120, 0, 52, 42, push=0.1),
     [], dress={"planes": [fly("b", a, b, -10, -5, -90, i=0), fly("b", a, b, 8, -6, -80, i=1)], "beams": True}, dof=0, label="AERIAL 52")
# 7 "and German bombers hit Britain at night," - HIGH 38 deg over the blacked-out street, searchlights sweep, a warden walks
a, b = T(7)
shot(7, a, b, ST, "toonStreetN", "c6night", [(a, orb(ST, (0.0, 1.6, -4.6), 13, -14, 36, 42, up=0.05)), (b, orb(ST, (0.4, 1.6, -4.6), 11, -10, 32, 42, up=0.05))],
     [A("warden", K(a, x=-2.6, z=-4.4, expr="worried", facing=1, armL="rest", armR="rest"), K(b, x=0.6, walk=True), main=False)], dress={"night": True, "pop": NOPOP}, dof=0, label="HIGH 36")
# 8 "when nobody can see them." - LOW CU: the warden squints at the empty sky
a, b = T(8)
shot(8, a, b, ST, "toonStreetN", "c6night", [(a, orb(ST, (0.6, 1.5, -4.4), 2.6, 16, -16, 34, up=0.22)), (b, orb(ST, (0.6, 1.5, -4.4), 2.3, 12, -18, 34, up=0.22))],
     [A("warden", K(a, x=0.6, z=-4.4, expr="suspicious", facing=0, look=-0.4, armL="rest", armR="rest"), K(a + 18, look=0.5, expr="frozen"))], dress={"night": True, "pop": NOPOP}, dof=12, label="LOW -16")

# ======================= the pilot =======================
# 9 (slide) "Then one night pilot," - airfield, LOW hero angle: the black night fighter, Cunningham walks toward the lens
a, b = T(9)
shot(9, a, b, AIR, *NIGHT, [(a, orb(AIR, (0.4, 2.2, -5.0), 10.5, 18, -8, 44, up=0.06)), (b, orb(AIR, (0.4, 2.2, -5.0), 9.4, 14, -10, 44, up=0.06))],
     [A("cun", K(a, x=2.0, z=-2.6, expr="confident", facing=0, armL="rest", armR="rest"), K(b, x=0.9, z=-1.4, walk=True))], dof=0, label="LOW -8")
# 10 "John Cunningham," - eye-level 3/4 CU, plane nose behind him
a, b = T(10)
shot(10, a, b, AIR, *NIGHT, [(a, orb(AIR, (0.9, 1.42, -1.4), 2.9, -22, 4, 34, up=0.17)), (b, orb(AIR, (0.9, 1.42, -1.4), 2.6, -18, 4, 34, up=0.17))],
     [P("cun", a, 0.9, -1.4, expr="grin", facing=-1, look=-0.3)], dof=12, label="eye CU")
# 11 "starts finding them anyway." - HIGH 3/4: the fighter banks in behind a bomber
a, b = T(11)
f11 = {"k": "f", "p": [[a, -14, -5, 0, -12, 0, 28], [b, -2, -0.5, V * (b - a), 0, 0, 0]]}
shot(11, a, b, SKY, *NIGHT, chase(SKY, a, b, (-6.4, -1.6, -15), 48, -10, 18, 40, push=0.08, delev=6), [], dress={"planes": [f11, fly("b", a, b, 0, 3, -32)]}, dof=0, label="HIGH 32")
# 12 "In total darkness, he creeps up behind a bomber" - LOW behind: the fighter closes in on the bomber's tail
a, b = T(12)
f12 = {"k": "f", "p": [[a, 0, 0, 0, 0, 0, 0], [b, 0, 1.2, -20 + V * (b - a), 0, 2, 0]]}
shot(12, a, b, SKY, *NIGHT, chase(SKY, a, b, (0.5, 1.5, -18), 34, -6, -3, 38, push=0.05, dyaw=4), [], dress={"planes": [f12, fly("b", a, b, 1.0, 3.2, -44)]}, dof=0, label="LOW -3 behind")
# 13 "and shoots it down." - 3/4 from the side: tracers, a flash, the bomber smokes and tips away (punch on "down")
a, b = T(13)
dn = word_at("down", a)
shot(13, a, b, SKY, *NIGHT, chase(SKY, a, b, (0.2, 0.9, -8.4), 54, 18, 22, 40, push=0.06),
     [], dress={"planes": [fly("f", a, b, 0, 0, 0), fly("b", a, b, 0.5, 2.6, -24, hit=a + 12, smoke=a + 12, fall=dn)], "tracers": [a + 2, a + 16]}, dof=0, label="eye+12, 3/4")
# 14 "Then another." - HIGH 58: a second bomber smoking, falling; a parachute opens (crew safe)
a, b = T(14)
shot(14, a, b, SKY, *NIGHT, chase(SKY, a, b, (0, -2, -20), 36, 20, 58, 40, push=0.1),
     [], dress={"planes": [fly("b", a, b, 0, 0, -20, i=1, smoke=a - 30, fall=a - 6)], "chute": [[a + 4, 6, 4, -18]]}, dof=0, label="HIGH 58")
# 15 "And another." - LOW: the third bomber flashes, smokes, a yellow parachute pops
a, b = T(15)
shot(15, a, b, SKY, *NIGHT, chase(SKY, a, b, (0, 1, -20), 34, -24, -18, 40, push=0.08),
     [], dress={"planes": [fly("b", a, b, 0, 0, -20, i=2, hit=a + 2, smoke=a + 2, fall=a + 10)], "chute": [[a + 10, -5, 2, -16], [a + 14, 4, 1, -22]]}, dof=0, label="LOW -18")

# ======================= the newspapers =======================
# 16 (slide) "The newspapers go crazy" - HIGH 48 over the news stand: the newsboy waves papers, people rush in
a, b = T(16)
shot(16, a, b, ST, *DAY, [(a, orb(ST, (1.05, 0.9, -4.1), 9.6, 10, 40, 40, up=0.12)), (b, orb(ST, (1.05, 0.9, -4.1), 8.8, 6, 37, 40, up=0.12))],
     [A("nb0", K(a, x=0.5, z=-3.8, expr="laugh", facing=1, armL="rest", armR="raise", holdR="papers")),
      A("official", K(a, x=-1.3, z=-4.4, expr="shock", facing=1, armL="rest", armR="rest"), K(b, x=-0.5, walk=True), main=False),
      A("mum40", K(a, x=-0.8, z=-3.3, expr="shock", facing=1, armL="rest", armR="rest"), K(b, x=0.0, walk=True), main=False)],  # final pass: she walked in at the right edge / UI zone; now rushes in from the left
     dress={"papers": True, "pop": NOPOP}, dof=0, label="HIGH 48")
# 17 "and give him a nickname:" - eye-level MCU: the newsboy shouts the headline
a, b = T(17)
shot(17, a, b, ST, *DAY, [(a, orb(ST, (0.6, 1.08, -3.8), 2.7, 12, 2, 34, up=0.2)), (b, orb(ST, (0.6, 1.08, -3.8), 2.3, 8, 1, 34, up=0.2))],
     [A("nb0", K(a, x=0.6, z=-3.8, expr="laugh", facing=0, armL="rest", armR="raise", holdR="papers"), K(a + 20, expr="grin"))], dress={"papers": True, "pop": NOPOP}, dof=12, label="eye MCU")
# 18 '"Cat\'s Eyes."' - the front page slams in
insert(18, "c6_paper", d0=2.0, d1=1.9, label="insert paper")
# 19 "So how does one man see in the dark?" - cockpit CU push: he peers into the night
a, b = T(19)
shot(19, a, b, CK, "toonCockpit", "c6night", [(a, orb(CK, (0, 1.24, 0), 3.0, -16, 10, 34, up=0.16)), (b, orb(CK, (0, 1.24, 0), 2.45, -10, 6, 34, up=0.16))],
     [A("cun", K(a, x=0, z=0, y=0.38, mode="sit", expr="thoughtful", facing=0, look=-0.3, armL="rest", armR="rest"), K(a + 30, look=0.3))], dof=10, label="eye CU push")
# 20 "The official answer:" - the wireless announces
insert(20, "c6_radio", label="insert radio")
# 21 "he eats a lot of carrots." - airfield: Cunningham crunches a carrot (punch on "carrots")
MUNCH = {"e": [0.3, 0.34], "h": [0.12, 0.04], "front": True, "hold": "carrot", "ang": 20}
a, b = T(21)
shot(21, a, b, AIR, *NIGHT, [(a, orb(AIR, (0.9, 1.4, -1.4), 3.2, 12, 3, 34, up=0.18)), (b, orb(AIR, (0.9, 1.4, -1.4), 2.95, 8, 3, 34, up=0.18))],
     [A("cun", K(a, x=0.9, z=-1.4, expr="grin", facing=1, look=0.2, armL="rest", armR=MUNCH), K(a + 16, expr="smug"))], dof=12, label="eye CU")
# 22 "And it gets weirder." - comic beat: he side-eyes the lens mid-crunch, dutch roll, quick push; whip-tilt out
a, b = T(22)
shot(22, a, b, AIR, *NIGHT, [(a, orb(AIR, (0.9, 1.44, -1.4), 2.7, -8, 4, 32, up=0.15)), (b, orb(AIR, (0.9, 1.44, -1.4), 2.6, -8, 4, 32, up=0.15))],
     [A("cun", K(a, x=0.9, z=-1.4, expr="suspicious", facing=0, look=0.6, armL="rest", armR=MUNCH))], dof=12, label="eye CU dutch")
S.SHOTS[-1]["cams"][0]["roll"] = -6; S.SHOTS[-1]["cams"][-1]["roll"] = -10

# ======================= posters =======================
# 23 (tilt in) "Posters pop up everywhere" - eye level along the wall: posters pop in one by one
a, b = T(23)
POP23 = [a + 4, a + 9, a + 14, a + 19]
shot(23, a, b, ST, *DAY, [(a, orb(ST, (0.0, 1.8, -5.4), 8.2, -28, 6, 40, up=0.04)), (b, orb(ST, (0.0, 1.8, -5.4), 7.2, -22, 6, 40, up=0.04))], [],
     dress={"pop": POP23}, dof=0, label="eye wide")
# 24 "telling families" - a mother and daughter walk up and stop at the posters
a, b = T(24)
stop = a + 18
shot(24, a, b, ST, *DAY, [(a, orb(ST, (-0.2, 1.3, -4.6), 5.4, 18, 6, 38, up=0.12)), (b, orb(ST, (-0.2, 1.3, -4.6), 4.9, 14, 6, 38, up=0.12))],
     [A("mum40", K(a, x=-1.0, z=-4.55, expr="smile", facing=1, armL="rest", armR="rest"), K(stop, x=0.1, walk=True), K(stop + 2, facing=-1, look=-0.6, expr="thoughtful")),
      A("girl40", K(a, x=-1.5, z=-4.3, expr="grin", facing=1, armL="rest", armR="rest"), K(stop, x=-0.55, walk=True), K(stop + 2, facing=-1, look=-0.5, armR="point"))],
     dress={"pop": POPPED}, dof=8, label="eye 3/4")
# 25 "carrots help you see" - the poster itself
insert(25, "c6_poster", label="insert poster")
# 26 "in the blackout." - night street from 55 deg: a boy crunches a carrot in the blackout
a, b = T(26)
shot(26, a, b, ST, "toonStreetN", "c6night", [(a, orb(ST, (0.5, 0.8, -4.4), 9.0, 16, 55, 40)), (b, orb(ST, (0.8, 0.8, -4.4), 7.6, 12, 50, 40))],
     [A("boy40", K(a, x=-1.0, z=-4.4, expr="grin", facing=1, armL="rest", armR=MUNCH), K(b, x=1.6, walk=True))], dress={"night": True, "pop": POPPED}, dof=0, label="HIGH 55", tip=0.6)
# 27 "There's even a cartoon mascot," - push into the Doctor Carrot poster on the wall
a, b = T(27)
shot(27, a, b, ST, *DAY, [(a, orb(ST, (-1.2, 1.75, -5.43), 2.9, 0, 0, 34)), (b, orb(ST, (-1.2, 1.75, -5.43), 2.25, 0, 0, 34))], [], dress={"pop": POPPED}, dof=4, label="eye poster")
# 28 "Doctor Carrot," - LOW hero angle: Doctor Carrot himself on the pavement, bouncing (punch on "Carrot")
DRX, DRZ = 0.3, -4.5
a, b = T(28)
shot(28, a, b, ST, *DAY, [(a, orb(ST, (DRX, 1.2, DRZ), 4.6, 10, -14, 40, up=0.12)), (b, orb(ST, (DRX, 1.2, DRZ), 4.2, 6, -16, 40, up=0.12))], [],
     dress={"pop": POPPED, "drc": {"x": DRX, "z": DRZ}}, dof=6, focus=[SET_X[ST] + DRX, 1.2, DRZ], label="LOW -14")
# 29 "with a top hat and a briefcase." - MED: he tips the hat, then lifts the briefcase; crane up a little
a, b = T(29)
hat, bc = word_at("top", a), word_at("briefcase", a)
shot(29, a, b, ST, *DAY, [(a, orb(ST, (DRX, 1.45, DRZ), 3.4, -14, 2, 36, up=0.08)), (b, orb(ST, (DRX, 1.3, DRZ), 3.6, -18, 12, 36, up=0.08))], [],
     dress={"pop": POPPED, "drc": {"x": DRX, "z": DRZ, "tip": [hat - 2, hat + 8], "lift": [bc - 4, bc + 6]}}, dof=6, focus=[SET_X[ST] + DRX, 1.2, DRZ], label="eye -> 12 crane")

# ======================= the kitchen =======================
FAM = lambda a: [P("dad40", a, -0.45, -2.1, y=0.4, mode="sit", expr="grin", facing=1, look=0.3, main=False),
                 P("boy40", a, 0.45, -2.1, y=0.4, mode="sit", expr="laugh", facing=-1, look=-0.3, main=False)]
# 30 (slide) "Families start making carrot cake," - HIGH 58 dollhouse view: the family at the table, mum brings the cake
a, b = T(30)
shot(30, a, b, KIT, "toonKitchen", "c6warm", [(a, orb(KIT, (-0.3, 0.9, -1.6), 7.6, -10, 58, 40)), (b, orb(KIT, (-0.3, 0.9, -1.6), 6.6, -6, 52, 40))],
     FAM(a) + [A("mum40", K(a, x=-2.0, z=-1.5, expr="grin", facing=1, look=0.3, armL="rest", armR="offer"), K(a + 20, x=-1.2, walk=True))],
     dress={"food": ["cake"]}, dof=0, label="HIGH 58", tip=0.5)
# 31 "carrot pudding," - TOP-DOWN 84 on the table: cake, pudding, a plate of carrots
a, b = T(31)
shot(31, a, b, KIT, "toonKitchen", "c6warm", [(a, orb(KIT, (0.0, 0.85, -1.35), 2.6, 0, 84, 34)), (b, orb(KIT, (0.0, 0.85, -1.35), 2.2, 10, 85, 34))], [],
     dress={"food": ["cake", "pudding", "carrots", "jam"]}, dof=0, label="TOP 84")
# 32 "even carrot jam." - the jar (punch on "jam")
insert(32, "c6_jam", label="insert jam")

# ======================= imagined spies =======================
SP = lambda a, e0="suspicious", e1="thoughtful": [A("spy0", K(a, x=-0.42, z=-1.95, expr=e0, facing=1, look=0.2, armL="rest", armR="show", holdR="papers")),
                                                  A("spy1", K(a, x=0.42, z=-1.95, expr=e1, facing=-1, look=-0.2, armL="rest", armR="show", holdR="papers"))]
# 33 (dissolve + leak) "Now picture German spies" - eye-level wide in the lamp-lit office (imagined scene)
a, b = T(33)
shot(33, a, b, SPY, "toonLamp", "c6warm", [(a, orb(SPY, (0.0, 1.3, -1.8), 6.4, 0, 8, 40, up=0.08)), (b, orb(SPY, (0.0, 1.3, -1.8), 5.8, 2, 8, 40, up=0.08))], SP(a), dof=6, label="eye wide")
# 34 "reading British papers: 'Their weapon is...'" - MCU two-shot push, the penny slowly drops
a, b = T(34)
th = word_at("Their", a)
shot(34, a, b, SPY, "toonLamp", "c6warm", [(a, orb(SPY, (0.12, 1.42, -1.95), 5.0, 2, 4, 36, up=0.18)), (b, orb(SPY, (0.1, 1.42, -1.95), 4.7, 0, 3, 36, up=0.18))],
     [A("spy0", K(a, x=-0.42, z=-1.95, expr="thoughtful", facing=1, look=0.2, armL="rest", armR="show", holdR="papers"), K(th, expr="suspicious", look=0.6)),
      A("spy1", K(a, x=0.42, z=-1.95, expr="thoughtful", facing=-1, look=-0.2, armL="rest", armR="show", holdR="papers"), K(th + 6, expr="nervous", look=-0.6))], dof=10, label="eye MCU")
# 35 "vegetables?" - LOW CU: the second spy, shocked
a, b = T(35)
shot(35, a, b, SPY, "toonLamp", "c6warm", [(a, orb(SPY, (0.42, 1.42, -1.95), 2.7, -10, -10, 32, up=0.18)), (b, orb(SPY, (0.42, 1.42, -1.95), 2.4, -8, -12, 32, up=0.18))],
     [A("spy1", K(a, x=0.42, z=-1.95, expr="nervous", facing=0, look=0.0, armL="rest", armR="show", holdR="papers"), K(a + 3, expr="shock", take=1.6))], dof=12, label="LOW -10")

# ======================= the real secret =======================
# 36 (dissolve + leak) "But here's the real secret." - HIGH 50 into the cut-away cockpit, crane down
a, b = T(36)
shot(36, a, b, CK, "toonCockpit", "c6night", [(a, orb(CK, (0, 0.9, 0.0), 5.0, 30, 52, 38)), (b, orb(CK, (0, 1.0, 0.0), 3.6, 22, 38, 38))],
     [A("cun", K(a, x=0, z=0, y=0.38, mode="sit", expr="stern", facing=0, look=0.0, armL="rest", armR="rest"))], dof=0, label="HIGH 52 -> 38", tip=0.5)
# 37 "Hidden inside his plane" - 3/4 side of the night fighter, push into the fuselage
a, b = T(37)
shot(37, a, b, SKY, *NIGHT, chase(SKY, a, b, (0, 0.3, -2.0), 26, 140, 12, 40, push=0.3), [], dress={"planes": [fly("f", a, b, 0, 0, 0)]}, dof=0, label="eye+10 3/4 side")
# 38 "is a brand-new, top-secret radar." - the radar set; TOP SECRET stamp lands on "top-secret"
ts = word_at("top", C[38])
insert(38, "c6_radar", f0=ts - 19, f1=ts - 19 + 42, label="insert radar")
# 39 "radar." - the radar operator CU, green scope glow on his face
a, b = T(39)
shot(39, a, b, CK, "toonRadar", "c6radar", [(a, orb(CK, (5.1, 1.22, 0.05), 2.9, -24, 4, 34, up=0.15)), (b, orb(CK, (5.1, 1.22, 0.05), 2.6, -20, 4, 34, up=0.15))],
     [A("rop", K(a, x=5.0, z=0.0, y=0.38, mode="sit", expr="thoughtful", facing=1, look=0.6, armL="rest", armR="rest"))], dof=10, label="eye CU")
# 40 "It shoots out invisible radio waves" - behind the fighter: glowing pulses race toward the bomber
a, b = T(40)
shot(40, a, b, SKY, *NIGHT, chase(SKY, a, b, (0.2, 0.64, -6), 54, 10, 22, 40, push=0.08), [],
     dress={"planes": [fly("f", a, b, 0, 0, 0), fly("b", a, b, 1.0, 3.2, -30)], "waves": [a + 2, b + 80]}, dof=0, label="eye+12 behind")
# 41 "that bounce off the enemy plane and come back." - from the bomber's side looking back: echoes return to the fighter
a, b = T(41)
shot(41, a, b, SKY, *NIGHT, chase(SKY, a, b, (0.65, 2.08, -19.5), 46, 180, 20, 40, push=0.06), [],
     dress={"planes": [fly("f", a, b, 0, 0, 0), fly("b", a, b, 1.0, 3.2, -30)], "waves": [a - 52, b + 40]}, dof=0, label="eye+14 reverse")

# ======================= the cave =======================
# 42 (slide) "It's like shouting in a dark cave" - CU: a kid shouts into the cave, torch in hand
a, b = T(42)
shot(42, a, b, CAVE, "toonCave", "c6cave", [(a, orb(CAVE, (-1.8, 1.05, -0.6), 2.6, -14, 4, 34, up=0.16)), (b, orb(CAVE, (-1.8, 1.05, -0.6), 2.3, -10, 4, 34, up=0.16))],
     [A("kidc", K(a, x=-1.8, z=-0.6, expr="laugh", facing=1, look=0.6, armL="rest", armR="show", holdR="torch"))], dress={"echo": [a + 8, a + 60]}, dof=10, label="eye CU")
# 43 "and hearing the echo bounce off the wall." - wide: the sound rings fly to the far wall and back
a, b = T(43)
# final pass: the kid was out of frame (x -1.8 projected at -390..-790 px); he now stands nearer the wall, camera behind-left of him
shot(43, a, b, CAVE, "toonCave", "c6cave", [(a, orb(CAVE, (2.0, 1.1, -0.6), 5.5, -76, 8, 42, up=0.14)), (b, orb(CAVE, (2.0, 1.1, -0.6), 5.0, -76, 8, 42, up=0.14))],
     [A("kidc", K(a, x=0.2, z=-0.4, expr="laugh", facing=1, look=0.6, armL="rest", armR="show", holdR="torch"), K(a + 34, expr="grin"))], dress={"echo": [a, b + 10, 0.6], "torchAt": [0.6, 1.1, -0.3]}, dof=0, label="eye wide")
# 44 "The radar tells him exactly" - the scope: the blip slides to dead centre
insert(44, "c6_scope", label="insert scope")
# 45 "where the bomber is," - HIGH 50: a gold target ring locks on the bomber
a, b = T(45)
shot(45, a, b, SKY, *NIGHT, chase(SKY, a, b, (0.35, 1.1, -10.5), 54, 10, 40, 40, push=0.1), [],
     dress={"planes": [fly("f", a, b, 0, 0, 0), fly("b", a, b, 1.0, 3.2, -30)], "target": [a + 4, 0]}, dof=0, label="HIGH 50")
# 46 "long before his eyes can." - cockpit CU: he squints into the black (comic)
a, b = T(46)
shot(46, a, b, CK, "toonCockpit", "c6night", [(a, orb(CK, (0, 1.26, 0), 2.6, 6, 4, 32, up=0.15)), (b, orb(CK, (0, 1.26, 0), 2.55, 4, 4, 32, up=0.15))],
     [A("cun", K(a, x=0, z=0, y=0.38, mode="sit", expr="suspicious", facing=0, look=0.0, armL="rest", armR="rest"), K(a + 20, expr="frozen"))], dof=12, label="eye CU")

# ======================= the cover story =======================
# 47 "And the carrots?" - CU push on the plate of carrots
a, b = T(47)
shot(47, a, b, KIT, "toonKitchen", "c6warm", [(a, orb(KIT, (0.1, 0.9, -1.15), 1.4, 10, 22, 32)), (b, orb(KIT, (0.1, 0.9, -1.15), 1.05, 8, 20, 32))], [],
     dress={"food": ["carrots", "cake"]}, dof=6, focus=[SET_X[KIT] + 0.1, 0.88, -1.15], label="eye+22 CU")
# 48 "Just a handy story nobody corrected." - the smug official by the poster wall, tips his top hat to us
a, b = T(48)
shot(48, a, b, ST, *DAY, [(a, orb(ST, (-0.6, 1.5, -4.7), 3.4, 14, 4, 36, up=0.16)), (b, orb(ST, (-0.6, 1.5, -4.7), 2.9, 8, 3, 36, up=0.16))],
     [A("official", K(a, x=-0.6, z=-4.7, expr="smug", facing=0, look=0.2, armL="rest", armR="rest"), K(a + 24, expr="smile_closed", armR="thumbs"))], dress={"pop": POPPED}, dof=10, label="eye MCU")
# 49 "Nineteen of his twenty victories" - the scoreboard: 20 bombers, 19 under the moon
insert(49, "c6_tally", label="insert tally")
# 50 "come at night." - LOW: the fighter streaks across the big moon
a, b = T(50)
f50 = {"k": "f", "p": [[a, -26, 22, -62, -90, 0, -10], [b, 18, 23, -62, -90, 0, -10]]}
shot(50, a, b, SKY, *NIGHT, [(a, orb(SKY, (0, 20, -60), 64, 0, -14, 40)), (b, orb(SKY, (0, 20, -60), 60, 0, -15, 40), True)], [], dress={"planes": [f50]}, dof=0, label="LOW -14 moon")

# ======================= too many carrots =======================
# 51 "Britain grows so many carrots that" - sunny farm: the farmer and a barrow full of carrots
a, b = T(51)
shot(51, a, b, FARM, *DAY, [(a, orb(FARM, (0.2, 1.3, -2.8), 4.4, 8, 6, 38, up=0.12)), (b, orb(FARM, (0.2, 1.3, -2.8), 3.9, 4, 6, 38, up=0.12))],
     [P("farmer", a, 0.4, -2.6, expr="grin", facing=-1, look=-0.3, armR="thumbs")], dof=8, label="eye")
# 52 (dissolve + leak) "by nineteen forty-two, it has a hundred" - crane UP from the farmer to reveal the carrot mountain
a, b = T(52)
shot(52, a, b, FARM, *DAY, [(a, orb(FARM, (1.0, 1.6, -4.0), 6.0, 10, 8, 40, up=0.05)), (b, orb(FARM, (2.6, 2.6, -11.0), 24, 4, 34, 40))],
     [P("farmer", a, 0.4, -2.6, expr="shock", facing=1, look=0.6, main=False)], dof=0, label="eye 8 -> crane HIGH 34", tip=0.5)
# 53 "thousand tons too many." - AERIAL 72 over the mountain, the farmer stranded on the top (punch on "too")
a, b = T(53)
shot(53, a, b, FARM, *DAY, [(a, orb(FARM, (4.0, 4.0, -16.0), 30, 10, 72, 40)), (b, orb(FARM, (4.0, 4.0, -16.0), 25, 18, 74, 40))],
     [P("farmer", a, 4.0, -16.0, y=5.6, expr="shock", facing=0, armR="wave", main=False)], dof=0, label="AERIAL 72", tip=0.9)

# ======================= today =======================
# 54 (dissolve + leak) "And the story works so well that," - HIGH 55 into today's kitchen
a, b = T(54)
TODAY = lambda a, e0="smile", e1="suspicious": [P("parent", a, -1.15, -1.55, expr=e0, facing=1, look=0.4, armR="point"),
                                                P("kidnow", a, 0.0, -2.1, y=0.4, mode="sit", expr=e1, facing=0, look=0.3, armR=MUNCH)]
shot(54, a, b, KNOW, "toonKitchen", "c6day", [(a, orb(KNOW, (-0.3, 0.9, -1.6), 7.2, -12, 56, 40)), (b, orb(KNOW, (-0.3, 0.9, -1.6), 6.2, -8, 50, 40))],
     TODAY(a), dress={"modern": True, "food": ["carrots"]}, dof=0, label="HIGH 56", tip=0.5)
# 55 "eighty years later, parents still say it." - eye-level two-shot
a, b = T(55)
shot(55, a, b, KNOW, "toonKitchen", "c6day", [(a, orb(KNOW, (-0.47, 1.2, -1.8), 6.6, 6, 6, 38, up=0.1)), (b, orb(KNOW, (-0.47, 1.2, -1.8), 6.0, 4, 6, 38, up=0.1))],
     TODAY(a, "warm", "suspicious"), dress={"modern": True, "food": ["carrots"]}, dof=6, label="eye two-shot")
# 56 '"Eat your carrots, they help' - parent CU, pointing at the plate
a, b = T(56)
shot(56, a, b, KNOW, "toonKitchen", "c6day", [(a, orb(KNOW, (-1.15, 1.42, -1.55), 2.8, 16, 2, 34, up=0.18)), (b, orb(KNOW, (-1.15, 1.42, -1.55), 2.5, 12, 2, 34, up=0.18))],
     [P("parent", a, -1.15, -1.55, expr="warm", facing=1, look=0.5, armR="point")], dress={"modern": True, "food": ["carrots"]}, dof=12, label="eye CU")
S.SHOTS[-1]["actors"][0]["talk"] = [[a, b]]
# 57 'see in the dark."' - the kid, unconvinced, carrot in hand (low CU)
a, b = T(57)
shot(57, a, b, KNOW, "toonKitchen", "c6day", [(a, orb(KNOW, (0.0, 1.04, -2.1), 2.7, 8, 9, 34, up=0.18)), (b, orb(KNOW, (0.0, 1.04, -2.1), 2.5, 6, 8, 34, up=0.18))],
     [P("kidnow", a, 0.0, -2.1, y=0.4, mode="sit", expr="suspicious", facing=0, look=0.4, armR=MUNCH)], dress={"modern": True, "food": ["carrots"]}, dof=12, label="LOW CU")
# 58 (slide) "Nope. That was radar." - back in the night sky: radar pulses fly; the camera settles EXACTLY on frame 0 (loop)
a, b = T(58)
shot(58, a, b, SKY, *NIGHT, [(a, shiftz(orb(SKY, (0.4, 0.64, -6), 47, 0, 20, 38), -V * (FR - a))), (b - 1, shiftz(CAM1, V * (-1)), True), (b, CAM1, True)], [],
     dress={"planes": [F1(0, 1) | {"p": [[a, 0, 0, round(-V * (FR - a), 3), 0, 0, 0], [FR, 0, 0, 0, 0, 0, 0]]}, B1(0, 1) | {"p": [[a, 2.0, 3.2, round(-30 - V * (FR - a), 3), 0, 0, 0], [FR, 2.0, 3.2, -30, 0, 0, 0]]}],
            "waves": [a + 2, b - 12]}, dof=0, label="chase -> frame 0 (loop)")

# ---------------- transitions ----------------
slides = [[C[n], 6] for n in (9, 16, 30, 42, 58)]
xfades = [[C[n], 6] for n in (6, 33, 36, 52, 54)]
tilts = [[C[n], 6] for n in (3, 23)]
leaks = [[C[n] - 8, 22] for n in (6, 33, 52, 54)]
kicks = [[S.SHOTS[12]["a"] + 12, 0.02], [dn, 0.016], [S.SHOTS[14]["a"] + 2, 0.016], [ts, 0.014], [C[5] + 1, 0.012]]
st = S.write(kicks=kicks, dips=[], whips=[], voice="voice_h06_carrots.wav", slides=slides, xfades=xfades)
st["tilts"] = tilts; st["leaks"] = leaks; st["tipCards"] = True; st["capMax"] = 2; st["capY"] = 0.65
out = os.path.join(ROOT, "story", "h06_carrots.json")
json.dump(st, open(out, "w"), separators=(",", ":"))
assert len(S.SHOTS) == N, len(S.SHOTS)
# QA frames for the Actions stills run: one mid frame per shot + both ends of the crane shots + the loop pair
fr = {}
for s in S.SHOTS:
    fr[str((s["a"] + s["b"]) // 2)] = s["id"]
for n in (13, 29, 52):
    s = S.SHOTS[n - 1]; fr[str(s["b"] - 2)] = s["id"] + "z"
fr["0"] = "loop0"; fr[str(FR - 1)] = "loopEnd"
json.dump({"frames": sorted(int(f) for f in fr), "labels": fr}, open(os.path.join(ROOT, "story", "qa_frames_h06_carrots.json"), "w"))
with open(os.path.join(ROOT, "story", "h06_carrots_heights.md"), "w") as fh:
    fh.write("| shot | frames | elev start -> end (deg) | camera |\n|---|---|---|---|\n")
    for n in range(1, N + 1):
        s = S.SHOTS[n - 1]; e0, e1, lab = HEIGHT[n]; fh.write(f"| {s['id']} | {s['a']}-{s['b']} | {e0} -> {e1} | {lab} |\n")
lens = [s["b"] - s["a"] for s in S.SHOTS]
print("shots", len(S.SHOTS), "median %.2f s" % (sorted(lens)[len(lens) // 2] / 30), "min", min(lens), "max", max(lens), "qa frames", len(fr))
print("slides", slides, "xfades", xfades, "tilts", tilts, "punch", PUNCH)
