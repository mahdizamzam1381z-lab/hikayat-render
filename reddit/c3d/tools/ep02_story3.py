"""EP02 story 3 "The Recipe Video" -> story/ep02_story3.json (legacyEnd 0). Run: python3 tools/ep02_story3.py (from reddit/c3d).
Script shot numbers (0-30) refer to reddit/episodes/ep02/voice/story3/timeline.json (repo copy ep03/reddit/episodes/ep02).
Cast (fixed library): Diane = nora (heroine/narrator), Victor = derek, Sabrina = vanessa (ep02 library character),
Maya = priya, Mr. Hollis (investigator) = walter. Kids only mentioned.
Sets (reuse only): bedroom (`sleeper`: Victor asleep under the duvet; bedNight regrade), kitchen (day/morning), car
(driver seat x 0; the passenger sits at x 1.1 and is filmed from the front-right, yaw 140; in driver singles the
passenger is left out so the side camera is not blocked), night (dining table; clock 9:00 -> 3:10), party `plain`
(Sabrina's living room). Phone screens: NEW app `recipe` (cooking video, caption, zoom on the fork).
Not built: the smoke over the pan (kitchen beat is acted: dazed stare + ladle)."""
from ep02_lib import Story, K, H, frame, phone_insert, SET_X

ST = Story(3, 5039)  # voice_paced 167.954 s x 30
w, A, shot = ST.w, ST.A, ST.shot
BR, KC, CR, NT, PT = "bedroom", "kitchen", "car", "night", "party"
MB = dict(x=-0.42, y=0.5, z=-2.1, mode="sit")   # Diane sitting up in bed
SL = {"sleeper": True}
PHB = [-0.42, 1.1, -1.6]                        # her phone, held up in bed
REC = {"app": "recipe", "title": "Sunday Supper w/ Sab", "sub": "1.2K followers"}
CLx, DKx = -0.35, 1.25
DRV = dict(x=0.0, y=0.44, z=0.05, mode="sit")   # car driver seat
PAS = dict(x=1.1, y=0.44, z=0.05, mode="sit")   # car passenger
DS, VS = dict(x=-0.5, y=0.48, z=-1.87, mode="sit"), dict(x=0.5, y=0.48, z=-1.87, mode="sit")
PL = {"party": "plain"}
SB = dict(x=1.4, y=0.5, z=-2.15, mode="sit")    # Sabrina lounging in the armchair
DI = dict(x=-0.2, z=-1.5)                       # Diane standing in Sabrina's living room


def drv_cam(size, yaw=100, dx=0.06):
    return frame([H(CR, 0.0, 0.05, "sit", 0.44)], size, yaw=yaw, dx=dx)


def pas_cam(size, yaw=140, dx=-0.06):
    return frame([H(CR, 1.1, 0.05, "sit", 0.44)], size, yaw=yaw, dx=dx)


# =============== COLD OPEN ===============
k, pr, fc = phone_insert(BR, PHB, dict(REC, rows=[{"f": 0, "t": "Taco night for my boys!", "s": "cap"}]))
shot("s0a", 0, 92, BR, "bedNight", "night", "ECU", k, "push", 0.6, props=pr, dress=SL, dof=15, focus=fc)
a, b = 92, 174
shot("s0b", a, b, BR, "bedNight", "night", "CU", frame([H(BR, -0.42, -2.1, "sit", 0.5)], "CU", yaw=-12, dx=-0.1), "push", 0.7,
     [A("nora", K(a, **MB, expr="tired", facing=0, look=0, armR="phoneLook", armL="rest"), K(w(0, "recognized"), expr="suspicious", tilt=-4),
        K(w(0, "behind"), expr="frozen", tilt=0), blob=False)], dress=SL, dof=13)
