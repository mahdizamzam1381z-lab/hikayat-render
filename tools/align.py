#!/usr/bin/env python3
"""Align script lines (speaker + text) to Whisper word timestamps -> voice/aligned_lines.json
[{"spk":..., "text":..., "start":s, "end":e, "words":[[w, s, e], ...]}]"""
import json, re, difflib, sys
ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
W = []
for seg in json.load(open(f'{ROOT}/voice/whisper_words.json'))['result']['segments']:
    for w in seg.get('words', []): W.append((w['word'].strip(), w['start'], w['end']))
def norm(t):
    t = re.sub(r'[\u064B-\u0652\u0640]', '', t); t = re.sub(r'[إأآا]', 'ا', t); t = t.replace('ة', 'ه').replace('ى', 'ي')
    return re.sub(r'[^\w]', '', t)
lines = []
for ln in open(f'{ROOT}/src/ep03-saa-khamsa/script/script-ar.txt', encoding='utf-8'):
    m = re.match(r'^\[(\d+):(\d+)\]\s*([^:\[\]]{2,30}):\s*(.+)$', ln.strip())
    if m: lines.append({'spk': m.group(3).strip(), 'text': m.group(4).strip()})
S = []  # script tokens -> (line idx, word idx)
for li, L in enumerate(lines):
    for wi, w in enumerate(L['text'].split()): S.append((li, wi, norm(w)))
a = [s[2] for s in S]; b = [norm(w[0]) for w in W]
sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
tim = [None] * len(S)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == 'equal':
        for k in range(i2 - i1): tim[i1 + k] = (W[j1 + k][1], W[j1 + k][2])
    elif tag == 'replace' and j2 > j1:
        for k in range(i2 - i1):
            j = j1 + int(k * (j2 - j1) / (i2 - i1)); tim[i1 + k] = (W[j][1], W[min(j2 - 1, j)][2])
# interpolate gaps
known = [i for i, t in enumerate(tim) if t]
for i in range(len(tim)):
    if tim[i] is None:
        p = max([k for k in known if k < i], default=None); n = min([k for k in known if k > i], default=None)
        if p is not None and n is not None: x = tim[p][1] + (tim[n][0] - tim[p][1]) * (i - p) / (n - p); tim[i] = (x, x + 0.2)
        elif p is not None: tim[i] = (tim[p][1], tim[p][1] + 0.2)
        else: tim[i] = (0, 0.2)
out = []
for li, L in enumerate(lines):
    ws = [(L['text'].split()[s[1]], *tim[k]) for k, s in enumerate(S) if s[0] == li]
    out.append({'spk': L['spk'], 'text': L['text'], 'start': ws[0][1], 'end': ws[-1][2], 'words': ws})
json.dump(out, open(f'{ROOT}/voice/aligned_lines.json', 'w'), ensure_ascii=False)
print('lines', len(out), 'matched words', sum(1 for t in sm.get_opcodes() if t[0] == 'equal'), 'ratio %.2f' % sm.ratio())
