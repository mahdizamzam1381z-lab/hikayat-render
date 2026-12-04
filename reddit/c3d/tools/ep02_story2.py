"""EP02 story 2 "The Knock" -> story/ep02_story2.json (legacyEnd 0). Run: python3 tools/ep02_story2.py (from reddit/c3d).
Script shot numbers (0-28) refer to reddit/episodes/ep02/voice/story2/timeline.json (repo copy ep03/reddit/episodes/ep02).
Cast (fixed library): Elise = nora (heroine/narrator), Julian = derek (voice only on the phone + setup), Marisol = vanessa
(ep02 library character), Anna = priya. Kids only mentioned (backpacks); the car set has no back seat, so no twins on screen.
Sets (reuse only): driveway (farmhouse front door + porch at night, `car: false` hides the parked car + silhouettes),
kitchen (day/morning), night (dining table, tea; clock), apt (Julian's company apartment flashback; Anna's place),
party `plain` (Elise's living room, Marisol asleep in the armchair), car (road trip), bedroom (tease: phone in bed).
Phone screens: NEW apps `duo` (two profiles side by side), `recipe` (tease); `call` with the husband avatar (accent)."""
from ep02_lib import Story, K, H, frame, phone_insert, SET_X

ST = Story(2, 4786)  # voice_paced 159.550 s x 30
w, A, shot = ST.w, ST.A, ST.shot
DR, KC, NT, AP, PT, CR, BR = "driveway", "kitchen", "night", "apt", "party", "car", "bedroom"
DX = -8.6                                  # farmhouse front door (local x)
EL = dict(x=DX - 0.35, z=-1.22)            # Elise in her doorway
MA = dict(x=DX + 0.6, z=-0.72)             # Marisol on the porch step
NOCAR = {"car": False}
ES, MS = dict(x=-0.5, y=0.48, z=-1.87, mode="sit"), dict(x=0.5, y=0.48, z=-1.87, mode="sit")   # dining table
TEA = {"clock": [11, 40]}
CLx, DKx = -0.35, 1.25

# =============== COLD OPEN: the knock ===============
a, b = 0, 105
shot("s0", a, b, DR, "yard", "night", "WIDE", frame([H(DR, DX, -1.0)], "WIDE", yaw=-8, H=3.8), "push", 0.6,
     [A("vanessa", K(a, x=DX + 2.6, z=-0.4, expr="crushed", facing=-1, armR="rest", armL="hold", holdL="book"), K(a + 4, **MA, walk=True),
        K(w(0, "knocked") - 6, armR="raise", tilt=4), K(w(0, "door"), armR="rest"))], dress=NOCAR, dof=3)
a, b = 105, 146
shot("s1a", a, b, DR, "yard", "night", "MED", frame([H(DR, EL["x"], EL["z"]), H(DR, MA["x"], MA["z"])], "MED", yaw=6), "push", 0.5,
     [A("nora", K(a, **EL, expr="polite", facing=1, look=0.6, armR="rest", armL="rest"), talk="ELISE"),
      A("vanessa", K(a, **MA, expr="sad", facing=-1, look=-0.6, armR="rest", armL="hold", holdL="book", tilt=4))], dress=NOCAR, dof=7)
a, b = 146, 186
shot("s1b", a, b, DR, "yard", "night", "CU", frame([H(DR, MA["x"], MA["z"])], "CU", yaw=16, dx=0.1), "push", 0.8,
     [A("vanessa", K(a, **MA, expr="nervous", facing=-1, look=-0.6, armR="rest", armL="hold", holdL="book", tilt=4), talk="MARISOL")], dress=NOCAR, dof=13)
a, b = 186, 216
shot("s2", a, b, DR, "yard", "night", "CU", frame([H(DR, EL["x"], EL["z"])], "CU", yaw=-14, dx=-0.1), "creep", 1,
     [A("nora", K(a, **EL, expr="worried", facing=1, look=0.6, armR="rest", armL="rest"), K(a + 8, tilt=6), K(a + 18, tilt=-2, expr="nervous"))], dress=NOCAR, dof=13)
a, b = 216, 294
shot("s3", a, b, DR, "yard", "night", "CU", frame([H(DR, MA["x"], MA["z"])], "CU", yaw=8, dx=0.08), "push", 0.9,
     [A("vanessa", K(a, **MA, expr="sad", facing=-1, look=-0.6, armR="rest", armL="hold", holdL="book", tilt=6), K(w(3, "six"), expr="crushed", tilt=8),
        K(w(3, "little"), expr="pained", tilt=4), talk="MARISOL")], dress=NOCAR, dof=13)
