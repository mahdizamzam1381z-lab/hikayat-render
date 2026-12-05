"""Short s01_style: 10 s SILENT style test at Squire Explains pace (measured 2026-12-04: ~1.2-1.5 s per shot, camera always moving,
whip-pan / white-flash transitions, punch-ins). Fiction, invented people. No voice, no captions. Run: python3 tools/s01_style.py (from reddit/c3d).
Cast: Mark = derek, Nora = nora, her sister = priya. Sets reused: kitchen (day), car (day), driveway (night, car: false)."""
import json, os
from short_lib import Short, K, H, frame, ROOT

S = Short("s01_style", 300)
A, shot = S.A, S.shot
KC, CR, DR = "kitchen", "car", "driveway"
MK = dict(x=1.25, z=-1.6)
NR0 = dict(x=-0.1, z=-1.55)
CS = dict(x=0.0, y=0.44, z=0.05, mode="sit")
DX = -8.6
EL = dict(x=DX - 0.35, z=-1.22)
MA = dict(x=DX + 0.6, z=-0.72)
NOCAR = {"car": False}

# 1 hook: Mark already staring at his phone, fast push-in, whips out right
a, b = 0, 36
shot("m1", a, b, KC, "party", "day", "CU", frame([H(KC, MK["x"], MK["z"])], "CU", yaw=-12, dx=-0.04), "push", 1.2,
     [A("derek", K(a, **MK, expr="suspicious", facing=-1, look=-0.4, armR="phoneLook", holdR="phone", armL="rest"), K(20, tilt=5, expr="cold"))], dof=13, whip_out=1)
# 2 Nora leaves with a suitcase (arrives on the whip), trucking with her
a, b = 36, 74
shot("n1", a, b, KC, "party", "day", "MED", frame([H(KC, NR0["x"], NR0["z"])], "MED", yaw=10, dx=0.02), "truckL", 0.8,
     [A("nora", K(a, **NR0, expr="smile", facing=-1, armR="carry", holdR="suitcase", armL="wave"), K(a + 4, x=-0.6, z=-1.7, walk=True),
        K(60, expr="smile_closed", tilt=-4))], dof=8, whip_in=1)
# 3 hard cut: Nora in the car on the phone, push
a, b = 74, 110
shot("c1", a, b, CR, "car", "day", "MCU", frame([H(CR, 0.0, 0.05, "sit", 0.44)], "MCU", yaw=100, dx=-0.02), "push", 0.9,
     [A("nora", K(a, **CS, expr="warm", facing=0, armR="phoneEar", holdR="phone", armL="rest"), K(92, expr="smile", tilt=-4))], dof=12)
# 4 punch-in: smug ECU, creep, whips out left
a, b = 110, 140
shot("c2", a, b, CR, "car", "day", "CU", frame([H(CR, 0.0, 0.05, "sit", 0.44)], "CU", yaw=96, dx=-0.02), "push", 1.0,
     [A("nora", K(a, **CS, expr="smug", facing=0, armR="phoneEar", holdR="phone", armL="rest", tilt=3))], dof=14, whip_out=-1)
# 5 night: the sister walks up to the farmhouse door (arrives on the whip), push
a, b = 140, 182
shot("d1", a, b, DR, "yard", "night", "WIDE", frame([H(DR, DX, -1.0)], "WIDE", yaw=-8), "push", 0.9,
     [A("priya", K(a, x=DX + 1.6, z=-0.5, expr="worried", facing=-1, armR="rest", armL="rest"), K(a + 3, **MA, walk=True),
        K(170, armR="raise", tilt=4), K(178, armR="rest"))], dress=NOCAR, dof=3, whip_in=-1)
# 6 Mark opens the door: snap zoom
a, b = 182, 214
shot("d2", a, b, DR, "yard", "night", "CU", frame([H(DR, EL["x"], EL["z"])], "CU", yaw=-14), "snap", 0.6,
     [A("derek", K(a, **EL, expr="neutral", facing=1, look=0.6, armR="rest", armL="rest"), K(196, expr="frozen", tilt=5))], dress=NOCAR, dof=13)
# 7 white flash -> the sister, arc
a, b = 214, 254
shot("d3", a, b, DR, "yard", "night", "CU", frame([H(DR, MA["x"], MA["z"])], "CU", yaw=14), "arc", 1.2,
     [A("priya", K(a, **MA, expr="nervous", facing=-1, look=-0.6, armR="rest", armL="rest", tilt=4), K(236, expr="sad", tilt=6))], dress=NOCAR, dof=13)
# 8 punch-in on Mark: shock, hard push to the end
a, b = 254, 300
shot("d4", a, b, DR, "yard", "night", "CU", frame([H(DR, EL["x"], EL["z"])], "CU", yaw=-10), "push", 2.2,
     [A("derek", K(a, **EL, expr="shock", facing=1, look=0.6, armR="rest", armL="rest", tilt=6), K(276, expr="crushed", tilt=3))], dress=NOCAR, dof=15)

st = S.write(kicks=[[183, 3]], dips=[[208, 214, 222, "#fff8ea", 0.95]], whips=[[36, 1], [140, -1]])
st["env"] = [0.0] * S.FR  # silent: no lip sync
json.dump(st, open(os.path.join(ROOT, "story", "s01_style.json"), "w"), separators=(",", ":"))
