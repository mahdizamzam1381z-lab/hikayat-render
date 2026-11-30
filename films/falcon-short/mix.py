import sys, json, os, subprocess, re, numpy as np, soundfile as sf, soxr
sys.path.insert(0, os.environ.get('ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'engine')))  # kit: engine/ holds core/audio/sfx.py
from core.audio.sfx import SR, add, limit, thump, pop, click, clack, ding, whoosh, rumble, creak, step, hp, lp, bp, noise, brown, env_exp, norm, t_
# falcon-short (Arab falconry): VOICE + light SFX only (NO music). Event times are shot-local and match scenes.js / world.js / shots.js.
HERE = os.environ.get('HERE', os.path.dirname(os.path.abspath(__file__)))
TJ = json.load(open(f'{HERE}/times.json'))
DUR = TJ['dur']; N = int(round(DUR * SR)); VO = .2
names = [l.split('|')[0] for l in open(f'{HERE}/shots_list.txt').read().strip().split('\n')]
assert len(names) == len(TJ['times'])
ST = {n: (TJ['times'][i] + VO if i else 0) for i, n in enumerate(names)}
END = {n: (ST[names[i + 1]] if i + 1 < len(names) else DUR) for i, n in enumerate(names)}
np.random.seed(23)
sfx = np.zeros((N, 2)); amb = np.zeros((N, 2))
def put(dst, x, at, gain=1., pan=0.):
    if 0 <= at < DUR: add(dst, np.asarray(x, np.float32), at, gain, pan)
def ev(dst, x, n, lt, gain=1., pan=0.):   # event at shot-local time, dropped if after the cut
    if ST[n] + lt < END[n] - .05: put(dst, x, ST[n] + lt, gain, pan)
def fade(x, a=.05, r=.15):
    n = len(x); e = np.ones(n); ia, ir = min(n, int(a * SR)), min(n, int(r * SR)); e[:ia] = np.linspace(0, 1, ia); e[n - ir:] = np.linspace(1, 0, ir); return x * e
# ---- sound makers ----
def breeze(d, v=1.):  # soft green-valley breeze
    tt = t_(d); ph = np.random.rand() * 6; am = .6 + .4 * np.sin(2 * np.pi * tt / 5.3 + ph) * np.sin(2 * np.pi * tt / 3.7 + ph * 2)
    x = bp(noise(d), 200, 1600) * am + lp(brown(d), 220) * .35; return fade(norm(x, .5 * v), .03, .03)
def bird(v=1.):  # short two-note chirp
    d = .16; tt = t_(d); f0 = 2800 + np.random.rand() * 1400; fr = f0 * (1 + .35 * np.sin(2 * np.pi * 18 * tt))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * tt / d) ** 2 * .35 * v
def murmur(d, v=1.):  # crowd murmur: band-limited voices with syllable-rate AM
    tt = t_(d); x = np.zeros(len(tt))
    for j in range(10):
        f = 3 + np.random.rand() * 3; am = np.clip(np.sin(2 * np.pi * f * tt + np.random.rand() * 6), 0, 1) ** 2
        lo = 250 + np.random.rand() * 300; x += bp(noise(d), lo, lo * 3.2) * am * (.6 + .4 * np.random.rand())
    return fade(norm(lp(x, 2200), .5 * v), .25, .25)
def swell(d, v0, v1): return murmur(d, 1.) * np.linspace(v0, v1, int(round(d * SR)))
def stone(v=1.):  # border stone set down: low knock + grit
    d = .5; n = int(round(d * SR)); th = np.zeros(n); tk = thump(1., 75)[:n]; th[:len(tk)] = tk
    x = lp(noise(d), 500) * env_exp(d, .05) * 1.2 + th + bp(noise(d), 1500, 6000) * env_exp(d, .025) * .35; return norm(x, .8 * v)
def coin(v=1., f=None):  # metal coin clink
    d = .25; tt = t_(d); f = f or 3200 + np.random.rand() * 1500
    x = sum(a * np.sin(2 * np.pi * f * m * tt) * env_exp(d, tau) for m, a, tau in [(1, 1, .06), (1.51, .6, .04), (2.73, .3, .02)])
    return norm(x + hp(noise(d), 5000) * env_exp(d, .003) * .5) * .5 * v
def flap(d=.7, v=1.):  # cloth flag unfurling / flapping
    tt = t_(d); am = np.clip(np.sin(2 * np.pi * 9 * tt), 0, 1) ** 3 * (.4 + .6 * np.exp(-tt / (d * .6)))
    return fade(norm(bp(noise(d), 400, 4000) * am, .5 * v), .02, .1)
def scratch(d, v=1.):  # pen drawing on a map
    tt = t_(d); am = .5 + .5 * np.abs(np.sin(2 * np.pi * 4.5 * tt)); return fade(norm(bp(noise(d), 2500, 7000) * am, .25 * v), .05, .1)
def shimmer(v=1.):  # zinc ore sparkle
    d = .8; tt = t_(d); x = sum(np.sin(2 * np.pi * f * tt) * env_exp(d, .25) * np.clip((tt - k) * 40, 0, 1) for k, f in [(0, 2093), (.07, 2637), (.14, 3136), (.21, 4186)])
    return norm(x) * .3 * v
def boom(v=1.):  # distant artillery
    d = 1.4; n = int(round(d * SR)); x = lp(noise(d), 160) * env_exp(d, .35) * 1.5; tk = thump(1., 45)[:n]; x[:len(tk)] += tk; return norm(x, .8 * v)
def buzz(v=1.): d = .32; tt = t_(d); x = (np.sign(np.sin(2 * np.pi * 150 * tt)) * .5 + np.sin(2 * np.pi * 110 * tt)) * np.where((tt < .14) | (tt > .17), 1, 0) * env_exp(d, .25); return lp(x, 1800) * .45 * v
def punch(v=1.): return norm(thump(1., 55)[:int(.35 * SR)], .7 * v)
def steps(n, a, b, v=.5, pan=0., dt=.32):
    for k in np.arange(a, b, dt): ev(sfx, step(v), n, k, .45, pan)

def clap(v=1.):  # one hand clap
    d = .12; x = bp(noise(d), 900, 5000) * env_exp(d, .018); return norm(x, .6 * v)
def boing(v=1.):  # cartoon bump: falling pitch
    d = .45; tt = t_(d); f = 420 * np.exp(-tt * 2.2) * (1 + .08 * np.sin(2 * np.pi * 14 * tt)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .18) * .45 * v
def flutter(d, v=1.):  # moth wings
    tt = t_(d); am = np.clip(np.sin(2 * np.pi * 28 * tt), 0, 1) ** 2; return fade(norm(bp(noise(d), 300, 2500) * am, .3 * v), .05, .1)
def roll(d, v=1.):  # cart wheels rolling on rails
    tt = t_(d); am = .7 + .3 * np.abs(np.sin(2 * np.pi * 5 * tt)); x = lp(brown(d), 300) * am + bp(noise(d), 1500, 4000) * .08 * np.clip(np.sin(2 * np.pi * 5 * tt), 0, 1) ** 8
    return fade(norm(x, .6 * v), .05, .2)
def knock(v=1.): d = .15; return norm(lp(noise(d), 900) * env_exp(d, .02) + thump(1., 140)[:int(d * SR)] * .6, .5 * v)
def march(n, a, b, v=.35, pan=0.):
    for k in np.arange(a, b, .26): ev(sfx, step(v), n, k, .3, pan)


def wind(d, v=1.): tt = t_(d); am = .5 + .5 * np.sin(2 * np.pi * tt / 2.3); return fade(norm(bp(noise(d), 300, 1400) * am, .5 * v), .2, .2)
def rush(d, v=1.): tt = t_(d); return fade(norm(bp(noise(d), 400, 3000) * (tt / d + .3), .6 * v), .1, .2)
def wingflap(v=1.): d = .3; tt = t_(d); return norm(bp(noise(d), 200, 1800) * np.sin(np.pi * tt / d) ** 2, .5 * v)
def zap(v=1.): d = .4; tt = t_(d); return norm(np.sign(np.sin(2 * np.pi * (800 + 1200 * tt) * tt)) * bp(noise(d), 2000, 8000) * env_exp(d, .12), .4 * v)
def chisel(v=1.): d = .12; x = bp(noise(d), 2500, 8000) * env_exp(d, .015); return norm(x, .5 * v)
def drip(v=1.): d = .15; tt = t_(d); f = 900 + 1200 * tt / d; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .04) * .35 * v
def tick(v=1.): d = .05; return norm(hp(noise(d), 3000) * env_exp(d, .006), .35 * v)
def crickets(d, v=1.): tt = t_(d); am = (np.sin(2 * np.pi * 30 * tt) > .3) * (np.sin(2 * np.pi * .9 * tt) > 0); return fade(np.sin(2 * np.pi * 4300 * tt) * am * .15 * v, .2, .2)
def waves(d, v=1.): tt = t_(d); am = .5 + .5 * np.sin(2 * np.pi * tt / 3.1); return fade(norm(lp(noise(d), 900) * am, .5 * v), .3, .3)
def crack(v=1.): d = .3; n = int(d * SR); x = bp(noise(d), 600, 5000) * env_exp(d, .03); tk = thump(1., 160)[:n]; x[:len(tk)] += tk * .5; return norm(x, .7 * v)
def jet(d, v=1.): tt = t_(d); return fade(norm(bp(noise(d), 300, 2500) * (.4 + .6 * np.sin(np.pi * tt / d)), .5 * v), .3, .3)
def clap(v=1.): d = .12; return norm(bp(noise(d), 900, 5000) * env_exp(d, .018), .6 * v)