a, b = 294, 327
shot("s4", a, b, DR, "yard", "night", "CU", frame([H(DR, EL["x"], EL["z"])], "CU", yaw=-6, dx=-0.06), "push", 1.2,
     [A("nora", K(a, **EL, expr="shock", facing=1, look=0.6, armR="rest", armL="chin"), K(w(4, "back"), expr="frozen"))], dress=NOCAR, dof=13)

# =============== SETUP (kitchen, day) ===============
a, b = 327, 470
shot("s5a", a, b, KC, "party", "day", "MED", frame([H(KC, CLx, -1.6), H(KC, 0.65, -1.55)], "MED", yaw=6), "truckR", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="laugh", facing=1, look=0.6, armR="hold", holdR="mug", armL="rest"), K(w(5, "twin"), expr="smile", tilt=-4)),
      A("derek", K(a, x=0.65, z=-1.55, expr="laugh", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(5, "twin"), expr="grin", tilt=5))], dof=7)
a, b = 470, 622
shot("s5b", a, b, KC, "party", "day", "MED", frame([H(KC, CLx, -1.6), H(KC, 1.8, -1.9)], "MED", yaw=-6), "truckR", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="smile", facing=1, look=0.6, armR="rest", armL="rest"), K(w(5, "three", 1), armR="wave", expr="smile_closed")),
      A("derek", K(a, x=0.65, z=-1.55, expr="grin", facing=1, armR="carry", holdR="suitcase", armL="rest"), K(a + 6, x=2.0, z=-1.95, walk=True),
        K(w(5, "three", 1), facing=-1, look=-0.6, armL="wave"), K(w(5, "apartment"), expr="smile_closed"))], dof=7)
a, b = 622, 726
shot("s6a", a, b, KC, "party", "day", "CU", frame([H(KC, 0.65, -1.55)], "CU", yaw=14, dx=0.1), "push", 0.7,
     [A("derek", K(a, x=0.65, z=-1.55, expr="warm", facing=-1, look=-0.6, armR="heart", armL="rest"), K(w(6, "confess"), expr="grin", tilt=-5),
        K(w(6, "cute"), expr="laugh", armR="shrug"))], dof=13)
a, b = 726, 826
shot("s6b", a, b, KC, "party", "day", "MED", frame([H(KC, CLx, -1.6), H(KC, 0.65, -1.55)], "MED", yaw=-10), "push", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="laugh", facing=1, look=0.6, armR="hold", holdR="mug", armL="rest"), K(w(6, "nothing"), expr="smile_closed", tilt=4)),
      A("derek", K(a, x=0.65, z=-1.55, expr="laugh", facing=-1, look=-0.6, armR="shrug", armL="rest"), K(w(6, "thought"), armR="rest", expr="smile"))], dof=7)
a, b = 826, 878
shot("s7", a, b, KC, "party", "day", "CU", frame([H(KC, CLx, -1.6)], "CU", yaw=-12, dx=-0.08), "push", 0.9,
     [A("nora", K(a, x=CLx, z=-1.6, expr="smug", facing=1, look=0.2, armR="hold", holdR="mug", armL="rest", tilt=-4), K(w(7, "hiding"), expr="cold", tilt=0, look=0))], dof=13)

# =============== DISCOVERY (the porch) ===============
a, b = 878, 952
shot("s8a", a, b, DR, "yard", "night", "MED", frame([H(DR, EL["x"], EL["z"]), H(DR, MA["x"], MA["z"])], "MED", yaw=-8), "truckR", 0.5,
     [A("nora", K(a, **EL, expr="stern", facing=1, look=0.6, armR="rest", armL="rest"), K(w(8, "yelled"), armR="point", expr="cold", tilt=-3)),
      A("vanessa", K(a, **MA, expr="sad", facing=-1, look=-0.6, armR="rest", armL="hold", holdL="book"), K(w(8, "yelled") + 3, expr="nervous", tilt=8))], dress=NOCAR, dof=7)
a, b = 952, 1038
shot("s8b", a, b, DR, "yard", "night", "CU", frame([H(DR, EL["x"], EL["z"])], "CU", yaw=-16, dx=-0.1), "push", 0.8,
     [A("nora", K(a, **EL, expr="stern", facing=1, look=0.6, armR="point", armL="rest"), K(w(8, "daughters'"), expr="cold", tilt=-4),
        K(w(8, "this"), armR="rest"), talk="ELISE")], dress=NOCAR, dof=13)
