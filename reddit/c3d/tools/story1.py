"""Story 1 "The Cake" shot list -> story/story1.json (frames >= 888; 0-887 are the approved 30 s test, played as-is).
Run: python3 tools/story1.py  (from reddit/c3d). Script shot numbers (0-36) refer to timeline.json."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from author import Words, envelope, frame, move, key, qa_framing, SET_X, HEAD

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(ROOT, "..", "episodes", "ep01", "voice", "story1")
W = Words(os.path.join(V, "timeline.json"))
FR = 5922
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
         dof=10, focus=None, lin=None, extra_cams=None):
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


# =============== DISCOVERY (old house kitchen, evening) ===============
# s6 Nora CU, Derek's phone in her hand: suspicious; looks up hard on "knew who she was"
a, b = 888, 1020
shot("s6", a, b, "kitchen", "kitchenNight", "night", "CU", frame([H("kitchen", 0.3, -1.5)], "CU", yaw=-12, dx=-0.08), "push", 0.8,
     [A("nora", K(a, x=0.3, z=-1.5, expr="thoughtful", facing=0, look=0, armR="phoneLook", armL="rest"),
        K(w(6, "paid"), expr="suspicious", look=0.3, tilt=-3),
        K(w(6, "knew"), expr="stern", facing=1, look=0.7, tilt=2))], dof=13, focus=list(H("kitchen", 0.3, -1.5)))
# s7 insert: his phone, contact "Tessa <3" (rows arrive one per read, each held >= 1 s)
a, b = 1020, 1124
shot("s7", a, b, "kitchen", "kitchenNight", "night", "ECU", {"p": [60.35, 1.22, -0.97], "l": [60.35, 1.2, -1.3], "fov": 30}, "push", 0.4,
     props=[{"kind": "phone", "pos": [0.35, 1.2, -1.3], "rot": [-6, 0, 3], "screen": {"app": "chat", "title": "Tessa <3", "sub": "Best friend since 19",
             "rows": [{"f": 1030, "t": "Last night was perfect <3", "s": "in"}, {"f": w(7, "nineteen") - 4, "t": "She thinks I'm working late", "s": "out"},
                      {"f": w(7, "maid"), "t": "Our secret. Always.", "s": "in"}]}}], dof=15, focus=[60.35, 1.2, -1.3])
# s8 two-shot: Tessa guilty (arms crossed, talking), Nora hurt
a, b = 1124, 1240
shot("s8", a, b, "kitchen", "kitchenNight", "night", "MED", frame([H("kitchen", -0.3, -1.6), H("kitchen", 1.0, -1.35)], "MED", yaw=4), "truckR", 0.5,
     [A("nora", K(a, x=-0.3, z=-1.6, expr="hurt", facing=1, look=0.8, armL="rest", armR="fold"), K(w(8, "fell"), expr="crushed", look=0.6, tilt=4)),
      A("tessa", K(a, x=1.0, z=-1.35, expr="worried", facing=-1, look=-0.7, cross=True), K(w(8, "just"), look=-0.2, facing=0, tilt=-4),
        K(w(8, "happened"), expr="smug", facing=-1, look=-0.5, cross=True, tilt=0), talk="TESSA")], dof=9)
# s9 Derek CU: cold shrug, looks away on "boring"
a, b = 1240, 1336
shot("s9", a, b, "kitchen", "kitchenNight", "night", "CU", frame([H("kitchen", 0.9, -1.2)], "CU", yaw=14, dx=0.06), "creep", 1,
     [A("derek", K(a, x=0.9, z=-1.2, expr="cold", facing=-1, look=-0.6, armL="rest", armR="rest"),
        K(w(9, "special"), armL="shrug", armR="shrug", tilt=-4), K(w(9, "Nora") + 10, armL="rest", armR="rest", tilt=0),
        K(w(9, "boring"), expr="smug", facing=1, look=0.7), talk="DEREK")], dof=12)
# s10a Nora CU crushed hold (1 s+), slow push; s10b he moves out with a box, past her
a, b = 1336, 1432
shot("s10a", a, b, "kitchen", "kitchenNight", "night", "CU", frame([H("kitchen", 0.3, -1.5)], "CU", yaw=8, dx=0.1), "push", 0.7,
     [A("nora", K(a, x=0.3, z=-1.5, expr="crushed", facing=0, look=-0.2, armL="rest", armR="rest", tilt=5),
        K(w(10, "matter"), expr="sad", look=-0.6, tilt=8))], dof=13)
a, b = 1432, 1492
shot("s10b", a, b, "kitchen", "kitchenNight", "night", "MW", frame([H("kitchen", 0.2, -1.4)], "MW", yaw=-6, dx=0.1), "creep", 1,
     [A("nora", K(a, x=-0.6, z=-1.7, expr="sad", facing=1, look=0.8, armL="fold", armR="fold", cross=True)),
      A("derek", K(a, x=0.6, z=-0.9, expr="cold", facing=1, armR="carry", armL="carry2", holdR="box"),
        K(1484, x=2.4, z=-2.15, walk=True), K(1485, hide=True))], dof=8)

# =============== PRIYA'S APARTMENT ===============
a, b = 1492, 1630
shot("s11a", a, b, "apt", "apt", "memory", "MED", frame([H("apt", 0.25, -2.0, "sit", 0.56)], "MED", yaw=-5), "push", 0.9,
     [A("nora", K(a, x=0.25, y=0.56, z=-2.0, mode="sit", expr="sad", facing=0, look=-0.3, armL="fold", armR="fold", tilt=5),
        K(w(11, "home"), expr="crushed", tilt=8), K(w(11, "Priya") - 4, expr="hurt", facing=1, look=0.8, tilt=2), blob=False)],
     dof=8, focus=list(H("apt", 0.25, -2.0, "sit", 0.56)))
a, b = 1630, 1752
shot("s11b", a, b, "apt", "apt", "memory", "MED", frame([H("apt", 0.25, -2.0, "sit", 0.56), H("apt", 1.0, -1.6)], "MED", yaw=10), "truckR", 0.4,
     [A("nora", K(a, x=0.25, y=0.56, z=-2.0, mode="sit", expr="hurt", facing=1, look=0.8, armL="fold", armR="fold", tilt=2),
        K(w(11, "couch") + 14, armR="hold", holdR="mug", expr="soft", tilt=0), K(w(11, "shifts"), expr="hopeful"), blob=False),
      A("priya", K(a, x=2.4, z=-1.3, expr="soft", armR="offer", holdR="mug", armL="rest"), K(w(11, "let"), x=1.0, z=-1.6, walk=True),
        K(w(11, "couch") + 14, armR="rest", holdR=None, expr="smile_closed", facing=-1, look=-0.7),
        K(w(11, "catering"), armR="point", expr="grin", tilt=-3))], dof=8)
# s12 Mrs. Kapoor: stern, spoon pointing; steps in on "You want"
a, b = 1752, 1868
shot("s12a", a, b, "apt", "apt", "memory", "MCU", frame([H("apt", -0.9, -1.45)], "MCU", yaw=16, dx=-0.05), "push", 0.7,
     [A("kapoor", K(a, x=-0.9, z=-1.45, expr="stern", facing=1, look=0.7, armR="point", holdR="spoon", armL="hip"),
        K(w(12, "seventy") , tilt=-4), K(w(12, "twenty"), armR="raise", tilt=3), K(w(12, "twenty") + 20, armR="point"), talk="MRS. KAPOOR")], dof=11)
a, b = 1868, 1958
shot("s12b", a, b, "apt", "apt", "memory", "MED", frame([H("apt", -0.65, -1.5), H("apt", 0.25, -2.0, "sit", 0.56)], "MED", yaw=-14), "creep", 1,
     [A("kapoor", K(a, x=-0.9, z=-1.45, expr="stern", facing=1, look=0.7, armR="point", holdR="spoon", armL="hip"),
        K(w(12, "want") + 14, x=-0.62, z=-1.55, walk=True), K(w(12, "never"), tilt=-5, lean=-3), talk="MRS. KAPOOR"),
      A("nora", K(a, x=0.25, y=0.56, z=-2.0, mode="sit", expr="worried", facing=-1, look=-0.8, armR="hold", holdR="mug", armL="fold"),
        K(w(12, "crying"), expr="frozen"), blob=False)], dof=8)
# s13 Nora CU: stunned, then a tiny smile on "best"
a, b = 1958, 2052
shot("s13", a, b, "apt", "apt", "memory", "CU", frame([H("apt", 0.25, -2.0, "sit", 0.56)], "CU", yaw=-8, dx=0.1), "push", 0.7,
     [A("nora", K(a, x=0.25, y=0.56, z=-2.0, mode="sit", expr="frozen", facing=-1, look=-0.6, armR="hold", holdR="mug", armL="fold"),
        K(w(13, "best"), expr="smile", look=-0.2, tilt=-3), K(w(13, "gotten"), expr="smile_closed", facing=0, look=0), blob=False)], dof=13)

# =============== HER BAKERY (montage) ===============
a, b = 2052, 2128
shot("s14a", a, b, "bakery", "bakery", "day", "MED", frame([H("bakery", -0.2, -1.65)], "MED", yaw=6), "truckL", 0.5,
     [A("nora", K(a, x=-0.2, z=-1.65, expr="smile_closed", facing=0, armL="hold", holdL="bowl", armR="stir", holdR="spoon"),
        K(w(14, "cooked"), expr="grin", tilt=-4), K(w(14, "baked"), armR="cheer", holdR=None, expr="laugh"))],
     dress={"slips": [[a, 2]]}, dof=8)
a, b = 2128, 2236
shot("s14b", a, b, "bakery", "bakery", "day", "MCU", frame([H("bakery", -0.45, -1.7)], "MED", yaw=12, dx=0.16, H=1.6, frac=0.3), "arc", 0.6,
     [A("nora", K(a, x=-0.45, z=-1.7, expr="thoughtful", facing=-1, look=-0.6, armR="pipe", armL="rest", tilt=6),
        K(w(14, "client"), look=0.6, facing=1, tilt=0, expr="hopeful"), K(w(14, "started"), expr="confident", armR="pipe"))],
     dress={"slips": [[a, 3], [w(14, "client") + 2, 5], [w(14, "cakes"), 8], [w(14, "started"), 12], [w(14, "started") + 18, 16]]}, dof=9)
a, b = 2236, 2320
shot("s14c", a, b, "bakery", "bakery", "day", "WIDE", frame([H("bakery", 0.0, -1.7)], "WIDE", yaw=-6, H=3.2), "truckR", 0.8,
     [A("nora", K(a, x=-1.3, z=-1.7, expr="soft", facing=1, armR="carry", armL="carry2", holdR="box"), K(w(14, "small"), x=0.2, z=-1.7, walk=True),
        K(w(14, "real"), expr="smile_closed", look=0.4))],
     dress={"slips": [[a, 18]]}, dof=4)
a, b = 2320, 2364
shot("s14d", a, b, "bakery", "bakery", "day", "MCU", frame([H("bakery", 0.2, -1.7)], "MCU", yaw=0, frac=0.24), "push", 0.5,
     [A("nora", K(a, x=0.2, z=-1.7, expr="confident", facing=0, look=0, armR="show", holdR="box", armL="rest"))], dress={"slips": [[a, 18]]}, dof=10)
# s15 the quiet, clean bakery: tea, a language book
a, b = 2364, 2568
shot("s15", a, b, "bakery", "bakery", "day", "MW", frame([H("bakery", 0.4, -1.7)], "MW", yaw=-14, dx=-0.12), "truckR", 1.2,
     [A("nora", K(a, x=0.4, z=-1.7, expr="soft", facing=1, look=0.3, armR="hold", holdR="mug", armL="rest"),
        K(w(15, "honestly"), expr="smile", tilt=-3), K(w(15, "dirty"), look=-0.6, facing=-1), K(w(15, "sending"), expr="smile_closed", tilt=3),
        K(w(15, "asking"), look=0.5, facing=1, tilt=0), K(w(15, "learned"), armL="show", holdL="book", expr="confident"))],
     dress={"slips": [[a, 18]]}, dof=6)
# s16 "I met Sam": he pops in and steals a cupcake, she laughs
a, b = 2568, 2612
shot("s16", a, b, "bakery", "bakery", "day", "MED", frame([H("bakery", 0.0, -1.7), H("bakery", 0.75, -1.65)], "MED", yaw=6), "push", 0.4,
     [A("nora", K(a, x=0.0, z=-1.7, expr="smile", facing=1, look=0.7, armR="hold", holdR="mug", armL="rest"), K(w(15, "Sam") + 4, expr="laugh", tilt=-4)),
      A("sam", K(a, x=1.9, z=-1.6, expr="grin", facing=-1, armR="rest", armL="rest"), K(w(15, "Sam") - 6, x=0.75, z=-1.65, walk=True),
        K(w(15, "Sam") - 5, armR="reach"), K(w(15, "Sam") + 6, armR="show", holdR="cupcake", expr="laugh", tilt=5))], dress={"slips": [[a, 18]]}, dof=8)

# =============== TESSA CALLS ===============
a, b = 2612, 2685
shot("s17", a, b, "bakery", "insert", "day", "ECU", {"p": [300.3, 1.17, -0.74], "l": [300.3, 0.95, -0.93], "fov": 34}, "push", 0.4,
     props=[{"kind": "phone", "pos": [0.3, 0.948, -0.92], "rot": [-90, 0, 8], "screen": {"app": "call", "title": "Tessa", "sub": "incoming call", "rows": [], "ring": [2614, 2700]}}],
     dof=14, focus=[300.3, 0.95, -0.92])
a, b = 2685, 2787
shot("s18a", a, b, "kitchen", "kitchenNight", "night", "MCU", frame([H("kitchen", 0.5, -1.55)], "MCU", yaw=10), "push", 0.6,
     [A("tessa", K(a, x=0.5, z=-1.55, expr="tired", facing=1, look=0.4, armR="phoneEar", armL="fold", tilt=5),
        K(w(18, "drowning"), expr="worried", tilt=-3, lean=-2), talk="TESSA")], dof=12)
a, b = 2787, 2846
shot("s18b", a, b, "kitchen", "kitchenNight", "night", "CU", frame([H("kitchen", 0.5, -1.55)], "CU", yaw=-6, dx=-0.08), "creep", 1,
     [A("tessa", K(a, x=0.5, z=-1.55, expr="hurt", facing=1, look=0.3, armR="phoneEar", armL="fold", tilt=6), talk="TESSA")], dof=13)
a, b = 2846, 2918
shot("s18c", a, b, "bakery", "bakery", "day", "CU", frame([H("bakery", 0.2, -1.7)], "CU", yaw=-10, dx=0.08), "creep", 1,
     [A("nora", K(a, x=0.2, z=-1.7, expr="cold", facing=-1, look=-0.3, armR="phoneEar", armL="fold"),
        K(w(18, "problem"), expr="suspicious", tilt=-3), talk="NORA")], dress={"slips": [[a, 18]]}, dof=12)
a, b = 2918, 2950
shot("s19", a, b, "bakery", "insert", "day", "ECU", {"p": [300.3, 1.2, -0.98], "l": [300.3, 1.18, -1.3], "fov": 30}, "creep", 1,
     props=[{"kind": "phone", "pos": [0.3, 1.18, -1.3], "rot": [-4, 0, -2], "press": w(19, "blocked"),
             "screen": {"app": "chat", "title": "Tessa", "sub": "Contact", "press": w(19, "blocked") + 2,
                        "rows": [{"f": 2918, "t": "Block Contact", "s": "btn"}, {"f": w(19, "blocked") + 6, "t": "Contact blocked", "s": "note"}]}}], dof=15, focus=[300.3, 1.18, -1.3])

# =============== THE ORDER ===============
email_rows = [{"f": 2952, "t": "Order request: 1st birthday, full dessert table", "s": "subj"},
              {"f": w(20, "cake", 0), "t": "Cake", "s": "item"}, {"f": w(20, "cupcakes"), "t": "Cupcakes", "s": "item"},
              {"f": w(20, "cake", 1), "t": "Cake pops", "s": "item"}, {"f": w(20, "macarons"), "t": "Macarons", "s": "item"},
              {"f": w(20, "Tessa"), "t": "From: Tessa M.  <3", "s": "hl"}]
lap = [0.45, 0.94, -1.0]
a, b = 2950, 3226
ka = {"p": [300.45, 1.1, -0.69], "l": [300.45, 1.07, -1.14], "fov": 30}
kb = move(ka, "push", 0.5)
kc = {"p": [300.45, 1.07, -0.81], "l": [300.45, 1.04, -1.14], "fov": 27}
shot("s20", a, b, "bakery", "insert", "day", "ECU", ka, actors=[], extra_cams=[key(w(20, "client") + 4, kb), key(w(20, "Tessa") + 6, kc), key(b, move(kc, "creep"), lin=True)],
     props=[{"kind": "laptop", "pos": lap, "rot": [0, 0, 0], "screen": {"app": "mail", "title": "Inbox", "rows": email_rows}}], dof=12, focus=[300.45, 1.05, -1.1])
SHOTS[-1]["kicks"] = [[w(20, "Tessa") + 2, 0.004]]
# s21 Nora CU at the laptop: suspicious; eyes dart on each question
a, b = 3226, 3416
shot("s21", a, b, "bakery", "bakery", "day", "CU", frame([H("bakery", 0.45, -1.7)], "CU", yaw=-4, lift=-0.06), "push", 0.9,
     [A("nora", K(a, x=0.45, z=-1.7, expr="thoughtful", facing=0, look=0, armL="type", armR="type"),
        K(w(21, "Why"), expr="suspicious", tilt=-3), K(w(21, "Guilt"), look=-0.8, facing=-1), K(w(21, "Sabotage"), look=0.8, facing=1, tilt=3),
        K(w(21, "way"), facing=0, look=0, expr="stern", tilt=-5))], props=[{"kind": "laptop", "pos": [0.45, 0.94, -1.2], "rot": [0, 180, 0], "screen": {"app": "mail", "title": "Inbox", "rows": email_rows}}],
     dress={"slips": [[a, 18]]}, dof=12)
# s22 two-shot: the businesswoman does the math; Sam = the assistant, thumbs-up
a, b = 3416, 3690
shot("s22", a, b, "bakery", "bakery", "day", "MED", frame([H("bakery", -0.2, -1.7), H("bakery", 0.8, -1.65)], "MED", yaw=-8), "truckL", 0.5,
     [A("nora", K(a, x=-0.2, z=-1.7, expr="thoughtful", facing=0, look=0.2, cross=True), K(w(22, "math"), cross=False, armR="chin", armL="fold", tilt=4),
        K(w(22, "Rich"), expr="hopeful", tilt=0), K(w(22, "said"), expr="confident", armR="rest", armL="rest", tilt=-3),
        K(w(22, "three"), armR="raise", look=0), K(w(22, "Email"), armR="point", tilt=0), K(w(22, "assistant"), armR="offer", facing=1, look=0.8, expr="smile")),
      A("sam", K(a, x=0.8, z=-1.65, expr="smile", facing=-1, look=-0.7, armL="rest", armR="rest"), K(w(22, "three"), expr="grin"),
        K(w(22, "assistant") + 2, armR="thumbs", expr="laugh", tilt=-5), K(w(22, "everything"), armL="flex"))], dress={"slips": [[a, 18]]}, dof=7)
a, b = 3690, 3752
shot("s23a", a, b, "bakery", "insert", "day", "ECU", dict(ka), "creep", 1,
     props=[{"kind": "laptop", "pos": lap, "rot": [0, 0, 0], "screen": {"app": "mail", "title": "Inbox", "accent": "#3fbf6a",
             "rows": [{"f": a, "t": "Payment received", "s": "subj"}, {"f": w(23, "paid") + 2, "t": "Paid in full", "s": "ok"},
                      {"f": w(23, "same"), "t": "Same day. No questions.", "s": "body"}]}}], dof=12, focus=[300.45, 1.05, -1.1])
a, b = 3752, 3866
shot("s23b", a, b, "bakery", "bakery", "day", "MCU", frame([H("bakery", 0.2, -1.7)], "MCU", yaw=12), "pull", 0.6,
     [A("nora", K(a, x=0.2, z=-1.7, expr="soft", facing=0, look=0, armL="rest", armR="rest"), K(w(23, "Derek's"), expr="cold", tilt=-3),
        K(w(23, "coworker"), expr="suspicious", look=-0.6, facing=-1), K(w(23, "course"), expr="smug", look=0.8, facing=1, tilt=5))],
     dress={"slips": [[a, 18]]}, dof=10)

# =============== PARTY DAY (same living room as the cold open) ===============
a, b = 3866, 4042
shot("s24", a, b, "party", "party", "day", "WIDE", frame([H("party", -0.6, -0.8)], "WIDE", yaw=4, H=3.4), "truckR", 1.0,
     [A("nora", K(a, x=-3.3, z=0.2, expr="soft", facing=1, armR="carry", armL="carry2", holdR="box"), K(w(24, "boxes"), x=-0.5, z=-0.9, walk=True),
        K(w(24, "unofficially"), expr="smile", look=0.8)),
      A("sam", K(a, x=-4.1, z=0.5, expr="grin", facing=1, armR="carry", armL="carry2", holdR="box"), K(w(24, "boxes") + 8, x=-1.35, z=-0.55, walk=True),
        K(w(24, "bodyguard") - 2, armR="flex", armL="flex", holdR=None, expr="stern", facing=1, look=0.6, tilt=-4))],
     crowd=True, dress={"partyBoxes": True}, dof=4)
SHOTS[-1]["actors"].append(A("tessa", K(a, x=3.6, z=-2.5, expr="cold", facing=-1, look=-0.6, cross=True), main=False))
PD2 = {"partyBoxes": True, "crowdAt": [[-2.4, -1.3, 1], [-3.1, -0.85, 1], [-2.9, -2.65, 1], [-3.6, -2.3, 1]]}
# s25 Nora behind the dessert table arranging macarons; Derek walks up
a, b = 4042, 4164
shot("s25", a, b, "party", "party", "day", "MED", frame([H("party", -0.1, -2.4), H("party", -1.05, -2.35)], "MED", yaw=-6), "creep", 1,
     [A("nora", K(a, x=-0.1, z=-2.4, expr="soft", facing=0, look=0.1, armR="tray", armL="rest"), K(w(25, "Nora") - 1, expr="frozen", facing=-1, look=-0.8, armR="rest"),
        K(w(25, "look"), expr="polite")),
      A("derek", K(a, x=-2.6, z=-2.3, expr="smile", facing=1, armL="rest", armR="rest"), K(w(25, "Nora") - 6, x=-1.05, z=-2.35, walk=True),
        K(w(25, "Hi") , armR="wave"), K(w(25, "Hi") + 14, armR="rest"), K(w(25, "good"), expr="grin", tilt=3), talk="DEREK")],
     crowd=True, dress=PD2, dof=9)
a, b = 4164, 4184
shot("s26", a, b, "party", "party", "day", "CU", frame([H("party", -0.1, -2.4)], "CU", yaw=-10, dx=0.1), "creep", 1,
     [A("nora", K(a, x=-0.1, z=-2.4, expr="polite", facing=-1, look=-0.6, armR="rest", armL="rest"), talk="NORA")], crowd=True, dress=PD2, dof=13)
a, b = 4184, 4370
shot("s27", a, b, "party", "party", "day", "CU", frame([H("party", -1.05, -2.35)], "CU", yaw=12, dx=-0.1), "push", 0.7,
     [A("derek", K(a, x=-1.05, z=-2.35, expr="sad", facing=1, look=0.7, armL="rest", armR="rest", tilt=3), K(w(27, "think"), expr="hopeful", tilt=-2),
        K(w(27, "soup"), expr="smile", tilt=4), K(w(27, "sick"), expr="sad"), talk="DEREK")], crowd=True, dress=PD2, dof=13)
a, b = 4370, 4532
shot("s28", a, b, "party", "party", "day", "CU", frame([H("party", -0.1, -2.4)], "CU", yaw=-4, dx=0.06), "push", 1.1,
     [A("nora", K(a, x=-0.1, z=-2.4, expr="cold", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(28, "broke"), look=-0.1, facing=0, expr="crushed", tilt=4),
        K(w(28, "Standing"), expr="cold", tilt=0, look=-0.5, facing=-1), K(w(28, "misses"), expr="suspicious", tilt=-4))], crowd=True, dress=PD2, dof=14)
# s29 Sam rushes in, fake panic
a, b = 4532, 4662
shot("s29", a, b, "party", "party", "day", "MED", frame([H("party", -0.1, -2.4), H("party", 0.5, -2.45)], "MED", yaw=6, dx=-0.03), "truckR", 0.4,
     [A("nora", K(a, x=-0.1, z=-2.4, expr="cold", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(29, "Babe") , facing=1, look=0.8, expr="frozen"),
        K(w(29, "uh"), expr="smile")),
      A("sam", K(a, x=3.0, z=-2.6, expr="panic", facing=-1, armL="cheer", armR="cheer"), K(w(29, "Babe") + 4, x=0.5, z=-2.45, walk=True),
        K(w(29, "uh"), armL="rest", armR="point", expr="nervous", tilt=6), K(w(29, "Right"), armR="reach", expr="panic", tilt=0), talk="SAM"),
      A("derek", K(a, x=-1.05, z=-2.35, expr="sad", facing=1, look=0.7, armL="rest", armR="rest"), K(w(29, "Emergency"), expr="worried"), main=False)],
     crowd=True, dress=PD2, dof=8)
a, b = 4662, 4747
shot("s30", a, b, "party", "party", "day", "CU", frame([H("party", -0.1, -2.4)], "CU", yaw=-14, dx=-0.08), "creep", 1,
     [A("nora", K(a, x=-0.1, z=-2.4, expr="smile", facing=1, look=0.6, armR="rest", armL="rest"), K(w(30, "love"), expr="warm", tilt=-4))],
     crowd=True, dress=PD2, dof=13)
# s31 Walter: the hug, then his line
a, b = 4747, 5085
k0 = frame([H("party", 2.55, -0.2), H("party", 3.6, -0.45)], "MED", yaw=-12)
kh = frame([H("party", 2.55, -0.2), H("party", 2.85, -0.25)], "MCU", yaw=-12)
shot("s31", a, b, "party", "party", "day", "MED", k0, actors=[
    A("nora", K(a, x=1.6, z=0.1, expr="soft", facing=1, armR="rest", armL="rest"), K(w(31, "way") , x=2.55, z=-0.2, walk=True),
      K(w(31, "Walter"), expr="frozen", facing=1, look=0.7), K(w(31, "hug"), armR="hug", armL="hug", expr="warm", tilt=-5),
      K(w(31, "divorce") + 10, armR="rest", armL="rest", tilt=0, expr="smile"), K(w(31, "business"), expr="warm")),
    A("walter", K(a, x=4.4, z=-0.6, expr="warm", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(31, "father"), x=3.3, z=-0.4, walk=True),
      K(w(31, "Walter") + 2, armR="open", armL="open", expr="laugh"), K(w(31, "hug"), x=2.85, z=-0.25, walk=True, armR="hug", armL="hug", expr="smile_closed"),
      K(w(31, "divorce") + 10, x=3.25, z=-0.35, walk=True, armR="rest", armL="rest", expr="warm"), K(w(31, "Look"), armR="offer", tilt=4),
      K(w(31, "telling"), armR="point", armL="hip", tilt=-3), talk="WALTER")],
    extra_cams=[key(w(31, "hug") - 10, move(k0, "push", 0.4)), key(w(31, "hug") + 4, kh), key(w(31, "divorce") + 8, move(kh, "creep")),
                key(w(31, "Look") - 2, frame([H("party", 2.55, -0.2), H("party", 3.25, -0.35)], "MED", yaw=-12)), key(b, move(frame([H("party", 2.55, -0.2), H("party", 3.25, -0.35)], "MED", yaw=-12), "creep"), lin=True)],
    crowd=True, dress={"partyBoxes": True}, dof=7)
# s32 wide: Tessa in the corner; three tries, Walter blocks each
a, b = 5085, 5296
t1, t2 = w(32, "tried"), w(32, "Walter")
shot("s32", a, b, "party", "party", "day", "WIDE", frame([H("party", 3.0, -1.2)], "WIDE", yaw=22, H=3.0), "arc", 0.6,
     [A("tessa", K(a, x=3.6, z=-2.5, expr="cold", facing=-1, look=-0.8, cross=True), K(w(32, "whole"), expr="stern"),
        K(t1, cross=False, armR="rest", armL="rest", expr="worried"), K(t1 + 22, x=3.25, z=-1.85, walk=True), K(t1 + 34, x=3.6, z=-2.45, walk=True, expr="stern", cross=True),
        K(t2 - 4, cross=False), K(t2 + 14, x=3.3, z=-1.9, walk=True), K(t2 + 36, x=3.6, z=-2.45, walk=True, cross=True, expr="cold")),
      A("walter", K(a, x=3.25, z=-0.35, expr="warm", facing=-1, look=-0.5, armR="offer", armL="rest"), K(t1 + 18, x=3.2, z=-1.0, walk=True, facing=1, look=0.8),
        K(t1 + 40, x=3.25, z=-0.35, walk=True), K(t2 + 8, x=3.15, z=-1.05, walk=True, armR="open", armL="open", expr="laugh", facing=1),
        K(w(32, "single"), x=3.25, z=-0.4, walk=True, armR="rest", armL="rest", expr="warm", facing=-1)),
      A("nora", K(a, x=2.55, z=-0.2, expr="smile", facing=1, look=0.6, armR="rest", armL="rest"), K(t1, look=0.9, expr="thoughtful"), K(w(32, "busy"), expr="smile_closed"))],
     crowd=True, dress={"partyBoxes": True}, dof=4)

# =============== THAT NIGHT / ENDING (bakery) ===============
a, b = 5296, 5346
shot("s33a", a, b, "bakery", "bakeryNight", "night", "MED", frame([H("bakery", 0.45, -1.7)], "MED", yaw=10), "push", 0.5,
     [A("nora", K(a, x=0.45, z=-1.7, expr="soft", facing=0, armL="type", armR="type"), K(w(33, "emailed"), expr="frozen", armL="rest", armR="rest"))],
     props=[{"kind": "laptop", "pos": [0.45, 0.94, -1.2], "rot": [0, 180, 0], "screen": {"app": "mail", "title": "Inbox", "rows": []}}], dress={"slips": [[a, 18]]}, dof=8)
a, b = 5346, 5462
ke = dict(ka)
shot("s33b", a, b, "bakery", "insert", "night", "ECU", ke, "push", 0.4,
     props=[{"kind": "laptop", "pos": lap, "rot": [0, 0, 0], "screen": {"app": "mail", "title": "Inbox", "accent": "#7a8fb5",
             "rows": [{"f": a, "t": "From: Tessa M.", "s": "from"}, {"f": a + 2, "t": "Thank you", "s": "subj"},
                      {"f": w(33, "guests"), "t": "Everyone loved the desserts.", "s": "body"}, {"f": w(33, "sorry"), "t": "I'm sorry.", "s": "hl"}]}}], dof=12, focus=[300.45, 1.05, -1.1])
a, b = 5462, 5632
shot("s34", a, b, "bakery", "bakeryNight", "night", "CU", frame([H("bakery", 0.45, -1.7)], "CU", yaw=-6), "pull", 0.9,
     [A("nora", K(a, x=0.45, z=-1.7, expr="thoughtful", facing=0, look=0, armL="rest", armR="rest"), K(w(34, "argued"), look=-0.6, facing=-1),
        K(w(34, "didn't"), expr="cold", look=0, facing=0), K(w(34, "story"), expr="soft", look=0.6, facing=1, tilt=-4), K(w(34, "anymore"), expr="smile_closed"))],
     dress={"slips": [[a, 18]]}, dof=12)
a, b = 5632, 5764
kc0 = frame([H("bakery", 2.2, -0.5), H("bakery", 2.9, -0.6)], "MED", yaw=-8)
kc1 = frame([H("bakery", 2.75, -0.6), (303.3, 1.25, -2.6)], "MW", yaw=-8)
shot("s35", a, b, "bakery", "bakery", "day", "MED", kc0, actors=[
    A("nora", K(a, x=2.2, z=-0.5, expr="laugh", facing=1, look=0.5, armR="show", holdR="check", armL="cheer"), K(w(35, "oven"), facing=1, look=0.9, expr="warm", armL="point")),
    A("sam", K(a, x=2.9, z=-0.6, expr="laugh", facing=-1, armR="cheer", armL="cheer"), K(w(35, "check") + 10, armR="thumbs", armL="rest", tilt=-6),
      K(w(35, "oven"), armL="open", armR="open", expr="grin", facing=1))],
    extra_cams=[key(w(35, "and") - 2, move(kc0, "creep")), key(w(35, "oven") + 4, kc1), key(b, move(kc1, "creep"), lin=True)],
    dress={"bow": True, "slips": [[a, 18]]}, dof=6)
# s36 last image: confident at the door; the sign flips to FULLY BOOKED; pull out, fade
a, b = 5764, 5922
kd = frame([H("bakery", -2.75, -2.45)], "MCU", yaw=10, dx=0.17, H=1.3)
shot("s36", a, b, "bakery", "bakery", "day", "MCU", kd, "pull", 1.2,
     [A("nora", K(a, x=-2.75, z=-2.45, expr="soft", facing=-1, look=-0.3, armR="rest", armL="rest"), K(w(36, "daughter"), expr="cold", tilt=-3),
        K(w(36, "call"), expr="smug", tilt=3), K(w(36, "fully") - 8, armL="reach", facing=-1, look=-0.8), K(w(36, "booked"), expr="confident", armL="rest", facing=0, look=0, tilt=-2))],
     dress={"slips": [[a, 18]], "sign": [[w(36, "fully") + 2, "FULLY BOOKED"]]}, dof=8)

# =============== assemble ===============
for i in range(len(SHOTS) - 1):
    assert SHOTS[i]["b"] == SHOTS[i + 1]["a"], (SHOTS[i]["id"], SHOTS[i]["b"], SHOTS[i + 1]["a"])
assert SHOTS[0]["a"] == 888 and SHOTS[-1]["b"] == FR
kicks = []
for s in SHOTS:
    kicks += s.pop("kicks", [])
kicks += [[w(29, "Babe"), 0.006]]
dips = [[1478, 1492, 1504, "#120c14", 0.92], [2044, 2052, 2062, "#fff8ea", 0.85], [2228, 2236, 2244, "#fff8ea", 0.7],
        [3858, 3866, 3876, "#fff8ea", 0.8], [5288, 5296, 5306, "#120c14", 0.9], [5900, 5921, 5923, "#000000", 1.0]]
env = envelope(os.path.join(V, "voice_paced.wav"), FR)
story = {"fps": 30, "frames": FR, "voice": "voice.wav", "legacyEnd": 888, "shots": SHOTS, "dof": DOF, "dips": dips, "kicks": kicks,
         "phrases": W.phrases(), "env": env}
out = os.path.join(ROOT, "story", "story1.json")
json.dump(story, open(out, "w"), separators=(",", ":"))
flags = qa_framing(story, os.path.join(ROOT, "story", "story1_framing.txt"))
print("shots", len(SHOTS), "flags", flags, "bytes", os.path.getsize(out))
