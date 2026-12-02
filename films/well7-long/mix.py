import sys, json, os, subprocess, re, numpy as np, soundfile as sf, soxr
sys.path.insert(0, os.environ.get('ENGINE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'engine')))  # kit: engine/ holds core/audio/sfx.py
from core.audio.sfx import SR, add, limit, thump, pop, click, clack, ding, whoosh, rumble, creak, step, hp, lp, bp, noise, brown, env_exp, norm, t_
# well7-long (Dammam Well 7, 1937–39, 16:9): VOICE + desert/rig ambience + light SFX only (NO music). Event times are shot-local and match parts/sc*.js (scenes.js).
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
def cough(v=1.):
    d = .28; tt = t_(d); x = bp(noise(d), 200, 2000) * env_exp(d, .06) + thump(1., 130)[:int(d * SR)] * .3; return norm(x, .5 * v)
# ---- caravan ambience by set (plan.txt 3rd column) + SFX at shot-local times matching parts/sc*.js; nothing periodic ----
SETS = {l.split('|')[0]: l.split('|')[2] for l in open(f'{HERE}/plan.txt').read().strip().split('\n')}
def D(n): return END[n] - ST[n]
def chug(d, v=1.):  # steam engine: irregular puffs
    n = int(round(d * SR)); x = np.zeros(n); k = 0.
    while k < d - .2: p = bp(noise(.18), 150, 1200) * env_exp(.18, .05); i = int(k * SR); m = min(len(p), n - i); x[i:i + m] += p[:m] * R.uniform(.6, 1.); k += R.uniform(.16, .26)
    return fade(norm(x, .6 * v), .1, .3)
def steamWhistle(v=1.): d = 1.4; tt = t_(d); x = sum(np.sin(2 * np.pi * f * tt) for f in (523, 659, 784)) * np.clip(tt * 8, 0, 1) * np.clip((d - tt) * 4, 0, 1); return norm(x + bp(noise(d), 1500, 4000) * .3, .45 * v)
def engine(d, v=1.): tt = t_(d); x = np.sign(np.sin(2 * np.pi * (38 + 6 * np.sin(2 * np.pi * .7 * tt)) * tt)) * .3 + lp(brown(d), 200); return fade(norm(lp(x, 900), .45 * v), .2, .3)
def camelSteps(n, a, b, v=.25):
    k = a
    while k < b: ev(sfx, lp(step(v), 1200), n, k, .18, R.uniform(-.3, .3)); k += R.uniform(.38, .62)
def thunder(v=1.): return boom(v)
def collapse(v=1.):
    d = 1.6; x = lp(noise(d), 300) * env_exp(d, .45) * 1.4 + bp(noise(d), 800, 5000) * env_exp(d, .12) * .5; tk = thump(1., 50)[:int(d * SR)]; x[:len(tk)] += tk; return norm(x, .9 * v)
def hiss(d, v=1.): tt = t_(d); return fade(norm(hp(noise(d), 2500) * (.7 + .3 * np.sin(2 * np.pi * tt / 1.3)), .4 * v), .1, .3)
def roarS(d, v=1.): tt = t_(d); x = lp(brown(d), 260) * 1.2 + bp(noise(d), 300, 2500) * (.6 + .4 * np.abs(np.sin(2 * np.pi * 1.7 * tt))); return fade(norm(x, .8 * v), .15, .4)
def clank(v=1.): d = .35; tt = t_(d); x = sum(np.sin(2 * np.pi * f * tt) * env_exp(d, .08) for f in (420, 1130, 2210)) + bp(noise(d), 1500, 6000) * env_exp(d, .01); return norm(x, .5 * v)
def snap(v=1.): d = .5; n = int(d * SR); x = bp(noise(d), 1000, 7000) * env_exp(d, .02) * 1.2; x[:n] += np.sin(2 * np.pi * 900 * t_(d)) * env_exp(d, .05) * .6; return norm(x, .8 * v)
def cheer(d, v=1.): return murmur(d, 1.2) * np.linspace(.6, 1., int(round(d * SR))) * v
def typew(v=1.): return click(v)
def rigLoop(d, v=1.): return chug(d, v)
for n in names:   # ambience by set (plan.txt 3rd column); nothing periodic
    s = SETS[n]; d = D(n)
    if s == 'night': put(amb, windI(d, .5), ST[n], .3); put(amb, rigLoop(d, .5), ST[n], .22); scatter(n, ST[n], ST[n] + d, chirp, .1)
    if s == 'rig': put(amb, windI(d, .4), ST[n], .25); put(amb, rigLoop(d, .6), ST[n], .25)
    if s in ('camp', 'dawn'): put(amb, windI(d, .5), ST[n], .3); put(amb, murmur(d, .3), ST[n], .1)
    if s == 'tent': put(amb, lp(windI(d, .4), 700), ST[n], .25); put(amb, crackle(d, .3), ST[n], .1)
    if s == 'crowd': put(amb, murmur(d, .6), ST[n], .3); put(amb, windI(d, .3), ST[n], .15)
    if s == 'sea': put(amb, waves(d, .8), ST[n], .4); put(amb, murmur(d, .4), ST[n], .15)
    if s == 'day': put(amb, windI(d, .4), ST[n], .25)
    if s == 'card': put(amb, lp(windI(d, .3), 900), ST[n], .15)
for n in ('blowout', 'ch2open', 'abuShout', 'runWind', 'cantHold'): ev(sfx, roarS(D(n), 1.), n, 0, .55)
ev(sfx, roarS(D('roar'), .7), 'roar', .6, .45); ev(sfx, roarS(D('calm'), .8) * np.linspace(1, 0, int(round(D('calm') * SR))), 'calm', 0, .5)
for n, k in (('quake', .5), ('blowout', .15), ('gush', .25), ('callback', 1.5)): ev(sfx, collapse(.8) if n != 'gush' else thud(1.), n, k, .5)
for n in ('hook', 'underRig', 'steamDrill', 'ch4open', 'noRest', 'ch6open'): ev(sfx, chug(D(n), .8), n, 0, .25)
for k in (.4, 1.1, 1.8): ev(sfx, clank(.7), 'steamDrill', k, .3)
ev(sfx, snap(1.), 'chain', 1.2, .55); ev(sfx, clank(.8), 'stuck', .4, .35); ev(sfx, clank(.6), 'bitLost', .25, .3); ev(sfx, collapse(.5), 'cave', .5, .35)
ev(sfx, crack(.6), 'gasWarn', 1.6, .35); ev(sfx, thunder(.5), 'gasWarn', 2.0, .4)
for n in ('gush', 'oilReal', 'ghutra', 'mar4', 'ch7open', 'storage', 'imagine'): ev(sfx, gush(D(n), .9), n, .2 if n == 'gush' else 0, .45 if n == 'gush' else .3)
ev(sfx, hiss(D('valve'), .6), 'valve', .3, .25); ev(sfx, hiss(1.5, .8), 'gush', .1, .3)
for n in ('oilReal', 'ghutra'): ev(sfx, cheer(D(n), 1.), n, .1, .4)
ev(sfx, swell(D('remember'), .4, .8), 'remember', 0, .3); ev(sfx, swell(D('tents'), .4, .7), 'tents', 0, .3)
for k in np.arange(.3, 2.0, .09): ev(sfx, typew(.5), 'cable', k, .2)
ev(sfx, engine(D('kingCars'), .9), 'kingCars', 0, .35); ev(sfx, steamWhistle(.6), 'rasTanura', .6, .25); ev(sfx, creak(.6), 'valveKing', .3, .3); ev(sfx, creak(.5), 'valve', 1.0, .25)
for n in ('w1', 'w4', 'w56', 'cantHold', 'noTanks', 'mudRobe'): ev(sfx, buzz(.6), n, .6, .25)
for n, k in (('fight', .8), ('abuStop', .3)): ev(sfx, punch(.5), n, k, .25)
steps('runWind', .1, D('runWind') - .2, .45, .3, .2); steps('quitLine', .1, D('quitLine') - .2, .3, .3, .4); steps('fromNajd', .1, D('fromNajd') - .2, .25, 0, .45); steps('lesson', .1, D('lesson') - .2, .3, 0, .4)
for k in np.arange(.3, D('n1076') - .2, .12): ev(sfx, tick(.4), 'n1076', k, .12)
for k in np.arange(.5, 2.1, .1): ev(sfx, tick(.4), 'mar4', k, .12)
ev(sfx, coin(.6), 'reveal', .6, .2); ev(sfx, flap(.8, .6), 'ghutra', .5, .3); ev(sfx, flap(.6, .5), 'millions', .3, .2)
for n in ('letter',): ev(sfx, scratch(min(2.4, D(n) - .3), .7), n, .3, .25)
ev(sfx, knock(.5), 'question', .5, .15); ev(sfx, crackle(D('fearLesson'), .6), 'fearLesson', 0, .25)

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