k, pr, fc = phone_insert(BR, PHB, dict(REC, rows=[{"f": 0, "t": "Taco night for my boys!", "s": "cap"}, {"f": w(1, "knew") - 10, "t": "", "s": "zoom"}]))
shot("s1a", 174, 300, BR, "bedNight", "night", "ECU", k, "push", 0.5, props=pr, dress=SL, dof=15, focus=fc)
a, b = 300, 388
shot("s1b", a, b, BR, "bedNight", "night", "CU", frame([H(BR, -0.42, -2.1, "sit", 0.5)], "CU", yaw=10, dx=0.08), "creep", 1,
     [A("nora", K(a, **MB, expr="suspicious", facing=0, look=0, armR="phoneLook", armL="rest"), K(w(1, "caveman"), expr="smug", tilt=-5),
        K(w(1, "cutlery"), expr="cold", tilt=0), blob=False)], dress=SL, dof=13)
a, b = 388, 497
shot("s2", a, b, BR, "bedNight", "night", "MED", frame([H(BR, -0.42, -2.1, "sit", 0.5)], "MED", yaw=-16, dx=-0.08), "push", 0.6,
     [A("nora", K(a, **MB, expr="frozen", facing=1, look=0.5, armR="phoneLook", armL="rest"), K(w(2, "Eating"), expr="hurt", tilt=5),
        K(w(2, "Let"), expr="cold", tilt=0, look=0), blob=False)], dress=SL, dof=8)

# =============== SETUP (kitchen, day) ===============
a, b = 497, 582
shot("s3a", a, b, KC, "party", "day", "MED", frame([H(KC, CLx, -1.6), H(KC, 0.65, -1.55)], "MED", yaw=6), "truckR", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="laugh", facing=1, look=0.6, armR="rest", armL="rest"), K(w(3, "daughters"), expr="smile", tilt=-3)),
      A("derek", K(a, x=0.65, z=-1.55, expr="laugh", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(3, "daughters"), expr="grin", tilt=5))], dof=7)
a, b = 582, 655
shot("s3b", a, b, KC, "party", "day", "MCU", frame([H(KC, CLx, -1.6)], "MCU", yaw=-14, dx=-0.12), "push", 0.6,
     [A("nora", K(a, x=CLx, z=-1.6, expr="smile", facing=1, look=0.3, armR="rest", armL="rest"), K(w(3, "own"), expr="smug", tilt=-4, armR="hip"))], dof=12)
a, b = 655, 706
shot("s4", a, b, KC, "party", "day", "CU", frame([H(KC, 0.65, -1.55)], "CU", yaw=14, dx=0.1), "push", 0.7,
     [A("derek", K(a, x=0.65, z=-1.55, expr="grin", facing=-1, look=-0.6, armR="offer", holdR="box", armL="rest"), K(w(4, "love"), expr="warm", tilt=5), talk="VICTOR")], dof=13)
a, b = 706, 810
shot("s5a", a, b, KC, "party", "day", "CU", frame([H(KC, CLx, -1.6)], "CU", yaw=-10, dx=-0.08), "creep", 1,
     [A("nora", K(a, x=CLx, z=-1.6, expr="smile", facing=1, look=0.5, armR="hold", holdR="box", armL="rest"), K(w(5, "gift"), expr="laugh", tilt=-4))], dof=13)
a, b = 810, 912
shot("s5b", a, b, KC, "party", "day", "MED", frame([H(KC, CLx, -1.6), H(KC, 0.65, -1.55)], "MED", yaw=-8), "push", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="smile", facing=1, look=0.6, armR="hold", holdR="box", armL="rest"), K(w(5, "turn"), expr="laugh", tilt=-3)),
      A("derek", K(a, x=0.65, z=-1.55, expr="grin", facing=-1, look=-0.6, armR="open", armL="open"), K(w(5, "anniversary"), expr="laugh", armR="cheer", armL="rest"),
        K(w(5, "turn"), armR="rest", expr="smile"))], dof=7)