def squelch(v=1.): d = .25; tt = t_(d); return norm(lp(noise(d), 600) * np.sin(np.pi * tt / d) ** 2 * (1 + .5 * np.sin(2 * np.pi * 30 * tt)), .5 * v)
def thud(v=1.): d = .2; n = int(d * SR); x = lp(noise(d), 500) * env_exp(d, .03); tk = thump(1., 120)[:n]; x[:len(tk)] += tk * .7; return norm(x, .6 * v)
def rainS(d, v=1.): tt = t_(d); return fade(norm(hp(noise(d), 1500) * (.7 + .3 * np.sin(2 * np.pi * tt / 1.7)), .45 * v), .3, .3)
def gush(d, v=1.): tt = t_(d); return fade(norm(bp(noise(d), 200, 2500) * (.7 + .3 * np.abs(np.sin(2 * np.pi * 2.3 * tt))), .6 * v), .1, .3)
def hooves(n, a, b, v=.5):
    for k in np.arange(a, b, .17): ev(sfx, knock(v * (.8 + .2 * np.random.rand())), n, k, .25, .3)
def cym(v=1.):  # brass cymbal crash
    d = 1.2; tt = t_(d); x = sum(np.sin(2 * np.pi * f * tt + np.random.rand() * 6) for f in [3150, 4230, 5370, 6620, 7810]) * .15 + hp(noise(d), 4000) * .8
    return norm(x * env_exp(d, .35), .55 * v)
