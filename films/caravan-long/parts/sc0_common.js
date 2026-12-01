// ---------------- scenes per shot — «لو كنت في قافلة حج قبل مية سنة» (caravan-long, 16:9 1920x1080, 30 Nov 2026) ----------------
const pulse = (lt, at, up = .08, dn = .3) => lt < at ? 0 : lt < at + up ? (lt - at) / up : Math.max(0, 1 - (lt - at - up) / dn);
const sinp = (lt, a, b) => (lt > a && lt < b) ? Math.sin(Math.PI * (lt - a) / (b - a)) : 0;
const WP = (dx, h = HH) => Math.abs(dx) / (.14 * h / 1.8);
const kin = (lt, a, d = .4) => clamp((lt - a) / d);
const SHADE = [[2.85, 2.05], [-.1, .2]];
const HOLD = [[1.45, .35], [1.25, .4]];
const REINS = [[1.1, .5], [.9, .6]];
function tintC(col, a) { g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); }
function scene(s, lt, t) { const n = s.n, d = s.d; T = t; const L = n === 'loop' ? lt - d : lt; if (n === 'loop') T = t - DUR; const fn = SC[n]; if (fn) fn(L, d); }
// host riding a camel at x (camel walks in place, the ground scrolls)
function hostCamel(x, lt, o = {}) { const c = camel(x, 0, lt, { s: o.s || 1.05, walk: o.walk ?? 1, load: 'rider', blanket: DS.blanket, kneel: o.kneel || 0, f: o.f || 1, bell: o.bell, ph: o.ph });
  const r = person(c.seat[0] - (o.f || 1) * .05, c.seat[1] - .62, { head: 'arab', robe: '#F4F1E8', pants: C.skin, band: '#C8433A', t: lt, h: o.h || 2.9, crouch: .6, f: o.f || 1, alive: true, arms: o.arms || REINS, expr: o.expr || 'calm', look: o.look, sacc: o.sacc, tilt: o.tilt, nod: o.nod, talk: o.talk });
  shape([[c.seat[0] - .7, c.seat[1] - .45], [c.seat[0] + .7, c.seat[1] - .5], [c.seat[0] + .6, c.seat[1] + .02], [c.seat[0] - .6, c.seat[1] + .05]], DS.blanket, .04);
  if (o.qirba !== false) qirba(c.back[0] + .55 * (o.f || 1), c.back[1] + .55, .3, o.full ?? 1); return { c, r }; }
// the farewell at the door (hook + loop share it: last frame of loop == frame 0)
function doorScene(L, o = {}) { seaSky(L, 'dawn'); houseDoor(0, 0, 1.1, 1, { plant: true, lt: L }); shape([[-60, -40], [-60, 0], [60, 0], [60, -40]], DS.sand, 0); rect(-60, -.2, 120, .2, DS.sandD, 0);
  const w = wife(-1.6, 0, L, { f: 1, arms: POSE.wave(L), expr: o.modern ? 'happy' : 'sad', look: [1, .1], tears: !o.modern });
  child(-3.2, 0, L, 0, { f: 1, arms: POSE.wave(L + .4), expr: o.modern ? 'joy' : 'worried', look: [1, .3] }); child(.0, 0, L, 1, { f: 1, arms: 'stand', expr: o.modern ? 'happy' : 'sad', look: [1, .2] });
  const hx = KEY(L, [[-3, 2.4], [0, 2.4], [2.6, 5.4]]); host(hx, 0, L, { f: L < .3 ? -1 : 1, walk: L > .3, walkPh: WP(hx - 2.4), arms: L < .3 ? POSE.wave(L) : 'stand', expr: o.modern ? 'happy' : 'worried', look: L < .3 ? [1, .1] : [1, 0], pack: '#8A6A3A' });
  if (o.modern) { rect(9, 0, 3.6, 1.6, '#3A5A8A', .05); } }
