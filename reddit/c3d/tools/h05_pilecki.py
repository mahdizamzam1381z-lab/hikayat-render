"""Short h05_pilecki: "Witold Pilecki, Auschwitz 1940-43" (true history), 74.07 s = 2222 f, 58 shots.
Built on the h04 structure (cuts on word starts, punch cuts, slides / zoom-dissolves) with the owner's round-3 camera brief
(2026-12-06): every scene ALTERNATES camera height like the rival - eye-level / low close-ups, then a cut (or whip-tilt) to a
HIGH angle (camera elevation 60-85 deg looking down) or an AERIAL over the camp / street / forest, with crane moves INSIDE shots
(crane-ups 40-70 %/s pull-outs on reveals, aerial push-ins ~20 %/s, crane-downs). Cameras are written in spherical form
(look point, distance, yaw, ELEVATION, fov) so the height of every shot is explicit; table HEIGHT below lists them.
Sets: WWII pack (src/c3d/sets_ww2.ts). Whip-slides R->L only. Whip-tilts (camera tilts up into a hard cut) and light leaks on
time jumps are new engine keys (Film.tsx `tilts`, `leaks`). Actor cards tip toward high cameras (`tipCards`).
Run from reddit/c3d: python3 tools/h05_pilecki.py"""
import json, math, os, re
from short_lib import Short, K, punch_cut, ROOT
from author import key, SET_X

FR = 2233  # 74.433 s (re-paced 2026-12-06 07:45: gaps capped 0.15 s); voice_h05_pilecki.wav is padded to exactly this length
S = Short("h05_pilecki", FR)
A = S.A
DS = 1.0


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
    """camera on a sphere around a LOCAL look point (x, y, z): yaw 0 = camera on the +z side, + swings to +x; elev = degrees
    above the horizontal (negative = low angle looking up)."""
    cx = SET_X[set_]; lx, ly, lz = look
    y, e = math.radians(yaw), math.radians(elev)
    p = [cx + lx + dist * math.sin(y) * math.cos(e), ly + dist * math.sin(e), lz + dist * math.cos(y) * math.cos(e)]
    # up > 0: after placing the camera, aim it lower by `up` x frame height so the subject sits in the upper-middle (Shorts
    # framing: faces at ~30-40 % height, clear of the caption band at 58-74 %)
    ly2 = ly - up * 2 * dist * math.tan(math.radians(fov / 2))
    return {"p": [round(v, 4) for v in p], "l": [round(cx + lx, 4), round(ly2, 4), round(lz, 4)], "fov": fov}


HEIGHT = {}  # shot id -> (start elevation, end elevation, label)
PUNCH = {}


def shot(n, a, b, set_, light, grade, cams, actors=(), dress=None, dof=8, focus=None, label=""):
    """cams = list of (frame, cam) or (frame, cam, lin); first frame must be a, last b"""
    ks = [key(f, c, lin=(len(x) > 2 and x[2])) for x in cams for f, c in [x[:2]]]
    for c, z in PUNCH.get(n, []):
        ks = punch_cut(ks, int(c), z)
    o = {"id": "s%02d" % n, "a": int(a), "b": int(b), "set": set_, "light": light, "grade": grade, "size": "MED", "cams": ks, "actors": list(actors)}
    if dress: o["dress"] = dress
    S.SHOTS.append(o)
    fc = focus or cams[0][1]["l"]
    S.DOF.append({"f": int(a), "c": dof, "at": fc}); S.DOF.append({"f": int(b) - 1, "c": dof, "at": fc})
    e0 = math.degrees(math.asin((cams[0][1]["p"][1] - cams[0][1]["l"][1]) / math.dist(cams[0][1]["p"], cams[0][1]["l"])))
    e1 = math.degrees(math.asin((cams[-1][1]["p"][1] - cams[-1][1]["l"][1]) / math.dist(cams[-1][1]["p"], cams[-1][1]["l"])))
    HEIGHT[n] = (round(e0), round(e1), label)


def P(who, a, x, z, main=True, **k):
    return A(who, K(a, x=x, z=z, **k), main=main)


def Pk(who, *keys, main=True):
    return A(who, *keys, main=main)


# ---------------- cut frames (word starts - 2 f) ----------------
C = {}
C[1] = 0
C[2] = cut("the", 70)               # "the deadliest camp on Earth"
C[3] = cut("and", 115)              # "and nobody knows your real name"
C[4] = cut("One", 160)
C[5] = cut("and", 185)              # "and the Gestapo"
C[6] = cut("wipes", 200)
C[7] = cut("Months", 250)
C[8] = cut("the", 300)              # "the Polish underground"
C[9] = cut("needs", 325)
C[10] = cut("So", 375)
C[11] = cut("going", 425)
C[12] = cut("You", 450)             # "You take the papers"
C[13] = cut("everyone", 480)
C[14] = cut("Tomasz", 520)
C[15] = cut("The", 560)             # "The Germans raid"
C[16] = cut("and", 605)             # "and instead of running"
C[17] = cut("you", 635)             # "you let them take you"
C[18] = cut("Two", 660)
C[19] = cut("You", 712)             # "You haul stones"
C[20] = cut("you", 738)             # "you starve"
C[21] = cut("you", 755)             # "you survive pneumonia"
C[22] = cut("But", 790)
C[23] = cut("you", 810)             # "you whisper"
C[24] = cut("Cells", 850)
C[25] = cut("grow", 885)
C[26] = cut("inside", 940)
C[27] = cut("Released", 965)
C[28] = cut("out", 1010)
C[29] = cut("Your", 1035)
C[30] = cut("from", 1062)
C[31] = cut("Then", 1100)
C[32] = cut("starts", 1125)
C[33] = cut("one", 1160)
C[34] = cut("In", 1190)
C[35] = cut("you", 1215)            # "you take the night shift"
C[36] = cut("outside", 1260)
C[37] = cut("You", 1298)            # "You force a metal door"
C[38] = cut("cut", 1330)
C[39] = cut("and", 1360)            # "and run"
C[40] = cut("Bullets", 1385)
C[41] = cut("You", 1420)            # "You don't stop"
C[42] = cut("Days", 1458)
C[43] = cut("Its", 1508)
C[44] = cut("The", 1530)            # "The real Tomasz Serafinski"
C[45] = cut("You", 1580)            # "You survive the war"
C[46] = cut("But", 1612)
C[47] = cut("Poland's", 1645)
C[48] = cut("arrest", 1695)
C[49] = cut("They", 1714)
C[50] = cut("At", 1764)
C[51] = cut("you", 1786)            # "you tell your wife"
C[52] = cut('"Auschwitz', 1815)
C[53] = cut("In", 1884)
C[54] = cut("and", 1940)            # "and your grave is never found"
C[55] = cut("For", 1988)
C[56] = cut("The", 2078)            # "The only known man"
C[57] = cut("into", 2117)
C[58] = cut("Officially", 2160)
C[59] = FR
N = 58
for i in range(1, N + 1):
    assert C[i + 1] - C[i] >= 12, (i, C[i], C[i + 1])
T = lambda n: (C[n], C[n + 1])

