"""EP02 story 1 "The Dinner Photo" -> story/ep02_story1.json (legacyEnd 0). Run: python3 tools/ep02_story1.py (from reddit/c3d).
Script shot numbers (0-31) refer to reddit/episodes/ep02/voice/story1/timeline.json (repo copy ep03/reddit/episodes/ep02).
Cast (fixed library): Helen = nora (heroine/narrator), Richard = derek, Vanessa = vanessa (NEW library character, ep02),
Helen's grown kids = guests g3 (daughter) + g0 (son), the other family's kids = baby (deep background only, no lines).
Sets (reuse only): night (dining room: laptop + 2 am scrolling; bedNight regrade + clock), kitchen (day; bedNight regrade
for the confrontation), apt (Vanessa's home), party `plain` + NEW re-dress `xmas` (Christmas tree), driveway (tease,
`car: false`). Phone screens: NEW apps `profile` (profile + dinner photo post + screenshot toasts), `lock`, laptop notes."""
from ep02_lib import Story, K, H, frame, phone_insert, SET_X

ST = Story(1, 5123)  # voice_paced 170.759 s x 30
w, A, shot = ST.w, ST.A, ST.shot
NT, KC, AP, PT, DR = "night", "kitchen", "apt", "party", "driveway"
HS = dict(x=-0.5, y=0.48, z=-1.87, mode="sit")          # Helen at the dining table
LTF = {"kind": "laptop", "pos": [-0.5, 0.785, -1.3], "rot": [0, 0, 0]}     # screen to camera (insert)
LTB = {"kind": "laptop", "pos": [-0.5, 0.785, -1.42], "rot": [0, 180, 0]}  # screen to Helen (her shots)
PROF = {"app": "profile", "title": "Richard Ashford", "sub": "Lives in Rivergate · Insurance"}
POST = "Family dinner night. Missed these three all week <3"
CLx, DKx = -0.35, 1.25                                     # kitchen geography (Helen left, Richard right)
NIGHT2 = {"clock": [2, 0]}

# =============== COLD OPEN ===============
a, b = 0, 88
k = {"p": [SET_X[NT] - 0.48, 1.08, -0.92], "l": [SET_X[NT] - 0.5, 0.9, -1.37], "fov": 30}
shot("s0a", a, b, NT, "night", "night", "ECU", k, "push", 0.6,
     props=[dict(LTF, screen={"app": "notes", "title": "Find friends", "accent": "#3f6ad8", "rows": [
         {"f": 6, "t": "Welcome to your new account!", "s": "txt"}, {"f": w(0, "typed"), "t": "Search:  Rich", "s": "hl"},
         {"f": w(0, "husband's"), "t": "Search:  Richard", "s": "hl"}, {"f": w(0, "friend"), "t": "Richard Ashford", "s": "item"}]})],
     dress={"clock": [11, 20]}, dof=15, focus=[SET_X[NT] - 0.5, 0.9, -1.37])
a, b = 88, 172
shot("s0b", a, b, NT, "night", "night", "MCU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "MCU", yaw=-10, dx=-0.1), "push", 0.6,
     [A("nora", K(a, **HS, expr="soft", facing=0, look=0, armR="type", armL="type"), K(w(0, "add"), expr="thoughtful", tilt=-3),
        K(w(0, "friend"), expr="smile_closed"), blob=False)], props=[LTB], dress={"clock": [11, 20]}, dof=12)
