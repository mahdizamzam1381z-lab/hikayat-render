# manual shot-start overrides after align.py (keep every shot >= 2.0 s; Manus/ANIMATION_QUALITY floor)
import json
OVR = {'flyoff': 2.0, 'lost': 4.0, 'question': 6.0, 'scared': 12.0, 'straps': 19.82, 'decide': 24.78, 'mangala': 29.66, 'cuffok': 31.66, 'again': 63.18, 'ret': 65.2, 'chase': 72.8, 'flyback': 85.5}
L = [l.split('|')[0] for l in open('shots_list.txt').read().strip().split('\n')]
T = json.load(open('times.json')); t = T['times']
for i, n in enumerate(L):
    if n in OVR: t[i] = OVR[n]
json.dump(T, open('times.json', 'w'))
tt = t + [T['dur']]
for i, n in enumerate(L): print(n, tt[i], round(tt[i + 1] - tt[i], 2))
assert all(tt[i + 1] - tt[i] >= 1.999 for i in range(len(L))), 'short shot'