a, b = 1038, 1122
shot("s9", a, b, DR, "yard", "night", "CU", frame([H(DR, MA["x"], MA["z"])], "CU", yaw=14, dx=0.1), "push", 0.7,
     [A("vanessa", K(a, **MA, expr="crushed", facing=-1, look=-0.6, armR="offer", holdR="book", armL="rest", tilt=5), K(w(9, "swear"), expr="sad", tilt=8), talk="MARISOL")],
     dress=NOCAR, dof=13)
a, b = 1122, 1222
shot("s10a", a, b, DR, "yard", "night", "CU", frame([H(DR, EL["x"], EL["z"])], "CU", yaw=-8, dx=-0.08), "creep", 1,
     [A("nora", K(a, **EL, expr="cold", facing=1, look=0.6, armR="rest", armL="rest"), K(w(10, "saw"), expr="thoughtful", tilt=3),
        K(w(10, "enemy"), expr="sad", tilt=5))], dress=NOCAR, dof=13)
a, b = 1222, 1311
shot("s10b", a, b, DR, "yard", "night", "MED", frame([H(DR, EL["x"], EL["z"]), H(DR, MA["x"], MA["z"])], "MED", yaw=10), "push", 0.5,
     [A("nora", K(a, **EL, expr="sad", facing=1, look=0.6, armR="rest", armL="rest"), K(w(10, "let"), armR="offer", expr="soft")),
      A("vanessa", K(a, **MA, expr="sad", facing=-1, look=-0.6, armR="rest", armL="hold", holdL="book"), K(w(10, "in") + 4, x=DX + 0.1, z=-1.2, walk=True, expr="relief"))],
     dress=NOCAR, dof=7)
a, b = 1311, 1486
shot("s11", a, b, NT, "night", "night", "MED", frame([H(NT, -0.5, -1.87, "sit", 0.48), H(NT, 0.5, -1.87, "sit", 0.48)], "MED", yaw=-6), "truckR", 0.4,
     [A("nora", K(a, **ES, expr="worried", facing=1, look=0.6, armR="hold", holdR="mug", armL="rest"), K(w(11, "apartment"), expr="suspicious", tilt=-3), blob=False),
      A("vanessa", K(a, **MS, expr="sad", facing=-1, look=-0.6, armR="hold", holdR="mug", armL="rest"), K(w(11, "borrowed"), expr="nervous", armR="rest", tilt=4), blob=False)],
     dress=TEA, dof=7)
a, b = 1486, 1590
shot("s12", a, b, AP, "memory", "memory", "MED", frame([H(AP, 0.3, -1.6)], "MED", yaw=8, dx=0.06), "push", 0.6,
     [A("vanessa", K(a, x=-1.6, z=-1.4, expr="suspicious", facing=1, armR="rest", armL="rest"), K(a + 4, x=0.3, z=-1.6, walk=True),
        K(w(12, "photo") - 4, armR="show", holdR="check", expr="frozen", facing=0, look=0), K(w(12, "girls"), expr="shock", tilt=5))], dof=8)
a, b = 1590, 1721
shot("s13", a, b, NT, "night", "night", "CU", frame([H(NT, 0.5, -1.87, "sit", 0.48)], "CU", yaw=14, dx=0.1), "push", 0.7,
     [A("vanessa", K(a, **MS, expr="sad", facing=-1, look=-0.6, armR="hold", holdR="mug", armL="rest", tilt=5), K(w(13, "sorry"), expr="crushed", tilt=7), talk="MARISOL", blob=False)],
     dress=TEA, dof=13)

# =============== ESCALATION: two of everything ===============
DUO = {"app": "duo", "title": "Search results", "sub": "Julian HENRY Laurent",
       "rows": [{"f": 1730, "t": "Julian Laurent|sunset|Married to Elise · 2 kids"}, {"f": w(14, "Henry"), "t": "Henry Laurent|dog|Lives with Marisol · Dad"}]}