# ---------------- punch cuts on stressed words ----------------
for n, wd, z in [(10, "unthinkable", 1.25), (14, "Serafi", 1.3), (33, "one", 1.2), (44, "Serafi", 1.25), (52, "game", 1.12)]:
    c = word_at(wd, C[n] + 6)
    assert C[n] + 6 <= c <= C[n + 1] - 6, (n, wd, C[n], c, C[n + 1])
    PUNCH[n] = [(c, z)]

# ---------------- cast helpers ----------------
PR_ROW = [-4.0, -3.0, -2.0, -1.0, 1.0, 2.0, 3.0, 4.0]  # roll-call line at z -6 (Pilecki at x 0)
PR_ROW2 = [-3.5, -2.5, -1.5, 1.5, 2.5, 3.5]               # second row z -7.3


def rollcall(a, skip=(), expr="tired", z=-6.0):
    out = []
    for i, x in enumerate(PR_ROW):
        if i in skip: continue
        out.append(A("pr%d" % i, K(a, x=x, z=z + 0.06 * math.sin(i * 2.3), expr=expr if i % 3 else "sad", facing=0, look=0.2 * math.sin(i), armL="rest", armR="rest"), main=False))
    for j, x in enumerate(PR_ROW2):
        out.append(A("pr%d" % (8 + j), K(a, x=x, z=z - 1.3, expr="tired", facing=0, armL="rest", armR="rest"), main=False))
    return out


def pil(a, x=0.0, z=-6.0, who="ppris", **k):
    k.setdefault("expr", "stern"); k.setdefault("facing", 0); k.setdefault("armL", "rest"); k.setdefault("armR", "rest")
    return A(who, K(a, x=x, z=z, **k))


CAMP, CAMPN, BAR, WAR, CEL, BAK, FOR, SAFE, PRI, CRT = "camp", "camp_night", "barracks", "warsaw", "cellar", "bakery_in", "forest", "safehouse", "prison", "court"
DAY = ("camp", "camp")
NIGHT = ("campNight", "cold")

# ======================= COLD OPEN: roll call =======================
# 1 "You're prisoner 4859 in Auschwitz," - CU on Pilecki's chest number + face at eye level, then ONE continuous crane UP and
#    BACK (pull-out ~60 %/s) to a 55-deg high angle over the whole roll-call line between the brick blocks
a, b = T(1)
LOOK0 = (0.0, 1.12, -6.0)
K1a = orb(CAMP, LOOK0, 2.35, 0, 2, 34, up=0.1)
shot(1, a, b, CAMP, *DAY, [(a, K1a), (a + 18, orb(CAMP, LOOK0, 2.5, 0, 3, 34)), (b, orb(CAMP, (0, 0.6, -6.6), 15.0, 8, 55, 40))],
     [pil(a, expr="stern", look=0.0)] + rollcall(a) + [P("gd0", a, -6.0, -3.6, main=False, expr="stern", facing=1, armL="rest", armR="rest")],
     dof=6, focus=[SET_X[CAMP], 1.1, -6.0], label="eye CU -> crane up to high 55")
# 2 "the deadliest camp on Earth," - AERIAL: the whole camp from very high (70 deg), push-in ~20 %/s + crane down a little
a, b = T(2)
shot(2, a, b, CAMP, *DAY, [(a, orb(CAMP, (0, 0, -18), 95, 20, 72, 40)), (b, orb(CAMP, (0, 0, -16), 70, 12, 64, 40))],
     rollcall(a), dof=0, label="AERIAL 72 -> 64, push-in")
# 3 "and nobody knows your real name." - LOW angle MCU (camera 0.9 m, looking up), a guard walks behind the line
a, b = T(3)
shot(3, a, b, CAMP, *DAY, [(a, orb(CAMP, (0.05, 1.45, -6.0), 2.9, -14, -12, 34, up=0.2)), (b, orb(CAMP, (0.05, 1.45, -6.0), 2.5, -8, -14, 34, up=0.2))],
     [pil(a, expr="nervous", look=-0.3), A("gd1", K(a, x=-2.5, z=-8.8, expr="stern", facing=1, armL="rest", armR="rest"), K(b, x=1.5, walk=True), main=False)] + rollcall(a, skip=(3, 4)),
     dof=12, label="LOW -12")
# 4 "One wrong word," - eye-level CU two-shot: a prisoner leans to his ear
a, b = T(4)
shot(4, a, b, CAMP, *DAY, [(a, orb(CAMP, (0.5, 1.42, -6.0), 4.3, 18, 4, 32, up=0.17)), (b, orb(CAMP, (0.5, 1.42, -6.0), 3.9, 14, 4, 32, up=0.17))],
     [pil(a, expr="worried", look=0.5), A("pr4", K(a, x=1.0, z=-6.05, expr="nervous", facing=-1, look=-0.5, armL="rest", armR="rest", tilt=-8))], dof=14, label="eye")
# 5 "and the Gestapo" - VERY LOW angle (camera 0.35 m): the camp Gestapo man strides toward the lens, a tower above him
a, b = T(5)
shot(5, a, b, CAMP, *DAY, [(a, orb(CAMP, (0, 1.5, -4.0), 3.6, -6, -20, 36, up=0.16)), (b, orb(CAMP, (0, 1.5, -3.4), 3.0, -4, -22, 34, up=0.16))],
     [A("gestapo", K(a, x=0.0, z=-4.2, expr="cold", facing=0, armL="hip", armR="rest"), K(b, z=-3.2, walk=True))], dof=10, label="LOW -20 (very low)")
# 6 "wipes out your whole secret army." - whip-TILT up into a near top-down (80 deg) over the roll-call square; crane UP fast
a, b = T(6)
shot(6, a, b, CAMP, *DAY, [(a, orb(CAMP, (0, 0, -6.5), 13, 0, 80, 40)), (b, orb(CAMP, (0, 0, -7), 34, 0, 82, 40))],
     rollcall(a) + [pil(a, look=0.0), A("gestapo", K(a, x=0.0, z=-3.4, expr="cold", facing=0, armL="hip", armR="rest"), main=False)], dof=0, label="TOP 80 -> 82 crane up (pull-out)")

# ======================= FLASHBACK 1940: the underground (zoom-dissolve + light leak) =======================
# fix round 1 (owner 2026-12-07): in s07 Pilecki stood IN FRONT of the table and his card, tipped back toward the 74-deg camera, lay ON
# the table; ug2 behind the back chair tipped THROUGH the back wall (faint ghost). Now the three underground men sit at the table ends /
# stand behind it (sitters at y 0.4 = ON the chair seats), Pilecki sits on the back chair (behind the table, facing the lens), the lamp is clear of every head, and s07 caps the
# card tip at 0.5 rad (story shot key tipMax) so no card reaches the back wall (z -3.2). Checked by projection (work/h05_pilecki/fix1).
UG = lambda a: [P("ug0", a, -1.15, -1.4, y=0.4, mode="sit", expr="stern", facing=1, look=0.3, armL="rest", armR="point"), P("ug1", a, 1.15, -1.4, y=0.4, mode="sit", expr="thoughtful", facing=-1, look=-0.3, armL="rest", armR="rest"),
                P("ug2", a, -0.55, -2.15, expr="worried", facing=1, look=0.2, armL="rest", armR="rest")]