PH = [-0.5, 1.13, -1.45]
k, pr, fc = phone_insert(NT, PH, dict(PROF, rows=[{"f": 176, "t": "Friends 312", "s": "stat"}]))
shot("s1", 172, 248, NT, "night", "night", "ECU", k, "push", 0.5, props=pr, dress={"clock": [11, 20]}, dof=15, focus=fc)
k, pr, fc = phone_insert(NT, PH, dict(PROF, rows=[{"f": 0, "t": "Friends 312", "s": "stat"}, {"f": 252, "t": POST, "s": "photo"}]))
shot("s2a", 248, 360, NT, "night", "night", "ECU", k, "push", 0.5, props=pr, dress={"clock": [11, 20]}, dof=15, focus=fc)
PHP = [PH[0], PH[1] - 0.016, PH[2]]  # the photo inside the post (lower half of the screen)
k = {"p": [SET_X[NT] + PHP[0], PHP[1] + 0.005, PHP[2] + 0.17], "l": [SET_X[NT] + PHP[0], PHP[1], PHP[2]], "fov": 30}
shot("s2b", 360, 478, NT, "night", "night", "ECU", k, "push", 0.6, props=pr, dress={"clock": [11, 20]}, dof=15, focus=fc)
a, b = 478, 544
shot("s3", a, b, NT, "night", "night", "CU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "CU", yaw=8, dx=0.08), "creep", 1,
     [A("nora", K(a, **HS, expr="frozen", facing=0, look=0, armR="type", armL="type"), K(w(3, "work"), expr="hurt", tilt=4),
        K(w(3, "Let"), expr="cold", tilt=0), blob=False)], props=[LTB], dress={"clock": [11, 20]}, dof=13)

# =============== SETUP (kitchen, day) ===============
a, b = 544, 632
shot("s4a", a, b, KC, "party", "day", "MED", frame([H(KC, -0.2, -1.6), H(KC, 0.75, -1.55)], "MED", yaw=6), "truckR", 0.5,
     [A("nora", K(a, x=-0.2, z=-1.6, expr="smile", facing=1, look=0.6, armR="hold", holdR="box", armL="rest"), K(w(4, "Three"), expr="laugh", tilt=-4)),
      A("derek", K(a, x=1.6, z=-1.8, expr="grin", facing=-1, armR="carry", holdR="suitcase", armL="rest"), K(a + 6, x=0.6, z=-1.55, walk=True),
        K(w(4, "Three"), expr="laugh", tilt=6, look=-0.7))], dof=7)
a, b = 632, 707
shot("s4b", a, b, KC, "party", "day", "MCU", frame([H(KC, 0.6, -1.55)], "MCU", yaw=-14, dx=0.12), "push", 0.6,
     [A("derek", K(a, x=0.6, z=-1.55, expr="warm", facing=-1, look=-0.6, armR="carry", holdR="suitcase", armL="rest"), K(w(4, "college"), expr="smile_closed", tilt=5)),
      A("nora", K(a, x=-0.2, z=-1.6, expr="smile", facing=1, look=0.6, armR="hold", holdR="box"), main=False)], dof=11)
a, b = 707, 782
shot("s5a", a, b, KC, "party", "day", "MED", frame([H(KC, -0.2, -1.6), H(KC, 2.0, -1.95)], "MED", yaw=-4), "truckR", 0.5,
     [A("derek", K(a, x=0.6, z=-1.55, expr="smile", facing=1, armR="carry", holdR="suitcase", armL="rest"), K(a + 4, x=2.0, z=-1.95, walk=True),
        K(w(5, "One"), facing=-1, look=-0.6, armL="wave", expr="grin")),
      A("nora", K(a, x=-0.2, z=-1.6, expr="smile", facing=1, look=0.6, armR="rest", armL="rest"), K(w(5, "One") + 4, armR="wave", expr="laugh"))], dof=7)
a, b = 782, 852
shot("s5b", a, b, KC, "party", "day", "CU", frame([H(KC, -0.2, -1.6)], "CU", yaw=-12, dx=-0.1), "push", 0.7,
     [A("nora", K(a, x=-0.2, z=-1.6, expr="laugh", facing=1, look=0.7, armR="wave", armL="rest"), K(w(5, "For"), armR="rest", expr="smile_closed", tilt=4))], dof=13)
a, b = 852, 976
shot("s6a", a, b, KC, "party", "day", "CU", frame([H(KC, -0.2, -1.6)], "CU", yaw=10, dx=0.1), "creep", 1,
     [A("nora", K(a, x=-0.2, z=-1.6, expr="soft", facing=1, look=0.4, armR="hold", holdR="mug", armL="rest"), K(w(6, "called"), expr="smile_closed", tilt=-4),
        K(w(6, "alone"), expr="tired", tilt=5, look=0.1))], dof=13)
a, b = 976, 1101
shot("s6b", a, b, KC, "party", "day", "MCU", frame([H(KC, -0.2, -1.6)], "MCU", yaw=-16, dx=-0.12), "push", 0.6,
     [A("nora", K(a, x=-0.2, z=-1.6, expr="tired", facing=1, look=0.3, armR="hold", holdR="mug", armL="rest"), K(w(6, "working"), expr="smile", tilt=-3),
        K(w(6, "proud"), expr="warm", tilt=4))], dof=12)