def drumH(v=1.): d = .5; n = int(d * SR); x = np.zeros(n); tk = thump(1., 95)[:n]; x[:len(tk)] += tk; x += lp(noise(d), 700) * env_exp(d, .05) * .4; return norm(x, .8 * v)
def clink(v=1.): return coin(v, 1900 + np.random.rand() * 500)
def trumpet(v=1.):  # cartoon elephant trumpet
    d = .7; tt = t_(d); f = 420 + 260 * np.sin(np.pi * tt / d) + 15 * np.sin(2 * np.pi * 7 * tt); ph = np.cumsum(f) / SR
    x = sum(np.sin(2 * np.pi * k * ph) / k for k in range(1, 7)); return fade(norm(lp(x, 3500) * np.sin(np.pi * tt / d) ** .5, .45 * v), .03, .1)
def whistle(v=1.): d = .6; tt = t_(d); f = 1800 + 900 * np.sin(np.pi * tt / d * 2); return fade(np.sin(2 * np.pi * np.cumsum(f) / SR) * .3 * v, .03, .1)
def snoreS(d, v=1.): tt = t_(d); am = np.clip(np.sin(2 * np.pi * .9 * tt), 0, 1) ** 2; return fade(norm(lp(brown(d), 250) * am, .5 * v), .1, .1)
def rollS(d, v=1.): tt = t_(d); return fade(norm(bp(noise(d), 300, 1500) * (.6 + .4 * np.sin(2 * np.pi * 13 * tt)), .35 * v), .05, .1)
def click(v=1.): d = .06; return norm(hp(noise(d), 2500) * env_exp(d, .008), .45 * v)
def shiver(d, v=1.): tt = t_(d); return fade(norm(bp(noise(d), 2000, 6000) * (np.sin(2 * np.pi * 25 * tt) > 0), .2 * v), .05, .1)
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
def sandpour(d, v=1.): tt = t_(d); return fade(norm(bp(noise(d), 1500, 7000) * (.6 + .4 * R.rand(len(tt)) ** 4), .4 * v), .05, .3)
# ---- falconry sound makers ----
def screech(v=1.):  # falcon cry: harsh descending "kee-ah", FM + noise, random pitch
    d = R.uniform(.35, .5); tt = t_(d); f0 = R.uniform(2300, 2900); f = f0 * (1.05 - .35 * tt / d) * (1 + .03 * np.sin(2 * np.pi * 55 * tt)); ph = np.cumsum(f) / SR
    x = np.sin(2 * np.pi * ph) + .5 * np.sin(4 * np.pi * ph + .4) + .25 * np.sin(6 * np.pi * ph) + bp(noise(d), 1800, 6000) * .5
    return fade(norm(x * np.sin(np.pi * np.clip(tt / d, 0, 1)) ** .6, .4 * v), .01, .08)