UG_PIL = lambda a, main=True: P("pciv", a, 0.0, -2.25, y=0.4, main=main, mode="sit", expr="thoughtful", facing=0, look=0.0, armL="rest", armR="rest")
# 7 "Months earlier, in nineteen forty," - HIGH 72-deg dollhouse view straight into the roofless cellar, crane DOWN
a, b = T(7)
shot(7, a, b, CEL, "cellar", "amber", [(a, orb(CEL, (0, 0.8, -1.5), 8.5, -10, 74, 40)), (b, orb(CEL, (0, 0.8, -1.6), 7.6, -4, 62, 40))],
     UG(a) + [UG_PIL(a)], dress={"ins": {"k": "w2_campmap", "x": 0.0, "y": 0.815, "z": -1.4, "s": 1.6, "flat": True}}, dof=0, label="HIGH 74 -> 62 crane down")
S.SHOTS[-1]["tipMax"] = 0.5
# 8 "the Polish underground" - eye-level 3/4 MED around the lamp
a, b = T(8)
shot(8, a, b, CEL, "cellar", "amber", [(a, orb(CEL, (0.0, 1.1, -1.6), 7.5, -8, 8, 40, up=0.1)), (b, orb(CEL, (0.0, 1.1, -1.6), 7.0, -6, 8, 40, up=0.1))],
     UG(a) + [UG_PIL(a, main=False)], dress={"ins": {"k": "w2_campmap", "x": 0.0, "y": 0.815, "z": -1.4, "s": 1.6, "flat": True}}, dof=8, label="eye 3/4")
# 9 "needs eyes inside this new camp." - top-down insert: the pencil plan of the camp, a red ring + "?" drawn on
a, b = T(9)
shot(9, a, b, CEL, "cellar", "amber", [(a, orb(CEL, (0, 0.815, -1.4), 2.2, 0, 84, 30)), (b, orb(CEL, (0, 0.815, -1.4), 1.7, 6, 86, 30))],
     [], dress={"ins": {"k": "w2_campmap", "x": 0.0, "y": 0.815, "z": -1.4, "s": 1.6, "flat": True, "f0": a + 4, "f1": b - 4}}, dof=4, focus=[SET_X[CEL], 0.82, -1.4], label="TOP insert 84")
# 10 "So you agree to the unthinkable:" - LOW hero CU of Pilecki under the lamp; punch-in on "unthinkable"
a, b = T(10)
shot(10, a, b, CEL, "cellar", "amber", [(a, orb(CEL, (-0.25, 1.44, -0.65), 2.6, 10, -16, 34, up=0.2)), (b, orb(CEL, (-0.25, 1.44, -0.65), 2.3, 6, -18, 34, up=0.2))],
     [P("pciv", a, -0.25, -0.65, expr="thoughtful", facing=0, look=-0.2, armL="rest", armR="rest"), Pk("pciv", K(a, x=-0.25, z=-0.65, expr="thoughtful", facing=0, armL="rest", armR="rest"), K(a + 14, expr="stern"))][1:],
     dof=12, label="LOW -16")
# 11 (slide) "going in." - AERIAL over the camp gate from outside, push-in ~20 %/s + crane down
a, b = T(11)
shot(11, a, b, CAMP, *DAY, [(a, orb(CAMP, (0, 1.5, 8), 48, -18, 52, 40)), (b, orb(CAMP, (0, 1.5, 8.5), 36, -12, 44, 40))], [], dof=0, label="AERIAL 52 -> 44 push-in")

# ======================= the papers =======================
# 12 "You take the papers of a man" - top-down insert on the cellar table: a hand takes the papers in another man's name
a, b = T(12)
shot(12, a, b, CEL, "cellar", "amber", [(a, orb(CEL, (0, 0.815, -1.4), 2.1, 0, 84, 30)), (b, orb(CEL, (0, 0.815, -1.45), 1.85, -4, 85, 30))],
     [], dress={"ins": {"k": "w2_idcard", "x": 0.0, "y": 0.815, "z": -1.4, "s": 1.6, "flat": True, "f0": a + 4, "f1": b - 2}}, dof=4, focus=[SET_X[CEL], 0.82, -1.4], label="TOP insert 84")
# 13 "everyone thinks is dead:" - eye-level MCU, dutch: Pilecki studies the papers
a, b = T(13)
shot(13, a, b, CEL, "cellar", "amber", [(a, orb(CEL, (-0.25, 1.4, -0.65), 2.7, -12, 3, 34, up=0.17)), (b, orb(CEL, (-0.25, 1.4, -0.65), 2.4, -16, 3, 34, up=0.17))],
     [P("pciv", a, -0.25, -0.65, expr="thoughtful", facing=1, look=0.2, armL="rest", armR="show", holdR="papers")], dof=12, label="eye dutch")
S.SHOTS[-1]["cams"][0]["roll"] = -4; S.SHOTS[-1]["cams"][-1]["roll"] = -6
# 14 "Tomasz Serafinski." - the name, top-down, punch-in on "Serafinski"
a, b = T(14)
shot(14, a, b, CEL, "cellar", "amber", [(a, orb(CEL, (0.1, 0.815, -1.42), 1.4, 0, 86, 30)), (b, orb(CEL, (0.12, 0.815, -1.42), 1.25, 0, 86, 30))],
     [], dress={"ins": {"k": "w2_idname", "x": 0.0, "y": 0.815, "z": -1.4, "s": 1.6, "flat": True}}, dof=4, focus=[SET_X[CEL], 0.82, -1.4], label="TOP insert 86")

# ======================= Warsaw round-up =======================
CIV = lambda a, b: [A("wc%d" % i, K(a, x=x0, z=z0, expr="panic", facing=0, armL="rest", armR="rest"), K(b, x=x1, walk=True), main=False)
                    for i, (x0, x1, z0) in enumerate([(-5.5, 3.0, -4.7), (4.5, -3.5, -3.6), (-2.0, 4.5, -0.5), (6.0, -2.0, -4.2)])]
# 15 (slide) "The Germans raid your Warsaw street," - AERIAL 62 deg over the street: lorries, guards, people running; crane DOWN
a, b = T(15)
shot(15, a, b, WAR, "warsaw", "warsaw", [(a, orb(WAR, (0, 0.5, -3), 42, 14, 62, 40)), (b, orb(WAR, (0, 0.5, -3), 30, 8, 52, 40))],
     CIV(a, b) + [A("gd%d" % i, K(a, x=x, z=-1.0, expr="stern", facing=-1 if x > 0 else 1, armL="rest", armR="point" if i == 1 else "rest"), K(b, x=x * 0.6, walk=True), main=False) for i, x in enumerate([-4.0, 3.2, 6.0])]
     + [P("pciv", a, 0.4, -4.8, main=False, expr="stern", facing=0, armL="rest", armR="rest")], dress={"trucks": True}, dof=0, label="AERIAL 62 -> 52 crane down")
