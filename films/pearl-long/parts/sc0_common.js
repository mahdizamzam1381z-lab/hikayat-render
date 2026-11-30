// ---------------- scenes per shot — «لو كنت غيص لؤلؤ في الخليج أربع شهور» (pearl-long, 16:9 1920x1080, 30 Nov 2026) ----------------
const pulse = (lt, at, up = .08, dn = .3) => lt < at ? 0 : lt < at + up ? (lt - at) / up : Math.max(0, 1 - (lt - at - up) / dn);
const sinp = (lt, a, b) => (lt > a && lt < b) ? Math.sin(Math.PI * (lt - a) / (b - a)) : 0;
const WP = (dx, h = HH) => Math.abs(dx) / (.14 * h / 1.8);
const runA = (q) => [[.9 + Math.sin(q * 15) * .7, .7], [.2 - Math.sin(q * 15) * .7, .6]];
const SHADE = [[2.85, 2.05], [-.1, .2]];
const UPR = [[2.75, .12], [2.55, .22]];                 // both hands up on a rope
const TREAD = (lt) => [[1.25 + Math.sin(lt * 4) * .35, .45], [1.0 - Math.sin(lt * 4) * .35, .55]];   // treading water
const SWIM = (lt) => [[2.2 + Math.sin(lt * 5) * .9, .2], [2.0 - Math.sin(lt * 5) * .9, .3]];       // crawl stroke (rotated body)
const HAUL = (lt) => [[1.35 + Math.sin(lt * 6.5) * .35, .35 - Math.sin(lt * 6.5) * .25], [1.15 - Math.sin(lt * 6.5) * .35, .4 + Math.sin(lt * 6.5) * .25]];   // hand over hand
const HOLD = [[1.45, .35], [1.25, .4]];                  // both hands forward holding something
const CUP = [[2.75, 2.25], [-.1, .2]];                  // hand cupped to the ear (nahham)
const DUA = [[1.25, -.55], [1.15, -.45]];               // open palms up
const EAT = (lt) => [[1.6 + Math.max(0, Math.sin(lt * 5)) * .5, 1.5 + Math.max(0, Math.sin(lt * 5)) * .5], [.9, .9]];
const CROSS = [[.55, 1.9], [.45, 2.0]];
function grip(p, u = 1) { circ(p[0], p[1], .08 * u, C.skin, .035); }
function tintC(col, a) { g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); }
function scene(s, lt, t) { const n = s.n, d = s.d; T = t; const L = n === 'loop' ? lt - d : lt; if (n === 'loop') T = t - DUR; const fn = SC[n]; if (fn) fn(L, d); }
// ---- set wrappers: background → fn(characters) → foreground water / rail ----
function deckSet(lt, o, fn) { seaSky(lt, o.sky || 'day', o.skyO || {}); seaBack(lt, { hz: o.hz ?? DK + 1.2, far: o.far ?? [[-24, .6], [26, .5]], night: o.night ? 1 : 0, coast: o.coast, coastS: o.coastS, dusk: o.sky === 'dusk' });
  const bx = o.bx ?? 0; const B = dhow(bx, 0, lt, { oars: o.oars ?? true, sail: o.sail || 'furled', night: o.night ? .6 : (o.sky === 'dusk' ? .25 : 0), flag: o.flag, row: o.row });
  if (o.under) o.under(B); if (fn) fn(B.deck, B); dhowRail(bx, 0, lt, { night: o.night ? .6 : 0 }); if (o.fg) o.fg(B.deck, B);
  seaFront(lt, { night: o.night ? 1 : 0 }); if (o.post) o.post(B.deck, B); return B; }
function seaSet(lt, o, fn) { seaSky(lt, o.sky || 'day', o.skyO || {}); seaBack(lt, { far: o.far, coast: o.coast, night: o.night ? 1 : 0, dusk: o.sky === 'dusk' });
  let B = null; if (o.boat !== false) B = dhow(o.bx ?? 12, 0, lt, { f: o.bf ?? -1, oars: o.oars ?? true, sail: o.sail || 'furled', s: o.bs || 1, night: o.night ? .6 : 0, flag: o.flag, row: o.row });
  if (o.back) o.back(B); if (fn) fn(B); if (B && o.rail !== false) dhowRail(o.bx ?? 12, 0, lt, { f: o.bf ?? -1, s: o.bs || 1 }); seaFront(lt, { night: o.night ? 1 : 0, a: o.wa, wav: o.wav }); if (o.post) o.post(B); return B; }
function underSet(lt, o, fn) { underBg(lt, o); if (fn) fn(); tintC('20,110,150', o.tint ?? .1); if (o.dark) { tintC('4,20,40', o.dark); } }
function sectSet(lt, o, fn) { underBg(lt, { surf: SURF, dep: .3, ...o }); g.save(); g.beginPath(); g.rect(0, 0, W, Math.max(0, Y(SURF))); g.clip(); seaSky(lt, o.sky || 'day'); g.restore();
  let B = null; if (o.boat !== false) B = dhow(o.bx ?? 0, SURF, lt, { s: o.bs ?? .5, oars: true, f: o.bf || 1 });
  if (fn) fn(B); }
function townSet(lt, o, fn) { const sh = town(lt, o); if (fn) fn(sh); townFront(lt, { shore: sh }); if (o.dust !== false) sandBlow(lt, .15, o.mode === 'grey' ? .3 : .12); }
// host in the water beside the dhow (bow to the left, deck x 4…20), the sib on deck holding the ropes. o.h = host opts, o.s = sib opts, o.fx(B, r, rs) extras
function sideScene(lt, o = {}) { let out = {}; seaSet(lt, { bx: 12, bf: -1, far: o.far, sky: o.sky, wa: o.wa, wav: o.wav, post: o.post }, (B) => {
    const sx = o.sx ?? 6.2, rs = sib(sx, B.deck, lt, { f: -1, arms: 'stand', expr: 'calm', look: [1, -.5], ...(o.s || {}) });
    if (o.boys) o.boys(B);
    const hx = o.hx ?? 1.6, hy = o.hy ?? WY; const r = o.noHost ? null : hostD(hx, hy, lt, { f: 1, arms: TREAD(lt), expr: 'calm', clip: true, basket: 0, ...(o.h || {}) });
    if (r && o.yida !== false) ropeP(sag2(r.waist, rs.hb, .6), '#D8B888', .045);
    if (o.fx) o.fx(B, r, rs); out = { B, r, rs }; }); return out; }
// a rope coil on deck growing with k (0..1)
function coil(x, y, k, s = 1) { const n = Math.floor(2 + k * 7); for (let i = 0; i < n; i++) ell(x, y + .05 + i * .07 * s, (.7 - i * .03) * s, .16 * s, 0, 0), g.strokeStyle = '#8A6A3A', g.lineWidth = Math.max(2 * K, .07 * cam.s * s), g.stroke(); }
// lying figure (face up), head to the +x side when f = 1
function lieDown(x, y, lt, fn) { rot(x, y + .3, -Math.PI / 2, fn); }
