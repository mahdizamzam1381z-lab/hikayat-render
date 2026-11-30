# QA sample times: 3 per shot (start+0.35 s, middle, end-0.3 s) → mids.txt   usage (in a film folder): python ../../scripts/mids.py
import json
T = json.load(open('times.json')); t = T['times'] + [T['dur']]; out = []
for i in range(len(T['times'])):
    a, b = t[i], t[i + 1]; out += [a + .35, (a + b) / 2, b - .3]
open('mids.txt', 'w').write(' '.join('%.2f' % x for x in out)); print(len(out), 'sample times')
