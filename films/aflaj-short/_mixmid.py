names = [l.split('|')[0] for l in open(f'{HERE}/shots_list.txt').read().strip().split('\n')]
# ---- ambience: irregular spacing only (nothing periodic → nothing that reads as music) ----
R = np.random.RandomState(7)
def scatter(n, a, b, fn, gain, lo=1.2, hi=3.4):
    k = a + R.uniform(.2, lo)
    while k < b - .2: put(amb, fn(), k, gain * R.uniform(.6, 1.0), R.uniform(-.6, .6)); k += R.uniform(lo, hi)
def chirp(v=1.):  # single cricket chirp, random pitch/length
    d = R.uniform(.08, .2); tt = t_(d); f = R.uniform(3800, 4800); return np.sin(2 * np.pi * f * tt) * np.sin(np.pi * tt / d) ** 2 * (np.sin(2 * np.pi * R.uniform(45, 70) * tt) > 0) * .15 * v
def windI(d, v=1.):  # gusty wind with random (non-periodic) envelope
    tt = t_(d); k = np.cumsum(R.randn(len(tt))) ; k = (k - k.min()) / (k.max() - k.min() + 1e-9); x = bp(noise(d), 250, 1300) * (.4 + .6 * uniform(k)); return fade(norm(x, .5 * v), .3, .3)
from scipy.ndimage import uniform_filter1d as _uf
def uniform(k): return _uf(k, int(.4 * SR))
day = {'hook', 'palms', 'question', 'mountain', 'dig1', 'dig23', 'mud', 'far', 'wellA', 'loop'}
sect = {'mother', 'tunnel', 'slope', 'shafts', 'siphon', 'siphon2'}
tun = {'choke', 'basket', 'roof', 'props'}
farmD = {'arrive', 'quarrel', 'sundial', 'today', 'today2', 'y2006'}
night = {'stars', 'lantern', 'tower'}
for n in names:
    a, b = ST[n], END[n]; d = b - a
    if n in day: put(amb, windI(d, 1.), a, .7); scatter(n, a, b, lambda: bird(.35), .18, 1.8, 4.0)
    elif n in sect: put(amb, windI(d, .6), a, .45)
    elif n in tun: put(amb, fade(lp(brown(d), 260) * .2, .1, .1), a, .6); scatter(n, a, b, lambda: drip(.5), .2, .7, 2.6)
    elif n in farmD: put(amb, windI(d, .6), a, .45); put(amb, gush(d, .35), a, .25); scatter(n, a, b, lambda: bird(.4), .2, 1.2, 3.2)
    elif n in night: put(amb, windI(d, .4), a, .35); scatter(n, a, b, lambda: chirp(1.), .25, .35, 1.9)
    elif n == 'wait': scatter(n, a, a + 1.0, lambda: chirp(1.), .25, .3, 1.2); put(amb, windI(d, .5), a, .4)
    elif n == 'raiders': put(amb, windI(d, .7), a, .5); scatter(n, a, b, lambda: chirp(1.), .2, .5, 1.7)
    elif n == 'wadi': put(amb, rainS(d, 1.), a, .6); put(amb, windI(d, 1.2), a, .7)