# 16 "and instead of running," - LOW angle: everyone runs past, he stands still on the pavement; push-in
a, b = T(16)
shot(16, a, b, WAR, "warsaw", "warsaw", [(a, orb(WAR, (0.4, 1.5, -4.8), 4.4, -6, -14, 36, up=0.2)), (b, orb(WAR, (0.4, 1.5, -4.8), 3.6, -2, -16, 36, up=0.2))],
     [P("pciv", a, 0.4, -4.8, expr="stern", facing=0, armL="rest", armR="rest")] + [A("wc%d" % i, K(a, x=x0, z=z0, expr="panic", facing=0, armL="rest", armR="rest"), K(b, x=x1, walk=True), main=False)
                                                                                for i, (x0, x1, z0) in enumerate([(-2.6, 3.4, -5.7), (3.4, -2.6, -5.5), (-3.2, 2.4, -5.9)])],
     dress={"trucks": True}, dof=10, label="LOW -14")
# 17 "you let them take you." - HIGH angle 65 deg: two guards take his arms and walk him to the lorry; crane up/back
a, b = T(17)
shot(17, a, b, WAR, "warsaw", "warsaw", [(a, orb(WAR, (-1.5, 0.8, -3.6), 8.5, 20, 60, 38)), (b, orb(WAR, (-2.2, 0.8, -3.2), 11.5, 26, 66, 38))],
     [A("pciv", K(a, x=0.4, z=-4.6, expr="stern", facing=-1, armL="rest", armR="rest"), K(b, x=-2.6, z=-3.4, walk=True)),
      A("gd0", K(a, x=-0.3, z=-4.4, expr="stern", facing=1, armL="rest", armR="reach"), K(b, x=-3.3, z=-3.2, walk=True), main=False),
      A("gd1", K(a, x=1.1, z=-4.7, expr="cold", facing=-1, armL="rest", armR="reach"), K(b, x=-1.9, z=-3.5, walk=True), main=False)],
     dress={"trucks": True}, dof=0, label="HIGH 60 -> 66 crane up")