def bellT(v=1.):  # tiny leg bell: a few irregular metallic ticks, one pitch
    d = .35; tt = t_(d); f = R.uniform(5200, 6400); x = np.zeros(len(tt))
    for k in np.cumsum(R.uniform(.02, .09, 3)):
        e = np.clip(tt - k, 0, None); x += np.sin(2 * np.pi * f * e) * np.exp(-e / .03) * (e > 0) * R.uniform(.5, 1)
    return norm(x, .22 * v)
def rouse(v=1.):  # feather shake "brrr"
    d = .45; tt = t_(d); am = (np.sin(2 * np.pi * 24 * tt) > 0) * np.sin(np.pi * tt / d); return fade(norm(bp(noise(d), 500, 5000) * am, .35 * v), .02, .08)
def flaps(d, v=1., rate=7.):  # wing beats with jittered spacing (not periodic)
    n = int(round(d * SR)); x = np.zeros(n); k = 0.
    while k < d - .1: w = wingflap(v * R.uniform(.7, 1.)); i = int(k * SR); m = min(len(w), n - i); x[i:i + m] += w[:m]; k += (1 / rate) * R.uniform(.75, 1.3)
    return x
def hiss(v=1.): d = .7; tt = t_(d); return fade(norm(hp(noise(d), 2500) * np.sin(np.pi * tt / d), .3 * v), .05, .15)
def crackle(d, v=1.):
    n = int(round(d * SR)); x = np.zeros(n); k = R.uniform(0, .1)
    while k < d - .05: c = tick(R.uniform(.4, 1.)); i = int(k * SR); m = min(len(c), n - i); x[i:i + m] += c[:m]; k += R.uniform(.04, .35)
    return x + lp(brown(d), 300) * .15
def swish(v=1.): return whoosh(.3, .35 * v)
def rustle(d, v=1.): tt = t_(d); return fade(norm(bp(noise(d), 1200, 6000) * (.5 + .5 * R.rand(len(tt)) ** 3), .2 * v), .05, .1)
def tear(v=1.): return squelch(.6 * v)
camp = {'hook', 'lost', 'grab', 'scared', 'hood', 'bate', 'straps', 'clip', 'decide', 'talons', 'mangala', 'cuffok', 'afraid', 'feed', 'bond', 'loop'}
dun = {'flyoff', 'question', 'creance', 'call', 'farther', 'lure', 'sky', 'swing', 'stoop', 'again', 'ret', 'free', 'partner', 'chase', 'flyback'}
fest = {'today', 'ages', 'y2010', 'countries'}
for n in names:
    a, b = ST[n], END[n]; d = b - a
    if n in camp: put(amb, windI(d, .8), a, .3); scatter(n, a, b, lambda: bird(.25), .12, 2.5, 5.0)
    elif n in dun: put(amb, windI(d, 1.2), a, .42); put(amb, sandpour(d, .25), a, .08)
    elif n in fest: put(amb, windI(d, .6), a, .45); put(amb, murmur(d, .6), a, .3); scatter(n, a, b, lambda: bellT(.6), .25, .6, 2.0)
    elif n == 'days': put(amb, windI(d, .6), a, .45); put(amb, crackle(1.5, .8), a + .7, .5); scatter(n, a + .8, a + 2.0, lambda: chirp(1.), .25, .3, 1.0)
