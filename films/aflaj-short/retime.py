# manual shot-start overrides after align.py (keep every shot >= 2.0 s; Manus/ANIMATION_QUALITY floor)
import json
OVR = {'question': 4.66, 'mud': 14.5, 'wait': 18.7, 'slope': 27.0, 'shafts': 32.7, 'basket': 34.8, 'lantern': 63.5, 'today2': 74.2}
L = [l.split('|')[0] for l in open('shots_list.txt').read().strip().split('\n')]
T = json.load(open('times.json')); t = T['times']
for i, n in enumerate(L):
    if n in OVR: t[i] = OVR[n]
json.dump(T, open('times.json', 'w'))
tt = t + [T['dur']]
for i, n in enumerate(L): print(n, tt[i], round(tt[i + 1] - tt[i], 2))
assert all(tt[i + 1] - tt[i] >= 2.0 for i in range(len(L))), 'short shot'
