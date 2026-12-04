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
             dof=10, focus=None, lin=None):
        k1 = move(k0, mv, amt)
        lin = (mv == "creep") if lin is None else lin
        o = {"id": id_, "a": int(a), "b": int(b), "set": set_, "light": light, "grade": grade, "size": author.vsize(size),
             "cams": [key(a, k0), key(b, k1, lin=lin)], "actors": list(actors)}
        if props: o["props"] = props
        if dress: o["dress"] = dress
        if crowd: o["crowd"] = True
        self.SHOTS.append(o)
        fc = focus or k0["l"]
        self.DOF.append({"f": int(a), "c": dof, "at": fc}); self.DOF.append({"f": int(b) - 1, "c": dof, "at": fc})

    def write(self, kicks=(), dips=()):
        S = self.SHOTS
        for i in range(len(S) - 1):
            assert S[i]["b"] == S[i + 1]["a"], (S[i]["id"], S[i]["b"], S[i + 1]["a"])
            assert S[i]["b"] > S[i]["a"], S[i]["id"]
        assert S[0]["a"] == 0 and S[-1]["b"] == self.FR
        wav = os.path.join(self.V, "voice_paced.wav")
        env = envelope(wav, self.FR)
        story = {"fps": 30, "frames": self.FR, "voice": "voice.wav", "legacyEnd": 0, "vertical": True, "shots": S,
                 "dof": self.DOF, "dips": list(dips), "kicks": list(kicks), "phrases": self.W.phrases(), "env": env}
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
