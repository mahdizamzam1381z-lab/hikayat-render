"""Cover candidates for h04_lawrence (owner 2026-12-06): rival-style Shorts cover = big expressive character in the lower 2/3,
headline added in post (PIL) in the top third. No captions. 4 one-frame-ish shots, stills at frames 7, 22, 37, 52 (scale 1 = 1080x1920).
Run from reddit/c3d: python3 tools/cover_h04.py"""
import json, os
from short_lib import Short, K, H, frame, ROOT
S = Short("h04_lawrence", 60); S.key = "cover_h04"
A, shot = S.A, S.shot
TN, TD, RM = "trench_night", "trench_day", "room"
DS = 0.92
def D(a, **k):
    k.setdefault("scale", DS); return K(a, **k)
def tommies(a, xs, z=-2.6, expr="stern"):
    return [A("t%d" % i, K(a, x=x, z=z, expr=expr, facing=1 if x < 0 else -1, look=0.5 if x < 0 else -0.5, armL="rest", armR="rest"), main=False) for i, x in enumerate(xs)]
# c1: trench by day, Dorothy (soldier) nervous side-glance between two big Tommies -> "they can't find out" energy
shot("c1", 0, 15, TD, "trenchDay", "ww1", "MCU", frame([H(TD, 0.0, -1.7, s=DS)], "MCU", yaw=-12, frac=0.55), "static", 1.0,
     [A("dsol", D(0, x=0.0, z=-1.7, expr="nervous", facing=0, look=-0.6, armL="rest", armR="rest"))] + tommies(0, [-0.75, 0.75], z=-2.3),
     dress={"day": True}, dof=10)
# c2: same, sly confident smirk straight to camera
shot("c2", 15, 30, TD, "trenchDay", "ww1", "MCU", frame([H(TD, 0.0, -1.7, s=DS)], "MCU", yaw=10, frac=0.55), "static", 1.0,
     [A("dsol", D(15, x=0.0, z=-1.7, expr="smug", facing=0, look=0.0, armL="rest", armR="rest"))] + tommies(15, [-0.75, 0.75], z=-2.3),
     dress={"day": True}, dof=10)
# c3: lodging mirror reveal, khaki uniform, hands on hips, smug
shot("c3", 30, 45, RM, "lodging", "day", "MCU", frame([H(RM, -0.5, -1.7, s=DS)], "MCU", yaw=-8, frac=0.55), "static", 1.0,
     [A("dkhaki", D(30, x=-0.5, z=-1.7, expr="smug", facing=0, armL="hip", armR="hip"))], dof=8)
# c4: night trench, nervous, cold light (matches the video's first frame)
shot("c4", 45, 60, TN, "trenchNight", "cold", "MCU", frame([H(TN, 0.1, -2.85, y=0.45, s=DS)], "MCU", yaw=-10, frac=0.55), "static", 1.0,
     [A("dsol", D(45, x=0.1, z=-2.85, y=0.45, expr="worried", facing=0, look=0.5, armL="rest", armR="rest"))] + tommies(45, [-0.85, 1.05], z=-3.2),
     dof=10)
S.write(voice="voice_h04_lawrence.wav")
p = os.path.join(ROOT, "story", "cover_h04.json"); st = json.load(open(p))
st["phrases"] = []; st["env"] = [0] * len(st["env"])
for k in ("loopcap", "loop_caption", "caps"):
    st.pop(k, None)
json.dump(st, open(p, "w"), separators=(",", ":"))
json.dump({"frames": [7, 22, 37, 52], "scale": 1}, open(os.path.join(ROOT, "story", "qa_frames_cover_h04.json"), "w"))
print("ok", [s["id"] for s in st["shots"]], sorted(st.keys()))