# =============== DISCOVERY ===============
a, b = 912, 1090
shot("s6", a, b, BR, "bedNight", "night", "MED", frame([H(BR, -0.42, -2.1, "sit", 0.5)], "MED", yaw=14, dx=0.1), "truckL", 0.4,
     [A("nora", K(a, **MB, expr="tired", facing=0, look=0, armR="phoneLook", armL="rest"), K(w(6, "every", 1), expr="suspicious", tilt=-3),
        K(w(6, "recipe"), expr="cold", tilt=3), blob=False)], dress=SL, dof=7)
k, pr, fc = phone_insert(BR, PHB, dict(REC, rows=[{"f": w(7, "Cooking"), "t": "Cooking his favorite tonight - my man's back from his work trip!", "s": "cap"},
                                                  {"f": w(7, "trip") , "t": "Sab: he deserves it <3", "s": "cmt"}]))
shot("s7", 1090, 1191, BR, "bedNight", "night", "ECU", k, "push", 0.5, props=pr, dress=SL, dof=15, focus=fc)
a, b = 1191, 1329
shot("s8", a, b, BR, "bedNight", "night", "CU", frame([H(BR, -0.42, -2.1, "sit", 0.5)], "CU", yaw=-8, dx=-0.08), "push", 0.8,
     [A("nora", K(a, **MB, expr="cold", facing=0, look=0, armR="phoneLook", armL="rest"), K(w(8, "sons"), expr="hurt", tilt=4),
        K(w(8, "baby"), expr="stern", tilt=-2), blob=False)], dress=SL, dof=13)
a, b = 1329, 1468
shot("s9", a, b, KC, "kitchenNight", "night", "MED", frame([H(KC, 0.2, -1.75)], "MED", yaw=-10, dx=-0.06), "creep", 1,
     [A("nora", K(a, x=0.2, z=-1.75, expr="dazed", facing=1, look=0.3, armR="stir", armL="rest", tilt=5), K(w(9, "burned"), expr="shock", facing=0, look=0, tilt=0, armR="rest", holdR=None))],
     dof=8)

# =============== ESCALATION ===============
a, b = 1468, 1634
shot("s10", a, b, KC, "party", "day", "MED", frame([H(KC, CLx, -1.6)], "MED", yaw=10, dx=0.08), "truckR", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="stern", facing=1, look=0.3, armR="phoneEar", armL="hold", holdL="book"), K(w(10, "Smile"), expr="smug", tilt=-3),
        K(w(10, "Collect"), expr="confident", tilt=0))], dof=8)
a, b = 1634, 1726
shot("s11", a, b, CR, "car", "day", "MCU", pas_cam("MCU"), "push", 0.5,
     [A("walter", K(a, **PAS, expr="stern", facing=-1, look=-0.6, armR="offer", holdR="check", armL="rest"), K(w(11, "Every"), expr="sad", tilt=5), talk="HOLLIS", blob=False),
      A("nora", K(a, **DRV, expr="stern", facing=1, look=0.6, armR="rest", armL="rest"), main=False, blob=False)], dof=11)
a, b = 1726, 1822
shot("s13", a, b, CR, "car", "day", "CU", drv_cam("CU", yaw=104, dx=-0.06), "creep", 1,
     [A("nora", K(a, **DRV, expr="cold", facing=0, look=-0.3, armR="hold", holdR="check", armL="rest"), K(w(11, "sorry"), expr="hurt", tilt=4), K(w(11, "sorry") + 20, expr="stern", tilt=0), blob=False)],
     dof=12)
a, b = 1822, 1900
shot("s14a", a, b, NT, "night", "night", "WIDE", frame([H(NT, -0.5, -1.87, "sit", 0.48), H(NT, 1.45, -1.15)], "WIDE", yaw=-4, H=3.0), "push", 0.5,
     [A("nora", K(a, **DS, expr="cold", facing=1, look=0.6, armR="show", holdR="check", armL="rest"), blob=False),
      A("derek", K(a, x=1.45, z=-1.15, expr="smug", facing=-1, look=-0.6, cross=True), K(w(14, "could"), expr="stern", tilt=-4), talk="VICTOR")],
     dress={"clock": [9, 0]}, dof=5)
