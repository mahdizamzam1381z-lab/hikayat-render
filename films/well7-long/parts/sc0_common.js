
// ---------------- scenes per shot — «لو كنت عامل في بئر الدمام رقم 7» (well7-long, 16:9 1920x1080, 1 Dec 2026) ----------------
const pulse = (lt, at, up = .08, dn = .3) => lt < at ? 0 : lt < at + up ? (lt - at) / up : Math.max(0, 1 - (lt - at - up) / dn);
const sinp = (lt, a, b) => (lt > a && lt < b) ? Math.sin(Math.PI * (lt - a) / (b - a)) : 0;
const WP = (dx, h = HH) => Math.abs(dx) / (.14 * h / 1.8);
const kin = (lt, a, d = .4) => clamp((lt - a) / d);
const shiver = (lt, k = 1) => Math.sin(lt * 38) * .012 * k;
function tintC(col, a) { if (a <= 0) return; g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); }
function scene(s, lt, t) { const n = s.n, d = s.d; T = t; const fn = SC[n]; if (fn) fn(lt, d); }
// foreground figure (closer to the lens than the set): world (0, 3) lands at screen (fx, fy), scale sc. Fixes "tiny people in wide shots".
function fgAt(fx, fy, sc, fn, lt = 0) { const s = sc * K; withCam({ x: -(fx * W - W / 2) / s + Math.sin(lt * .6) * .05, y: 3.0 + (fy * H - H / 2) / s, s }, fn); }
// label at a world point (UI layer)
function wlabel(txt, x, y, k, o = {}) { if (k <= 0) return; const sx = X(x) / W, sy = Y(y) / H; tPill(txt, sx, sy, k, o); }
// sets
function nightSite(lt, o = {}) { desert(lt, { mode: 'night' }); moon(W * .82, H * .16, 44 * K); jabal(lt, { night: true }); camp(lt, { night: true });
  boiler(o.bx ?? -9, lt, { night: true, rate: o.rate || .6 }); engineShed(o.ex ?? -15, 4, 2.6, { lit: true }); pipes(6.5, 0, 6, 5);
  return rig(o.x ?? 0, lt, { lights: true, spin: o.spin ?? 1, shake: o.shake || 0, blow: o.blow || 0, drill: o.drill }); }
function daySite(lt, o = {}) { desert(lt, { mode: o.mode || 'day' }); jabal(lt, {}); if (o.camp !== false) camp(lt, {}); boiler(o.bx ?? -9, lt, { rate: o.rate || .5 });
  engineShed(o.ex ?? -15, 4, 2.6, {}); if (o.pipes !== false) pipes(6.5, 0, 6, 5); if (o.pit) pit(o.pitX ?? 9, 2.6, o.pit, o.pitCol || OW.mud, lt);
  return rig(o.x ?? 0, lt, { spin: o.spin ?? 1, shake: o.shake || 0, blow: o.blow || 0, drill: o.drill, lights: o.lights }); }
// the six earlier wells as a board (focus i highlighted). o.marks: {i: 'x'|'water'|'dry'}
function wellsBoard(lt, o = {}) { desert(lt, { mode: 'day' }); const xs = [-11, -6.6, -2.2, 2.2, 6.6, 11];
  for (let i = 0; i < 6; i++) { const x = xs[i], on = o.focus === undefined || o.focus === i || (o.also || []).includes(i); g.save(); g.globalAlpha = on ? 1 : .45; derrick(x, 0, .55, 1); g.restore();
    wlabel(String(i + 1), x, 6.2, 1, { fs: 54, foot: on ? '#F2A33A' : '#9A9A9A' });
    const m = (o.marks || {})[i]; if (!m) continue; const k = kin(lt, o.at ?? .6);
    if (m === 'water') { for (let j = 0; j < 10; j++) { const q = fr(lt * 1.4 + j / 10); ell(x + Math.sin(j * 2) * q * 1.2, q * 4.5 - q * q * 3, .12, .16, `rgba(90,170,230,${(1 - q) * k})`, 0); } }
    if (m === 'dry') { puff(x, .2, fr(lt * .5), 1.6, '200,170,120'); }
    if (m === 'x' || m === 'dry' || m === 'water') markPill(false, X(x) / W, Y(3.2) / H, k); } }
// sitting on a pipe rack (cut legs below y .55 like hadama sitters)
function sitPipe(fn) { return sitter(fn, 0, '#000', { cut: .9 }); }
function sunRays(lt, q) { if (q <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const a = .5 + i * .12 + Math.sin(lt * .4 + i) * .02; g.fillStyle = `rgba(255,230,170,${.06 * q})`; g.beginPath(); g.moveTo(W * .8, -20); g.lineTo(W * .8 - Math.cos(a) * W * 1.5 - 60 * K, Math.sin(a) * W * 1.5); g.lineTo(W * .8 - Math.cos(a) * W * 1.5 + 60 * K, Math.sin(a) * W * 1.5); g.fill(); } g.restore(); }
function bigBucket(x, y, s = 1) { shape([[x - .8 * s, y + 1.4 * s], [x + .8 * s, y + 1.4 * s], [x + .6 * s, y], [x - .6 * s, y]], '#8A8E96', .05); ell(x, y + 1.4 * s, .8 * s, .18 * s, '#3A3430', .04); line([x - .75 * s, y + .9 * s], [x + .75 * s, y + .9 * s], 'rgba(0,0,0,.25)', .05 * s);
  g.beginPath(); g.arc(X(x), Y(y + 1.4 * s), .8 * s * cam.s, Math.PI, 0); g.strokeStyle = '#4A4A52'; g.lineWidth = .06 * cam.s; g.stroke(); }