k, pr, fc = phone_insert(KC, [0.35, 1.2, -1.3], dict(PROF, rows=[{"f": 0, "t": POST, "s": "photo"}]))
PHP = [0.35, 1.2 - 0.016, -1.3]
k = {"p": [SET_X[KC] + PHP[0], PHP[1] + 0.006, PHP[2] + 0.24], "l": [SET_X[KC] + PHP[0], PHP[1], PHP[2]], "fov": 30}
shot("s7", 1101, 1244, KC, "bedNight", "night", "ECU", k, "push", 1.0, props=pr, dof=15, focus=fc)

# =============== DISCOVERY (2 am) ===============
a, b = 1244, 1392
shot("s8a", a, b, NT, "bedNight", "night", "MED", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "MED", yaw=18, dx=0.1), "push", 0.5,
     [A("nora", K(a, **HS, expr="dazed", facing=0, look=0, armR="phoneLook", armL="rest"), K(w(8, "scrolling"), expr="tired", tilt=4), blob=False)],
     dress=NIGHT2, dof=7)
k, pr, fc = phone_insert(NT, PH, dict(PROF, rows=[{"f": 1392, "t": "Birthday cakes · 2019", "s": "stat"}, {"f": w(8, "School"), "t": "School play · 2021", "s": "stat"},
                                                  {"f": w(8, "Lake"), "t": "Lake trip · 2023", "s": "stat"}, {"f": w(8, "Seventeen"), "t": "Since 2008", "s": "stat"},
                                                  {"f": w(8, "existed"), "t": POST, "s": "photo"}]))
shot("s8b", 1392, 1544, NT, "bedNight", "night", "ECU", k, "push", 0.5, props=pr, dress=NIGHT2, dof=15, focus=fc)
a, b = 1544, 1702
shot("s9a", a, b, NT, "bedNight", "night", "CU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "CU", yaw=-12, dx=-0.1), "push", 0.7,
     [A("nora", K(a, **HS, expr="hurt", facing=0, look=0, armR="phoneLook", armL="rest", tilt=5), K(w(9, "pretend"), expr="crushed", tilt=7),
        K(w(9, "peaceful"), expr="sad", look=-0.3), blob=False)], dress=NIGHT2, dof=13)
a, b = 1702, 1873
shot("s9b", a, b, NT, "bedNight", "night", "MCU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "MCU", yaw=14, dx=0.12), "creep", 1,
     [A("nora", K(a, **HS, expr="sad", facing=0, look=-0.2, armR="rest", armL="rest", tilt=4), K(w(9, "But"), expr="stern", tilt=0, look=0),
        K(w(9, "another"), expr="cold"), blob=False)], dress=NIGHT2, dof=12)
a, b = 1873, 1950
shot("s10a", a, b, NT, "bedNight", "night", "CU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "CU", yaw=4, dx=0.06), "push", 0.9,
     [A("nora", K(a, **HS, expr="cold", facing=0, look=0, armR="phoneLook", armL="rest"), K(w(10, "expect"), expr="confident", tilt=-3), blob=False)], dress=NIGHT2, dof=13)
k, pr, fc = phone_insert(NT, PH, dict(PROF, rows=[{"f": 0, "t": POST, "s": "photo"}, {"f": w(10, "took"), "t": "Screenshot saved (1)", "s": "toast"},
                                                  {"f": w(10, "Every"), "t": "Screenshot saved (27)", "s": "toast"}, {"f": w(10, "single"), "t": "Screenshot saved (112)", "s": "toast"},
                                                  {"f": w(10, "one"), "t": "Screenshot saved (348)", "s": "toast"}]))
shot("s10b", 1950, 2027, NT, "bedNight", "night", "ECU", k, "push", 0.4, props=pr, dress=NIGHT2, dof=15, focus=fc)

