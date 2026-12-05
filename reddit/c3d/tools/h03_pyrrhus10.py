"""Short h03_pyrrhus10: first 10 s of "The King Who Won So Hard He Lost Everything" (true history, Pyrrhus of Epirus, 280-279 BC).
Squire pace: 9 shots, ~1.1 s each, camera always moving, whip-pans, white flash into the coast. Voice: Gemini TTS Orus, 199 wpm.
Sets: field (battlefield at dusk, history pack) + coast (beach, Greek ships, war elephant). Cast: pyrrhus, hoplites h0..h11, Romans r0..r5.
Run from reddit/c3d: python3 tools/h03_pyrrhus10.py"""
from short_lib import Short, K, H, frame

S = Short("h03_pyrrhus10", 300)
A, shot = S.A, S.shot
F, C = "field", "coast"
PY = dict(x=0.0, z=-1.5)
HOP = [(-1.3, -2.3), (1.35, -2.5), (-2.4, -3.3), (2.5, -3.5), (-0.6, -3.8), (0.9, -4.3), (-3.5, -4.7), (3.6, -4.9), (-1.8, -5.6), (2.0, -5.9)]
SMOKE = {"smoke": True}


def hops(a, n, expr="grin", arm="cheer", tired=False, facing=0):
    out = []
    for i in range(n):
        x, z = HOP[i]
        k = dict(x=x, z=z, expr=("tired" if i % 2 else "hurt") if tired else expr, facing=facing or (1 if x < 0 else -1), armL="rest",
                 armR="rest" if tired else (arm if i % 3 != 2 else "raise"), tilt=(6 if tired else 0) * (1 if i % 2 else -1))
        out.append(A("h%d" % i, K(a, **k), main=False))
    return out


# 1 "You've just beaten the Romans" - low WIDE, Pyrrhus raises his sword, the phalanx cheers, smoke drifting; push in
a, b = 0, 32
shot("v1", a, b, F, "dusk", "golden", "WIDE", frame([H(F, 0, -1.5)], "WIDE", yaw=4, lift=-0.25), "push", 1.6,
     [A("pyrrhus", K(a, **PY, expr="grin", facing=0, armR="raise", holdR="sword", armL="rest"), K(12, expr="laugh", tilt=-3))] + hops(a, 10),
     dress=dict(SMOKE, ranks=0.9), dof=4)
# 2 "twice," - Roman legionaries running off across the field, truck with them; whip out right
a, b = 32, 58
R0 = [(-2.2, -1.9), (-1.2, -2.5), (-2.9, -2.9), (-0.6, -3.3)]
shot("v2", a, b, F, "dusk", "golden", "MW", frame([H(F, -0.2, -2.6)], "MW", yaw=-10), "truckR", 1.6,
     [A("r%d" % i, K(a, x=x, z=z, expr="panic", facing=1, armL="rest", armR="raise" if i % 2 else "rest"), K(a + 1, x=x + 3.0, z=z - 0.4, walk=True)) for i, (x, z) in enumerate(R0)],
     dress=SMOKE, dof=6, whip_out=1)
# 3 "and you're terrified." - whip in: MCU Pyrrhus, the grin drops to shock on "terrified"; push
a, b = 58, 76
shot("v3", a, b, F, "dusk", "golden", "MCU", frame([H(F, PY["x"], PY["z"])], "MCU", yaw=10), "push", 1.0,
     [A("pyrrhus", K(a, **PY, expr="grin", facing=0, armR="rest", armL="rest"), K(S.w(0, "terrified"), expr="shock", tilt=4))],
     dress=SMOKE, dof=12, whip_in=1)
# 4 (beat) - punch-in ECU: the fear sinks in, slow creep, smoke behind
a, b = 76, 96
shot("v4", a, b, F, "dusk", "golden", "CU", frame([H(F, PY["x"], PY["z"])], "CU", yaw=-6), "push", 1.4,
     [A("pyrrhus", K(a, **PY, expr="worried", facing=0, look=-0.3, armR="rest", armL="rest", tilt=5), K(86, look=0.3))],
     dress=SMOKE, dof=15)
# 5 "Because if you win one more battle like" - over his shoulder: what's left of his men, exhausted, leaning on spears; arc
a, b = 96, 141
shot("v5", a, b, F, "dusk", "golden", "MED", frame([H(F, 0.2, -3.2)], "MED", yaw=170, dx=-0.05), "arc", 1.2,
     hops(a, 6, tired=True, facing=1) + [A("pyrrhus", K(a, x=0.0, z=-1.2, expr="worried", facing=0, armR="rest", armL="rest"), main=False)],
     dress=SMOKE, dof=6)
# 6 "this, you'll have no" - high WIDE over the field: shields and broken spears everywhere, thin far ranks; push, whip out left
a, b = 141, 171
shot("v6", a, b, F, "dusk", "golden", "WIDE", frame([H(F, 0.0, -7.0)], "WIDE", yaw=-12, lift=2.6), "push", 1.2,
     [], dress=dict(SMOKE, ranks=0.35), dof=0, whip_out=-1)
# 7 "army left." - whip in: Pyrrhus alone in the smoke, every soldier gone; slow pull out
a, b = 171, 200
shot("v7", a, b, F, "dusk", "golden", "WIDE", frame([H(F, 0.0, -1.5)], "WIDE", yaw=-8), "pull", 1.6,
     [A("pyrrhus", K(a, **PY, expr="crushed", facing=0, look=0.2, armR="rest", holdR="sword", armL="rest", tilt=6))], dress=SMOKE, dof=3, whip_in=-1)
# 8 "It's 280 BC." - white flash to the Italian coast: ships at sea, hoplites coming up the beach; rise
a, b = 200, 240
shot("v8", a, b, C, "seaday", "day", "WIDE", frame([H(C, 0.6, -4.0)], "WIDE", yaw=-14, lift=0.4), "rise", 1.4,
     [A("h%d" % i, K(a, x=x, z=z, expr="stern", facing=-1, armL="rest", armR="rest"), K(a + 1, x=x - 1.4, z=z + 1.6, walk=True), main=False)
      for i, (x, z) in enumerate([(1.6, -5.2), (2.6, -5.8), (0.8, -6.2), (3.4, -6.6)])],
     dress={"eleph": [{"x": 3.6, "z": -7.4, "s": 0.95, "m": True}]}, dof=2)
# 9 (elephants) - low angle: a war elephant lumbers off the gangplank toward us and trumpets; push
a, b = 240, 300
shot("v9", a, b, C, "seaday", "day", "WIDE", frame([H(C, 0.0, -4.6, s=1.3)], "WIDE", yaw=12, lift=-0.4), "push", 0.6,
     [A("h4", K(a, x=-1.5, z=-3.6, expr="stern", facing=1, armL="rest", armR="rest"), main=False)],
     dress={"eleph": [{"x": 1.5, "z": -5.6, "x1": 0.6, "z1": -4.7, "f0": 240, "f1": 300, "s": 1.0, "m": True, "tr": 252}]}, dof=3)

S.write(kicks=[[0, 0.012], [262, 0.015]], dips=[[194, 200, 208, "#fff8ea", 0.95]], whips=[[58, 1], [171, -1]])