# transitions (whoosh only on whip/wipe)
TRN = {'mountain': 'whip', 'wadi': 'wipe', 'arrive': 'whip', 'stars': 'wipe', 'today': 'wipe'}
for n, k in TRN.items(): put(sfx, whoosh(.45, .5 if k == 'whip' else .4), ST[n] - (.14 if k == 'whip' else .22), .3)
def sandpour(d, v=1.): tt = t_(d); return fade(norm(bp(noise(d), 1500, 7000) * (.6 + .4 * R.rand(len(tt)) ** 4), .4 * v), .05, .3)
def cough(v=1.): d = .28; tt = t_(d); return norm(bp(noise(d), 300, 2200) * env_exp(d, .07) * (1 + .4 * np.sin(2 * np.pi * 9 * tt)), .5 * v)
def clang(v=1.): return coin(v, 1300 + R.rand() * 300)
def shout(v=1.): d = .7; tt = t_(d); f = 220 + 60 * np.sin(np.pi * tt / d); ph = np.cumsum(f) / SR; x = sum(np.sin(2 * np.pi * k * ph) / k for k in range(1, 8)); return fade(norm(bp(x, 300, 2500) * np.sin(np.pi * tt / d) ** .5, .35 * v), .05, .15)
# ---- shot events (local times match scenes.js) ----
ev(sfx, creak(.7), 'hook', .05, .35, .2); ev(sfx, creak(.6), 'hook', .55, .3, .2); ev(sfx, sandpour(1.0, 1.), 'hook', .95, .5, .1); ev(sfx, thud(.5), 'hook', 1.55, .3)
ev(sfx, creak(.5), 'loop', -1.0 + END['loop'] - ST['loop'], .3, .2) ; steps('loop', .1, 1.1, .4, -.2, .34)
ev(sfx, crack(.7), 'palms', .2, .35, .2); ev(sfx, thud(.6), 'palms', 1.05, .3, .1); steps('palms', .45, 1.3, .4, 0, .31)
steps('question', .45, 1.0, .35, 0, .3)
steps('mountain', .1, 1.2, .35, -.3, .33)
for k in (.2, .8, 1.4): ev(sfx, thud(.9), 'dig1', k, .4); ev(sfx, chisel(.6), 'dig1', k + .01, .25)
ev(sfx, thud(.6), 'dig23', .8, .3, -.4); steps('dig23', .55, 1.35, .4, 0, .3); ev(sfx, thud(.8), 'dig23', 1.75, .35)
ev(sfx, squelch(.8), 'mud', .35, .35); ev(sfx, drip(.8), 'mud', 1.25, .35)
ev(sfx, gush(1.4, .5), 'mother', .4, .25); ev(sfx, pop(.6), 'mother', 1.3, .25)
ev(sfx, bird(.6), 'wait', 1.2, .25, .4); ev(sfx, creak(.7), 'wait', 1.5, .3); ev(sfx, splash_s(.8) if 'splash_s' in dir() else squelch(.8), 'wait', 2.1, .3); ev(sfx, ding(.7), 'wait', 2.2, .25)
steps('far', .1, 1.7, .45, 0, .37); [ev(sfx, drip(.6), 'far', k, .25, .3) for k in (.7, 1.05, 1.6, 1.85, 2.4)]; ev(sfx, thud(.8), 'far', 2.58, .35)
[ev(sfx, chisel(.5), 'tunnel', k, .2) for k in (.15, .5, .7, 1.1, 1.35, 1.8, 1.95)]
ev(sfx, gush(2.2, .6), 'slope', .25, .3)
ev(sfx, cough(.8), 'choke', 1.2, .35); ev(sfx, cough(.7), 'choke', 1.5, .3); steps('choke', .1, 1.0, .3, 0, .45)
[ev(sfx, thud(.7), 'shafts', k, .3) for k in (.25, .85, 1.45)]
ev(sfx, creak(.6), 'basket', 1.05, .3); ev(sfx, creak(.5), 'basket', 1.45, .25); ev(sfx, wind(1.0, .6), 'basket', 1.8, .25)
ev(sfx, rainS(1.0, .4), 'roof', .3, .2); ev(sfx, thud(1.), 'roof', 1.22, .45); ev(sfx, crack(.5), 'roof', 1.24, .25)
ev(sfx, thud(.8), 'props', .5, .35); ev(sfx, stone(.8), 'props', 1.6, .35); steps('props', .05, .45, .4, 0, .2)
ev(sfx, boom(.7), 'wadi', .15, .35); ev(sfx, rush(1.6, 1.), 'wadi', 1.1, .45); ev(sfx, crack(.9), 'wadi', 1.9, .4); steps('wadi', 1.25, 2.6, .4, -.3, .26)
ev(sfx, gush(2.4, .6), 'siphon', 1.0, .3); ev(sfx, rush(3.0, .4), 'siphon', .0, .2)
ev(sfx, gush(1.4, .8), 'siphon2', 1.2, .35); ev(sfx, ding(.7), 'siphon2', 2.1, .25); steps('siphon2', .05, 1.3, .35, .2, .27)
ev(sfx, gush(2.4, .9), 'arrive', .1, .35); steps('arrive', .1, 1.9, .4, 0, .27); ev(sfx, squelch(.7), 'arrive', 2.2, .3, .4)
ev(sfx, clang(.9), 'quarrel', 1.55, .35); ev(sfx, clang(.6), 'quarrel', 1.68, .25); steps('quarrel', .1, 1.0, .4, -.3, .27)
ev(sfx, ding(.5), 'sundial', 1.6, .2); steps('sundial', .85, 2.1, .4, 0, .32); ev(sfx, creak(.7), 'sundial', 2.35, .3); ev(sfx, gush(1.0, .6), 'sundial', 2.5, .3)
ev(sfx, shimmer(.6), 'stars', .8, .25); steps('stars', .1, 1.2, .35, 0, .33)
ev(sfx, thud(.4), 'lantern', .3, .25); ev(sfx, creak(.7), 'lantern', .95, .3); ev(sfx, gush(1.0, .5), 'lantern', 1.1, .3)
steps('raiders', .1, 1.1, .25, .4, .38); ev(sfx, whoosh(.3, .4), 'raiders', 1.95, .25)
ev(sfx, jet(.8, .5), 'tower', .3, .3); ev(sfx, shout(.8), 'tower', 1.0, .3); steps('tower', 1.55, END['tower'] - ST['tower'] - .1, .35, .4, .24)
steps('today', .1, END['today'] - ST['today'] - .2, .3, 0, .34); steps('today2', .1, END['today2'] - ST['today2'] - .2, .3, 0, .34)
[ev(sfx, squelch(.5), 'today2', k, .2, .4) for k in (.4, 1.1, 1.7)]
steps('y2006', .1, 1.2, .35, .3, .3); ev(sfx, click(.9), 'y2006', 1.45, .3)
steps('wellA', .1, 1.1, .4, 0, .3); ev(sfx, clink(.6), 'wellA', 1.25, .25)
