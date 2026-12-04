"""Shared helpers for the ep02 story files (tools/ep02_storyN.py). Same presets as story2.py/story3.py (author.py), only
wrapped once so the three ep02 stories stay short. Voices/timelines: reddit/episodes/ep02/voice/storyN/."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from author import Words, envelope, frame, move, key, qa_framing, SET_X, HEAD  # noqa: F401

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Story:
    def __init__(self, n, frames):
        self.n, self.FR = n, frames
        self.V = os.path.join(ROOT, "..", "episodes", "ep02", "voice", f"story{n}")  # repo copy of reddit/episodes/ep02/voice
        self.W = Words(os.path.join(self.V, "timeline.json"))
        self.SHOTS, self.DOF = [], []

    def w(self, shot, word, n=0, lead=2):
        return self.W.at(shot, word, n, lead)

    def end(self, shot, word, n=0):
        return self.W.end(shot, word, n)

    def A(self, who, *keys, talk=None, main=True, blob=None):
        o = {"who": who, "keys": [dict(k) for k in keys], "main": main}
        if talk: o["talk"] = self.W.talk(talk)
        if blob is not None: o["blob"] = blob
        return o

    def shot(self, id_, a, b, set_, light, grade, size, k0, mv="creep", amt=1.0, actors=(), props=None, dress=None, crowd=False,
             dof=10, focus=None, lin=None):
        k1 = move(k0, mv, amt)
        lin = (mv == "creep") if lin is None else lin
        o = {"id": id_, "a": int(a), "b": int(b), "set": set_, "light": light, "grade": grade, "size": size,
             "cams": [key(a, k0), key(b, k1, lin=lin)], "actors": list(actors)}
        if props: o["props"] = props
        if dress: o["dress"] = dress
        if crowd: o["crowd"] = True
        self.SHOTS.append(o)
        fc = focus or k0["l"]
        self.DOF.append({"f": int(a), "c": dof, "at": fc}); self.DOF.append({"f": int(b) - 1, "c": dof, "at": fc})

    def write(self, kicks, dips, pick):
        S = self.SHOTS
        for i in range(len(S) - 1):
            assert S[i]["b"] == S[i + 1]["a"], (S[i]["id"], S[i]["b"], S[i + 1]["a"])
            assert S[i]["b"] > S[i]["a"], S[i]["id"]
        assert S[0]["a"] == 0 and S[-1]["b"] == self.FR
        env = envelope(os.path.join(self.V, "voice_paced.wav"), self.FR)
        name = f"ep02_story{self.n}"
        story = {"fps": 30, "frames": self.FR, "voice": f"voice_ep02_story{self.n}.wav", "legacyEnd": 0, "shots": S, "dof": self.DOF,
                 "dips": dips, "kicks": kicks, "phrases": self.W.phrases(), "env": env}
        out = os.path.join(ROOT, "story", name + ".json")
        json.dump(story, open(out, "w"), separators=(",", ":"))
        flags = qa_framing(story, os.path.join(ROOT, "story", name + "_framing.txt"))
        fr = {str((s["a"] + s["b"]) // 2): s["id"] for s in S if s["id"] in pick}
        json.dump({"frames": sorted(int(f) for f in fr), "labels": fr}, open(os.path.join(ROOT, "story", f"qa_frames_{name}.json"), "w"))
        lens = [s["b"] - s["a"] for s in S]
        print(name, "shots", len(S), "frames", self.FR, "flags", flags, "mean shot %.2f s" % (sum(lens) / len(lens) / 30),
              "min %d f max %d f" % (min(lens), max(lens)), "bytes", os.path.getsize(out))
        return story


def K(f, **kw):
    kw["f"] = int(f); return kw


def H(set_, x, z, mode="stand", y=0.0, s=1.0):
    return (SET_X[set_] + x, y + HEAD[mode] * s, z)


def phone_insert(set_, pos, screen, fov=30, dist=0.32, rot=(-6, 0, 3)):
    """ECU on a hand-held phone at local pos (screen faces +z): camera k + prop list"""
    X = SET_X[set_]
    k = {"p": [X + pos[0], pos[1] + 0.02, pos[2] + dist], "l": [X + pos[0], pos[1], pos[2]], "fov": fov}
    return k, [{"kind": "phone", "pos": list(pos), "rot": list(rot), "screen": screen}], [X + pos[0], pos[1], pos[2]]
