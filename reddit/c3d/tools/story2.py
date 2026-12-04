"""Story 2 "The Driveway" shot list -> story/story2.json (legacyEnd 0: every frame is played from the JSON).
Run: python3 tools/story2.py  (from reddit/c3d). Script shot numbers (0-28) refer to voice/story2/timeline.json.
Cast (fixed library, by archetype): Claire = nora (heroine), Mark = derek (husband), Lisa = tessa (best friend),
Jen = priya (sister-in-law / helper), Daniel = sam (good guy), lawyer = walter. No new characters.
Fix pass 2026-12-04: wedding flashback re-dressed (party: wedding; the other two memories party: plain), cafe boxes plain
COFFEE (cafe), 3 am clock 3:05 / dinner 8:40, stronger car silhouettes (engine). Road-trip kids not added: the car set has
only the front row and the library's only child (baby) would need a back seat build.
Sets: kitchen (farmhouse kitchen), night (dining room: dinner + the 3 am phone scene, regraded with bedNight),
party (memory flashbacks + wedding), apt (Jen's place), bakery (cafe), car (road trip), driveway (NEW: exterior night
+ garage pocket at local x 24)."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from author import Words, envelope, frame, move, key, qa_framing, SET_X, HEAD

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(ROOT, "..", "episodes", "ep01", "voice", "story2")
W = Words(os.path.join(V, "timeline.json"))
FR = 4424
w = W.at
SHOTS, DOF = [], []


def H(set_, x, z, mode="stand", y=0.0, s=1.0):
    return (SET_X[set_] + x, y + HEAD[mode] * s, z)


def A(who, *keys, talk=None, main=True, blob=None):
    o = {"who": who, "keys": [dict(k) for k in keys], "main": main}
    if talk: o["talk"] = W.talk(talk)
    if blob is not None: o["blob"] = blob
    return o


def K(f, **kw):
    kw["f"] = int(f); return kw


AM3 = {"clock": [3, 5]}  # 2026-12-04 fix: the 3 am scenes show 3:05 on the wall clock (was 11:20)


def shot(id_, a, b, set_, light, grade, size, k0, mv="creep", amt=1.0, actors=(), props=None, dress=None, crowd=False,
         dof=10, focus=None, lin=None, extra_cams=None):
    if light == "bedNight" and dress is None: dress = dict(AM3)
    k1 = move(k0, mv, amt)
    lin = (mv == "creep") if lin is None else lin
    cams = [key(a, k0), key(b, k1, lin=lin)] if not extra_cams else [key(a, k0)] + extra_cams
    o = {"id": id_, "a": a, "b": b, "set": set_, "light": light, "grade": grade, "size": size, "cams": cams, "actors": list(actors)}
    if props: o["props"] = props
    if dress: o["dress"] = dress
    if crowd: o["crowd"] = True
    SHOTS.append(o)
    fc = focus or k0["l"]
    DOF.append({"f": a, "c": dof, "at": fc}); DOF.append({"f": b - 1, "c": dof, "at": fc})


D = "driveway"; G = 24.0          # garage pocket local x
CAR = (SET_X[D] + 4.85, 1.25, -2.65)  # the two silhouettes
CL = dict(armR="carry", holdR="bowl", armL="carry2")  # Claire carrying the casserole dish

# =============== COLD OPEN: the driveway, night ===============
a, b = 0, 64
shot("s0", a, b, D, "yard", "night", "WIDE", frame([H(D, -0.6, -1.2), CAR], "WIDE", yaw=4), "truckR", 0.8,
     [A("nora", K(a, x=-1.9, z=-1.2, expr="soft", facing=1, **CL), K(b + 30, x=2.2, z=-1.2, walk=True))], dof=3, focus=list(CAR))
a, b = 64, 160
shot("s1a", a, b, D, "yard", "night", "MW", frame([H(D, 2.2, -1.2), CAR], "MW", yaw=-10), "push", 0.7,
     [A("nora", K(a, x=1.4, z=-1.2, expr="soft", facing=1, look=0.6, **CL), K(a + 14, x=2.2, z=-1.2, walk=True),
        K(w(1, "there"), expr="frozen", look=0.9), K(w(1, "husband"), expr="shock", tilt=-3))], dof=5, focus=list(CAR))
a, b = 160, 216
k = {"p": [SET_X[D] + 4.75, 1.38, 0.9], "l": [SET_X[D] + 4.85, 1.18, -2.6], "fov": 30}
shot("s1b", a, b, D, "yard", "night", "MCU", k, "push", 0.6, [], dof=10, focus=list(CAR))
a, b = 216, 278
shot("s2", a, b, D, "yard", "night", "CU", frame([H(D, 2.2, -1.2)], "CU", yaw=14, dx=-0.12), "push", 0.9,
     [A("nora", K(a, x=2.2, z=-1.2, expr="shock", facing=1, look=0.8, tilt=-3, **CL), K(w(2, "four"), expr="crushed", tilt=4))], dof=13)

# =============== SETUP: dinner, the walk-out, the dish ===============
N = "night"
a, b = 278, 380
shot("s3a", a, b, N, "night", "night", "MW", frame([H(N, -0.5, -1.87, "sit", 0.48), H(N, 0.5, -1.87, "sit", 0.48), H(N, 1.4, -1.2)], "MW", yaw=-6), "truckR", 0.5,
     [A("derek", K(a, x=-0.5, y=0.48, z=-1.87, mode="sit", expr="grin", facing=1, look=0.6, armL="rest", armR="rest"), K(w(3, "dinner"), expr="laugh", tilt=-4), blob=False),
      A("tessa", K(a, x=0.5, y=0.48, z=-1.87, mode="sit", expr="laugh", facing=-1, look=-0.7, armR="offer", armL="rest"), K(w(3, "welcome"), tilt=5), blob=False),
      A("nora", K(a, x=1.45, z=-1.15, expr="smile", facing=-1, look=-0.6, armR="hold", holdR="glass", armL="rest"), K(w(3, "dinner"), expr="laugh"))], dress={"clock": [8, 40]}, dof=5)
a, b = 380, 468
shot("s3b", a, b, N, "night", "night", "MCU", frame([H(N, 0.5, -1.87, "sit", 0.48)], "MCU", yaw=-14, dx=0.12), "push", 0.6,
     [A("tessa", K(a, x=0.5, y=0.48, z=-1.87, mode="sit", expr="grin", facing=-1, look=-0.5, armR="offer", armL="rest"), K(w(3, "overseas"), expr="smug", tilt=-4), K(w(3, "diplomat"), expr="laugh"), blob=False),
      A("derek", K(a, x=-0.5, y=0.48, z=-1.87, mode="sit", expr="grin", facing=1, look=0.6), blob=False, main=False)], dress={"clock": [8, 40]}, dof=12)
Kc = "kitchen"
a, b = 468, 570
shot("s4a", a, b, Kc, "kitchenNight", "night", "MED", frame([H(Kc, 0.9, -1.55), H(Kc, 1.7, -1.75)], "MED", yaw=8), "truckR", 0.6,
     [A("tessa", K(a, x=0.6, z=-1.4, expr="smile", facing=1, armR="wave", armL="rest"), K(w(4, "walked"), x=2.1, z=-1.95, walk=True, armR="rest"), K(w(4, "while") , hide=True)),
      A("derek", K(a, x=0.1, z=-1.3, expr="smile_closed", facing=1, look=0.6, armR="rest", armL="rest"), K(w(4, "walked") + 12, x=1.5, z=-1.8, walk=True), K(w(4, "while") + 6, hide=True))], dof=7)
a, b = 570, 648
shot("s4b", a, b, Kc, "kitchenNight", "night", "MCU", frame([H(Kc, -0.6, -1.6)], "MCU", yaw=-12, dx=-0.16), "creep", 1,
     [A("nora", K(a, x=-0.6, z=-1.6, expr="thoughtful", facing=1, look=0.8, armR="hold", holdR="mug", armL="rest"), K(w(4, "long", 0), expr="suspicious", tilt=-4),
        K(w(4, "not"), expr="smug", tilt=3))], dof=11)
a, b = 648, 735
k = {"p": [SET_X[Kc] - 0.05, 1.22, -1.5], "l": [SET_X[Kc] - 0.2, 0.95, -2.1], "fov": 30}
shot("s5", a, b, Kc, "kitchenNight", "night", "ECU", k, "push", 0.5, [], dof=14, focus=[SET_X[Kc] - 0.2, 0.93, -2.1])

# =============== DISCOVERY ===============
a, b = 735, 858
shot("s6a", a, b, D, "yard", "night", "CU", frame([H(D, 2.2, -1.2)], "CU", yaw=-20, dx=0.12), "pull", 0.6,
     [A("nora", K(a, x=2.2, z=-1.2, expr="dazed", facing=1, look=0.6, **CL), K(w(6, "throw"), expr="cold", tilt=-3), K(w(6, "thought"), expr="smug", tilt=2),
        K(w(6, "turned"), expr="cold", facing=-1, look=-0.8, tilt=0))], dof=13)
a, b = 858, 917
shot("s6b", a, b, D, "yard", "night", "WIDE", frame([H(D, -0.5, -1.2), CAR], "WIDE", yaw=-8, H=3.6), "pull", 0.8,
     [A("nora", K(a, x=1.3, z=-1.2, expr="cold", facing=-1, **CL), K(b + 40, x=-4.0, z=-1.2, walk=True))], dof=3)
a, b = 917, 967
shot("s7", a, b, Kc, "kitchenNight", "night", "MED", frame([H(Kc, 0.6, -1.75), H(Kc, 1.6, -1.55)], "MED", yaw=-6), "creep", 1,
     [A("nora", K(a, x=0.5, z=-1.75, expr="smile", facing=1, look=0.6, armR="hold", holdR="towel", armL="rest")),
      A("derek", K(a, x=2.4, z=-2.0, expr="whistle", facing=-1, armR="rest", armL="rest"), K(w(7, "She") + 4, x=1.6, z=-1.55, walk=True), K(w(7, "thanks"), expr="grin", look=-0.6), talk="MARK")], dof=8)
a, b = 967, 1020
shot("s8", a, b, Kc, "kitchenNight", "night", "CU", frame([H(Kc, 0.5, -1.75)], "CU", yaw=10, dx=0.1), "push", 0.8,
     [A("nora", K(a, x=0.5, z=-1.75, expr="smile", facing=1, look=0.5, armR="hold", holdR="towel", armL="rest"), K(w(8, "Like"), expr="hurt", look=-0.2, tilt=4))], dof=13)

# 3 am: alone at the dining table with his phone (night set regraded darker: bedNight)
SN = dict(x=0.5, y=0.48, z=-1.87, mode="sit")
a, b = 1020, 1110
shot("s9a", a, b, N, "bedNight", "night", "MW", frame([H(N, 0.5, -1.87, "sit", 0.48)], "MW", yaw=24, dx=0.14), "push", 0.5,
     [A("nora", K(a, **SN, expr="tired", facing=0, look=0, armR="phoneLook", armL="rest"), K(w(9, "opened"), expr="suspicious", tilt=-3), blob=False)], dof=6)
a, b = 1110, 1170
shot("s9b", a, b, N, "bedNight", "night", "MCU", frame([H(N, 0.5, -1.87, "sit", 0.48)], "MCU", yaw=-8, dx=-0.12, lift=-0.05), "push", 0.7,
     [A("nora", K(a, **SN, expr="suspicious", facing=0, look=0, armR="phoneLook", armL="rest"), K(w(9, "fake"), expr="cold", tilt=3), K(w(9, "years"), expr="hurt"), blob=False)], dof=12)
a, b = 1170, 1233
ph = [0.45, 1.13, -1.45]
k = {"p": [SET_X[N] + 0.45, 1.15, -1.13], "l": [SET_X[N] + 0.45, 1.13, -1.45], "fov": 30}
shot("s10", a, b, N, "bedNight", "night", "ECU", k, "push", 0.4,
     props=[{"kind": "phone", "pos": ph, "rot": [-6, 0, 3], "screen": {"app": "chat", "title": "Dentist Office", "sub": "Contact",
             "rows": [{"f": a + 2, "t": "Mar 2016", "s": "note"}, {"f": a + 4, "t": "Same time next week?", "s": "in"},
                      {"f": a + 20, "t": "Jun 2019", "s": "note"}, {"f": a + 22, "t": "Can't stop thinking about you", "s": "out"},
                      {"f": a + 40, "t": "Tonight", "s": "note"}, {"f": a + 42, "t": "End of the driveway. x", "s": "in"}]}}],
     dof=15, focus=[SET_X[N] + 0.45, 1.13, -1.45])

# =============== ESCALATION ===============
a, b = 1233, 1328
shot("s11a", a, b, N, "bedNight", "night", "CU", frame([H(N, 0.5, -1.87, "sit", 0.48)], "CU", yaw=16, dx=0.1), "push", 0.8,
     [A("nora", K(a, **SN, expr="hurt", facing=-1, look=-0.4, armR="phoneLook", armL="rest"), K(w(11, "rearranging"), expr="suspicious", look=0.3, tilt=-4), blob=False)], dof=13)
P = "party"
a, b = 1328, 1420
shot("s11b", a, b, P, "memory", "memory", "MED", frame([H(P, -0.1, -2.4), H(P, 0.75, -2.35)], "MED", yaw=6), "truckL", 0.5,
     [A("tessa", K(a, x=-0.1, z=-2.4, expr="sad", facing=1, look=0.6, armR="fold", armL="fold", tilt=5), K(w(11, "rescued") + 4, expr="relief", tilt=-3)),
      A("derek", K(a, x=1.4, z=-2.3, expr="warm", facing=-1, armR="rest", armL="rest"), K(w(11, "rescued") - 10, x=0.75, z=-2.35, walk=True),
        K(w(11, "rescued") - 8, armR="hug", armL="hug", look=-0.6))], dress={"party": "plain"}, dof=7)
a, b = 1420, 1500
shot("s11c", a, b, P, "memory", "memory", "MCU", frame([H(P, 0.75, -2.35)], "MCU", yaw=-14, dx=0.16), "push", 0.7,
     [A("derek", K(a, x=0.75, z=-2.35, expr="cold", facing=-1, look=-0.6, cross=True), K(w(11, "engaged"), expr="stern", tilt=-4)),
      A("tessa", K(a, x=-0.1, z=-2.4, expr="grin", facing=1, look=0.6, armL="show", armR="rest"), main=False)], dress={"party": "plain"}, dof=10)
a, b = 1500, 1612
shot("s11d", a, b, P, "memory", "memory", "WIDE", frame([H(P, 1.2, -1.2)], "WIDE", yaw=-4, H=3.4), "truckR", 0.8,
     [A("tessa", K(a, x=0.6, z=-1.3, expr="nervous", facing=1, look=0.6, armR="rest"), K(w(11, "disappeared"), x=4.6, z=-2.6, walk=True), K(w(11, "disappeared") + 1, hide=True)),
      A("derek", K(a, x=0.0, z=-1.2, expr="smug", facing=1, armR="rest"), K(w(11, "them"), look=0.8), K(w(11, "disappeared") + 14, x=4.6, z=-2.6, walk=True), K(w(11, "disappeared") + 15, hide=True))],
     crowd=True, dress={"party": "wedding", "banner": "JUST MARRIED"}, dof=4)
a, b = 1612, 1722
shot("s12", a, b, N, "bedNight", "night", "MED", frame([H(N, 0.5, -1.87, "sit", 0.48)], "MED", yaw=-22, dx=-0.1), "creep", 1,
     [A("nora", K(a, **SN, expr="cold", facing=0, look=0, armR="rest", armL="fold"), K(w(12, "reassuring"), expr="smug", tilt=-5, look=0.6),
        K(w(12, "choice"), expr="cold", tilt=0, look=0), blob=False)], dof=8)

# the plan (daylight kitchen) + Jen on the phone
a, b = 1722, 1922
shot("s13a", a, b, Kc, "party", "day", "MED", frame([H(Kc, 0.1, -1.5)], "MED", yaw=10, dx=0.08), "truckR", 0.6,
     [A("nora", K(a, x=-0.6, z=-1.5, expr="confident", facing=1, look=0.4, armR="phoneEar", armL="fold"), K(w(13, "plan") , x=0.5, z=-1.45, walk=True),
        K(w(13, "Friday"), facing=-1, look=-0.5, tilt=-3), K(w(13, "Jen"), expr="thoughtful", facing=0, look=0, tilt=3), K(w(13, "told"), expr="stern"), talk=None)], dof=8)
Ap = "apt"
a, b = 1922, 1988
shot("s13b", a, b, Ap, "apt", "day", "MCU", frame([H(Ap, 0.9, -1.6)], "MCU", yaw=14, dx=0.1), "push", 0.7,
     [A("priya", K(a, x=0.9, z=-1.6, expr="stern", facing=-1, look=-0.4, armR="phoneEar", armL="hip"), K(w(13, "way"), expr="confident", tilt=-4), talk="JEN")], dof=11)
a, b = 1988, 2140
shot("s14a", a, b, D, "garage", "day", "MED", frame([H(D, G + 0.6, -1.45), H(D, G + 1.6, -1.5)], "MED", yaw=-6), "truckL", 0.5,
     [A("nora", K(a, x=G + 0.6, z=-1.45, expr="stern", facing=1, look=0.5, armR="show", holdR="book", armL="rest"), K(w(14, "passports"), armR="offer"),
        K(w(14, "certificates"), armR="show", holdR="check", expr="confident")),
      A("priya", K(a, x=G + 1.6, z=-1.5, expr="soft", facing=-1, look=-0.6, armR="carry", armL="carry2", holdR="box"), K(w(14, "bank"), tilt=-4), K(w(14, "certificates"), expr="smile_closed"))], dof=7)
a, b = 2140, 2226
shot("s14b", a, b, D, "garage", "day", "MCU", frame([H(D, G + 0.6, -1.45)], "MCU", yaw=16, dx=-0.14), "push", 0.6,
     [A("nora", K(a, x=G + 0.6, z=-1.45, expr="soft", facing=1, look=0.4, armR="rest", armL="rest"), K(w(14, "talked") - 8, armR="phoneEar", expr="stern", look=0, facing=0),
        K(w(14, "lawyer"), expr="confident", tilt=-3))], dof=11)
a, b = 2226, 2350
shot("s14c", a, b, D, "garage", "day", "WIDE", frame([H(D, G - 0.5, -1.4)], "WIDE", yaw=4, H=3.3), "pull", 0.7,
     [A("nora", K(a, x=G + 1.6, z=-1.3, expr="stern", facing=-1, armR="carry", armL="carry2", holdR="box"), K(w(14, "stacked"), x=G - 1.2, z=-1.8, walk=True),
        K(w(14, "garage"), armR="hip", armL="hip", holdR=None, expr="confident", facing=0))], dof=3)

# =============== THE CONFRONTATION (kitchen, night) ===============
CLx, DKx = -0.35, 1.25
a, b = 2350, 2470
shot("s16", a, b, Kc, "kitchenNight", "night", "MED", frame([H(Kc, CLx, -1.6), H(Kc, DKx, -1.5)], "MED", yaw=-4), "push", 0.4,
     [A("nora", K(a, x=CLx, z=-1.6, expr="cold", facing=1, look=0.6, cross=True)),
      A("derek", K(a, x=2.4, z=-2.0, expr="polite", facing=-1, armR="carry", holdR="suitcase", armL="rest"), K(w(16, "You've") - 6, x=DKx, z=-1.5, walk=True),
        K(w(16, "What's"), expr="worried", armR="rest", holdR=None, armL="shrug", look=-0.6), talk="MARK")], dof=7)
a, b = 2470, 2515
shot("s17", a, b, Kc, "kitchenNight", "night", "CU", frame([H(Kc, CLx, -1.6)], "CU", yaw=-14, dx=-0.1), "creep", 1,
     [A("nora", K(a, x=CLx, z=-1.6, expr="cold", facing=1, look=0.6, cross=True), K(w(17, "separation"), expr="stern"), talk="CLAIRE")], dof=13)
a, b = 2515, 2552
shot("s18", a, b, Kc, "kitchenNight", "night", "CU", frame([H(Kc, DKx, -1.5)], "CU", yaw=16, dx=0.1), "push", 0.6,
     [A("derek", K(a, x=DKx, z=-1.5, expr="thoughtful", facing=-1, look=-0.6, armL="rest"), K(w(18, "know"), expr="cold", tilt=6), talk="MARK")], dof=13)
a, b = 2552, 2704
shot("s19", a, b, Kc, "kitchenNight", "night", "MW", frame([H(Kc, CLx, -1.6), H(Kc, DKx, -1.5)], "MW", yaw=28), "push", 0.9,
     [A("nora", K(a, x=CLx, z=-1.6, expr="hurt", facing=1, look=0.6, cross=True, tilt=4), K(w(19, "Just"), expr="crushed", tilt=7)),
      A("derek", K(a, x=DKx, z=-1.5, expr="cold", facing=-1, look=-0.5, armL="rest"), K(w(19, "think"), look=-0.1, tilt=6))], dof=6)
a, b = 2704, 2862
shot("s20a", a, b, Kc, "kitchenNight", "night", "MED", frame([H(Kc, CLx, -1.6), H(Kc, DKx, -1.5)], "MED", yaw=-14), "truckL", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="stern", facing=1, look=0.6, cross=True), K(w(20, "ten"), expr="hurt"), K(w(20, "whole"), expr="crushed", tilt=5)),
      A("derek", K(a, x=DKx, z=-1.5, expr="sad", facing=-1, look=-0.2, tilt=8, armL="rest", armR="rest"), K(w(20, "started"), look=-0.6, tilt=2), K(w(20, "off"), tilt=9))], dof=7)
a, b = 2862, 2946
k = {"p": [SET_X[Kc] + 0.35, 1.22, -0.97], "l": [SET_X[Kc] + 0.35, 1.2, -1.3], "fov": 30}
shot("s20b", a, b, Kc, "kitchenNight", "night", "ECU", k, "push", 0.5,
     props=[{"kind": "phone", "pos": [0.35, 1.2, -1.3], "rot": [-6, 0, -3], "screen": {"app": "chat", "title": "Dentist Office", "sub": "Contact",
             "rows": [{"f": a + 2, "t": "Her wedding day", "s": "note"}, {"f": a + 4, "t": "Side door. 5 min.", "s": "in"},
                      {"f": w(20, "Even"), "t": "Coming", "s": "out"}]}}], dof=15, focus=[SET_X[Kc] + 0.35, 1.2, -1.3])
a, b = 2946, 2982
shot("s20c", a, b, Kc, "kitchenNight", "night", "MCU", frame([H(Kc, CLx, -1.6)], "MCU", yaw=10, dx=0.14), "push", 0.6,
     [A("nora", K(a, x=CLx, z=-1.6, expr="crushed", facing=1, look=0.5, armL="rest", armR="fold", tilt=6), talk="CLAIRE")], dof=12)
a, b = 2982, 3068
shot("s21", a, b, Kc, "kitchenNight", "night", "MCU", frame([H(Kc, DKx, -1.5)], "MCU", yaw=22, dx=0.16), "creep", 1,
     [A("derek", K(a, x=DKx, z=-1.5, expr="pained", facing=-1, look=-0.3, armL="rest", armR="rest"), K(w(21, "Just"), expr="sad", look=-0.7, tilt=6), talk="MARK"),
      A("nora", K(a, x=CLx, z=-1.6, expr="crushed", facing=1, look=0.6, cross=True), main=False)], dof=10)
a, b = 3068, 3140
shot("s22a", a, b, Kc, "kitchenNight", "night", "CU", frame([H(Kc, CLx, -1.6)], "CU", yaw=-6, dx=-0.08, lift=-0.12), "push", 0.7,
     [A("nora", K(a, x=CLx, z=-1.6, expr="hurt", facing=0, look=-0.3, armR="chin", armL="rest", tilt=5), K(w(22, "throat"), expr="stern", tilt=0, look=0.4, facing=1),
        K(w(22, "things"), armR="rest", expr="cold"), talk="CLAIRE")], dof=13)
a, b = 3140, 3262
shot("s22b", a, b, Kc, "kitchenNight", "night", "MED", frame([H(Kc, CLx, -1.6), H(Kc, DKx, -1.5)], "MED", yaw=12), "truckR", 0.4,
     [A("nora", K(a, x=CLx, z=-1.6, expr="cold", facing=1, look=0.6, armR="rest", armL="rest"), K(w(22, "Tell"), armR="point", expr="stern", tilt=-3),
        K(w(22, "From"), armR="rest", cross=True, tilt=0), talk="CLAIRE"),
      A("derek", K(a, x=DKx, z=-1.5, expr="worried", facing=-1, look=-0.6, armL="rest"), K(w(22, "Daniel"), expr="panic"), K(w(22, "Jen"), expr="sad", tilt=6))], dof=7)
a, b = 3262, 3402
shot("s23", a, b, Kc, "kitchenNight", "night", "MED", frame([H(Kc, CLx, -1.6), H(Kc, DKx, -1.5)], "MED", yaw=-8, dx=-0.05), "push", 1.0,
     [A("nora", K(a, x=CLx, z=-1.6, expr="stern", facing=1, look=0.6, armR="rest", armL="rest"), K(w(23, "lied"), expr="hurt", tilt=4),
        K(w(23, "Please"), armR="raise", expr="cold", tilt=-2), K(w(23, "go"), facing=0, look=-0.4), talk="CLAIRE"),
      A("derek", K(a, x=DKx, z=-1.5, expr="pained", facing=-1, armL="open", armR="open", look=-0.6), K(w(23, "Please") - 4, armL="rest", armR="rest", expr="sad", tilt=6),
        K(w(23, "go") + 8, x=2.4, z=-2.0, walk=True), K(b - 1, hide=True))], dof=7)
a, b = 3402, 3497
shot("s24", a, b, D, "garage", "night", "WIDE", frame([H(D, G + 0.2, -1.4)], "WIDE", yaw=-6, H=3.3), "creep", 1,
     [A("derek", K(a, x=G - 1.6, z=-1.6, expr="sad", facing=1, armR="carry", armL="carry2", holdR="box"), K(b, x=G + 3.0, z=-0.8, walk=True))], dof=3)

# =============== PAYOFF: one year later ===============
a, b = 3497, 3665
shot("s25", a, b, Kc, "party", "day", "MED", frame([H(Kc, -0.2, -1.5), H(Kc, 0.75, -1.45)], "MED", yaw=-8), "truckL", 0.5,
     [A("nora", K(a, x=-0.2, z=-1.5, expr="thoughtful", facing=1, look=0.4, armR="type", armL="rest", holdR="check"), K(w(25, "final"), expr="relief", tilt=-3),
        K(w(25, "custody"), expr="smile_closed", armR="show", look=0.6), K(w(25, "weekends"), expr="soft")),
      A("walter", K(a, x=0.75, z=-1.45, expr="polite", facing=-1, look=-0.6, armR="hold", holdR="book", armL="rest"), K(w(25, "final") + 6, tilt=6), K(w(25, "final") + 16, tilt=-2),
        K(w(25, "custody"), expr="smile_closed"))], dof=7)
B = "bakery"
a, b = 3665, 3866
shot("s26a", a, b, B, "bakery", "day", "MED", frame([H(B, -0.2, -1.7), H(B, 0.75, -1.65)], "MED", yaw=8), "push", 0.5,
     [A("nora", K(a, x=-0.2, z=-1.7, expr="soft", facing=1, look=0.7, armR="hold", holdR="mug", armL="rest"), K(w(26, "Funny"), expr="smile", tilt=-3), K(w(26, "coffee"), expr="laugh")),
      A("sam", K(a, x=0.75, z=-1.65, expr="warm", facing=-1, look=-0.7, armR="hold", holdR="mug", armL="rest"), K(w(26, "divorced"), expr="sad", tilt=5),
        K(w(26, "Funny"), expr="smile", tilt=0), K(w(26, "coffee"), expr="laugh"))], dress={"slips": [[a, 18]], "cafe": True}, dof=7)
a, b = 3866, 3955
shot("s26b", a, b, B, "bakery", "day", "MCU", frame([H(B, 0.75, -1.65)], "MCU", yaw=18, dx=0.14), "push", 0.6,
     [A("sam", K(a, x=0.75, z=-1.65, expr="grin", facing=-1, look=-0.6, armR="show", holdR="phone", armL="rest"), K(w(26, "genuinely"), expr="laugh", tilt=-5)),
      A("nora", K(a, x=-0.2, z=-1.7, expr="laugh", facing=1, look=0.7, armR="hold", holdR="mug"), main=False)], dress={"slips": [[a, 18]], "cafe": True}, dof=10)
a, b = 3955, 4108
shot("s27", a, b, B, "bakery", "day", "MCU", frame([H(B, -0.2, -1.7)], "MCU", yaw=-12, dx=-0.14), "creep", 1,
     [A("nora", K(a, x=-0.2, z=-1.7, expr="soft", facing=1, look=0.5, armR="hold", holdR="mug", armL="rest"), K(w(27, "Lisa"), expr="smug", tilt=-4, look=0),
        K(w(27, "Good"), expr="smile_closed", tilt=4, facing=0), K(w(27, "that"), armR="show", expr="smug"))], dress={"slips": [[a, 18]], "cafe": True}, dof=11)
C = "car"
CS = dict(x=0.0, y=0.44, z=0.05, mode="sit")
a, b = 4108, 4290
shot("s28a", a, b, C, "car", "day", "MCU", frame([H(C, 0.0, 0.05, "sit", 0.44)], "MCU", yaw=100, dx=0.1), "creep", 1,
     [A("nora", K(a, **CS, expr="soft", facing=0, look=-0.3, armR="rest", armL="rest"), K(w(28, "family"), expr="smile", look=0.3), K(w(28, "trips"), expr="laugh", tilt=-4), blob=False)], dof=10)
a, b = 4290, 4424
shot("s28b", a, b, C, "car", "day", "CU", frame([H(C, 0.0, 0.05, "sit", 0.44)], "CU", yaw=112, dx=-0.08), "pull", 1.0,
     [A("nora", K(a, **CS, expr="smile", facing=0, look=0.2, armR="rest", armL="rest"), K(w(28, "memories"), expr="warm", tilt=3), K(w(28, "driveway"), expr="laugh", tilt=-3), blob=False)], dof=12)

# =============== assemble ===============
for i in range(len(SHOTS) - 1):
    assert SHOTS[i]["b"] == SHOTS[i + 1]["a"], (SHOTS[i]["id"], SHOTS[i]["b"], SHOTS[i + 1]["a"])
assert SHOTS[0]["a"] == 0 and SHOTS[-1]["b"] == FR
kicks = [[w(1, "husband"), 0.008], [w(17, "separation"), 0.004]]
dips = [[1320, 1328, 1336, "#fff3dc", 0.6], [1604, 1612, 1620, "#fff3dc", 0.6], [3487, 3497, 3509, "#fff8ea", 0.85],
        [4100, 4108, 4116, "#fff8ea", 0.6], [4400, 4423, 4425, "#000000", 1.0]]
env = envelope(os.path.join(V, "voice_paced.wav"), FR)
story = {"fps": 30, "frames": FR, "voice": "voice_story2.wav", "legacyEnd": 0, "shots": SHOTS, "dof": DOF, "dips": dips, "kicks": kicks,
         "phrases": W.phrases(), "env": env}
out = os.path.join(ROOT, "story", "story2.json")
json.dump(story, open(out, "w"), separators=(",", ":"))
flags = qa_framing(story, os.path.join(ROOT, "story", "story2_framing.txt"))
# QA stills: the middle of 18 representative shots
pick = ["s0", "s1a", "s1b", "s3a", "s4a", "s6b", "s9a", "s10", "s11d", "s13b", "s14a", "s14c", "s16", "s20b", "s22b", "s25", "s26b", "s28a"]
fr = {str((s["a"] + s["b"]) // 2): s["id"] for s in SHOTS if s["id"] in pick}
json.dump({"frames": sorted(int(f) for f in fr), "labels": fr}, open(os.path.join(ROOT, "story", "qa_frames_story2.json"), "w"))
print("shots", len(SHOTS), "flags", flags, "bytes", os.path.getsize(out))
