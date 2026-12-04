"""Short s00_test: 10 s vertical engine test (Short3D 1080x1920) -> story/s00_test.json. Run: python3 tools/s00_test.py (from reddit/c3d).
Fiction test lines (invented people). Cast (fixed library): Mark = derek (husband, narrator), Nora = nora (wife), her sister = priya.
Sets (reuse only): kitchen (day), car (day), driveway (night, car: false). Voice: reddit/episodes/shorts/s00_test/voice/."""
from short_lib import Short, K, H, frame

S = Short("s00_test", 300)
w, A, shot = S.w, S.A, S.shot
KC, CR, DR = "kitchen", "car", "driveway"
MK = dict(x=1.25, z=-1.6)                 # Mark by the kitchen counter
NR0, NR1 = dict(x=-0.1, z=-1.55), dict(x=-0.9, z=-1.75)
CS = dict(x=0.0, y=0.44, z=0.05, mode="sit")  # driver's seat
DX = -8.6                                  # farmhouse front door (local x)
EL = dict(x=DX - 0.35, z=-1.22)            # Mark in the doorway
MA = dict(x=DX + 0.6, z=-0.72)             # sister on the porch step
NOCAR = {"car": False}

# HOOK: first frame already in action (push-in on Mark), voice from frame 0
a, b = 0, 38
shot("h1", a, b, KC, "party", "day", "CU", frame([H(KC, MK["x"], MK["z"])], "CU", yaw=-12, dx=-0.04), "push", 0.9,
     [A("derek", K(a, **MK, expr="cold", facing=-1, look=-0.6, armR="hold", holdR="mug", armL="rest"), K(w(0, "said"), tilt=4, expr="suspicious"))], dof=13)
a, b = 38, 90
shot("h2", a, b, KC, "party", "day", "MED", frame([H(KC, NR0["x"], NR0["z"])], "MED", yaw=10, dx=0.02), "truckL", 0.5,
     [A("nora", K(a, **NR0, expr="smile", facing=-1, armR="carry", holdR="suitcase", armL="wave"), K(a + 6, x=-0.5, z=-1.7, walk=True),
        K(w(0, "sister's"), expr="smile_closed", look=0.6, tilt=-4))], dof=8)
a, b = 90, 150
shot("p1", a, b, CR, "car", "day", "CU", frame([H(CR, 0.0, 0.05, "sit", 0.44)], "CU", yaw=100, dx=-0.02), "push", 0.7,
     [A("nora", K(a, **CS, expr="warm", facing=0, look=0.0, armR="phoneEar", armL="rest", holdR="phone"), K(w(1, "Sunday"), expr="smile", tilt=-4),
        K(w(1, "promise"), expr="smug", tilt=3), talk="NORA", blob=False)], dof=12)
a, b = 150, 200
shot("k1", a, b, DR, "yard", "night", "WIDE", frame([H(DR, DX, -1.0)], "WIDE", yaw=-8), "push", 0.6,
     [A("priya", K(a, x=DX + 1.5, z=-0.5, expr="worried", facing=-1, armR="rest", armL="rest"), K(a + 4, **MA, walk=True),
        K(w(2, "knocked") - 4, armR="raise", tilt=4), K(w(2, "door"), armR="rest"))], dress=NOCAR, dof=3)
a, b = 200, 238
shot("k2", a, b, DR, "yard", "night", "CU", frame([H(DR, EL["x"], EL["z"])], "CU", yaw=-14, dx=0.0), "snap", 0.5,
     [A("derek", K(a, **EL, expr="neutral", facing=1, look=0.6, armR="rest", armL="rest"), K(w(2, "asking"), expr="frozen", tilt=5))], dress=NOCAR, dof=13)
a, b = 238, 300
shot("k3", a, b, DR, "yard", "night", "CU", frame([H(DR, MA["x"], MA["z"])], "CU", yaw=14, dx=0.0), "push", 0.9,
     [A("priya", K(a, **MA, expr="worried", facing=-1, look=-0.6, armR="rest", armL="rest", tilt=4), K(w(2, "where"), expr="nervous", tilt=6),
        K(272, expr="sad", tilt=3))], dress=NOCAR, dof=13)

S.write(kicks=[[w(2, "knocked") + 2, 3]])
