# caravan-long: automatic 2.0 s floor after align.py (Manus/ANIMATION_QUALITY floor). A short shot borrows time from the
# neighbour with spare time (next shot starts later, or this one starts earlier). Chapter-start shots never move.
import json
L = [l.split('|')[0] for l in open('shots_list.txt').read().strip().split('\n')]
T = json.load(open('times.json')); t = T['times']; MIN = 2.02
FIX = {'hook', 'ch2open', 'ch3open', 'ch4open', 'ch5open', 'ch6open'}
for it in range(4):
    for i in range(len(L)):
        tt = t + [T['dur']]; d = tt[i + 1] - tt[i]
        if d >= MIN: continue
        need = MIN - d
        if i + 1 < len(L) and L[i + 1] not in FIX and tt[i + 2] - tt[i + 1] - need >= MIN: t[i + 1] = round(t[i + 1] + need, 2)
        elif i > 0 and L[i] not in FIX and tt[i] - tt[i - 1] - need >= MIN: t[i] = round(t[i] - need, 2)
json.dump(T, open('times.json', 'w'))
tt = t + [T['dur']]
for i, n in enumerate(L): print(n, tt[i], round(tt[i + 1] - tt[i], 2))
assert all(tt[i + 1] - tt[i] >= 1.999 for i in range(len(L))), 'short shot'