TRN = {'question': 'whip', 'days': 'wipe', 'straps': 'wipe', 'creance': 'whip', 'partner': 'wipe', 'chase': 'whip', 'today': 'wipe', 'flyback': 'wipe'}
for n, k in TRN.items(): put(sfx, whoosh(.45, .5 if k == 'whip' else .4), ST[n] - (.14 if k == 'whip' else .22), .3)
# ---- shot events (local times match scenes.js) ----
D = lambda n: END[n] - ST[n]
ev(sfx, bellT(), 'hook', .15, .3, .2); ev(sfx, flaps(.7, 1., 9), 'hook', .5, .5, .1); ev(sfx, screech(1.), 'hook', .6, .45, .2); ev(sfx, screech(1.), 'hook', 1.05, .5); ev(sfx, whoosh(.5, .7), 'hook', 1.2, .55)
steps('flyoff', .0, 1.35, .5, 0, .22); ev(sfx, flaps(1.0, .8, 8), 'flyoff', .0, .35, .3); ev(sfx, screech(.6), 'flyoff', 1.2, .25, .5)
ev(sfx, flutter(.8, .6), 'lost', .2, .2); ev(sfx, thud(.8), 'lost', 1.6, .35); ev(sfx, sandpour(.5, .8), 'lost', 1.62, .3)
ev(sfx, screech(.5), 'question', .8, .2, -.3); ev(sfx, screech(.4), 'question', 1.9, .15, .3)
ev(sfx, flaps(D('grab') - .1, 1., 9), 'grab', .0, .5); [ev(sfx, screech(1.), 'grab', k, .45, .2) for k in (.2, .95, 1.75, 2.3)]
ev(sfx, flap(.9, .8), 'scared', .3, .35, -.4); ev(sfx, flutter(.7, .9), 'scared', .8, .35, .3); ev(sfx, sandpour(.6, .9), 'scared', 1.4, .35, -.2)
ev(sfx, rustle(.6), 'hood', .4, .35); ev(sfx, creak(.4), 'hood', 1.1, .2); ev(sfx, rouse(1.), 'hood', 1.55, .4); ev(sfx, flaps(.3, .6, 9), 'hood', .45, .25)
ev(sfx, flutter(1.6, .8), 'bate', .4, .3, .3); ev(sfx, flaps(.4, .9, 10), 'bate', .9, .4); ev(sfx, flaps(.4, .9, 10), 'bate', 1.6, .4); ev(sfx, bellT(), 'bate', .95, .3)
ev(sfx, creak(.4), 'straps', .3, .25); ev(sfx, creak(.4), 'straps', 1.2, .25); ev(sfx, rustle(.5, .6), 'straps', .4, .2)
ev(sfx, click(.8), 'clip', .8, .35); ev(sfx, creak(.4), 'clip', .95, .2); ev(sfx, rustle(.4), 'clip', 1.8, .3)
ev(sfx, flutter(1.2, .7), 'decide', .0, .25, .3); ev(sfx, flaps(1.0, 1., 10), 'decide', .3, .5); ev(sfx, screech(.8), 'decide', .65, .35); ev(sfx, thud(.6), 'decide', .7, .3); ev(sfx, bellT(), 'decide', .9, .3); ev(sfx, bellT(), 'decide', 1.4, .25)
ev(sfx, creak(.5), 'talons', .5, .3); ev(sfx, rustle(.6, .5), 'talons', 1.2, .2)
ev(sfx, rustle(1.0, .8), 'mangala', .1, .35); ev(sfx, creak(.4), 'mangala', 1.4, .2)
ev(sfx, flaps(.5, .7, 9), 'cuffok', .1, .35); ev(sfx, thud(.4), 'cuffok', .6, .25); ev(sfx, bellT(), 'cuffok', .65, .3)
ev(sfx, hiss(1.), 'afraid', .55, .35); ev(sfx, flaps(.3, .6, 9), 'afraid', .55, .3)
steps('days', .0, D('days') - .1, .35, 0, .36)
ev(sfx, tear(), 'feed', .55, .3); ev(sfx, tear(.8), 'feed', 1.0, .3); ev(sfx, pop(.5), 'feed', 1.55, .25); ev(sfx, bellT(.7), 'feed', .6, .2)
ev(sfx, rouse(.9), 'bond', .45, .35); ev(sfx, rustle(1.4, .4), 'bond', 1.1, .2)
ev(sfx, rustle(.8, .5), 'creance', .3, .25); ev(sfx, creak(.5), 'creance', 1.2, .25); steps('creance', 1.8, D('creance') - .1, .35, 0, .3)
ev(sfx, whistle(.8), 'call', .55, .3); ev(sfx, flaps(.5, .9, 9), 'call', 1.0, .4); ev(sfx, thud(.4), 'call', 1.5, .25); ev(sfx, bellT(), 'call', 1.55, .3)
ev(sfx, swish(1.), 'farther', .3, .35, .4); ev(sfx, thud(.4), 'farther', .7, .2, .3); ev(sfx, flaps(2.0, .6, 7), 'farther', .9, .25, -.2); ev(sfx, thud(.4), 'farther', 2.9, .2, .3)
ev(sfx, bellT(), 'lure', .2, .3); ev(sfx, tear(.7), 'lure', .9, .25); ev(sfx, pop(.4), 'lure', 1.4, .2)
ev(sfx, bird(.5), 'sky', .3, .2, -.4); ev(sfx, bird(.4), 'sky', 1.1, .15, .4); ev(sfx, screech(.4), 'sky', 1.7, .15)
for k in np.cumsum(R.uniform(.38, .55, 8)): ev(sfx, swish(R.uniform(.6, 1.)), 'swing', .3 + k, .3, R.uniform(-.3, .3))
ev(sfx, rush(.8, .8), 'stoop', .0, .4); ev(sfx, whoosh(.4, .7), 'stoop', .85, .45); ev(sfx, flaps(.6, .9, 9), 'stoop', 1.0, .35)
ev(sfx, whoosh(.4, .6), 'again', .3, .4, -.3); ev(sfx, whoosh(.4, .6), 'again', .9, .4, .3); ev(sfx, thud(.6), 'again', 1.4, .35); ev(sfx, sandpour(.5, .7), 'again', 1.42, .25)
for k in (1.7, 1.86, 2.0): ev(sfx, clap(.8), 'again', k, .3)
ev(sfx, swish(.7), 'ret', .25, .25); ev(sfx, swish(.6), 'ret', .7, .25); ev(sfx, flaps(.6, .9, 9), 'ret', 1.2, .4); ev(sfx, thud(.5), 'ret', 1.72, .3); ev(sfx, bellT(), 'ret', 1.78, .3); ev(sfx, tear(.6), 'ret', 2.2, .2)
ev(sfx, click(.7), 'free', .3, .3); ev(sfx, flaps(1.3, .9, 8), 'free', .8, .4)
ev(sfx, rustle(.4), 'partner', 1.0, .3); ev(sfx, flaps(.5, .9, 9), 'partner', 1.55, .4); ev(sfx, bellT(), 'partner', 1.6, .3)
steps('chase', .0, .5, .3, .2, .1); ev(sfx, flaps(1.5, .8, 9), 'chase', .0, .35); ev(sfx, whoosh(.4, .5), 'chase', 1.3, .3); ev(sfx, swish(.6), 'chase', 1.7, .25); ev(sfx, thud(.4), 'chase', 2.3, .25); ev(sfx, bellT(), 'chase', 2.35, .25)
ev(sfx, rouse(.7), 'today', 1.2, .3)
ev(sfx, flaps(.5, .7, 9), 'ages', 1.0, .35); ev(sfx, thud(.3), 'ages', 1.5, .2)
ev(sfx, click(.9), 'y2010', 1.45, .3); ev(sfx, flaps(.6, .5, 8), 'y2010', .5, .25)
for i in range(3): ev(sfx, flaps(.8, .7, 9), 'countries', .9 + i * .2, .3, -.4 + i * .4)
ev(sfx, screech(.5), 'flyback', .3, .2); [ev(sfx, swish(.7), 'flyback', k, .25) for k in (.7, 1.05)]; ev(sfx, rush(.7, .8), 'flyback', 1.3, .4)
L0 = D('loop'); ev(sfx, rush(1.0, .7), 'loop', .0, .35); ev(sfx, thud(.5), 'loop', L0 - 2.0, .3); ev(sfx, flaps(.5, .8, 9), 'loop', L0 - 2.1, .35); ev(sfx, bellT(), 'loop', L0 - 1.95, .3); ev(sfx, tear(.6), 'loop', L0 - 1.3, .2); ev(sfx, rouse(.6), 'loop', L0 - .8, .25)


