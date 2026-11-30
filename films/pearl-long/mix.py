import sys, json, os, subprocess, re, numpy as np, soundfile as sf, soxr
sys.path.insert(0, os.environ.get('ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'engine')))  # kit: engine/ holds core/audio/sfx.py
from core.audio.sfx import SR, add, limit, thump, pop, click, clack, ding, whoosh, rumble, creak, step, hp, lp, bp, noise, brown, env_exp, norm, t_
# pearl-long (Gulf pearl diving, 16:9): VOICE + light SFX only (NO music). Event times are shot-local and match parts/sc*.js (scenes.js).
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
def crackle(d, v=1.):
    n = int(round(d * SR)); x = np.zeros(n); k = R.uniform(0, .1)
    while k < d - .05: c = tick(R.uniform(.4, 1.)); i = int(k * SR); m = min(len(c), n - i); x[i:i + m] += c[:m]; k += R.uniform(.04, .35)
    return x + lp(brown(d), 300) * .15
def rustle(d, v=1.): tt = t_(d); return fade(norm(bp(noise(d), 1200, 6000) * (.5 + .5 * R.rand(len(tt)) ** 3), .2 * v), .05, .1)
# ---- pearling sound makers (all irregular: nothing periodic → nothing that reads as music) ----
def wash(d, v=1.):  # sea wash against the hull: random-walk envelope, low band
    tt = t_(d); k = np.cumsum(R.randn(len(tt))); k = (k - k.min()) / (k.max() - k.min() + 1e-9); x = bp(noise(d), 120, 900) * (.35 + .65 * uniform(k)) + lp(brown(d), 160) * .4
    return fade(norm(x, .5 * v), .3, .3)
def lap(v=1.):  # one small wave slap
    d = R.uniform(.25, .5); tt = t_(d); x = bp(noise(d), 300, 2200) * np.sin(np.pi * tt / d) ** 2; return norm(x, .35 * v)
def muffle(d, v=1.):  # underwater pressure rumble
    tt = t_(d); k = np.cumsum(R.randn(len(tt))); k = (k - k.min()) / (k.max() - k.min() + 1e-9); return fade(norm(lp(brown(d), 220) * (.6 + .4 * uniform(k)), .55 * v), .3, .3)
def blub(v=1.):  # single bubble: short rising sine
    d = R.uniform(.05, .11); tt = t_(d); f = R.uniform(500, 1100) * (1 + 2.5 * tt / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d) * .3 * v
def bubbleRun(d, v=1., rate=14.):
    n = int(round(d * SR)); x = np.zeros(n); k = 0.
    while k < d - .12: b = blub(v * R.uniform(.5, 1.)); i = int(k * SR); m = min(len(b), n - i); x[i:i + m] += b[:m]; k += (1 / rate) * R.uniform(.4, 1.8)
    return x
def splashS(v=1.):  # body into water
    d = .9; tt = t_(d); x = bp(noise(d), 250, 5000) * env_exp(d, .18) + lp(noise(d), 300) * env_exp(d, .08) * 1.2; return norm(x, .7 * v)
def gasp(v=1.):  # sharp in-breath
    d = .45; tt = t_(d); x = bp(noise(d), 900, 4500) * np.sin(np.pi * np.clip(tt / d, 0, 1)) ** .7 * (1 + tt / d); return fade(norm(x, .45 * v), .02, .1)
def breathIn(d=1.0, v=1.): tt = t_(d); return fade(norm(bp(noise(d), 700, 3500) * (tt / d), .3 * v), .1, .15)
def cough(v=1.):
    d = .28; tt = t_(d); x = bp(noise(d), 200, 2000) * env_exp(d, .06) + thump(1., 130)[:int(d * SR)] * .3; return norm(x, .5 * v)
def gull(v=1.):  # distant gull cry, random pitch
    d = R.uniform(.25, .4); tt = t_(d); f = R.uniform(1300, 1800) * (1.1 - .3 * tt / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d) ** 1.5 * .2 * v
def ropeS(d=.4, v=1.):  # rope running through hands
    tt = t_(d); return fade(norm(bp(noise(d), 1500, 6000) * (.5 + .5 * R.rand(len(tt)) ** 3), .3 * v), .03, .08)
def cannon(v=1.):  # «طاخ»: crack + low boom + rolling tail
    d = 2.2; n = int(round(d * SR)); x = lp(noise(d), 180) * env_exp(d, .5) * 1.4; tk = thump(1., 42)[:n]; x[:len(tk)] += tk * 1.3; x[:int(.08 * SR)] += bp(noise(.08), 800, 6000) * 2.0; return norm(x, .95 * v)
def zapS(v=1.): d = .35; tt = t_(d); return norm(hp(noise(d), 2500) * env_exp(d, .1) * (1 + np.sin(2 * np.pi * 60 * tt)), .35 * v)
def ring(d=1.2, v=1.): tt = t_(d); return fade(np.sin(2 * np.pi * 3900 * tt) * .08 * v * (1 - tt / d), .1, .3)
def claps(d, v=1., n=6):  # a group clapping: each man's claps jittered (no steady beat)
    out = np.zeros(int(round(d * SR)))
    for j in range(n):
        k = R.uniform(0, .3)
        while k < d - .15: c = clap(v * R.uniform(.5, 1.)); i = int(k * SR); m = min(len(c), len(out) - i); out[i:i + m] += c[:m]; k += R.uniform(.32, .62)
    return out
def scrape(v=1.): d = .3; tt = t_(d); return norm(bp(noise(d), 1800, 7000) * np.abs(np.sin(2 * np.pi * 11 * tt)), .3 * v)
def lidS(v=1.): return thud(.9 * v)
def keyS(v=1.): return click(.8 * v)
def fire(d, v=1.): return crackle(d, v)

SETS = {l.split('|')[0]: l.strip().split('|')[2] for l in open(f'{HERE}/plan.txt') if l.strip()}
for n in ('sells', 'expenses', 'shares', 'threeTwo', 'deduct', 'good', 'tenth', 'crash', 'unknown'): SETS[n] = 'shop'
for n in names:
    a, b = ST[n], END[n]; d = b - a; s = SETS.get(n, 'deck')
    if s in ('deck', 'sea'):
        put(amb, wash(d, 1.), a, .5); put(amb, windI(d, .7), a, .25); scatter(n, a, b, lambda: lap(1.), .35, .5, 1.6); scatter(n, a, b, lambda: creak(R.uniform(.3, .6)), .12, 1.4, 3.6); scatter(n, a, b, lambda: gull(.8), .1, 2.5, 6.0)
    elif s == 'under': put(amb, muffle(d, 1.), a, .6); scatter(n, a, b, lambda: blub(1.), .25, .3, 1.4)
    elif s == 'sect': put(amb, muffle(d, .7), a, .4); put(amb, wash(d, .6), a, .25); scatter(n, a, b, lambda: blub(1.), .2, .4, 1.6)
    elif s == 'night': put(amb, wash(d, .6), a, .35); scatter(n, a, b, lambda: lap(.7), .25, .6, 2.0); scatter(n, a, b, lambda: creak(R.uniform(.3, .5)), .12, 1.0, 3.0)
    elif s == 'town': put(amb, windI(d, .7), a, .35); put(amb, murmur(d, .5), a, .18); scatter(n, a, b, lambda: gull(.7), .1, 1.8, 4.5); scatter(n, a, b, lambda: lap(.6), .15, .8, 2.2)
    elif s in ('yard', 'majlis', 'shop', 'room'): put(amb, windI(d, .35), a, .15); scatter(n, a, b, lambda: bird(.25), .1, 2.0, 5.0)
    elif s == 'japan': put(amb, wash(d, .5), a, .3); scatter(n, a, b, lambda: bird(.3), .12, 1.2, 3.0)
    elif s == 'oil': put(amb, windI(d, 1.0), a, .4); put(amb, sandpour(d, .3), a, .08)
    elif s == 'heritage': put(amb, murmur(d, .6), a, .3); scatter(n, a, b, lambda: bird(.25), .1, 1.5, 4.0)
TRN = {}
for l in open(f'{HERE}/shots.js').read().split('\n'):
    m = re.match(r"\s+(\w+): \[.*'(whip|wipe)'\],?$", l)
    if m: TRN[m.group(1)] = m.group(2)
for n, k in TRN.items(): put(sfx, whoosh(.45, .5 if k == 'whip' else .4), ST[n] - (.14 if k == 'whip' else .22), .3)
D = lambda n: END[n] - ST[n]
# ---- shot events (local times match parts/sc*.js) ----
def dive(n, t0, v=1.): ev(sfx, splashS(v), n, t0, .5); ev(sfx, bubbleRun(1.4, 1., 18), n, t0 + .1, .35)
# ch1
ev(sfx, ropeS(.5), 'hook', .3, .25); ev(sfx, breathIn(.8), 'hook', .4, .3); ev(sfx, creak(.5), 'hook', 1.4, .3); dive('hook', 1.5, 1.)
ev(sfx, muffle(D('yank'), 1.), 'yank', 0, .5); ev(sfx, bubbleRun(D('yank'), 1., 22), 'yank', 0, .45); ev(sfx, whoosh(.6, .5), 'yank', .1, .3)
ev(sfx, bubbleRun(1.5, .8, 12), 'sink1', .2, .3); ev(sfx, thud(.6), 'sink1', 1.6, .35); ev(sfx, sandpour(.5, .5), 'sink1', 1.62, .15); ev(sfx, thud(.4), 'sink1', 2.5, .2, -.5)
steps('winter', .0, 1.9, .4, -.2, .36); ev(sfx, windI(1.2, 1.), 'winter', 1.0, .3)
ev(sfx, scrape(.8), 'empty', .3, .3); ev(sfx, clink(.6), 'empty', 1.6, .25); steps('empty', 1.2, 2.5, .3, .4, .3)
steps('toNakh', .0, 1.5, .45, -.3, .37); ev(sfx, creak(.4), 'toNakh', 1.7, .2)
for i in range(4): ev(sfx, coin(.9), 'taqsam', .55 + i * .35, .3)
ev(sfx, thud(.6), 'salaf', .7, .3); ev(sfx, rustle(.5, .5), 'salaf', 1.2, .25); ev(sfx, clink(.5), 'salaf', 2.9, .2); ev(sfx, clink(.5), 'salaf', 3.4, .2)
ev(sfx, scratch(D('debt') - .2, 1.), 'debt', .1, .35)
ev(sfx, bubbleRun(1.4, .7), 'seabedDebt', .8, .3); ev(sfx, thud(.5), 'seabedDebt', 2.0, .3)
steps('nakhTawash', .0, 1.3, .45, -.3, .37); ev(sfx, clink(.6), 'nakhTawash', .4, .2); ev(sfx, coin(.7), 'nakhTawash', 2.4, .25); ev(sfx, scratch(.8, .8), 'nakhTawash', 2.9, .2)
ev(sfx, creak(.6), 'strings', .5, .25); ev(sfx, creak(.6), 'oysterShut', .3, .25); ev(sfx, thud(1.), 'oysterShut', 1.1, .5); ev(sfx, bubbleRun(.8, 1., 20), 'oysterShut', 1.15, .3)
ev(sfx, murmur(D('rakba'), 1.), 'rakba', 0, .35); ev(sfx, flap(.8, .6), 'rakba', .4, .2)
ev(sfx, murmur(D('farewell'), .7), 'farewell', 0, .2); steps('farewell', .2, 1.3, .35, .2, .24); ev(sfx, splashS(.3), 'farewell', 1.35, .15)
ev(sfx, flap(1.2, .8), 'sailOut', .2, .3); [ev(sfx, knock(.6), 'sailOut', k, .2, .3) for k in (.6, 1.5, 2.3, 3.4)]
for k in np.arange(.0, D('unesco') - .1, .3): ev(sfx, step(.35), 'unesco', k + R.uniform(0, .1), .25, R.uniform(-.4, .4))
for i in range(14): ev(sfx, pop(.3), 'away4', .15 + i * .1, .1, -.5 + i * .07)
steps('womenTown', .0, D('womenTown') - .1, .3, -.3, .33); [ev(sfx, knock(.4), 'womenTown', k, .15, .3) for k in (.5, .95, 1.5, 2.1)]
ev(sfx, creak(.5), 'lookBack', .8, .25); ev(sfx, pop(.6), 'doubt', .3, .2); ev(sfx, pop(.6), 'doubt', 1.3, .2)
# ch2
ev(sfx, breathIn(.6, .6), 'ch2open', .4, .2); ev(sfx, rustle(.5, .5), 'ch2open', 1.7, .2)
ev(sfx, flap(1.0, .8), 'hayr', 1.2, .25); ev(sfx, ropeS(.8, .9), 'hayr', 2.0, .3); ev(sfx, splashS(.6), 'hayr', 2.35, .35)
ev(sfx, rustle(1.0, .8), 'strip', .5, .35); ev(sfx, thud(.3), 'strip', 2.0, .15); ev(sfx, murmur(1.2, .6), 'strip', 2.2, .2)
ev(sfx, click(.9), 'clipOn', .9, .35); ev(sfx, breathIn(.5, .5), 'clipKinds', 1.9, .25)
ev(sfx, rustle(.5, .6), 'earsPlug', .5, .3); ev(sfx, rustle(.5, .5), 'guards', .3, .2); ev(sfx, rustle(.5, .5), 'guards', 1.0, .2); ev(sfx, creak(.3), 'guards', 2.5, .15)
ev(sfx, scrape(.6), 'guardsWhy', .6, .25); ev(sfx, pop(.6), 'guardsWhy', 1.0, .2)
ev(sfx, ropeS(.6, .6), 'basketOn', .3, .25); ev(sfx, thud(.3), 'basketOn', 1.2, .15)
for i in range(4): ev(sfx, knock(.5), 'basketNet', .3 + i * .35, .2)
ev(sfx, creak(.6), 'stone', .4, .3); ev(sfx, splashS(.5), 'stone', 1.25, .3)
ev(sfx, rustle(.4, .5), 'stoneKg', .3, .2); ev(sfx, thud(.6), 'kg', .5, .3); ev(sfx, pop(.6), 'kg', .95, .2)
ev(sfx, ropeS(.6, .5), 'zabeelRope', .3, .2); ev(sfx, bubbleRun(1.0, .6), 'zabeelRope', 1.6, .2)
ev(sfx, ropeS(.8, .6), 'yidaTie', .2, .25); ev(sfx, creak(.4), 'yidaTie', 3.2, .2)
ev(sfx, breathIn(1.2, 1.), 'breath', .3, .35); ev(sfx, ropeS(.4, .8), 'breath', 1.7, .25); dive('breath', 1.85)
ev(sfx, muffle(D('descend'), 1.2), 'descend', 0, .5); ev(sfx, bubbleRun(D('descend'), 1., 20), 'descend', 0, .4); ev(sfx, ring(1.4, 1.), 'descend', 1.0, .25)
ev(sfx, thud(1.), 'bottom', .45, .5); ev(sfx, sandpour(.6, .6), 'bottom', .5, .2)
ev(sfx, ropeS(1.2, .5), 'stoneUp', .3, .2); ev(sfx, bubbleRun(1.0, .6), 'stoneUp', 2.0, .2)
for k in (.4, 1.5, 2.6): ev(sfx, scrape(.5), 'crawl', k, .2); ev(sfx, knock(.4), 'crawl', k + .3, .15)
for k in (.6, 2.2, 3.8, 5.4): ev(sfx, knock(.4), 'secs', k, .15)
ev(sfx, tick(.8), 'secs', 4.4, .2); ev(sfx, bubbleRun(1.2, .8, 16), 'chestBurn', .2, .3); ev(sfx, ropeS(.4, .9), 'chestBurn', 1.4, .3); ev(sfx, ropeS(.4, .9), 'chestBurn', 2.0, .3)
ev(sfx, murmur(D('sibMiss'), .5), 'sibMiss', 0, .2); ev(sfx, creak(.3), 'sibMiss', .7, .15); ev(sfx, creak(.3), 'sibMiss', 1.4, .15)
# ch3
ev(sfx, creak(.5), 'ch3open', .4, .25); ev(sfx, ropeS(.5, .7), 'ch3open', 1.7, .25)
ev(sfx, ropeS(.4, 1.), 'tug2', .35, .35); ev(sfx, ropeS(.4, 1.), 'tug2', 1.05, .35); ev(sfx, bubbleRun(1.6, .9), 'tug2', .2, .3)
ev(sfx, ropeS(.3, 1.), 'sibFeels', .25, .35); ev(sfx, creak(.5), 'sibFeels', .9, .25)
for k in np.cumsum(R.uniform(.22, .36, 10)): ev(sfx, ropeS(.25, R.uniform(.6, 1.)), 'haul', k - .1, .25)
ev(sfx, muffle(D('fading'), 1.), 'fading', 0, .45); ev(sfx, blub(.6), 'fading', .5, .2)
ev(sfx, splashS(1.), 'surface', .3, .5); ev(sfx, gasp(1.), 'surface', .4, .5); ev(sfx, cough(.6), 'surface', 1.3, .25)
ev(sfx, gasp(.5), 'sunBlind', .3, .2)
ev(sfx, splashS(.3), 'handBasket', .5, .15); ev(sfx, creak(.3), 'handBasket', 1.4, .15)
for k in np.cumsum(R.uniform(.06, .14, 10)): ev(sfx, knock(.5), 'count', .3 + k, .15, R.uniform(-.3, .3))
ev(sfx, rustle(.5, .5), 'count', 1.7, .2)
ev(sfx, breathIn(.8, .5), 'rest', .4, .2); ev(sfx, breathIn(.8, .5), 'rest', 1.7, .2); dive('rest', 2.3, .6)
dive('again', 1.0)
for k in np.arange(.55, D('tabba'), 1.3): ev(sfx, splashS(.3), 'tabba', k, .15); ev(sfx, pop(.4), 'tabba', k + .6, .12)
for i in range(4): ev(sfx, splashS(.25), 'calm', .4 + i * .6, .1, -.6 + i * .4)
for k in np.arange(.2, D('fifty'), .73): ev(sfx, splashS(.3), 'fifty', k, .15)
steps('boysRun', .0, D('boysRun') - .1, .4, 0, .2); ev(sfx, murmur(1.0, .5), 'boysRun', 1.6, .2)
for k in np.cumsum(R.uniform(.25, .4, 9)): ev(sfx, ropeS(.25, .7), 'boysAge', k, .2)
ev(sfx, splashS(.8), 'trainee', 1.1, .45); ev(sfx, murmur(.8, .6), 'trainee', 1.2, .2)
ev(sfx, rustle(.8, .8), 'paper', .1, .3); ev(sfx, flap(.5, .4), 'paper', .5, .15)
ev(sfx, splashS(.8), 'nosebleed', .3, .4); ev(sfx, gasp(.7), 'nosebleed', .45, .3); ev(sfx, claps(1.2, .8, 3), 'nosebleed', 1.3, .3)
steps('noBleed', .0, 1.0, .35, .3, .33); ev(sfx, murmur(1.0, .5), 'noBleed', 1.3, .2)
for k in (1.1, 1.3, 1.5, 1.65): ev(sfx, knock(.5), 'pile', k, .15)
ev(sfx, creak(.5), 'pileEmpty', .5, .25); ev(sfx, splashS(.2), 'pileEmpty', 2.6, .1); ev(sfx, thud(.3), 'pileEmpty', 2.6, .15)
# ch4
ev(sfx, gull(1.), 'ch4open', 2.6, .2); ev(sfx, lp(brown(.6), 120) * .3, 'ch4open', 1.9, .4)
ev(sfx, rollS(.7, .6), 'breakfast', .3, .2); ev(sfx, clink(.4), 'breakfast', 1.05, .15)
ev(sfx, rustle(.6, .3), 'noon', .8, .15)
ev(sfx, rollS(.8, .5), 'coffee', .4, .2); ev(sfx, clink(.4), 'coffee', 1.3, .15)
steps('backIn', .0, .35, .3, 0, .15); dive('backIn', 1.4)
ev(sfx, fire(D('cook'), .8), 'cook', 0, .3); ev(sfx, knock(.4), 'cook', 1.0, .15); ev(sfx, clink(.4), 'cook', 2.0, .15)
for i in range(3): ev(sfx, whoosh(.3, .2), 'thinner', .9 + i * 1.1, .12)
ev(sfx, windI(D('shadows'), .6), 'shadows', 0, .2)
ev(sfx, creak(.4), 'nightShip', 1.0, .15); ev(sfx, rustle(.6, .4), 'nightShip', 2.0, .15)
ev(sfx, claps(D('homeSong') - .6, .5, 2), 'homeSong', .6, .15)
ev(sfx, claps(D('clapping'), 1., 6), 'clapping', .0, .4)
ev(sfx, gull(.8), 'dawnSong', .8, .15); ev(sfx, gull(.8), 'blessing', 1.2, .15); ev(sfx, breathIn(.9, .4), 'voiceRest', .8, .15)
steps('circle', .0, 1.4, .3, 0, .4); ev(sfx, rustle(.6, .4), 'circle', 1.5, .15)
ev(sfx, knock(.4), 'pileSit', 1.4, .15)
for k in np.arange(.6, D('knives'), 1.2): ev(sfx, scrape(.7), 'knives', k, .25); ev(sfx, crack(.3), 'knives', k + .3, .15)
for k in np.arange(.3, D('days'), .9): ev(sfx, crack(.25), 'days', k, .1)
ev(sfx, crack(.5), 'suddenly', .4, .25); ev(sfx, shimmer(1.), 'suddenly', .9, .3)
ev(sfx, gasp(.6), 'dana', .3, .25); ev(sfx, murmur(1.0, .7), 'dana', .5, .25)
steps('reward', .0, 1.0, .35, .3, .33); ev(sfx, coin(.8), 'reward', 2.3, .3)
ev(sfx, rustle(.8, .6), 'takes', 1.6, .25)
ev(sfx, lidS(1.), 'lock', 1.3, .45); ev(sfx, keyS(1.), 'lock', 1.8, .3)
steps('notYours', .0, D('notYours') - .1, .3, .5, .38)
# ch5
ev(sfx, zapS(1.), 'ch5open', 2.6, .4); ev(sfx, bubbleRun(1.0, 1., 20), 'ch5open', 2.65, .35)
ev(sfx, rustle(1.0, .7), 'suit', .4, .3)
ev(sfx, zapS(.4), 'notOnly', .5, .15); ev(sfx, rush(1.0, .5), 'notOnly', 1.2, .2)
ev(sfx, rush(2.4, 1.), 'currentPull', 0, .4); ev(sfx, splashS(.8), 'currentPull', 2.65, .4); ev(sfx, gasp(.8), 'currentPull', 2.8, .35)
for k in np.arange(.2, 2.4, .5): ev(sfx, splashS(.15), 'trailRope', k, .1)
for k in np.cumsum(R.uniform(.3, .45, 5)): ev(sfx, ropeS(.3, .7), 'trailRope', 2.9 + k, .2)
ev(sfx, breathIn(.8, .6), 'armLimp', .5, .2); ev(sfx, splashS(.2), 'armLimp', 1.5, .1); ev(sfx, splashS(.2), 'armLimp', 2.9, .1)
ev(sfx, rush(2.0, .4), 'sharkBig', .2, .2); ev(sfx, bubbleRun(.8, .7), 'sharkBig', .5, .2)
ev(sfx, bubbleRun(1.0, .8, 16), 'rare', 1.0, .3)
for i in range(3): ev(sfx, splashS(.2), 'y1900', .5 + i * 1.1, .1, -.5 + i * .5)
ev(sfx, splashS(.6), 'attack', .2, .3); [ev(sfx, ropeS(.3, .8), 'attack', k, .2) for k in (.4, .8, 1.2, 1.6)]; ev(sfx, murmur(1.4, .8), 'attack', .3, .25)
ev(sfx, ring(1.6, 1.), 'hidden', .6, .3)
ev(sfx, scratch(1.2, .6), 'doctorEar', 2.4, .2); ev(sfx, cough(.8), 'eardrum', 2.3, .35); ev(sfx, cough(.6), 'eardrum', 2.8, .3)
for k in np.arange(1.6, 2.8, .12): ev(sfx, scratch(.1, .5), 'salt', k, .1)
ev(sfx, click(.7), 'again2', 1.4, .25); ev(sfx, ropeS(.5, .6), 'again2', 1.6, .2)
for k in np.arange(.2, D('tallyDays'), .25): ev(sfx, chisel(.5), 'tallyDays', k, .15)
ev(sfx, cannon(.35), 'listen', 1.4, .35)
# ch6
ev(sfx, cannon(1.), 'ch6open', .4, .7); ev(sfx, flap(1.2, .8), 'ch6open', 1.6, .25); ev(sfx, murmur(1.6, .8), 'ch6open', 1.4, .25)
ev(sfx, murmur(D('qaffal'), 1.), 'qaffal', .2, .45); ev(sfx, claps(1.6, .7, 4), 'qaffal', .5, .2)
ev(sfx, cannon(.6), 'admiral', 1.6, .5); ev(sfx, murmur(1.4, .7), 'admiral', 2.0, .25)
ev(sfx, murmur(D('shoreWait'), 1.), 'shoreWait', 0, .45); ev(sfx, flap(1.2, .6), 'flagsUp', .2, .35); ev(sfx, flap(.8, .5), 'flagsUp', 1.0, .25)
ev(sfx, splashS(.7), 'wade', .9, .4); steps('wade', 1.0, 2.7, .4, 0, .34)
steps('joyEnds', .0, .7, .4, -.3, .2); ev(sfx, murmur(1.0, .6), 'joyEnds', .5, .2); steps('joyEnds', 1.0, 1.7, .35, .4, .35)
ev(sfx, rustle(.6, .6), 'sells', .2, .2); ev(sfx, clink(.5), 'sells', .9, .2)
for k in np.arange(.3, 2.4, .14): ev(sfx, coin(R.uniform(.4, .7)), 'expenses', k, .15, R.uniform(-.4, .4))
for k in np.arange(.2, 2.4, .27): ev(sfx, coin(R.uniform(.4, .7)), 'shares', k, .15, R.uniform(-.4, .4))
for k in np.arange(.3, 1.2, .15): ev(sfx, coin(.5), 'threeTwo', k, .15)
ev(sfx, rustle(.5, .5), 'deduct', .2, .2)
for k in np.arange(.8, 2.6, .2): ev(sfx, coin(.5), 'deduct', k, .15, .3)
ev(sfx, scratch(.5, .7), 'good', .6, .2); ev(sfx, scratch(.9, .7), 'good', 1.9, .2)
steps('nextYear', .0, 3.4, .35, -.2, .37); ev(sfx, rustle(.6, .4), 'nextYear', 1.0, .15)
ev(sfx, rustle(.6, .5), 'son', .6, .2)
ev(sfx, creak(.6), 'unknown', .3, .3); ev(sfx, shimmer(.7), 'unknown', .8, .25)
ev(sfx, ropeS(.6, .5), 'japan', .6, .2); ev(sfx, splashS(.3), 'japan', 1.4, .15)
ev(sfx, click(.6), 'nucleus', .9, .25); ev(sfx, crack(.3), 'nucleus', 1.6, .15)
for k in np.arange(1.9, 2.7, .04): ev(sfx, clink(R.uniform(.2, .4)), 'nucleus', k, .08, R.uniform(-.5, .5))
for k in np.arange(.1, 1.3, .12): ev(sfx, clink(.3), 'tenth', k, .1, .3)
ev(sfx, creak(.5), 'tenth', .4, .2)
steps('crash', .0, 1.2, .35, -.4, .37); steps('crash', 2.0, 3.4, .35, -.4, .37)
ev(sfx, creak(.8), 'oil', .2, .3); ev(sfx, rush(1.6, .8), 'oil', 1.4, .35); ev(sfx, gush(1.4, .6), 'oil', 1.5, .3)
ev(sfx, creak(.5), 'vanish', .5, .2); ev(sfx, windI(D('vanish'), .7), 'vanish', 0, .2)
steps('y2012', .0, 3.0, .3, -.4, .36); ev(sfx, click(.4), 'y2012', 3.3, .15)
ev(sfx, claps(D('songs') - .5, .6, 5), 'songs', .5, .3)
ev(sfx, creak(.5), 'ropeLoop', .6, .25); ev(sfx, lap(1.), 'ropeLoop', 1.3, .2)
L0 = D('loop'); [ev(sfx, splashS(.15), 'loop', k, .1) for k in (.1, .5, .9)]; ev(sfx, ropeS(.5), 'loop', L0 - 1.4, .25); ev(sfx, ropeS(.4, .6), 'loop', L0 - .9, .2)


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