a, b = 1900, 2005
shot("s14b", a, b, NT, "night", "night", "CU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "CU", yaw=-12, dx=-0.08), "push", 0.7,
     [A("nora", K(a, **DS, expr="cold", facing=1, look=0.6, armR="show", holdR="check", armL="rest"), K(w(14, "car"), expr="stern", tilt=-3),
        K(w(14, "fork"), expr="smug", tilt=3), talk="DIANE", blob=False)], dress={"clock": [9, 0]}, dof=13)
a, b = 2005, 2047
shot("s15a", a, b, NT, "night", "night", "CU", frame([H(NT, 1.45, -1.15)], "CU", yaw=14, dx=0.1), "push", 0.9,
     [A("derek", K(a, x=1.45, z=-1.15, expr="stern", facing=-1, look=-0.6, armR="point", armL="rest", tilt=-4), talk="VICTOR")], dress={"clock": [9, 0]}, dof=13)
a, b = 2047, 2140
shot("s15b", a, b, NT, "night", "night", "MED", frame([H(NT, -0.5, -1.87, "sit", 0.48), H(NT, 1.45, -1.15)], "MED", yaw=8), "truckR", 0.5,
     [A("nora", K(a, **DS, expr="cold", facing=1, look=0.6, armR="show", holdR="check", armL="rest"), K(w(15, "kept"), expr="confident"), blob=False),
      A("derek", K(a, x=1.45, z=-1.15, expr="stern", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(15, "kept"), expr="nervous", tilt=5))],
     dress={"clock": [10, 15]}, dof=7)
a, b = 2140, 2240
shot("s15c", a, b, NT, "night", "night", "MCU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "MCU", yaw=14, dx=0.12), "push", 0.6,
     [A("nora", K(a, **DS, expr="confident", facing=1, look=0.5, armR="show", holdR="check", armL="rest"), K(w(15, "Video"), armR="offer"), K(w(15, "Caption"), armR="show"),
        K(w(15, "Date"), armR="offer"), K(w(15, "hours"), expr="tired", armR="rest", holdR=None, tilt=4), blob=False)], dress={"clock": [12, 40]}, dof=12)
a, b = 2240, 2272
shot("s16", a, b, NT, "bedNight", "night", "WIDE", frame([H(NT, -0.5, -1.87, "sit", 0.48), H(NT, 0.5, -1.87, "sit", 0.48)], "WIDE", yaw=6, H=3.0), "creep", 1,
     [A("nora", K(a, **DS, expr="tired", facing=1, look=0.6, armR="rest", armL="rest"), blob=False),
      A("derek", K(a, **VS, expr="pained", facing=-1, look=-0.3, armR="rest", armL="rest", tilt=10), talk="VICTOR", blob=False)], dress={"clock": [3, 10]}, dof=5)
a, b = 2272, 2302
shot("s17", a, b, NT, "bedNight", "night", "CU", frame([H(NT, -0.5, -1.87, "sit", 0.48)], "CU", yaw=-6, dx=-0.06), "push", 0.9,
     [A("nora", K(a, **DS, expr="hurt", facing=1, look=0.5, armR="rest", armL="rest", tilt=5), blob=False)], dress={"clock": [3, 10]}, dof=13)
a, b = 2302, 2414
shot("s18a", a, b, KC, "morning", "day", "MED", frame([H(KC, CLx, -1.6), H(KC, DKx, -1.5)], "MED", yaw=-6), "truckL", 0.5,
     [A("derek", K(a, x=DKx, z=-1.5, expr="nervous", facing=-1, look=-0.6, armR="tray", holdR="bowl", armL="rest"), K(w(18, "Pancakes"), expr="grin", tilt=5)),
      A("nora", K(a, x=CLx - 1.0, z=-1.7, expr="cold", facing=1, armR="rest", armL="rest"), K(a + 4, x=CLx, z=-1.6, walk=True), K(w(18, "As"), expr="smug", look=0.6, cross=True))], dof=7)
