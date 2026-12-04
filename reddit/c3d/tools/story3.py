"""Story 3 "The Lock Screen" shot list -> story/story3.json (legacyEnd 0). Run: python3 tools/story3.py (from reddit/c3d).
Script shot numbers (0-26) refer to ../episodes/ep01/voice/story3/timeline.json.
Cast (fixed library, by archetype): Megan = nora (heroine; no belly variant in the c3d library, so the pregnancy is acted
with a hand-on-belly arm), Ryan = derek, Brooke = tessa, Luke = sam, Frank (Megan's dad) = walter, Carol (Ryan's mom) =
kapoor, Ray (Brooke's dad) = guest g2 (moustache man; library extra), kid = baby (kid build, standing).
NEW character (the one allowed): linda (Brooke's mom, MOM variant b: pink cardigan, silver bob) - she shares two-shots
with Carol, so a second older woman was needed.
Locations: phone inserts on the bedroom nightstand / cabin porch; bedroom (NEW set 7) morning; Dad's living room = party
set re-dressed `party: plain` (teen flashback = same room, memory grade); home office = apt set; slideshow = night dining
room + projector screen re-dress; lake cabin (NEW set 8) day + `night` re-dress; hospital = bedroom re-dressed `hospital`.
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from author import Words, envelope, frame, move, key, qa_framing, SET_X, HEAD

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(ROOT, "..", "episodes", "ep01", "voice", "story3")
W = Words(os.path.join(V, "timeline.json"))
FR = 4418  # 147.258 s voice_paced.wav at 30 fps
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


def shot(id_, a, b, set_, light, grade, size, k0, mv="creep", amt=1.0, actors=(), props=None, dress=None, crowd=False,
         dof=10, focus=None, lin=None):
    k1 = move(k0, mv, amt)
    lin = (mv == "creep") if lin is None else lin
    o = {"id": id_, "a": a, "b": b, "set": set_, "light": light, "grade": grade, "size": size,
         "cams": [key(a, k0), key(b, k1, lin=lin)], "actors": list(actors)}
    if props: o["props"] = props
    if dress: o["dress"] = dress
    if crowd: o["crowd"] = True
    SHOTS.append(o)
    fc = focus or k0["l"]
    DOF.append({"f": a, "c": dof, "at": fc}); DOF.append({"f": b - 1, "c": dof, "at": fc})


BELLY = {"e": [0.26, 0.42], "h": [-0.02, 0.66], "front": True}   # hand resting on the pregnant belly
BR, PT, OF, NT, CB = "bedroom", "party", "apt", "night", "cabin"
PLAIN = {"party": "plain"}
# ---- phone on the bedroom nightstand (lying flat, screen up)
PH = [-1.12, 0.567, -2.38]
LOCK = {"app": "lock", "title": "6:00", "sub": "Tuesday, May 14",
        "rows": [{"f": w(0, "lit"), "t": "Brooke|So... I'm guessing you still haven't told her about us?", "s": "in"}], "ring": [w(0, "lit"), w(0, "lit") + 40]}
MB = dict(x=-0.42, y=0.5, z=-2.1, mode="sit")   # Megan sitting up in bed

# =============== COLD OPEN ===============
a, b = 0, 73
k = {"p": [SET_X[BR] - 1.02, 0.98, -1.92], "l": [SET_X[BR] - 1.12, 0.567, -2.38], "fov": 30}
shot("s0", a, b, BR, "morning", "day", "ECU", k, "push", 0.6, props=[{"kind": "phone", "pos": PH, "rot": [-90, 0, 8], "screen": LOCK}],
     dress={"sleeper": True}, dof=14, focus=[SET_X[BR] - 1.12, 0.567, -2.38])
a, b = 73, 170
k = {"p": [SET_X[BR] - 1.1, 0.84, -2.2], "l": [SET_X[BR] - 1.12, 0.567, -2.4], "fov": 28}
shot("s1", a, b, BR, "morning", "day", "ECU", k, "push", 0.5, props=[{"kind": "phone", "pos": PH, "rot": [-90, 0, 8], "screen": LOCK}],
     dress={"sleeper": True}, dof=16, focus=[SET_X[BR] - 1.12, 0.567, -2.4])
a, b = 170, 262
shot("s2", a, b, BR, "morning", "day", "CU", frame([H(BR, -0.42, -2.1, "sit", 0.5)], "CU", yaw=-14, dx=-0.1), "push", 0.8,
     [A("nora", K(a, **MB, expr="frozen", facing=0, look=0, armR="phoneLook", armL=BELLY), K(w(2, "pregnant"), expr="hurt", tilt=4),
        K(w(2, "best"), expr="crushed", tilt=6), blob=False)], dress={"sleeper": True}, dof=13)

# =============== SETUP ===============
DP = dict(light="party", grade="day")
a, b = 262, 420
shot("s3a", a, b, PT, "party", "day", "MED", frame([H(PT, -0.2, -1.5), H(PT, 0.7, -1.5)], "MED", yaw=6), "truckR", 0.5,
     [A("walter", K(a, x=0.8, z=-1.5, expr="laugh", facing=-1, look=-0.6, armR="open", armL="open"), K(w(3, "Big"), x=0.55, z=-1.5, walk=True),
        K(w(3, "bigger"), armR="hug", armL="hug", expr="laugh", tilt=-5)),
      A("nora", K(a, x=-1.4, z=-1.5, expr="smile", facing=1, look=0.6, armR="rest", armL="rest"), K(w(3, "laugh"), x=-0.1, z=-1.5, walk=True),
        K(w(3, "bigger"), armR="hug", armL="hug", expr="laugh"))], dress=PLAIN, dof=7)
a, b = 420, 586
shot("s3b", a, b, PT, "party", "day", "MCU", frame([H(PT, -0.1, -1.5), H(PT, 0.55, -1.5)], "MCU", yaw=-10), "push", 0.7,
     [A("walter", K(a, x=0.55, z=-1.5, expr="warm", facing=-1, look=-0.6, armR="hug", armL="rest"), K(w(3, "cancer"), expr="sad", tilt=6),
        K(w(3, "months"), expr="tired", look=-0.2)),
      A("nora", K(a, x=-0.1, z=-1.5, expr="smile", facing=1, look=0.6, armR="rest", armL="rest"), K(w(3, "diagnosed"), expr="worried"),
        K(w(3, "months"), expr="crushed", tilt=5), K(w(3, "years", 1), armL=BELLY))], dress=PLAIN, dof=9)
a, b = 586, 716
shot("s4a", a, b, BR, "morning", "day", "MED", frame([H(BR, -0.5, -0.6), H(BR, 0.45, -0.6)], "MED", yaw=-8), "truckL", 0.4,
     [A("nora", K(a, x=-0.5, z=-0.6, expr="soft", facing=1, look=0.6, armR="offer", armL=BELLY), K(w(4, "rock"), expr="smile_closed", tilt=-3)),
      A("derek", K(a, x=0.45, z=-0.6, expr="warm", facing=-1, look=-0.6, armL="offer", armR="rest"), K(w(4, "held"), tilt=5, expr="smile_closed"))], dof=7)
a, b = 716, 820
shot("s4b", a, b, BR, "morning", "day", "MCU", frame([H(BR, -0.5, -0.6)], "MCU", yaw=-16, dx=-0.12), "push", 0.6,
     [A("nora", K(a, x=-0.5, z=-0.6, expr="smile_closed", facing=1, look=0.6, armR="offer", armL=BELLY), K(w(4, "quit"), expr="thoughtful", look=0.2),
        K(w(4, "Dad"), expr="soft", tilt=4)),
      A("derek", K(a, x=0.45, z=-0.6, expr="warm", facing=-1, look=-0.6, armL="offer"), main=False)], dof=12)
a, b = 820, 900
shot("s5a", a, b, PT, "memory", "memory", "MED", frame([H(PT, -0.3, -1.6), H(PT, 0.5, -1.6)], "MED", yaw=8), "truckR", 0.5,
     [A("nora", K(a, x=-0.3, z=-1.6, expr="laugh", facing=1, look=0.6, armR="cheer", armL="rest"), K(w(5, "friends"), expr="grin", tilt=-4)),
      A("tessa", K(a, x=0.5, z=-1.6, expr="laugh", facing=-1, look=-0.6, armR="rest", armL="wave"), K(w(5, "babies"), expr="grin", tilt=5))], dress=PLAIN, dof=7)
a, b = 900, 1066
shot("s5b", a, b, PT, "memory", "memory", "MCU", frame([H(PT, -0.15, -1.6), H(PT, 0.45, -1.6)], "MCU", yaw=-8), "push", 0.6,
     [A("nora", K(a, x=-1.2, z=-1.6, expr="crushed", facing=1, look=0.5, armR="rest", armL="rest"), K(w(5, "drove"), x=-0.15, z=-1.6, walk=True),
        K(w(5, "held"), armR="hug", armL="hug", expr="sad", tilt=8)),
      A("tessa", K(a, x=0.45, z=-1.6, expr="worried", facing=-1, look=-0.6, armR="rest"), K(w(5, "held") - 6, armR="hug", armL="hug", expr="sad", tilt=-4))],
     dress=PLAIN, dof=10)
a, b = 1066, 1134
shot("s6", a, b, BR, "morning", "day", "CU", frame([H(BR, -0.42, -2.1, "sit", 0.5)], "CU", yaw=12, dx=0.1), "push", 0.9,
     [A("nora", K(a, **MB, expr="hurt", facing=0, look=0, armR="phoneLook", armL=BELLY), K(w(6, "husband"), expr="cold", tilt=-3), blob=False)],
     dress={"sleeper": True}, dof=13)

# =============== DISCOVERY (home office = apt set) ===============
MS = dict(x=0.0, y=0.5, z=-2.0, mode="sit")
a, b = 1134, 1244
shot("s7a", a, b, OF, "apt", "day", "MED", frame([H(OF, 0.0, -2.0, "sit", 0.5)], "MED", yaw=10, dx=0.08), "push", 0.5,
     [A("nora", K(a, **MS, expr="dazed", facing=0, look=0, armR="phoneLook", armL="phoneLook"), K(w(7, "everything"), expr="suspicious", tilt=-3),
        K(w(7, "hours"), expr="tired", tilt=4), blob=False)], dof=7)
a, b = 1244, 1396
shot("s7b", a, b, OF, "apt", "day", "CU", frame([H(OF, 0.0, -2.0, "sit", 0.5)], "CU", yaw=-14, dx=-0.1), "creep", 1,
     [A("nora", K(a, **MS, expr="suspicious", facing=0, look=0, armR="phoneLook", armL="rest"), K(w(7, "There"), expr="hurt", tilt=4),
        K(w(7, "kind"), expr="sad", look=-0.3, tilt=6), blob=False)], dof=13)
a, b = 1396, 1442
k = {"p": [SET_X[OF] + 0.02, 1.36, -1.48], "l": [SET_X[OF] + 0.02, 1.33, -1.8], "fov": 30}
shot("s7c", a, b, OF, "apt", "day", "ECU", k, "push", 0.4,
     props=[{"kind": "phone", "pos": [0.02, 1.33, -1.8], "rot": [-6, 0, 3], "screen": {"app": "chat", "title": "Brooke", "sub": "Contact",
             "rows": [{"f": a + 2, "t": "Thanks for tonight, brother <3", "s": "in"}, {"f": a + 14, "t": "Anytime, sis", "s": "out"}]}}],
     dof=15, focus=[SET_X[OF] + 0.02, 1.33, -1.8])
a, b = 1442, 1547
shot("s8", a, b, OF, "apt", "day", "CU", frame([H(OF, 0.0, -2.0, "sit", 0.5)], "CU", yaw=8, dx=0.08, lift=-0.06), "push", 0.8,
     [A("nora", K(a, **MS, expr="sad", facing=0, look=0.2, armR="rest", armL="rest", tilt=6), K(w(8, "peace"), expr="hurt", tilt=3),
        K(w(8, "Then"), expr="stern", tilt=0, look=0), K(w(8, "work"), expr="confident"), blob=False)], dof=13)

# =============== ESCALATION ===============
a, b = 1547, 1655
LT = [0.1, 0.445, -1.1]
k = {"p": [SET_X[OF] + 0.12, 0.74, -0.72], "l": [SET_X[OF] + 0.1, 0.56, -1.17], "fov": 30}
shot("s9a", a, b, OF, "apt", "day", "ECU", k, "push", 0.5,
     props=[{"kind": "laptop", "pos": LT, "rot": [0, -8, 0], "screen": {"app": "notes", "title": "Checklist", "accent": "#3f8f5a",
             "rows": [{"f": w(9, "checklist"), "t": "Bank statements", "s": "item"}, {"f": w(9, "financial"), "t": "Tax returns", "s": "item"},
                      {"f": w(9, "document"), "t": "Mortgage + deed", "s": "item"}, {"f": w(9, "find"), "t": "Call a lawyer TODAY", "s": "hl"}]}}],
     dof=15, focus=[SET_X[OF] + 0.1, 0.56, -1.17])
a, b = 1655, 1817
shot("s9b", a, b, OF, "apt", "day", "MED", frame([H(OF, 0.0, -2.0, "sit", 0.5)], "MED", yaw=-12, dx=-0.06), "truckL", 0.5,
     [A("nora", K(a, **MS, expr="stern", facing=0, look=0, armR="phoneEar", armL="rest"), K(w(9, "inheritance"), expr="thoughtful", tilt=-3),
        K(w(9, "Safe"), expr="smug", tilt=3), K(w(9, "touch"), expr="confident", tilt=0), blob=False)],
     props=[{"kind": "laptop", "pos": LT, "rot": [0, -8, 0], "screen": {"app": "notes", "title": "Checklist", "accent": "#3f8f5a", "rows": [{"f": a, "t": "Lawyer: booked", "s": "ok"}]}}], dof=7)
a, b = 1817, 2017
shot("s10a", a, b, PT, "party", "day", "MED", frame([H(PT, -0.4, -1.45), H(PT, 0.5, -1.6), H(PT, 1.3, -1.6)], "MED", yaw=4), "push", 0.5,
     [A("nora", K(a, x=-0.4, z=-1.45, expr="stern", facing=1, look=0.6, armR="carry", holdR="book", armL="rest"), K(w(10, "handed") - 10, armR="offer"),
        K(w(10, "screenshots"), expr="cold")),
      A("kapoor", K(a, x=0.5, z=-1.6, expr="polite", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(10, "Carol"), expr="worried", tilt=4),
        K(w(10, "screenshots"), expr="shock", armR="hold", holdR="check")),
      A("linda", K(a, x=1.3, z=-1.6, expr="polite", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(10, "Linda"), expr="worried", tilt=-4),
        K(w(10, "screenshots") + 10, expr="shock"))], dress=PLAIN, dof=7)
a, b = 2017, 2065
shot("s10b", a, b, PT, "party", "day", "MCU", frame([H(PT, 0.5, -1.6), H(PT, 1.3, -1.6)], "MCU", yaw=-10), "push", 0.6,
     [A("kapoor", K(a, x=0.5, z=-1.6, expr="shock", facing=-1, look=-0.5, armR="hold", holdR="check"), K(a + 18, expr="cold", tilt=-4)),
      A("linda", K(a, x=1.3, z=-1.6, expr="shock", facing=-1, look=-0.6, armR="chin", armL="chin"), K(a + 24, expr="sad", tilt=6))], dress=PLAIN, dof=10)
a, b = 2065, 2167
shot("s11", a, b, PT, "party", "day", "CU", frame([H(PT, 1.3, -1.6)], "CU", yaw=-16, dx=0.1), "push", 0.7,
     [A("linda", K(a, x=1.3, z=-1.6, expr="sad", facing=-1, look=-0.6, armR="chin", armL="rest", tilt=6), K(w(11, "so", 1), armR="heart", expr="crushed", tilt=8),
        K(w(11, "sweetheart"), expr="sad", tilt=4), talk="LINDA")], dress=PLAIN, dof=13)
a, b = 2167, 2250
shot("s12", a, b, PT, "party", "day", "CU", frame([H(PT, 0.5, -1.6)], "CU", yaw=-8, dx=0.1), "creep", 1,
     [A("kapoor", K(a, x=0.5, z=-1.6, expr="cold", facing=-1, look=-0.4, armR="rest", armL="rest"), K(w(12, "son"), expr="stern", tilt=-4),
        K(w(12, "daughter") - 18, expr="warm", tilt=5, look=-0.7), talk="CAROL")], dress=PLAIN, dof=13)
a, b = 2250, 2291
shot("s13", a, b, PT, "party", "day", "CU", frame([H(PT, -0.4, -1.45)], "CU", yaw=14, dx=-0.08), "push", 0.7,
     [A("nora", K(a, x=-0.4, z=-1.45, expr="hurt", facing=1, look=0.6, armR="rest", armL=BELLY, tilt=5), K(w(12, "You"), expr="relief", tilt=-3))], dress=PLAIN, dof=13)

# =============== THE CABIN / THE SLIDESHOW ===============
a, b = 2291, 2487
shot("s14", a, b, CB, "party", "day", "WIDE", frame([H(CB, -1.0, -1.4, y=0.4), H(CB, 1.8, -0.4)], "WIDE", yaw=8, H=3.8), "truckR", 0.8,
     [A("nora", K(a, x=-1.9, y=0.4, z=-1.5, expr="soft", facing=1, look=0.5, armR="rest", armL=BELLY), K(w(14, "lake"), expr="smile_closed", tilt=-3)),
      A("walter", K(a, x=-1.1, y=0.4, z=-1.7, expr="tired", facing=-1, look=-0.5, armR="rest", armL="rest"), K(w(14, "dad"), expr="warm", tilt=4)),
      A("sam", K(a, x=4.2, z=0.4, expr="grin", facing=-1, armR="carry", armL="carry2", holdR="suitcase"), K(w(14, "Luke"), x=1.7, z=-0.2, walk=True),
        K(w(14, "kids"), look=-0.6, expr="warm")),
      A("baby", K(a, x=1.2, z=0.2, expr="laugh", facing=1, armR="cheer", armL="rest"), K(w(14, "kids"), x=4.3, z=-4.6, walk=True), K(b - 1, hide=True))], dof=3)
NX = dict(light="night", grade="night")
SL = {"slide": [[0, 1]], "clock": [7, 30]}
RY, BK = dict(x=-0.5, y=0.48, z=-1.87, mode="sit"), dict(x=0.5, y=0.48, z=-1.87, mode="sit")
a, b = 2487, 2680
shot("s15", a, b, NT, "night", "night", "WIDE", frame([H(NT, -0.5, -1.87, "sit", 0.48), H(NT, 0.5, -1.87, "sit", 0.48), H(NT, -1.55, -1.55), H(NT, 1.75, -1.6)], "WIDE", yaw=-4, H=3.0),
     "push", 0.7,
     [A("derek", K(a, **RY, expr="nervous", facing=1, look=0.4, armR="rest", armL="rest"), K(w(15, "slideshow"), expr="worried", look=0, facing=0), blob=False),
      A("tessa", K(a, **BK, expr="polite", facing=-1, look=-0.4, armR="rest", armL="rest"), K(w(15, "slideshow"), expr="nervous", look=0, facing=0), blob=False),
      A("kapoor", K(a, x=-1.55, z=-1.55, expr="cold", facing=1, look=0.6, cross=True)),
      A("linda", K(a, x=1.75, z=-1.6, expr="sad", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(15, "Linda", 1), expr="stern", armR="point", tilt=-3)),
      A("g2", K(a, x=2.35, z=-1.9, expr="stern", facing=-1, look=-0.6, cross=True))], dress=dict(SL, slide=[[0, 1]]), dof=4)
a, b = 2680, 2730
k = {"p": [SET_X[NT] + 0.3, 1.74, -1.25], "l": [SET_X[NT] + 0.3, 1.78, -2.87], "fov": 34}
shot("s16", a, b, NT, "night", "night", "ECU", k, "push", 0.4, [],
     dress=dict(SL, slide=[[0, 1], [w(16, "slides") - 6, 12], [w(16, "slides") + 4, 29], [w(16, "slides") + 12, 47]]), dof=15, focus=[SET_X[NT] + 0.3, 1.78, -2.87])
a, b = 2730, 2784
shot("s17", a, b, NT, "night", "night", "CU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "CU", yaw=-12, dx=-0.1), "push", 0.9,
     [A("derek", K(a, **RY, expr="worried", facing=0, look=0.2, armR="rest", armL="rest", tilt=4), K(a + 26, expr="panic", tilt=-2), blob=False)],
     dress=dict(SL, slide=[[0, 47]]), dof=13)
a, b = 2784, 2850
shot("s18", a, b, NT, "night", "night", "CU", frame([H(NT, 0.5, -1.87, "sit", 0.48)], "CU", yaw=14, dx=0.1), "push", 0.8,
     [A("tessa", K(a, **BK, expr="crushed", facing=1, look=0.7, armR="reach", armL="rest", tilt=-5), K(w(18, "explain"), expr="panic", tilt=4), talk="BROOKE", blob=False)],
     dress=dict(SL, slide=[[0, 47]]), dof=13)
a, b = 2850, 2937
shot("s19", a, b, NT, "night", "night", "CU", frame([H(NT, 2.35, -1.9)], "CU", yaw=16, dx=0.08), "creep", 1,
     [A("g2", K(a, x=2.35, z=-1.9, expr="cold", facing=-1, look=-0.6, cross=True), K(w(19, "person"), expr="stern", tilt=3), talk="RAY")],
     dress=dict(SL, slide=[[0, 47]]), dof=13)
a, b = 2937, 3030
shot("s20", a, b, NT, "night", "night", "WIDE", frame([H(NT, -0.5, -1.87, "sit", 0.48), H(NT, 0.5, -1.87, "sit", 0.48), H(NT, -1.55, -1.55), H(NT, 1.75, -1.6)], "WIDE", yaw=6, H=3.0),
     "creep", 1,
     [A("derek", K(a, **RY, expr="pained", facing=0, look=0, armR="rest", armL="rest", tilt=6), blob=False),
      A("tessa", K(a, **BK, expr="crushed", facing=0, look=0.2, armR="chin", armL="rest", tilt=8), blob=False),
      A("kapoor", K(a, x=-1.55, z=-1.55, expr="cold", facing=1, look=0.6, cross=True)),
      A("linda", K(a, x=1.75, z=-1.6, expr="sad", facing=-1, look=-0.6, armR="heart", armL="rest")),
      A("g2", K(a, x=2.35, z=-1.9, expr="cold", facing=0, look=0, cross=True))], dress=dict(SL, slide=[[0, 47]]), dof=4)

# phone at the cabin (day): Ryan's missed calls, then Brooke's text
PC = [-1.0, 1.15, -0.95]
kph = {"p": [SET_X[CB] - 1.0, 1.17, -0.62], "l": [SET_X[CB] - 1.0, 1.15, -0.95], "fov": 30}
a, b = 3030, 3234
shot("s21a", a, b, CB, "party", "day", "ECU", kph, "push", 0.5,
     props=[{"kind": "phone", "pos": PC, "rot": [-6, 0, 3], "screen": {"app": "lock", "title": "11:42", "sub": "Wednesday, May 15", "ring": [a, b],
             "rows": [{"f": w(21, "Ryan"), "t": "Ryan|Missed call (14)", "s": "miss"}, {"f": w(21, "home"), "t": "Ryan|Where is everything??", "s": "in"},
                      {"f": w(21, "lost"), "t": "Ryan|Missed call (63)", "s": "miss"}, {"f": w(21, "drove"), "t": "Ryan|I'm at your dad's. Open up.", "s": "in"},
                      {"f": w(21, "neighbor"), "t": "Ryan|Missed call (138)", "s": "miss"}, {"f": w(21, "police"), "t": "Ryan|Missed call (200)", "s": "miss"}]}}],
     dof=15, focus=[SET_X[CB] - 1.0, 1.15, -0.95])
a, b = 3234, 3306
MP = dict(x=-2.2, y=0.4, z=-1.5)
shot("s21b", a, b, CB, "party", "day", "CU", frame([H(CB, -2.2, -1.5, y=0.4)], "CU", yaw=12, dx=0.1), "push", 0.7,
     [A("nora", K(a, **MP, expr="cold", facing=0, look=0, armR="phoneLook", armL=BELLY), K(w(21, "refused"), expr="smug", tilt=-4))], dof=13)
a, b = 3306, 3418
shot("s22a", a, b, CB, "party", "day", "ECU", kph, "push", 0.5,
     props=[{"kind": "phone", "pos": PC, "rot": [-6, 0, 3], "screen": {"app": "chat", "title": "Brooke", "sub": "Contact",
             "rows": [{"f": w(22, "texted"), "t": "You stole the love of my life.", "s": "in"}, {"f": w(22, "life") + 4, "t": "Read 11:58", "s": "note"}]}}],
     dof=15, focus=[SET_X[CB] - 1.0, 1.15, -0.95])
a, b = 3418, 3484
shot("s22b", a, b, CB, "party", "day", "CU", frame([H(CB, -2.2, -1.5, y=0.4)], "CU", yaw=-12, dx=-0.1), "creep", 1,
     [A("nora", K(a, **MP, expr="cold", facing=0, look=0, armR="phoneLook", armL=BELLY), K(w(22, "introduced"), expr="smug", tilt=4),
        K(w(22, "reply"), armR="rest", expr="smile_closed", tilt=0))], dof=13)

# =============== PAYOFF ===============
NB = {"night": True}
MBn, LBn = dict(x=-3.0, y=0.89, z=-2.25, mode="sit"), dict(x=-2.2, y=0.89, z=-2.25, mode="sit")
CTRL = dict(armR="type", holdR="phone", armL="type")
a, b = 3484, 3631
shot("s23a", a, b, CB, "yard", "night", "MED", frame([H(CB, -3.0, -2.25, "sit", 0.89), H(CB, -2.2, -2.25, "sit", 0.89)], "MED", yaw=6), "truckR", 0.4,
     [A("nora", K(a, **MBn, expr="laugh", facing=0, look=0, **CTRL), K(w(23, "console"), facing=1, look=0.6, expr="grin"), K(w(23, "while"), expr="laugh", tilt=-4), blob=False),
      A("sam", K(a, **LBn, expr="grin", facing=0, look=0, **CTRL), K(w(23, "console"), expr="laugh", tilt=5), K(w(23, "while"), facing=-1, look=-0.6), blob=False)],
     dress=NB, dof=7)
a, b = 3631, 3734
shot("s23b", a, b, CB, "yard", "night", "MCU", frame([H(CB, -2.2, -2.25, "sit", 0.89)], "MCU", yaw=-14, dx=0.12), "push", 0.6,
     [A("sam", K(a, **LBn, expr="nervous", facing=-1, look=-0.6, armR="rest", armL="rest", holdR=None), K(w(23, "feelings"), expr="soft", tilt=5), blob=False),
      A("nora", K(a, **MBn, expr="soft", facing=1, look=0.6, armR="rest", armL=BELLY, holdR=None), main=False, blob=False)], dress=NB, dof=10)
a, b = 3734, 3822
shot("s23c", a, b, CB, "yard", "night", "CU", frame([H(CB, -2.2, -2.25, "sit", 0.89)], "CU", yaw=-18, dx=0.1), "push", 0.7,
     [A("sam", K(a, **LBn, expr="soft", facing=-1, look=-0.6, armR="rest", armL="rest", holdR=None), K(w(23, "Don't"), expr="warm", tilt=4), K(w(23, "know"), expr="smile_closed"), blob=False)],
     dress=NB, dof=13)
a, b = 3822, 3960
shot("s24", a, b, CB, "yard", "night", "CU", frame([H(CB, -3.0, -2.25, "sit", 0.89)], "CU", yaw=14, dx=-0.1), "push", 0.8,
     [A("nora", K(a, **MBn, expr="dazed", facing=1, look=0.5, armR="rest", armL=BELLY, holdR=None), K(w(24, "kids"), expr="stern", look=0.1, tilt=-3),
        K(w(24, "admit"), expr="smile_closed", tilt=5), K(w(24, "nice"), expr="smile", look=0.5), blob=False)], dress=NB, dof=13)
HS = {"hospital": True}
FB = dict(x=0.0, y=0.75, z=-2.1, mode="sit")
a, b = 3960, 4056
shot("s25a", a, b, BR, "hospital", "day", "MED", frame([H(BR, 0.0, -2.1, "sit", 0.75), H(BR, -0.75, -1.3)], "MED", yaw=14), "push", 0.5,
     [A("walter", K(a, **FB, expr="tired", facing=-1, look=-0.6, armR="rest", armL="offer"), K(w(25, "every"), expr="smile_closed", tilt=5), blob=False),
      A("nora", K(a, x=-0.75, z=-1.3, expr="soft", facing=1, look=0.5, armR="offer", armL=BELLY), K(w(25, "him"), expr="smile_closed", tilt=-4))], dress=HS, dof=7)
a, b = 4056, 4171
shot("s25b", a, b, BR, "hospital", "day", "CU", frame([H(BR, 0.0, -2.1, "sit", 0.75)], "CU", yaw=-12, dx=0.1), "push", 0.7,
     [A("walter", K(a, **FB, expr="tired", facing=-1, look=-0.5, armR="rest", armL="offer"), K(w(25, "well"), expr="smile_closed", tilt=4),
        K(w(25, "soccer"), expr="laugh", tilt=-4), blob=False)], dress=HS, dof=13)
a, b = 4171, 4339
shot("s26a", a, b, BR, "hospital", "day", "CU", frame([H(BR, -0.75, -1.3)], "CU", yaw=16, dx=-0.1), "push", 0.8,
     [A("nora", K(a, x=-0.75, z=-1.3, expr="soft", facing=1, look=0.4, armR="offer", armL=BELLY), K(w(26, "betrayed"), expr="thoughtful", tilt=-3),
        K(w(26, "That's"), expr="warm", tilt=4))], dress=HS, dof=13)
a, b = 4339, FR
shot("s26b", a, b, BR, "hospital", "day", "MED", frame([H(BR, 0.0, -2.1, "sit", 0.75), H(BR, -0.75, -1.3)], "MED", yaw=-10), "pull", 1.0,
     [A("nora", K(a, x=-0.75, z=-1.3, expr="confident", facing=0, look=0, armR="rest", armL=BELLY), K(w(26, "accept"), expr="smile", tilt=-3)),
      A("walter", K(a, **FB, expr="smile_closed", facing=-1, look=-0.6, armR="rest", armL="rest"), blob=False)], dress=HS, dof=8)

# =============== assemble ===============
for i in range(len(SHOTS) - 1):
    assert SHOTS[i]["b"] == SHOTS[i + 1]["a"], (SHOTS[i]["id"], SHOTS[i]["b"], SHOTS[i + 1]["a"])
assert SHOTS[0]["a"] == 0 and SHOTS[-1]["b"] == FR
kicks = [[w(1, "us"), 0.006], [w(19, "person"), 0.004]]
dips = [[812, 820, 828, "#fff3dc", 0.6], [1058, 1066, 1074, "#fff3dc", 0.6], [2281, 2291, 2303, "#fff8ea", 0.85],
        [3476, 3484, 3494, "#000000", 0.7], [3950, 3960, 3972, "#fff8ea", 0.8], [FR - 24, FR - 1, FR + 1, "#000000", 1.0]]
env = envelope(os.path.join(V, "voice_paced.wav"), FR)
story = {"fps": 30, "frames": FR, "voice": "voice_story3.wav", "legacyEnd": 0, "shots": SHOTS, "dof": DOF, "dips": dips, "kicks": kicks,
         "phrases": W.phrases(), "env": env}
out = os.path.join(ROOT, "story", "story3.json")
json.dump(story, open(out, "w"), separators=(",", ":"))
flags = qa_framing(story, os.path.join(ROOT, "story", "story3_framing.txt"))
pick = ["s0", "s2", "s3a", "s5b", "s7a", "s9a", "s10a", "s14", "s15", "s16", "s19", "s21a", "s23a", "s25a"]
fr = {str((s["a"] + s["b"]) // 2): s["id"] for s in SHOTS if s["id"] in pick}
json.dump({"frames": sorted(int(f) for f in fr), "labels": fr}, open(os.path.join(ROOT, "story", "qa_frames_story3.json"), "w"))
print("shots", len(SHOTS), "flags", flags, "bytes", os.path.getsize(out))