# =============== ESCALATION ===============
a, b = 2027, 2150
shot("s11a", a, b, KC, "party", "day", "MED", frame([H(KC, CLx, -1.6)], "MED", yaw=10, dx=0.08), "truckR", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="stern", facing=1, look=0.3, armR="phoneEar", armL="rest"), K(w(11, "gather"), expr="confident", tilt=-3))], dof=8)
a, b = 2150, 2274
shot("s11b", a, b, KC, "party", "day", "MCU", frame([H(KC, CLx, -1.6)], "MCU", yaw=-14, dx=-0.12), "push", 0.6,
     [A("nora", K(a, x=CLx, z=-1.6, expr="confident", facing=1, look=0.4, armR="show", holdR="book", armL="rest"), K(w(11, "blue"), expr="smug", tilt=-4))], dof=12)
a, b = 2274, 2340
shot("s12", a, b, KC, "bedNight", "night", "WIDE", frame([H(KC, CLx, -1.6), H(KC, DKx, -1.5)], "WIDE", yaw=-4, H=3.0), "push", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="cold", facing=1, look=0.6, cross=True)),
      A("derek", K(a, x=2.4, z=-2.0, expr="grin", facing=-1, armR="carry", holdR="suitcase", armL="rest"), K(a + 4, x=DKx, z=-1.5, walk=True),
        K(w(12, "What's"), armR="rest", holdR=None, armL="shrug", expr="smile", look=-0.6), talk="RICHARD")], dof=5)
a, b = 2340, 2376
shot("s13", a, b, KC, "bedNight", "night", "MED", frame([H(KC, CLx, -1.6), H(KC, DKx, -1.5)], "MED", yaw=10), "push", 0.6,
     [A("nora", K(a, x=CLx, z=-1.6, expr="cold", facing=1, look=0.6, armR="offer", holdR="phone", armL="rest"), talk="HELEN"),
      A("derek", K(a, x=DKx, z=-1.5, expr="smile", facing=-1, look=-0.6, armL="rest", armR="rest"), K(a + 20, expr="worried"))], dof=7)
a, b = 2376, 2424
shot("s14", a, b, KC, "bedNight", "night", "CU", frame([H(KC, DKx, -1.5)], "CU", yaw=16, dx=0.1), "push", 0.8,
     [A("derek", K(a, x=DKx, z=-1.5, expr="worried", facing=-1, look=-0.6, armL="rest", armR="rest"), K(a + 14, expr="frozen", tilt=4))], dof=13)
a, b = 2424, 2541
shot("s15", a, b, KC, "bedNight", "night", "CU", frame([H(KC, DKx, -1.5)], "CU", yaw=8, dx=0.08), "creep", 1,
     [A("derek", K(a, x=DKx, z=-1.5, expr="pained", facing=-1, look=-0.5, armL="open", armR="open", tilt=6), K(w(15, "complicated"), expr="sad", tilt=8),
        K(w(15, "hurt"), expr="crushed"), talk="RICHARD")], dof=13)
a, b = 2541, 2616
shot("s16a", a, b, KC, "bedNight", "night", "CU", frame([H(KC, CLx, -1.6)], "CU", yaw=-14, dx=-0.1), "push", 0.7,
     [A("nora", K(a, x=CLx, z=-1.6, expr="cold", facing=1, look=0.6, cross=True), K(w(16, "Richard"), expr="stern", tilt=-3), talk="HELEN")], dof=13)
a, b = 2616, 2691
shot("s16b", a, b, KC, "bedNight", "night", "MCU", frame([H(KC, CLx, -1.6)], "MCU", yaw=18, dx=0.14), "creep", 1,
     [A("nora", K(a, x=CLx, z=-1.6, expr="stern", facing=1, look=0.6, cross=True), K(w(16, "every"), expr="cold", tilt=3), talk="HELEN"),
      A("derek", K(a, x=DKx, z=-1.5, expr="sad", facing=-1, look=-0.6, armL="rest"), main=False)], dof=10)
a, b = 2691, 2790
shot("s17a", a, b, KC, "bedNight", "night", "MED", frame([H(KC, CLx, -1.6), H(KC, DKx, -1.5)], "MED", yaw=-8), "truckR", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="cold", facing=1, look=0.6, cross=True)),
      A("derek", K(a, x=DKx, z=-1.5, expr="sad", facing=-1, look=-0.4, armR="carry", holdR="suitcase", armL="rest", tilt=6), K(w(17, "hotel"), x=2.5, z=-2.0, walk=True),
        K(w(17, "said") + 4, hide=True))], dof=7)