a, b = 2414, 2497
shot("s18b", a, b, KC, "morning", "day", "CU", frame([H(KC, DKx, -1.5)], "CU", yaw=16, dx=0.1), "push", 0.7,
     [A("derek", K(a, x=DKx, z=-1.5, expr="pained", facing=-1, look=-0.6, armR="open", armL="open", holdR=None, tilt=6), K(w(18, "Find"), expr="sad", tilt=8), talk="VICTOR")], dof=13)
a, b = 2497, 2578
shot("s18c", a, b, KC, "morning", "day", "CU", frame([H(KC, CLx, -1.6)], "CU", yaw=-14, dx=-0.1), "creep", 1,
     [A("nora", K(a, x=CLx, z=-1.6, expr="sad", facing=1, look=0.6, cross=True, tilt=4), K(w(18, "divorce"), expr="stern", tilt=0), K(w(18, "pack"), expr="cold"), talk="DIANE")], dof=13)
a, b = 2578, 2616
shot("s19a", a, b, KC, "morning", "day", "CU", frame([H(KC, DKx, -1.5)], "CU", yaw=8, dx=0.08), "push", 0.9,
     [A("derek", K(a, x=DKx, z=-1.5, expr="sad", facing=-1, look=-0.6, armR="rest", armL="rest", tilt=6), K(a + 8, expr="cold", tilt=-4), talk="VICTOR")], dof=13)
a, b = 2616, 2714
shot("s19b", a, b, KC, "morning", "day", "MED", frame([H(KC, CLx, -1.6), H(KC, DKx, -1.5)], "MED", yaw=10), "truckR", 0.5,
     [A("nora", K(a, x=CLx, z=-1.6, expr="cold", facing=1, look=0.6, cross=True), K(w(19, "her"), expr="confident", tilt=-3)),
      A("derek", K(a, x=DKx, z=-1.5, expr="cold", facing=-1, armR="carry", holdR="suitcase", armL="rest"), K(a + 10, x=2.5, z=-2.0, walk=True), K(w(19, "house") + 6, hide=True))], dof=7)

# =============== THE MISTRESS ===============
a, b = 2714, 2788
shot("s20", a, b, CR, "car", "day", "MCU", drv_cam("MCU", yaw=100, dx=0.08), "push", 0.6,
     [A("priya", K(a, **DRV, expr="stern", facing=1, look=0.6, cross=True), K(w(20, "If"), expr="confident", tilt=-4), talk="MAYA", blob=False)], dof=11)
a, b = 2788, 2872
shot("s21a", a, b, PT, "party", "day", "WIDE", frame([H(PT, 0.0, -1.5), H(PT, 1.4, -1.6)], "WIDE", yaw=-6, H=3.2), "push", 0.5,
     [A("vanessa", K(a, x=1.4, z=-1.6, expr="smug", facing=-1, look=-0.6, armR="rest", armL="hip")),
      A("nora", K(a, x=3.4, z=-1.3, expr="stern", facing=-1, armR="rest", armL="rest"), K(a + 4, **DI, walk=True), K(w(21, "surprised"), facing=1, look=0.6, expr="cold"))],
     dress=PL, dof=4)
a, b = 2872, 2948
shot("s21b", a, b, PT, "party", "day", "MCU", frame([H(PT, 1.4, -1.6)], "MCU", yaw=14, dx=0.1), "push", 0.6,
     [A("vanessa", K(a, x=1.4, z=-1.6, expr="smug", facing=-1, look=-0.6, armR="rest", armL="hip"), K(w(21, "known"), expr="smile_closed", tilt=-4)),
      A("nora", K(a, **DI, expr="cold", facing=1, look=0.6, cross=True), main=False)], dress=PL, dof=11)