k, pr, fc = phone_insert(NT, [0.0, 1.13, -1.45], DUO)
shot("s14a", 1721, 1862, NT, "night", "night", "ECU", k, "push", 0.6, props=pr, dress=TEA, dof=15, focus=fc)
a, b = 1862, 1990
shot("s14b", a, b, NT, "night", "night", "MED", frame([H(NT, -0.5, -1.87, "sit", 0.48), H(NT, 0.5, -1.87, "sit", 0.48)], "MED", yaw=8), "push", 0.5,
     [A("vanessa", K(a, **MS, expr="stern", facing=-1, look=-0.6, armR="show", holdR="phone", armL="rest"), K(w(14, "Julian", 1), expr="cold", tilt=-3), blob=False),
      A("nora", K(a, **ES, expr="suspicious", facing=1, look=0.6, armR="rest", armL="rest"), K(w(14, "Julian", 1), expr="shock"), K(w(14, "Henry", 1), expr="dazed", tilt=5), blob=False)],
     dress=TEA, dof=7)
k = {"p": [k["p"][0], k["p"][1] - 0.02, k["p"][2] - 0.07], "l": [k["l"][0], k["l"][1] - 0.03, k["l"][2]], "fov": 30}
shot("s14c", 1990, 2120, NT, "night", "night", "ECU", k, "push", 0.5, props=pr, dress=TEA, dof=15, focus=fc)
a, b = 2120, 2200
shot("s15", a, b, NT, "night", "night", "CU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "CU", yaw=-14, dx=-0.1), "push", 0.8,
     [A("nora", K(a, **ES, expr="dazed", facing=1, look=0.5, armR="rest", armL="rest"), K(w(15, "Over"), expr="laugh", tilt=-5), K(w(15, "Henry", 1), expr="smug", tilt=3),
        talk="ELISE", blob=False)], dress=TEA, dof=13)
a, b = 2200, 2331
shot("s16", a, b, NT, "night", "night", "CU", frame([H(NT, 0.5, -1.87, "sit", 0.48)], "CU", yaw=12, dx=0.1), "creep", 1,
     [A("vanessa", K(a, **MS, expr="smug", facing=-1, look=-0.5, armR="rest", armL="rest", tilt=-4), K(w(16, "guess"), expr="sad", tilt=6), K(w(16, "me"), expr="tired"),
        talk="MARISOL", blob=False)], dress=TEA, dof=13)
a, b = 2331, 2490
shot("s17", a, b, NT, "bedNight", "night", "MED", frame([H(NT, -0.5, -1.87, "sit", 0.48), H(NT, 0.5, -1.87, "sit", 0.48)], "MED", yaw=-12), "truckL", 0.5,
     [A("nora", K(a, **ES, expr="tired", facing=1, look=0.6, armR="chin", armL="rest", tilt=5), K(w(17, "liar"), expr="smile_closed", tilt=-3), blob=False),
      A("vanessa", K(a, **MS, expr="tired", facing=-1, look=-0.6, armR="rest", armL="rest", tilt=-5), K(w(17, "liar"), expr="smile_closed", tilt=3), blob=False)],
     dress={"clock": [2, 40]}, dof=7)
a, b = 2490, 2623
shot("s18", a, b, PT, "night", "night", "WIDE", frame([H(PT, 0.8, -2.0)], "WIDE", yaw=-6, H=3.2), "push", 0.5,
     [A("vanessa", K(a, x=1.4, y=0.5, z=-2.15, mode="sit", expr="tired", facing=0, look=0, armR="fold", armL="fold", tilt=12), blob=False),
      A("nora", K(a, x=-0.6, z=-1.7, expr="soft", facing=1, look=0.6, armR="rest", armL="rest"), K(a + 6, x=0.75, z=-2.15, walk=True),
        K(w(18, "asleep") - 6, armR="reach", facing=-1, look=-0.4), K(w(18, "living"), expr="smile_closed", armR="rest"))], dress={"party": "plain"}, dof=4)

# =============== THE PHONE CALL ===============
a, b = 2623, 2742
shot("s19a", a, b, KC, "morning", "day", "MED", frame([H(KC, CLx, -1.6)], "MED", yaw=10, dx=0.08), "truckR", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="tired", facing=1, look=0.3, armR="phoneEar", armL="hold", holdL="book"), K(w(19, "rule"), expr="stern", tilt=-3),
        K(w(19, "normal"), expr="confident"))], dof=8)
k, pr, fc = phone_insert(KC, [0.35, 1.2, -1.3], {"app": "call", "title": "Julian <3", "sub": "incoming call", "accent": "#2b221f", "rows": [], "ring": [2742, 2850]})
shot("s19b", 2742, 2850, KC, "morning", "day", "ECU", k, "push", 0.6, props=pr, dof=15, focus=fc)
a, b = 2850, 2940
shot("s21", a, b, KC, "morning", "day", "CU", frame([H(KC, CLx, -1.6)], "CU", yaw=-12, dx=-0.1), "push", 0.6,
     [A("nora", K(a, x=CLx, z=-1.6, expr="grin", facing=1, look=0.3, armR="phoneEar", armL="rest"), K(w(21, "You"), expr="smile", tilt=-4), talk="ELISE")], dof=13)
