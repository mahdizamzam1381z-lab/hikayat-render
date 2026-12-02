# well7-long: assemble shots.js (SHOTS from plan.txt + cameras from parts/cam*.js) and scenes.js (parts/sc*.js)
import glob, os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
open(D + 'world.js', 'w').write(''.join(open(D + f).read() for f in ['world_base.js', 'world_kit.js', 'world_caravan.js', 'world_hadama.js', 'world_well7.js']))   # world.js = base + kit (pearl helpers) + caravan props (unchanged copies) + hadama part
L = [l.split('|') for l in open(D + 'plan.txt').read().strip().split('\n')]
open(D + 'shots_list.txt', 'w').write(''.join(f'{n}|{a}\n' for n, a, s in L))
cams = ''.join(open(f).read() for f in sorted(glob.glob(D + 'parts/cam*.js')))
open(D + 'shots.js', 'w').write("""
// ---------------- shots: [name, 'anchor words', set] ; cameras + transitions in CAMS — well7-long (16:9 1920x1080, 1 Dec 2026) ----------------
// FH(hxp, s, fy, wx, wy): host (feet at wx,wy) head centre at screen (hxp, fy), scale s. Keep fy + 0.76 s < 915 (subtitle band y 930–1010).
const FH = (hxp, s, fy, wx = 0, wy = 0) => [wx + .02 * HU + (W / 2 - hxp) / s, wy + 1.76 * HU - (H / 2 - fy) / s, s];
const CM = (x, y, s) => [x, y, s];
const SHOTS = [
""" + ''.join(f" ['{n}', '{a}', '{s}'],\n" for n, a, s in L) + """];
// [c0, c1, punchAt, transition-in]  (cut = hard cut on impact, match = match cut, whip = whip pan, wipe = pillar wipe)
const CAMS = {}, CAMK = {};
""" + cams + """
const SH = SHOTS.map((s, i) => { const c = CAMS[s[0]] || [CM(0, 4, 100), CM(0, 4, 100), undefined, 'cut']; return { t: (i ? TIMES[i] + VO : 0), n: s[0], r: s[2], c0: c[0], c1: c[1], pz: c[2], tr: c[3] || 'cut' }; });
function shotAt(t) { let i = 0; while (i < SH.length - 1 && t >= SH[i + 1].t) i++; const s = SH[i]; const e = i < SH.length - 1 ? SH[i + 1].t : DUR; return { ...s, i, lt: t - s.t, d: e - s.t, f: clamp((t - s.t) / (e - s.t)) }; }
""")
open(D + 'scenes.js', 'w').write(''.join(open(f).read() for f in sorted(glob.glob(D + 'parts/sc*.js'))))
print(len(L), 'shots')