a, b = 2790, 2885
shot("s17b", a, b, KC, "bedNight", "night", "CU", frame([H(KC, CLx, -1.6)], "CU", yaw=12, dx=0.08), "push", 0.7,
     [A("nora", K(a, x=CLx, z=-1.6, expr="cold", facing=1, look=0.7, cross=True), K(w(17, "Funny"), expr="smug", tilt=-4, look=0.2),
        K(w(17, "mattered"), expr="cold", tilt=0))], dof=13)
k, pr, fc = phone_insert(KC, [0.35, 1.2, -1.3], {"app": "lock", "title": "9:14", "sub": "Thursday", "ring": [2885, 2950],
                                              "rows": [{"f": 2889, "t": "Richard|Missed call (2)", "s": "miss"}, {"f": w(18, "hours"), "t": "Richard|Just checking on you. Call me?", "s": "in"},
                                                       {"f": w(18, "check"), "t": "Richard|Missed call (6)", "s": "miss"}, {"f": w(18, "ring"), "t": "Richard|Missed call (9)", "s": "miss"}]})
shot("s18", 2885, 3021, KC, "party", "day", "ECU", k, "push", 0.5, props=pr, dof=15, focus=fc)

# =============== THE CALL ===============
a, b = 3021, 3192
shot("s19", a, b, NT, "night", "night", "CU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "CU", yaw=-10, dx=-0.08), "push", 0.8,
     [A("nora", K(a, **HS, expr="nervous", facing=0, look=0.2, armR="phoneEar", armL="rest", tilt=3), K(w(19, "Richard"), expr="stern", tilt=-3),
        K(w(19, "found"), expr="worried", tilt=2), blob=False)], dress={"clock": [8, 15]}, dof=13)
VS = dict(x=0.25, y=0.56, z=-2.0, mode="sit")  # Vanessa on her sofa
a, b = 3192, 3250
shot("s20", a, b, AP, "apt", "day", "MED", frame([H(AP, 0.25, -2.0, "sit", 0.56)], "MED", yaw=-6, dx=0.06), "push", 0.6,
     [A("vanessa", K(a, **VS, expr="polite", facing=0, look=-0.3, armR="phoneEar", armL="rest"), K(w(20, "Who"), expr="suspicious", tilt=-4), talk="VANESSA", blob=False)], dof=8)
a, b = 3250, 3383
shot("s21", a, b, NT, "night", "night", "CU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "CU", yaw=12, dx=0.1), "creep", 1,
     [A("nora", K(a, **HS, expr="soft", facing=0, look=0.2, armR="phoneEar", armL="rest"), K(w(21, "wife"), expr="stern"),
        K(w(21, "We've"), expr="sad", tilt=4), talk="HELEN", blob=False)], dress={"clock": [8, 15]}, dof=13)
a, b = 3383, 3541
shot("s22", a, b, AP, "apt", "day", "CU", frame([H(AP, 0.25, -2.0, "sit", 0.56)], "CU", yaw=10, dx=0.08), "push", 0.7,
     [A("vanessa", K(a, **VS, expr="frozen", facing=0, look=-0.2, armR="phoneEar", armL="chin"), K(w(22, "divorced"), expr="shock", tilt=4),
        K(w(22, "Oh"), expr="crushed", tilt=7), talk="VANESSA", blob=False)], dof=13)
a, b = 3541, 3689
shot("s23", a, b, NT, "night", "night", "CU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "CU", yaw=-6, dx=-0.08), "creep", 1,
     [A("nora", K(a, **HS, expr="sad", facing=0, look=0.1, armR="phoneEar", armL="rest", tilt=6), K(w(23, "strangers"), expr="crushed", tilt=4),
        K(w(23, "same"), expr="sad", tilt=-2), blob=False)], dress={"clock": [8, 40]}, dof=13)
a, b = 3689, 3745
shot("s24", a, b, AP, "apt", "day", "CU", frame([H(AP, 0.25, -2.0, "sit", 0.56)], "CU", yaw=-12, dx=-0.08), "push", 0.8,
     [A("vanessa", K(a, **VS, expr="sad", facing=0, look=-0.2, armR="phoneEar", armL="rest", tilt=5), K(w(24, "Send"), expr="stern", tilt=0),
        K(w(24, "done"), expr="confident"), talk="VANESSA", blob=False)], dof=13)