# ---- voice + mix: ambience side-chained ≈ −18 dB under the voice, SFX −4 dB under the voice ----
v, sr = sf.read(f'{HERE}/voice_cut.wav', always_2d=True); v = v.mean(1)
if sr != SR: v = soxr.resample(v, sr, SR)
# cut the voice 0.15 s after the narration end, 30 ms fade
ve = int((TJ['end'] - VO + .15) * SR); fz = int(.03 * SR); v[ve - fz:ve] *= np.linspace(1, 0, fz); v[ve:] = 0
vo = np.zeros(N); vs = int(VO * SR); n = min(len(v), N - vs); vo[vs:vs + n] = v[:n]
from scipy.ndimage import uniform_filter1d, maximum_filter1d
rms = np.sqrt(uniform_filter1d(vo ** 2, int(.05 * SR)) + 1e-12)
act = (20 * np.log10(rms / (rms.max() + 1e-12)) > -32).astype(float)
act = maximum_filter1d(act, int(.35 * SR))                 # hold through short gaps between words
def smooth(g, att, rel, sr):                               # one-pole attack/release on a gain curve
    out = np.empty_like(g); y = g[0]; aa = np.exp(-1 / (att * sr)); ar = np.exp(-1 / (rel * sr))
    for i, x in enumerate(g): c = aa if x < y else ar; y = c * y + (1 - c) * x; out[i] = y
    return out