a, b = 2948, 3040
shot("s22a", a, b, PT, "party", "day", "MED", frame([H(PT, -0.2, -1.5), H(PT, 1.4, -2.15, "sit", 0.5)], "MED", yaw=-6), "truckR", 0.4,
     [A("vanessa", K(a, x=1.4, z=-1.6, expr="smug", facing=-1, look=-0.6, armR="rest", armL="rest"), K(a + 2, **SB, armR="hip", armL="rest", tilt=-6, expr="grin"), talk="SABRINA", blob=False),
      A("nora", K(a, **DI, expr="cold", facing=1, look=0.6, cross=True))], dress=PL, dof=7)
a, b = 3040, 3136
shot("s22b", a, b, PT, "party", "day", "CU", frame([H(PT, 1.4, -2.15, "sit", 0.5)], "CU", yaw=12, dx=0.1), "push", 0.7,
     [A("vanessa", K(a, **SB, expr="grin", facing=-1, look=-0.6, armR="hip", armL="rest", tilt=-6), K(w(22, "house"), armR="open", expr="smug"), K(w(22, "Everything"), expr="laugh", tilt=-3),
        talk="SABRINA", blob=False)], dress=PL, dof=13)
a, b = 3136, 3268
shot("s22c", a, b, PT, "party", "day", "CU", frame([H(PT, 1.4, -2.15, "sit", 0.5)], "CU", yaw=-4, dx=0.06), "push", 0.9,
     [A("vanessa", K(a, **SB, expr="smug", facing=-1, look=-0.6, armR="rest", armL="rest", tilt=-4), K(w(22, "lazy"), expr="cold", armR="point", tilt=4),
        K(w(22, "needed"), expr="smug", armR="rest", tilt=-5), talk="SABRINA", blob=False)], dress=PL, dof=13)
a, b = 3268, 3350
shot("s23a", a, b, PT, "party", "day", "CU", frame([H(PT, -0.2, -1.5)], "CU", yaw=-14, dx=-0.1), "creep", 1,
     [A("nora", K(a, **DI, expr="frozen", facing=1, look=0.6, cross=True), K(a + 14, expr="smug", tilt=-4), K(w(23, "raise"), expr="smile_closed", tilt=3))], dress=PL, dof=13)
a, b = 3350, 3430
shot("s23b", a, b, PT, "party", "day", "MCU", frame([H(PT, -0.2, -1.5)], "MCU", yaw=10, dx=-0.12), "push", 0.6,
     [A("nora", K(a, **DI, expr="smile_closed", facing=1, look=0.6, cross=True), K(w(23, "earn"), expr="smug", tilt=-5), K(w(23, "does"), expr="laugh", tilt=3)),
      A("vanessa", K(a, **SB, expr="smug", facing=-1, look=-0.6, armR="rest", armL="rest"), main=False, blob=False)], dress=PL, dof=10)
a, b = 3430, 3531
shot("s24a", a, b, PT, "party", "day", "WIDE", frame([H(PT, -0.2, -1.5), H(PT, 1.4, -2.15, "sit", 0.5)], "WIDE", yaw=6, H=3.3), "push", 0.7,
     [A("derek", K(a, x=4.4, z=-1.2, expr="stern", facing=-1, armR="rest", armL="rest"), K(a + 2, x=0.7, z=-1.3, walk=True), K(w(24, "texted"), look=0.6, facing=1)),
      A("vanessa", K(a, **SB, expr="smug", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(24, "burst"), expr="shock", tilt=4), blob=False),
      A("nora", K(a, **DI, expr="smile_closed", facing=1, look=0.6, cross=True), K(w(24, "texted"), expr="smug", tilt=-3))], dress=PL, dof=4)