a, b = 3745, 3846
shot("s25", a, b, NT, "night", "night", "MCU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "MCU", yaw=10, dx=0.1), "pull", 0.7,
     [A("nora", K(a, **HS, expr="sad", facing=0, look=0.1, armR="phoneEar", armL="rest", tilt=4), K(w(25, "enemy"), expr="relief", tilt=0),
        K(w(25, "ally"), expr="smile_closed", tilt=-3), blob=False)], dress={"clock": [8, 40]}, dof=12)

# =============== PAYOFF ===============
a, b = 3846, 3980
shot("s26a", a, b, KC, "party", "day", "MED", frame([H(KC, CLx, -1.6)], "MED", yaw=6, dx=0.12), "truckL", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="thoughtful", facing=1, look=0.3, armR="type", holdR="check", armL="rest"), K(w(26, "lawyers"), expr="stern", tilt=-3),
        K(w(26, "good"), expr="relief"))], dof=8)
a, b = 3980, 4103
shot("s26b", a, b, KC, "party", "day", "MED", frame([H(KC, CLx, -1.6), H(KC, 0.75, -1.55)], "MED", yaw=-6), "truckR", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="soft", facing=1, look=0.6, armR="rest", armL="rest"), K(w(26, "middle"), expr="smile", tilt=-3)),
      A("g3", K(a, x=2.4, z=-2.0, expr="smile", facing=-1, armR="carry", armL="carry2", holdR="box"), K(a + 4, x=0.8, z=-1.55, walk=True),
        K(w(26, "holidays"), expr="warm", look=-0.6))], dof=7)
a, b = 4103, 4220
shot("s27", a, b, KC, "party", "day", "CU", frame([H(KC, CLx, -1.6)], "CU", yaw=-12, dx=-0.08), "creep", 1,
     [A("nora", K(a, x=CLx, z=-1.6, expr="thoughtful", facing=1, look=0.3, armR="hold", holdR="mug", armL="rest"), K(w(27, "push"), expr="soft", tilt=4),
        K(w(27, "call"), expr="smile_closed"))], dof=13)
XM = {"party": "plain", "xmas": True}
KIDS = [A("g0", K(4220, x=-2.0, z=-1.75, expr="smile", facing=-1, look=-0.6, armR="rest", armL="rest"), main=False),
        A("g3", K(4220, x=-3.3, z=-1.7, expr="laugh", facing=1, look=0.6, armR="rest", armL="rest"), main=False),
        A("baby", K(4220, x=-2.6, z=-1.45, expr="laugh", facing=-1, armR="cheer", armL="rest"), main=False)]
a, b = 4220, 4345
shot("s28", a, b, PT, "party", "golden", "WIDE", frame([H(PT, -1.0, -1.6), H(PT, 1.2, -1.3)], "WIDE", yaw=4, H=3.4), "push", 0.5,
     [A("nora", K(a, x=0.7, z=-1.3, expr="nervous", facing=1, look=0.6, armR="rest", armL="rest"), K(w(28, "together"), expr="smile_closed", tilt=-3)),
      A("vanessa", K(a, x=2.6, z=-1.2, expr="nervous", facing=-1, armR="hold", holdR="mug", armL="hold"), K(a + 6, x=1.6, z=-1.3, walk=True),
        K(w(28, "families"), expr="polite", look=-0.6, tilt=4))] + KIDS, dress=XM, dof=4)
a, b = 4345, 4410
shot("s29a", a, b, PT, "party", "golden", "MED", frame([H(PT, 0.7, -1.3), H(PT, 1.6, -1.3)], "MED", yaw=-6), "push", 0.5,
     [A("nora", K(a, x=0.7, z=-1.3, expr="nervous", facing=1, look=0.6, armR="rest", armL="rest"), K(w(29, "sugar"), armR="reach", expr="smile_closed")),
      A("vanessa", K(a, x=1.6, z=-1.3, expr="nervous", facing=-1, look=-0.6, armR="offer", holdR="mug", armL="rest"), K(w(29, "know"), expr="polite", tilt=5), talk="VANESSA")],
     dress=XM, dof=7)
