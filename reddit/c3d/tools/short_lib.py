"""Shared helpers for vertical Shorts (Short3D, 1080x1920): tools/<short>.py -> story/<short>.json.
Same presets as ep02_lib.py, but vertical() is switched on, the voice lives in reddit/episodes/shorts/<key>/voice/
(timeline.json + voice_paced.wav) and the JSON names public/voice_<key>.wav. Framing QA uses the Shorts safe zone."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import author
from author import Words, envelope, frame, move, key, qa_framing, SET_X, HEAD  # noqa: F401

author.vertical(True)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Short:
    def __init__(self, key_, frames):
        self.key, self.FR = key_, frames
        self.V = os.path.join(ROOT, "..", "episodes", "shorts", key_, "voice")
        self.W = Words(os.path.join(self.V, "timeline.json"))
        self.SHOTS, self.DOF = [], []

    def w(self, shot, word, n=0, lead=2):
        return self.W.at(shot, word, n, lead)

    def A(self, who, *keys, talk=None, main=True, blob=None):
        o = {"who": who, "keys": [dict(k) for k in keys], "main": main}
        if talk: o["talk"] = self.W.talk(talk)
        if blob is not None: o["blob"] = blob
        return o

    def shot(self, id_, a, b, set_, light, grade, size, k0, mv="creep", amt=1.0, actors=(), props=None, dress=None, crowd=False,
             dof=10, focus=None, lin=None, whip_in=0, whip_out=0, roll=(0, 0)):
        """whip_in / whip_out = +1 (swing right) / -1 (swing left): camera yaws ~30 deg in the 4 frames next to the cut;
        pair whip_out on shot i with whip_in (same sign) on shot i+1 and pass the cut frame to write(whips=...)."""
        k1 = move(k0, mv, amt)
        lin = (mv == "creep") if lin is None else lin
        o = {"id": id_, "a": int(a), "b": int(b), "set": set_, "light": light, "grade": grade, "size": author.vsize(size),
             "cams": cams_whip(a, b, k0, k1, lin, whip_in, whip_out, roll=roll), "actors": list(actors)}
        if props: o["props"] = props
        if dress: o["dress"] = dress
        if crowd: o["crowd"] = True
        self.SHOTS.append(o)
        fc = focus or k0["l"]
        self.DOF.append({"f": int(a), "c": dof, "at": fc}); self.DOF.append({"f": int(b) - 1, "c": dof, "at": fc})

    def write(self, kicks=(), dips=(), whips=(), voice="voice.wav", zooms=()):
        S = self.SHOTS
        for i in range(len(S) - 1):
            assert S[i]["b"] == S[i + 1]["a"], (S[i]["id"], S[i]["b"], S[i + 1]["a"])
            assert S[i]["b"] > S[i]["a"], S[i]["id"]
        assert S[0]["a"] == 0 and S[-1]["b"] == self.FR
        wav = os.path.join(self.V, "voice_paced.wav")
        env = envelope(wav, self.FR)
        story = {"fps": 30, "frames": self.FR, "voice": voice, "legacyEnd": 0, "vertical": True, "shots": S,
                 "dof": self.DOF, "dips": list(dips), "kicks": list(kicks), "phrases": self.W.phrases(), "env": env, "whips": [list(x) for x in whips]}
        if zooms: story["zooms"] = [list(x) for x in zooms]
        out = os.path.join(ROOT, "story", self.key + ".json")
        json.dump(story, open(out, "w"), separators=(",", ":"))
        flags = qa_framing(story, os.path.join(ROOT, "story", self.key + "_framing.txt"))
        fr = {str((s["a"] + s["b"]) // 2): s["id"] for s in S}
        json.dump({"frames": sorted(int(f) for f in fr), "labels": fr}, open(os.path.join(ROOT, "story", f"qa_frames_{self.key}.json"), "w"))
        lens = [s["b"] - s["a"] for s in S]
        print(self.key, "shots", len(S), "frames", self.FR, "flags", flags, "mean shot %.2f s" % (sum(lens) / len(lens) / 30),
              "min %d f max %d f" % (min(lens), max(lens)), "bytes", os.path.getsize(out))
        return story


def K(f, **kw):
    kw["f"] = int(f); return kw


def H(set_, x, z, mode="stand", y=0.0, s=1.0):
    return (SET_X[set_] + x, y + HEAD[mode] * s, z)


def _yaw(k, deg):
    """camera k with its look point swung `deg` degrees around the camera (whip-pan)"""
    import math
    p, l = k["p"], k["l"]; dx, dz = l[0] - p[0], l[2] - p[2]; a = math.radians(-deg)
    return {"p": p, "l": [round(p[0] + dx * math.cos(a) - dz * math.sin(a), 4), l[1], round(p[2] + dx * math.sin(a) + dz * math.cos(a), 4)], "fov": k["fov"]}


def _mix(k0, k1, t):
    return {"p": [round(a + (b - a) * t, 4) for a, b in zip(k0["p"], k1["p"])], "l": [round(a + (b - a) * t, 4) for a, b in zip(k0["l"], k1["l"])],
            "fov": round(k0["fov"] + (k1["fov"] - k0["fov"]) * t, 2)}


def cams_whip(a, b, k0, k1, lin, wi, wo, n=4, deg=30, roll=(0, 0)):
    """camera keys for a shot; whip_in starts swung back by -deg*wi and lands on k0 after n frames, whip_out swings +deg*wo in the last n frames"""
    ks = []
    if wi:
        ks.append(key(a, _yaw(k0, -deg * wi), lin=True)); ks.append(key(a + n, _mix(k0, k1, n / (b - a))))
    else:
        ks.append(key(a, k0))
    if wo:
        e = _mix(k0, k1, (b - 1 - n - a) / (b - a)); ks.append(key(b - 1 - n, e, lin=True)); ks.append(key(b - 1, _yaw(e, deg * wo)))
    else:
        ks.append(key(b, k1, lin=lin))
    if roll != (0, 0):  # dutch angle: roll eases from roll[0] at the first key to roll[1] at the last
        for k in ks:
            t = (k["f"] - a) / max(1, b - a); r = roll[0] + (roll[1] - roll[0]) * t
            if r: k["roll"] = round(r, 2)
    return ks