a, b = 3531, 3640
shot("s24b", a, b, PT, "party", "day", "MED", frame([H(PT, 0.7, -1.3), H(PT, 1.4, -2.15, "sit", 0.5)], "MED", yaw=-8), "push", 0.6,
     [A("derek", K(a, x=0.7, z=-1.3, expr="stern", facing=1, look=0.6, armR="point", armL="rest"), K(w(24, "want"), expr="pained", armR="open", armL="open"), talk="VICTOR"),
      A("vanessa", K(a, **SB, expr="shock", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(24, "want") + 6, expr="frozen"), blob=False)], dress=PL, dof=7)
a, b = 3640, 3728
shot("s24c", a, b, PT, "party", "day", "CU", frame([H(PT, 0.7, -1.3)], "CU", yaw=-14, dx=-0.1), "push", 0.9,
     [A("derek", K(a, x=0.7, z=-1.3, expr="pained", facing=1, look=0.6, armR="open", armL="open", tilt=-4), K(w(24, "ruining"), expr="stern", armR="point", armL="rest"),
        K(w(24, "marriage"), expr="sad", tilt=6), talk="VICTOR")], dress=PL, dof=13)
a, b = 3728, 3764
shot("s25", a, b, PT, "party", "day", "CU", frame([H(PT, 1.4, -2.15, "sit", 0.5)], "CU", yaw=8, dx=0.08), "push", 1.2,
     [A("vanessa", K(a, **SB, expr="shock", facing=-1, look=-0.6, armR="chin", armL="rest", tilt=4), blob=False)], dress=PL, dof=13)
a, b = 3764, 3878
shot("s26", a, b, PT, "party", "day", "CU", frame([H(PT, -0.2, -1.5)], "CU", yaw=-10, dx=-0.08), "push", 0.6,
     [A("nora", K(a, **DI, expr="smile_closed", facing=1, look=0.6, cross=True, tilt=-3), K(w(26, "Really"), expr="smile", tilt=3), K(w(26, "helpful"), expr="smug"), talk="DIANE")],
     dress=PL, dof=13)
a, b = 3878, 4004
shot("s27a", a, b, PT, "party", "day", "WIDE", frame([H(PT, -0.4, -1.5), H(PT, 1.4, -2.15, "sit", 0.5)], "WIDE", yaw=-4, H=3.4, dx=0.05), "pull", 0.8,
     [A("nora", K(a, **DI, expr="laugh", facing=-1, armR="rest", armL="rest"), K(a + 4, x=-3.6, z=-1.1, walk=True), K(b - 2, hide=True)),
      A("derek", K(a, x=0.7, z=-1.3, expr="pained", facing=1, look=0.6, armR="open", armL="open")),
      A("vanessa", K(a, **SB, expr="cold", facing=-1, look=-0.6, armR="point", armL="rest"), blob=False)], dress=PL, dof=4)
a, b = 4004, 4124
shot("s27b", a, b, PT, "party", "day", "MED", frame([H(PT, 0.7, -1.3), H(PT, 1.4, -2.15, "sit", 0.5)], "MED", yaw=10), "truckL", 0.5,
     [A("derek", K(a, x=0.7, z=-1.3, expr="pained", facing=1, look=0.6, armR="open", armL="rest"), K(w(27, "paid"), expr="stern", armR="point")),
      A("vanessa", K(a, **SB, expr="cold", facing=-1, look=-0.6, armR="point", armL="rest"), K(w(27, "car"), expr="stern", tilt=-4), blob=False)], dress=PL, dof=7)

# =============== PAYOFF (the car) ===============
a, b = 4124, 4192
shot("s28a", a, b, CR, "car", "day", "MCU", drv_cam("MCU", yaw=100, dx=0.08), "push", 0.6,
     [A("priya", K(a, **DRV, expr="worried", facing=1, look=0.6, armR="rest", armL="rest"), K(w(28, "laughing"), expr="suspicious", tilt=5), talk="MAYA", blob=False)], dof=11)