a, b = 2940, 2992
shot("s22", a, b, KC, "morning", "day", "CU", frame([H(KC, CLx, -1.6)], "CU", yaw=-4, dx=-0.06), "creep", 1,
     [A("nora", K(a, x=CLx, z=-1.6, expr="smile", facing=1, look=0.3, armR="phoneEar", armL="rest", tilt=-4), K(a + 10, expr="cold", tilt=0, look=0))], dof=13)
a, b = 2992, 3112
shot("s23a", a, b, NT, "night", "night", "MED", frame([H(NT, -0.5, -1.87, "sit", 0.48), H(NT, 0.5, -1.87, "sit", 0.48)], "MED", yaw=6), "truckR", 0.4,
     [A("vanessa", K(a, **MS, expr="stern", facing=-1, look=-0.6, armR="offer", holdR="check", armL="rest"), K(w(23, "son"), expr="confident", tilt=-3), blob=False),
      A("nora", K(a, **ES, expr="thoughtful", facing=1, look=0.6, armR="hold", holdR="book", armL="rest"), K(w(23, "son") + 6, expr="stern"), blob=False)],
     dress={"clock": [8, 30]}, dof=7)
a, b = 3112, 3228
shot("s23b", a, b, NT, "night", "night", "MCU", frame([H(NT, -0.5, -1.87, "sit", 0.48), H(NT, 0.5, -1.87, "sit", 0.48)], "MCU", yaw=-8), "push", 0.6,
     [A("nora", K(a, **ES, expr="stern", facing=1, look=0.6, armR="show", holdR="book", armL="rest"), K(w(23, "Two"), expr="confident", tilt=-3), blob=False),
      A("vanessa", K(a, **MS, expr="stern", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(23, "folder"), expr="smile_closed", tilt=4), blob=False)],
     dress={"clock": [8, 30]}, dof=10)
a, b = 3228, 3370
shot("s24a", a, b, NT, "night", "night", "CU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "CU", yaw=8, dx=0.08), "creep", 1,
     [A("nora", K(a, **ES, expr="cold", facing=0, look=0, armR="rest", armL="rest"), K(w(24, "share"), expr="smug", tilt=-5), K(w(24, "Absolutely"), expr="stern", tilt=0), blob=False)],
     dress={"clock": [8, 30]}, dof=13)
a, b = 3370, 3509
shot("s24b", a, b, NT, "night", "night", "MCU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "MCU", yaw=-16, dx=-0.12), "push", 0.6,
     [A("nora", K(a, **ES, expr="stern", facing=0, look=0.2, armR="rest", armL="fold"), K(w(24, "minimum"), expr="cold", tilt=3), K(w(24, "six"), expr="confident"), blob=False)],
     dress={"clock": [8, 30]}, dof=12)

# =============== PAYOFF ===============
a, b = 3509, 3600
shot("s25a", a, b, AP, "apt", "day", "MED", frame([H(AP, -0.3, -1.5), H(AP, 0.5, -1.5)], "MED", yaw=6), "push", 0.5,
     [A("nora", K(a, x=-1.2, z=-1.5, expr="tired", facing=1, armR="rest", armL="rest"), K(a + 4, x=-0.3, z=-1.5, walk=True), K(w(25, "kept"), armR="hug", armL="hug", expr="sad", tilt=6)),
      A("priya", K(a, x=0.5, z=-1.5, expr="worried", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(25, "kept") - 4, armR="hug", armL="hug", expr="soft", tilt=-5))], dof=7)
a, b = 3600, 3720
shot("s25b", a, b, AP, "apt", "day", "MCU", frame([H(AP, 0.5, -1.5)], "MCU", yaw=14, dx=0.12), "push", 0.6,
     [A("priya", K(a, x=0.5, z=-1.5, expr="stern", facing=-1, look=-0.6, armR="offer", armL="hip"), K(w(25, "beach"), expr="confident", tilt=-4),
        K(w(25, "don't"), armR="point", expr="stern"), talk="ANNA"),
      A("nora", K(a, x=-0.3, z=-1.5, expr="sad", facing=1, look=0.6, armR="rest", armL="rest"), main=False)], dof=11)