dec = 40; gd = act[::dec]; td = np.arange(len(gd)) * dec
ga = np.interp(np.arange(N), td, smooth(10 ** (-18 / 20 * gd), .04, .3, SR / dec))      # ambience: −18 dB while he speaks
gsx = np.interp(np.arange(N), td, smooth(10 ** (-4 / 20 * gd), .03, .25, SR / dec))    # SFX: −4 dB while he speaks
pk = np.abs(vo).max()
sfx *= .7 * pk / (np.abs(sfx).max() + 1e-9)
amb *= .14 * pk / (np.abs(amb).max() + 1e-9)               # bed level in the gaps (no voice) — still quiet
amb *= ga[:, None]; sfx *= gsx[:, None]
mix = sfx + amb; mix[:, 0] += vo; mix[:, 1] += vo
fo = int(.1 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]; mix[:int(.01 * SR)] *= np.linspace(0, 1, int(.01 * SR))[:, None]
def lufs(x):
    sf.write('/tmp/_mm.wav', x, SR); o = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', '/tmp/_mm.wav', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', o)[-1])
for it in range(5):
    I, P = lufs(mix); mix = mix * 10 ** ((-14 - I) / 20)
    mix = np.stack([limit(mix[:, 0].astype(np.float32), .64), limit(mix[:, 1].astype(np.float32), .64)], 1)
I, P = lufs(mix); print('LUFS', I, 'TP', P)
# report: ambience level vs voice where the voice speaks
va = act > .5; e = lambda x: 10 * np.log10(np.mean(x ** 2) + 1e-12)
print('amb under voice vs voice dB: %.1f' % (e(amb[va, 0]) - e(vo[va])), ' sfx vs voice dB: %.1f' % (e(sfx[va, 0]) - e(vo[va])))
os.makedirs(f'{HERE}/out', exist_ok=True); sf.write(f'{HERE}/out/mix.wav', mix, SR); print('mix ok', DUR)