a, b = 4192, 4292
shot("s28b", a, b, CR, "car", "day", "CU", pas_cam("CU"), "push", 0.7,
     [A("nora", K(a, **PAS, expr="laugh", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(28, "half", 1), expr="smug", tilt=-4), talk="DIANE", blob=False),
      A("priya", K(a, **DRV, expr="suspicious", facing=1, look=0.6, armR="rest", armL="rest"), main=False, blob=False)], dof=13)
a, b = 4292, 4395
shot("s28c", a, b, CR, "car", "day", "MCU", pas_cam("MCU", yaw=150, dx=-0.1), "creep", 1,
     [A("nora", K(a, **PAS, expr="smug", facing=-1, look=-0.6, armR="rest", armL="rest"), K(w(28, "spent"), expr="laugh", tilt=-3), K(w(28, "mine"), expr="confident", tilt=0),
        talk="DIANE", blob=False),
      A("priya", K(a, **DRV, expr="dazed", facing=1, look=0.6, armR="rest", armL="rest"), K(w(28, "mine"), expr="laugh"), main=False, blob=False)], dof=12)
a, b = 4395, 4500
shot("s29a", a, b, CR, "car", "day", "CU", pas_cam("CU", yaw=134, dx=-0.08), "push", 0.6,
     [A("nora", K(a, **PAS, expr="confident", facing=0, look=-0.2, armR="rest", armL="rest"), K(w(29, "gift"), expr="smug", tilt=-3), blob=False)], dof=13)
a, b = 4500, 4600
shot("s29b", a, b, CR, "car", "day", "MCU", drv_cam("MCU", yaw=104, dx=0.06), "creep", 1,
     [A("priya", K(a, **DRV, expr="grin", facing=1, look=0.6, armR="rest", armL="rest"), K(w(29, "sympathy"), expr="laugh", tilt=-4), blob=False)], dof=11)
a, b = 4600, 4704
shot("s29c", a, b, CR, "car", "day", "CU", pas_cam("CU", yaw=144, dx=-0.06), "push", 0.7,
     [A("nora", K(a, **PAS, expr="smug", facing=-1, look=-0.4, armR="rest", armL="rest"), K(w(29, "taking"), expr="confident", tilt=3), K(w(29, "some"), expr="smile", tilt=-2), blob=False)], dof=13)
a, b = 4704, 4862
shot("s30a", a, b, CR, "car", "golden", "MED", drv_cam("MED", yaw=100, dx=0.0), "truckR", 0.6,
     [A("priya", K(a, **DRV, expr="laugh", facing=0, look=-0.3, armR="rest", armL="rest"), K(w(30, "refused"), expr="smile_closed", tilt=3), blob=False)], dof=8)
a, b = 4862, 5039
shot("s30b", a, b, CR, "car", "golden", "MCU", pas_cam("MCU", yaw=138, dx=-0.06), "pull", 1.0,
     [A("nora", K(a, **PAS, expr="smile", facing=0, look=-0.2, armR="rest", armL="rest"), K(w(30, "send"), expr="warm", tilt=-3), K(w(30, "waiting"), expr="smile_closed", tilt=2), blob=False),
      A("priya", K(a, **DRV, expr="smile", facing=1, look=0.6, armR="rest", armL="rest"), main=False, blob=False)], dof=10)

kicks = [[w(2, "husband"), 0.006], [w(24, "burst"), 0.005]]
dips = [[489, 497, 505, "#fff3dc", 0.5], [1460, 1468, 1476, "#fff8ea", 0.5], [2294, 2302, 2312, "#fff8ea", 0.8],
        [2706, 2714, 2722, "#fff8ea", 0.5], [4116, 4124, 4132, "#fff8ea", 0.5], [ST.FR - 24, ST.FR - 1, ST.FR + 1, "#000000", 1.0]]
pick = ["s0a", "s1a", "s2", "s3a", "s7", "s9", "s11", "s14a", "s16", "s18a", "s21a", "s22b", "s24a", "s28b", "s29b"]
ST.write(kicks, dips, pick)