CS = dict(x=0.0, y=0.44, z=0.05, mode="sit")
a, b = 3720, 3830
shot("s26a", a, b, CR, "car", "day", "MED", frame([H(CR, 0.0, 0.05, "sit", 0.44)], "MED", yaw=104, dx=0.06), "truckR", 0.4,
     [A("nora", K(a, **CS, expr="soft", facing=0, look=-0.3, armR="rest", armL="rest"), K(w(26, "vacation"), expr="smug", look=0.2, tilt=-3), blob=False)], dof=8)
a, b = 3830, 3926
shot("s26b", a, b, CR, "car", "day", "CU", frame([H(CR, 0.0, 0.05, "sit", 0.44)], "CU", yaw=96, dx=-0.06), "push", 0.7,
     [A("nora", K(a, **CS, expr="smug", facing=0, look=0.0, armR="rest", armL="rest"), K(w(26, "sea"), expr="laugh", tilt=-4), blob=False)], dof=12)
a, b = 3926, 4040
shot("s27a", a, b, CR, "car", "day", "CU", frame([H(CR, 0.0, 0.05, "sit", 0.44)], "CU", yaw=112, dx=-0.08), "creep", 1,
     [A("nora", K(a, **CS, expr="soft", facing=0, look=-0.3, armR="rest", armL="rest"), K(w(27, "half-siblings"), expr="thoughtful", tilt=4), blob=False)], dof=12)
a, b = 4040, 4160
shot("s27b", a, b, CR, "car", "day", "MCU", frame([H(CR, 0.0, 0.05, "sit", 0.44)], "MCU", yaw=100, dx=0.1), "push", 0.5,
     [A("nora", K(a, **CS, expr="sad", facing=0, look=-0.2, armR="rest", armL="rest", tilt=3), K(w(27, "trash"), expr="stern", tilt=0), K(w(27, "dad"), expr="soft"), blob=False)], dof=10)
a, b = 4160, 4280
shot("s27c", a, b, CR, "car", "day", "CU", frame([H(CR, 0.0, 0.05, "sit", 0.44)], "CU", yaw=92, dx=-0.08), "creep", 1,
     [A("nora", K(a, **CS, expr="soft", facing=0, look=0.1, armR="rest", armL="rest"), K(w(27, "older"), expr="smile_closed", tilt=-3), blob=False)], dof=12)
a, b = 4280, 4390
shot("s27d", a, b, CR, "car", "day", "MED", frame([H(CR, 0.0, 0.05, "sit", 0.44)], "MED", yaw=106, dx=0.04), "pull", 1.0,
     [A("nora", K(a, **CS, expr="confident", facing=0, look=-0.2, armR="rest", armL="rest"), K(w(27, "honest"), expr="smile", tilt=3), blob=False)], dof=8)

# =============== NEXT STORY (tease): a cooking video in bed ===============
REC = {"app": "recipe", "title": "Sunday Supper w/ Sab", "sub": "1.2K followers · 3 years ago",
       "rows": [{"f": 4394, "t": "Cooking his favorite tonight!", "s": "cap"}, {"f": w(28, "fork"), "t": "", "s": "zoom"}]}
k, pr, fc = phone_insert(BR, [-0.42, 1.1, -1.6], REC)
shot("s28a", 4390, 4600, BR, "bedNight", "night", "ECU", k, "push", 0.6, props=pr, dress={"sleeper": True}, dof=15, focus=fc)
k2 = {"p": [k["p"][0] + 0.012, k["p"][1] + 0.01, k["p"][2] - 0.1], "l": [k["l"][0] + 0.012, k["l"][1] + 0.025, k["l"][2]], "fov": 30}
shot("s28b", 4600, 4786, BR, "bedNight", "night", "ECU", k2, "push", 0.5, props=pr, dress={"sleeper": True}, dof=15, focus=fc)

kicks = [[w(3, "little"), 0.006], [w(14, "Henry"), 0.004]]
dips = [[319, 327, 335, "#fff3dc", 0.5], [1478, 1486, 1494, "#fff3dc", 0.6], [1582, 1590, 1598, "#fff3dc", 0.6],
        [3501, 3509, 3521, "#fff8ea", 0.6], [4380, 4390, 4402, "#000000", 0.8], [ST.FR - 24, ST.FR - 1, ST.FR + 1, "#000000", 1.0]]
pick = ["s0", "s1a", "s3", "s5a", "s8a", "s11", "s12", "s14a", "s14b", "s18", "s19b", "s23a", "s25a", "s26a", "s28b"]
ST.write(kicks, dips, pick)
