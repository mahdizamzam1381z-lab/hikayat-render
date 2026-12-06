"""Channel branding stills (owner 2026-12-05): s01 avatar close-up of the MASCOT (frame 15), s02 banner wide: mascot walking right on the
sunset road toward the '100 subscribers' goal (sign added in post, frame 60). Render as stills with comp Cake3D at scale 2.
Run from reddit/c3d: python3 tools/brand.py"""
import json, os
from short_lib import Short, K, H, frame, ROOT
S = Short("h04_lawrence", 90); S.key = "brand"
A, shot = S.A, S.shot
LN, FRD = "london_street", "french_road"
shot("s01", 0, 30, LN, "london", "ww1", "CU", frame([(H(LN, 0.0, -1.0)[0], 1.55, -1.0)], "CU", yaw=0), "static", 1.0,
     [A("mascot", K(0, x=0.0, z=-1.0, expr="grin", facing=0, look=0.0, armL="rest", armR="rest"))], dof=8)
shot("s02", 30, 90, FRD, "sunset", "golden", "WIDE", frame([H(FRD, -0.6, -2.1)], "WIDE", yaw=0), "static", 1.0,
     [A("mascot", K(30, x=-1.6, z=-2.1, expr="confident", facing=1, look=0.2, armL="rest", armR="rest"), K(90, x=0.4, z=-2.1, walk=True))], dof=3)
S.write(voice="voice_h04_lawrence.wav")
p = os.path.join(ROOT, "story", "brand.json"); st = json.load(open(p))
st["phrases"] = []; st["env"] = [0] * len(st["env"]); st["vertical"] = False
json.dump(st, open(p, "w"), separators=(",", ":"))
json.dump({"frames": [15, 60], "scale": 2}, open(os.path.join(ROOT, "story", "qa_frames_brand.json"), "w"))
print("ok", [s["id"] for s in st["shots"]])