# ======================= through the gate =======================
COL = lambda a, b, z0, z1: [A("pr%d" % i, K(a, x=-1.0 + (i % 3) * 1.0, z=z0 + (i // 3) * 1.2, expr="tired", facing=0, armL="rest", armR="rest"), K(b, z=z1 + (i // 3) * 1.2, walk=True), main=False) for i in range(9)]
# 18 (dissolve + leak) "Two days later, you walk through the gate." - LOW angle under the iron arch + tower, then ONE crane UP over the
#    gate to a 70-deg high angle as the column of new prisoners (Pilecki among them, in civilian clothes) walks in
a, b = T(18)
m = a + (b - a) * 2 // 5
shot(18, a, b, CAMP, *DAY, [(a, orb(CAMP, (0, 2.6, 10), 7.5, 0, -14, 40)), (m, orb(CAMP, (0, 2.4, 9.5), 8.0, 0, -6, 40)), (b, orb(CAMP, (0, 0, 6), 22, 0, 70, 40))],
     COL(a, b, 11.0, 2.0) + [A("pciv", K(a, x=0.0, z=12.2, expr="stern", facing=0, armL="rest", armR="rest"), K(b, z=3.2, walk=True), main=False),
                             A("gd2", K(a, x=2.3, z=10.8, expr="stern", facing=-1, armL="rest", armR="rest"), main=False)], dof=0, label="LOW -14 -> crane up -> HIGH 70")

# ======================= the camp =======================
# 19 "You haul stones," - eye-level wide in the work area, he carries a stone past the pile, a guard watches; truck along
a, b = T(19)
shot(19, a, b, CAMP, *DAY, [(a, orb(CAMP, (-0.6, 1.1, -39.0), 6.5, 14, 6, 38, up=0.08)), (b, orb(CAMP, (1.0, 1.1, -39.0), 6.0, 10, 6, 38, up=0.08))],
     [A("ppris", K(a, x=-1.3, z=-38.2, expr="pained", facing=1, armL="carry2", armR="carry", holdR="stone", lean=6), K(b, x=1.2, walk=True)),
      P("gd3", a, 3.8, -40.4, main=False, expr="stern", facing=-1, armL="hip", armR="rest"), P("pr6", a, -3.6, -40.2, main=False, expr="tired", facing=1, armL="carry2", armR="carry", holdR="stone")], dof=6, label="eye truck")
# 20 "you starve," - top-down insert: a bowl of thin soup in striped hands
a, b = T(20)
shot(20, a, b, BAR, "barrack", "amber", [(a, orb(BAR, (0, 0.5, -3.0), 1.45, 0, 85, 30)), (b, orb(BAR, (0, 0.5, -3.0), 1.3, 0, 86, 30))],
     [], dress={"ins": {"k": "w2_bowl", "x": 0.0, "y": 0.5, "z": -3.0, "s": 1.6, "flat": True}}, dof=4, focus=[SET_X[BAR], 0.5, -3.0], label="TOP insert 85")
# 21 "you survive pneumonia." - HIGH 66 deg down into the bunk: he shivers on the lower bunk
a, b = T(21)
tremble = lambda a, n, k=3: [K(a + 2 * i, tilt=(k if i % 2 else -k)) for i in range(1, n)]
shot(21, a, b, BAR, "barrack", "amber", [(a, orb(BAR, (1.45, 0.7, -3.3), 3.6, -30, 66, 36)), (b, orb(BAR, (1.45, 0.7, -3.3), 3.0, -26, 62, 36))],
     [A("ppris", K(a, x=1.5, z=-3.3, mode="sit", expr="dazed", facing=-1, armL="fold", armR="fold"), *tremble(a, 18)),
      P("pr7", a, -1.95, -5.4, main=False, mode="sit", expr="tired", facing=1, armL="rest", armR="rest")], dof=6, label="HIGH 66")

# ======================= night: the secret army =======================
# 22 (whip-tilt) "But at night," - AERIAL over the camp at night: lit windows, searchlights sweeping
a, b = T(22)
shot(22, a, b, CAMPN, *NIGHT, [(a, orb(CAMPN, (0, 0, -14), 60, -25, 58, 40)), (b, orb(CAMPN, (0, 0, -14), 48, -18, 50, 40))], [], dress={"night": True}, dof=0, label="AERIAL 58 -> 50 crane down")
# 23 "you whisper to prisoners you trust." - eye-level CU two-shot on the bunks, he leans in and whispers
a, b = T(23)
shot(23, a, b, BAR, "barrack", "cold", [(a, orb(BAR, (1.22, 0.86, -5.45), 3.9, -24, 4, 32, up=0.18)), (b, orb(BAR, (1.22, 0.86, -5.45), 3.5, -20, 4, 32, up=0.18))],
     [A("ppris", K(a, x=0.95, z=-5.4, mode="sit", expr="stern", facing=1, look=0.4, armL="rest", armR="rest", tilt=6)), P("pr2", a, 1.5, -5.5, mode="sit", expr="worried", facing=-1, look=-0.4, armL="rest", armR="chin")],
     dof=14, label="eye")
CIRC = [(0.0, 0.85), (0.81, 0.26), (0.5, -0.69), (-0.5, -0.69), (-0.81, 0.26)]


def cells(a, centers, who_first="ppris"):
    out, k = [], 0
    for ci, (cx0, cz0) in enumerate(centers):
        for j, (dx, dz) in enumerate(CIRC):
            who = who_first if (ci == 0 and j == 0) else "pr%d" % k
            if not (ci == 0 and j == 0): k += 1
            out.append(A(who, K(a, x=cx0 + dx * 0.8, z=cz0 + dz * 0.8, y=-0.25, mode="sit", expr="stern" if j % 2 else "worried", facing=0, look=-dx, armL="rest", armR="rest"), main=False))
    return out


# 24 "Cells of five men" - TOP-DOWN (84 deg) over five men sitting in a ring in the aisle, slow rotation
a, b = T(24)
shot(24, a, b, BAR, "barrack", "cold", [(a, orb(BAR, (0, 0.4, -2.8), 5.6, 0, 84, 36)), (b, orb(BAR, (0, 0.4, -2.8), 5.0, 12, 84, 36))],
     cells(a, [(0, -2.8)]), dof=0, label="TOP 84")
# 25 "grow into a secret army," - crane UP (pull-out ~50 %/s) over the roofless block: three rings of five
a, b = T(25)
shot(25, a, b, BAR, "barrack", "cold", [(a, orb(BAR, (0, 0.4, -2.8), 5.0, 12, 84, 36)), (b, orb(BAR, (0, 0.4, -5.4), 12.5, 16, 78, 40))],
     cells(a, [(0, -2.8), (0, -5.5), (0, -8.2)]), dof=0, label="TOP 84 -> 78 crane up")
# 26 "inside the wire." - LOW angle at the fence: barbed wire in the foreground, a tower and its beam above; push
a, b = T(26)
shot(26, a, b, CAMPN, *NIGHT, [(a, orb(CAMPN, (29.0, 3.2, -19.0), 8.0, -62, -14, 40)), (b, orb(CAMPN, (29.0, 3.4, -19.0), 6.8, -58, -18, 40))], [], dress={"night": True}, dof=1, label="LOW -14")

# ======================= reports, radio =======================
# 27 "Released prisoners smuggle your reports" - eye-level insert: a folded report slides into a coat seam
a, b = T(27)
shot(27, a, b, BAR, "barrack", "amber", [(a, orb(BAR, (0, 1.35, -6.0), 2.5, 0, 0, 30)), (b, orb(BAR, (0, 1.35, -6.0), 2.2, 0, 0, 30))],
     [], dress={"ins": {"k": "w2_note", "x": 0.0, "y": 1.35, "z": -6.0, "s": 3.0, "f0": a + 3, "f1": b - 6}}, dof=4, focus=[SET_X[BAR], 1.35, -6.0], label="eye insert")
# 28 (slide) "out to London." - top-down map: the route from Oswiecim to London draws itself
a, b = T(28)
shot(28, a, b, CEL, "cellar", "amber", [(a, orb(CEL, (0, 0.815, -1.4), 2.0, 0, 84, 30)), (b, orb(CEL, (-0.1, 0.815, -1.4), 1.7, -6, 86, 30))],
     [], dress={"ins": {"k": "w2_europe", "x": 0.0, "y": 0.815, "z": -1.4, "s": 1.6, "flat": True, "f0": a, "f1": b - 2}}, dof=4, focus=[SET_X[CEL], 0.82, -1.4], label="TOP insert 84")
# 29 "Your men build a radio" - HIGH 70 deg over the workbench in the aisle, two men hunched over it; crane down
a, b = T(29)
shot(29, a, b, BAR, "barrack", "amber", [(a, orb(BAR, (0, 0.85, -1.75), 5.0, 20, 72, 36)), (b, orb(BAR, (0, 0.85, -1.75), 4.1, 14, 64, 36))],
     [P("pr1", a, -0.75, -1.95, expr="thoughtful", facing=1, armL="rest", armR="type", lean=-8), P("pr5", a, 0.75, -2.0, expr="nervous", facing=-1, armL="rest", armR="type", lean=8)],
     dress={"radio": True}, dof=4, label="HIGH 72 -> 64 crane down")
# 30 "from smuggled parts." - top-down insert on the bench: valves glow, wires, a striped sleeve
a, b = T(30)
shot(30, a, b, BAR, "barrack", "amber", [(a, orb(BAR, (0, 1.16, -1.6), 1.6, 0, 82, 30)), (b, orb(BAR, (0, 1.16, -1.6), 1.35, 0, 84, 30))],
     [], dress={"ins": {"k": "w2_radio", "x": 0.0, "y": 1.16, "z": -1.6, "s": 1.6, "flat": True}, "radio": True}, dof=4, focus=[SET_X[BAR], 1.16, -1.6], label="TOP insert 82")

# ======================= the Gestapo hunts =======================
# 31 "Then the Gestapo" - LOW CU: he turns his head toward the lens
a, b = T(31)
shot(31, a, b, CAMP, *DAY, [(a, orb(CAMP, (0, 1.46, -3.4), 2.6, 8, -16, 34, up=0.2)), (b, orb(CAMP, (0, 1.46, -3.4), 2.2, 4, -18, 34, up=0.2))],
     [A("gestapo", K(a, x=0.0, z=-3.4, expr="suspicious", facing=-1, look=-0.6, armL="hip", armR="rest"), K(a + 8, facing=0, look=0.0, expr="cold"))], dof=14, label="LOW -16")
# 32 "starts hunting your men," - HIGH 74 deg: two guards drag a man out of the line and march him off
a, b = T(32)
shot(32, a, b, CAMP, *DAY, [(a, orb(CAMP, (0.5, 0, -6.2), 12, 10, 74, 38)), (b, orb(CAMP, (0.5, 0, -6.2), 9.5, 4, 70, 38))],
     rollcall(a, skip=(4,)) + [pil(a, look=0.3), A("pr4", K(a, x=1.0, z=-6.0, expr="panic", facing=1, armL="rest", armR="rest"), K(b, x=3.5, z=-2.2, walk=True), main=False),
                              A("gd0", K(a, x=0.6, z=-5.2, expr="stern", facing=1, armL="rest", armR="reach"), K(b, x=3.0, z=-1.6, walk=True), main=False),
                              A("gd1", K(a, x=1.5, z=-5.2, expr="cold", facing=1, armL="rest", armR="reach"), K(b, x=4.0, z=-1.8, walk=True), main=False),
                              P("gestapo", a, -1.5, -3.6, main=False, expr="cold", facing=1, armL="hip", armR="point")], dof=0, label="HIGH 74 -> 70")
# 33 "one by one." - eye-level MED: Pilecki in the line, the place beside him empty now; punch-in on "one"
a, b = T(33)
shot(33, a, b, CAMP, *DAY, [(a, orb(CAMP, (0.3, 1.4, -6.0), 4.2, 10, 3, 36, up=0.14)), (b, orb(CAMP, (0.25, 1.4, -6.0), 3.7, 8, 3, 36, up=0.14))],
     rollcall(a, skip=(4, 5)) + [pil(a, expr="worried", look=0.5)], dof=8, label="eye")

# ======================= 1943: the bakery =======================
# 34 (dissolve + leak) "In nineteen forty-three," - AERIAL at night toward the bakery OUTSIDE the wire; crane down + push
a, b = T(34)
shot(34, a, b, CAMPN, *NIGHT, [(a, orb(CAMPN, (40, 2, -4), 46, -55, 56, 40)), (b, orb(CAMPN, (41, 2, -3), 32, -50, 46, 40))], [], dress={"night": True}, dof=0, label="AERIAL 56 -> 46")
# 35 "you take the night shift at the bakery," - eye-level 3/4 MED: kneading dough by the oven glow
a, b = T(35)
shot(35, a, b, BAK, "oven", "amber", [(a, orb(BAK, (0.6, 1.35, -1.9), 4.6, 20, 5, 36, up=0.12)), (b, orb(BAK, (0.6, 1.35, -1.9), 4.0, 14, 5, 36, up=0.12))],
     [P("ppris", a, 0.6, -1.85, expr="stern", facing=0, look=0.3, armL="type", armR="type"), P("pr4", a, -0.35, -1.95, main=False, expr="tired", facing=1, armL="type", armR="type"),
      P("pr5", a, 1.6, -1.95, main=False, expr="nervous", facing=-1, armL="rest", armR="carry", holdR="loaf")], dof=8, label="eye 3/4")
# 36 "outside the fence." - HIGH 58 deg outside: the bakery door in front, the double fence + tower behind it; crane down
a, b = T(36)
shot(36, a, b, CAMPN, *NIGHT, [(a, orb(CAMPN, (38.0, 1.0, -3.0), 24, 60, 48, 40)), (b, orb(CAMPN, (38.0, 1.0, -3.0), 20, 56, 42, 40))], [], dress={"night": True}, dof=0, label="HIGH 60 -> 52")
# 37 "You force a metal door," - LOW: he throws his shoulder into the iron door, it bursts open (kick)
a, b = T(37)
DOOR = a + 10
shot(37, a, b, BAK, "oven", "amber", [(a, orb(BAK, (2.55, 1.35, -1.1), 4.0, -32, -12, 36, up=0.13)), (b, orb(BAK, (2.55, 1.35, -1.1), 3.5, -28, -14, 36, up=0.13))],
     [A("ppris", K(a, x=2.7, z=-1.0, expr="stern", facing=1, armL="reach", armR="reach", lean=-6), K(DOOR, x=3.0, expr="panic", lean=-12, tw=True))], dress={"door": [DOOR, DOOR + 6]}, dof=10, label="LOW -12")
# 38 "cut the telephone line," - eye-level insert: pliers bite through the wire at the pole
a, b = T(38)
shot(38, a, b, CAMPN, *NIGHT, [(a, orb(CAMPN, (41.0, 4.0, 1.0), 2.5, 0, 0, 30)), (b, orb(CAMPN, (41.0, 4.0, 1.0), 2.2, 0, 0, 30))],
     [], dress={"night": True, "ins": {"k": "w2_wirecut", "x": 41.0, "y": 4.0, "z": 1.0, "s": 3.0, "f0": a + 2, "f1": b - 4}}, dof=4, focus=[SET_X[CAMPN] + 41.0, 4.0, 1.0], label="eye insert")
# 39 (slide) "and run." - TOP-DOWN 80 deg over three runners leaving the bakery, then crane UP fast (pull-out ~60 %/s)
a, b = T(39)
RUN = lambda who, x0, z0, x1, z1, mn=False: A(who, K(a, x=x0, z=z0, expr="panic", facing=1, armL="rest", armR="rest"), K(b, x=x1, z=z1, walk=True), main=mn)
shot(39, a, b, CAMPN, *NIGHT, [(a, orb(CAMPN, (43, 0, 2), 9, 0, 80, 38)), (b, orb(CAMPN, (44, 0, 5), 30, 10, 76, 40))],
     [RUN("ppris", 42.6, 0.4, 46.0, 9.5), RUN("pr4", 41.8, -0.2, 45.0, 8.6), RUN("pr5", 43.4, -0.5, 47.0, 8.2)], dress={"night": True}, dof=0, label="TOP 80 -> 76 crane up (pull-out)")

# ======================= the escape =======================
FL = lambda a: [[a + 3, -6.0, 6.0, -40], [a + 14, -5.0, 6.2, -40.5], [a + 24, -6.6, 6.1, -39.6]]
# 40 "Bullets rip through your clothes." - LOW at ground level in the meadow: they rush past the lens, muzzle flashes on the far tower; shake
a, b = T(40)
shot(40, a, b, FOR, "forestNight", "cold", [(a, orb(FOR, (0.2, 1.3, -3.0), 4.2, -10, -8, 38)), (b, orb(FOR, (0.2, 1.3, -2.4), 3.6, -6, -10, 38))],
     [A("ppris", K(a, x=0.6, z=-6.5, expr="panic", facing=0, armL="rest", armR="rest"), K(b, x=-0.2, z=-0.8, walk=True)),
      A("pr4", K(a, x=-1.2, z=-7.5, expr="panic", facing=0, armL="rest", armR="rest"), K(b, x=-2.4, z=-1.6, walk=True), main=False),
      A("pr5", K(a, x=1.8, z=-8.2, expr="panic", facing=0, armL="rest", armR="rest"), K(b, x=2.6, z=-2.2, walk=True), main=False)], dress={"flash": FL(a)}, dof=4, label="LOW -8 (ground)")
# 41 "You don't stop." - eye-level tracking CU: running through the birches
a, b = T(41)
shot(41, a, b, FOR, "forestNight", "cold", [(a, orb(FOR, (-0.6, 1.42, -8.0), 3.2, 60, 4, 34, up=0.17), True), (b, orb(FOR, (0.6, 1.42, -8.0), 3.2, 60, 4, 34, up=0.17))],
     [A("ppris", K(a, x=-0.6, z=-8.0, expr="stern", facing=1, armL="rest", armR="rest"), K(b, x=0.6, walk=True))], dof=12, label="eye truck")

# ======================= the safe house =======================
# 42 (dissolve + leak) "Days later, you reach a safe house." - AERIAL at dawn over the manor; crane down + push
a, b = T(42)
shot(42, a, b, SAFE, "dawn", "dawn", [(a, orb(SAFE, (0, 1.5, -4), 36, 25, 55, 40)), (b, orb(SAFE, (0, 1.5, -3.5), 24, 18, 40, 40))],
     [A("ppris", K(a, x=0.2, z=9.0, expr="tired", facing=0, armL="rest", armR="rest"), K(b, z=2.0, walk=True), main=False)], dof=0, label="AERIAL 55 -> 40")
# 43 "Its owner?" - eye-level: the door opens, a man stands in the warm doorway
a, b = T(43)
shot(43, a, b, SAFE, "dawn", "dawn", [(a, orb(SAFE, (0.1, 1.55, -2.3), 7.0, -10, 4, 38, up=0.1)), (b, orb(SAFE, (0.1, 1.55, -2.3), 6.6, -8, 4, 38, up=0.1))],
     [P("ppris", a, 0.68, -1.75, y=0.25, expr="tired", facing=-1, look=-0.4, armL="rest", armR="rest"), A("seraf", K(a, x=0.05, z=-2.7, y=0.25, expr="neutral", facing=0, armL="rest", armR="rest"), K(a + 10, expr="suspicious"))],
     dress={"door": [0, 1]}, dof=8, label="eye")
# 44 "The real Tomasz Serafinski." - LOW CU on the owner, punch-in on the name
a, b = T(44)
shot(44, a, b, SAFE, "dawn", "dawn", [(a, orb(SAFE, (0.05, 1.7, -2.7), 2.6, 6, -14, 34, up=0.2)), (b, orb(SAFE, (0.05, 1.7, -2.7), 2.3, 4, -16, 34, up=0.2))],
     [A("seraf", K(a, x=0.05, z=-2.7, y=0.25, expr="suspicious", facing=0, look=0.3, armL="rest", armR="rest"), K(a + 20, expr="shock"))], dress={"door": [0, 1]}, dof=14, label="LOW -14")
# 45 "You survive the war." - AERIAL over the ruined street (1945), a tiny figure walks; crane UP
a, b = T(45)
shot(45, a, b, WAR, "warsaw", "warsaw", [(a, orb(WAR, (0, 0.5, -3.5), 20, -12, 55, 40)), (b, orb(WAR, (0, 0.5, -3.5), 34, -18, 66, 40))],
     [A("psuit", K(a, x=-2.0, z=-1.8, expr="tired", facing=1, armL="rest", armR="rest"), K(b, x=1.0, walk=True), main=False)], dress={"ruins": True}, dof=0, label="AERIAL 55 -> 66 crane up")

# ======================= 1947-48 =======================
# 46 (dissolve + leak) "But in nineteen forty-seven," - eye-level at night: a black car pulls up behind him
a, b = T(46)
shot(46, a, b, WAR, "campNight", "cold", [(a, orb(WAR, (0.9, 1.3, -3.6), 5.6, 16, 5, 38, up=0.1)), (b, orb(WAR, (0.9, 1.3, -3.6), 4.8, 12, 5, 38, up=0.1))],
     [A("psuit", K(a, x=1.2, z=-4.6, expr="neutral", facing=-1, armL="rest", armR="rest"), K(a + 22, expr="worried", look=-0.6))], dress={"night": True, "car": [a, a + 24]}, dof=8, label="eye")
# 47 "Poland's own communist police" - TOP-DOWN 78 deg: three men close in around him on the pavement; crane DOWN
a, b = T(47)
shot(47, a, b, WAR, "campNight", "cold", [(a, orb(WAR, (1.2, 0, -4.2), 12, 0, 80, 38)), (b, orb(WAR, (1.2, 0, -4.2), 7.5, 6, 76, 38))],
     [P("psuit", a, 1.2, -4.4, expr="worried", facing=0, armL="rest", armR="rest", main=False)] +
     [A("sp%d" % i, K(a, x=x0, z=z0, expr="cold", facing=0, armL="rest", armR="rest"), K(b, x=x1, z=z1, walk=True), main=False) for i, (x0, z0, x1, z1) in enumerate([(-0.6, -4.9, 0.4, -4.2), (3.0, -5.0, 2.0, -4.3), (1.2, -5.8, 1.2, -5.0)])],
     dress={"night": True, "car": [0, 1]}, dof=0, label="TOP 80 -> 76 crane down")
# 48 "arrest you." - eye-level insert: handcuffs click shut
a, b = T(48)
shot(48, a, b, WAR, "campNight", "cold", [(a, orb(WAR, (-6.0, 1.3, -2.0), 2.5, 0, 0, 30)), (b, orb(WAR, (-6.0, 1.3, -2.0), 2.3, 0, 0, 30))],
     [], dress={"night": True, "ins": {"k": "w2_cuffs", "x": -6.0, "y": 1.3, "z": -2.0, "s": 3.0, "f0": a, "f1": b - 2}}, dof=4, focus=[SET_X[WAR] - 6.0, 1.3, -2.0], label="eye insert")
# 49 "They torture you for months." - TOP-DOWN 80 deg into the cell: he sits slumped under the bulb; slow crane down
a, b = T(49)
shot(49, a, b, PRI, "bulb", "bulb", [(a, orb(PRI, (10.0, 0.6, -1.5), 5.2, 10, 80, 36)), (b, orb(PRI, (10.0, 0.6, -1.5), 4.2, 20, 76, 36))],
     [A("psuit", K(a, x=10.0, z=-1.4, mode="sit", expr="crushed", facing=0, armL="fold", armR="fold", tilt=8), K(b, tilt=12, tw=True))], dof=0, label="TOP 80 -> 76")
# 50 "At your trial," - HIGH 64 deg dollhouse view of the courtroom; crane down
JUD = lambda a: [P("jd%d" % i, a, x, -4.2, y=1.1, mode="sit", expr="cold" if i != 1 else "stern", facing=0, armL="rest", armR="rest", main=False) for i, x in enumerate([-1.6, 0.0, 1.6])]
CRT_CAST = lambda a, pexpr="stern": JUD(a) + [P("psuit", a, 1.9, -1.4, y=0.12, expr=pexpr, facing=0, armL="rest", armR="rest"), P("maria", a, -2.3, -0.65, mode="sit", expr="sad", facing=1, look=0.4, armL="rest", armR="rest", main=False),
                                            P("sp0", a, 3.1, -1.7, main=False, expr="cold", facing=-1, armL="rest", armR="rest")]
a, b = T(50)
shot(50, a, b, CRT, "court", "court", [(a, orb(CRT, (0.3, 0.8, -2.2), 12, -20, 64, 40)), (b, orb(CRT, (0.3, 0.8, -2.2), 9.5, -14, 54, 40))], CRT_CAST(a), dof=0, label="HIGH 64 -> 54 crane down")
# 51 "you tell your wife:" - eye-level MED: he turns from the dock toward Maria
a, b = T(51)
shot(51, a, b, CRT, "court", "court", [(a, orb(CRT, (-0.2, 1.4, -1.1), 5.8, 4, 6, 38, up=0.12)), (b, orb(CRT, (-0.2, 1.4, -1.1), 5.2, 2, 6, 38, up=0.12))],
     [A("psuit", K(a, x=1.9, z=-1.4, y=0.12, expr="stern", facing=0, armL="rest", armR="rest"), K(a + 8, facing=-1, look=-0.5, expr="sad")), P("maria", a, -2.3, -0.65, mode="sit", expr="sad", facing=1, look=0.4, armL="rest", armR="rest")] + JUD(a),
     dof=8, label="eye")
# 52 '"Auschwitz was just a game compared to this."' - LOW CU on Pilecki, slow push, small punch on "game"
a, b = T(52)
shot(52, a, b, CRT, "court", "court", [(a, orb(CRT, (1.9, 1.56, -1.4), 2.6, -8, -12, 34, up=0.2)), (b, orb(CRT, (1.9, 1.56, -1.4), 2.25, -6, -13, 34, up=0.2))],
     [P("psuit", a, 1.9, -1.4, y=0.12, expr="tired", facing=-1, look=-0.2, armL="rest", armR="rest")], dof=14, label="LOW -12")
# 53 (dissolve + leak) "In nineteen forty-eight, they execute you," - LOW in the empty prison corridor: a steel door swings shut. No people, no violence shown.
a, b = T(53)
shot(53, a, b, PRI, "bulb", "bulb", [(a, orb(PRI, (0.6, 1.4, -2.0), 4.4, -8, -8, 36)), (b, orb(PRI, (0.8, 1.4, -1.6), 3.4, -10, -10, 36))], [], dress={"shut": [a + 14, a + 30]}, dof=6, label="LOW -8")
# 54 "and your grave is never found." - AERIAL over an empty misty field at dawn; crane UP (pull-out)
a, b = T(54)
shot(54, a, b, FOR, "dawn", "dawn", [(a, orb(FOR, (0, 0, -6), 14, 0, 60, 40)), (b, orb(FOR, (0, 0, -6), 34, -8, 74, 40))], [], dress={"dawn": True}, dof=0, label="AERIAL 60 -> 74 crane up")
# 55 "For over forty years, Poland isn't allowed to say your name." - TOP-DOWN 84 deg on a desk under the lamp, one long crane
#    DOWN onto a newspaper whose article about him is blacked out, the name inked over last
a, b = T(55)
shot(55, a, b, CEL, "cellar", "amber", [(a, orb(CEL, (0, 0.815, -1.4), 4.6, 0, 82, 36)), (b, orb(CEL, (0.02, 0.815, -1.33), 1.45, 0, 86, 30))],
     [], dress={"ins": {"k": "w2_paper", "x": 0.0, "y": 0.815, "z": -1.4, "s": 1.6, "flat": True, "f0": a + 20, "f1": b - 6}}, dof=0, focus=[SET_X[CEL], 0.82, -1.4], label="TOP 82 -> 86 crane down")
# 56 "The only known man" - LOW behind the lone prisoner walking toward the gate (outside, the arch above)
a, b = T(56)
shot(56, a, b, CAMP, *DAY, [(a, orb(CAMP, (1.2, 2.0, 12.6), 5.4, 55, -12, 40)), (b, orb(CAMP, (0.8, 2.0, 12.4), 4.6, 50, -14, 40))],
     [A("ppris", K(a, x=3.0, z=14.4, expr="stern", facing=-1, armL="rest", armR="rest"), K(b, x=0.6, z=12.4, walk=True), main=False)], dof=6, label="LOW -12 (side)")
# 57 "to walk into Auschwitz by choice." - crane UP over the gate to an 80-deg AERIAL: one small figure walks in alone
a, b = T(57)
shot(57, a, b, CAMP, *DAY, [(a, orb(CAMP, (0, 1.2, 10.5), 6.0, 0, 20, 40)), (b, orb(CAMP, (0, 0, 9.0), 30, 0, 80, 40))],
     [A("ppris", K(a, x=0.6, z=12.4, expr="stern", facing=-1, armL="rest", armR="rest"), K(b, x=0.0, z=8.4, walk=True), main=False)], dof=0, label="eye 20 -> AERIAL 80 crane up")
# 58 "Officially, you're just a number again." - back in the line: eye-level MCU push-in that ENDS on the opening frame
#    (same camera as frame 0: chest number + face), so the Short loops
a, b = T(58)
shot(58, a, b, CAMP, *DAY, [(a, orb(CAMP, LOOK0, 4.4, 6, 4, 34)), (b - 10, K1a), (b, K1a)],
     [pil(a, expr="tired", look=0.0)] + rollcall(a) + [P("gd0", a, -6.0, -3.6, main=False, expr="stern", facing=1, armL="rest", armR="rest")],
     dof=6, focus=[SET_X[CAMP], 1.1, -6.0], label="eye MED -> CU (loop)")
# hold the actor pose of the last frames identical to frame 0 (shot 1 opens with expr stern)
S.SHOTS[-1]["actors"][0]["keys"].append({"f": b - 12, "expr": "stern"})

# ---------------- transitions ----------------
slides = [[C[n], 6] for n in (11, 15, 28, 39)]
xfades = [[C[n], 6] for n in (7, 18, 34, 42, 46, 53)]
tilts = [[C[n], 6] for n in (2, 6, 22)]
leaks = [[C[n] - 8, 22] for n in (7, 18, 34, 42, 46, 53)]
kicks = [[DOOR, 0.016], [C[40] + 3, 0.012], [C[40] + 14, 0.012], [C[40] + 24, 0.012]]
st = S.write(kicks=kicks, dips=[], whips=[], voice="voice_h05_pilecki.wav", slides=slides, xfades=xfades)
st["tilts"] = tilts; st["leaks"] = leaks; st["tipCards"] = True
out = os.path.join(ROOT, "story", "h05_pilecki.json")
json.dump(st, open(out, "w"), separators=(",", ":"))
assert len(S.SHOTS) == N, len(S.SHOTS)
# QA frames for the Actions stills run: one mid-frame per shot + the first/last frame of the crane shots + loop frames
# budget: ~36 stills (Actions minutes) - every high / aerial / crane shot, the new sets, the main CUs, both loop ends
fr = {}
for n in (2, 3, 5, 7, 8, 9, 11, 12, 15, 16, 17, 21, 22, 24, 26, 29, 32, 34, 35, 36, 37, 39, 40, 42, 43, 45, 47, 49, 50, 52, 54, 55):
    s = S.SHOTS[n - 1]; fr[str((s["a"] + s["b"]) // 2)] = s["id"]
for n, w in ((1, "z"), (18, "a"), (18, "z"), (25, "z"), (57, "z")):
    s = S.SHOTS[n - 1]; fr[str(s["a"] + 1 if w == "a" else s["b"] - 2)] = s["id"] + w
fr["0"] = "loop0"; fr[str(FR - 1)] = "loopEnd"
json.dump({"frames": sorted(int(f) for f in fr), "labels": fr}, open(os.path.join(ROOT, "story", "qa_frames_h05_pilecki.json"), "w"))
hl = os.path.join(ROOT, "story", "h05_pilecki_heights.md")
with open(hl, "w") as fh:
    fh.write("| shot | frames | elev start -> end (deg, + = looking down) | camera |\n|---|---|---|---|\n")
    for n in range(1, N + 1):
        s = S.SHOTS[n - 1]; e0, e1, lab = HEIGHT[n]; fh.write(f"| {s['id']} | {s['a']}-{s['b']} | {e0} -> {e1} | {lab} |\n")
lens = [s["b"] - s["a"] for s in S.SHOTS]
print("shots", len(S.SHOTS), "median %.2f s" % (sorted(lens)[len(lens) // 2] / 30), "min", min(lens), "max", max(lens), "qa frames", len(fr))
print("slides", slides, "xfades", xfades, "tilts", tilts, "punch", PUNCH)