a, b = 4410, 4491
shot("s29b", a, b, PT, "party", "golden", "CU", frame([H(PT, 0.7, -1.3)], "CU", yaw=-14, dx=-0.08), "push", 0.7,
     [A("nora", K(a, x=0.7, z=-1.3, expr="smile_closed", facing=1, look=0.6, armR="hold", holdR="mug", armL="rest"), K(w(29, "Two"), expr="laugh", tilt=-4), talk="HELEN")],
     dress=XM, dof=13)
a, b = 4491, 4620
shot("s30a", a, b, PT, "party", "golden", "WIDE", frame([H(PT, -1.2, -1.6), H(PT, 1.2, -1.3)], "WIDE", yaw=-6, H=3.4), "truckL", 0.6,
     [A("nora", K(a, x=0.7, z=-1.3, expr="smile", facing=1, look=0.6, armR="hold", holdR="mug", armL="rest"), K(w(30, "strange"), look=-0.5, facing=-1)),
      A("vanessa", K(a, x=1.6, z=-1.3, expr="smile", facing=-1, look=-0.6, armR="hold", holdR="mug", armL="rest"), K(w(30, "strange"), look=-0.6))] + KIDS, dress=XM, dof=4)
a, b = 4620, 4746
shot("s30b", a, b, PT, "party", "golden", "MCU", frame([H(PT, 0.7, -1.3), H(PT, 1.6, -1.3)], "MCU", yaw=8), "push", 0.6,
     [A("nora", K(a, x=0.7, z=-1.3, expr="smile", facing=1, look=0.6, armR="hold", holdR="mug", armL="rest"), K(w(30, "Richard"), armR="raise", expr="laugh", tilt=-3),
        K(w(30, "kids"), expr="warm", tilt=3)),
      A("vanessa", K(a, x=1.6, z=-1.3, expr="smile", facing=-1, look=-0.6, armR="hold", holdR="mug", armL="rest"), K(w(30, "Richard"), armR="raise", expr="laugh", tilt=4))],
     dress=XM, dof=10)

# =============== NEXT STORY (tease): the farmhouse front door at night ===============
DX = -8.6  # farmhouse front door (local x)
a, b = 4746, 4900
shot("s31a", a, b, DR, "yard", "night", "WIDE", frame([H(DR, DX, -1.0)], "WIDE", yaw=-6, H=4.2), "push", 0.6, [], dress={"car": False}, dof=3)
a, b = 4900, 5010
shot("s31b", a, b, DR, "yard", "night", "MED", frame([H(DR, DX + 0.15, -1.0)], "MED", yaw=14, dx=0.06), "push", 0.5,
     [A("vanessa", K(a, x=DX + 0.9, z=-0.6, expr="crushed", facing=-1, look=-0.5, armR="rest", armL="hold", holdL="book"), K(a + 6, x=DX + 0.3, z=-1.0, walk=True),
        K(w(31, "crying") + 4, armR="raise", tilt=4))], dress={"car": False}, dof=7)
a, b = 5010, 5123
shot("s31c", a, b, DR, "yard", "night", "WIDE", frame([H(DR, DX, -1.0)], "WIDE", yaw=8, H=3.6), "pull", 1.0,
     [A("vanessa", K(a, x=DX + 0.3, z=-1.0, expr="sad", facing=-1, look=-0.5, armR="raise", armL="hold", holdL="book", tilt=4))], dress={"car": False}, dof=3)

kicks = [[w(1, "different"), 0.007], [w(22, "divorced"), 0.005]]
dips = [[536, 544, 552, "#fff3dc", 0.5], [1236, 1244, 1252, "#000000", 0.5], [3838, 3846, 3858, "#fff8ea", 0.85],
        [4212, 4220, 4230, "#fff8ea", 0.6], [4736, 4746, 4758, "#000000", 0.8], [ST.FR - 24, ST.FR - 1, ST.FR + 1, "#000000", 1.0]]
pick = ["s0a", "s2b", "s3", "s4a", "s8a", "s10b", "s12", "s15", "s20", "s22", "s28", "s29a", "s30b", "s31b"]
ST.write(kicks, dips, pick)
