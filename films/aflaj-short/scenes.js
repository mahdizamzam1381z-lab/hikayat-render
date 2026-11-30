
// ---------------- scenes per shot — Aflaj of Oman (23 Nov 2026) ----------------
const pulse = (lt, at, up = .08, dn = .3) => lt < at ? 0 : lt < at + up ? (lt - at) / up : Math.max(0, 1 - (lt - at - up) / dn);
const sinp = (lt, a, b) => (lt > a && lt < b) ? Math.sin(Math.PI * (lt - a) / (b - a)) : 0;
const WP = (dx, h = HH) => Math.abs(dx) / (.14 * h / 1.8);
const runA = (q) => [[.9 + Math.sin(q * 15) * .7, .7], [.2 - Math.sin(q * 15) * .7, .6]];
const climbA = (q) => [[2.6 + Math.sin(q * 9) * .35, .25], [2.4 - Math.sin(q * 9) * .35, .3]];
const pullA = (q) => [[2.2 + Math.sin(q * 7) * .45, .35], [1.9 - Math.sin(q * 7) * .45, .45]];
const SHADE = [[2.85, 2.05], [-.1, .2]];
function grip(p, u = 1) { circ(p[0], p[1], .08 * u, C.skin, .035); }
function inHole(fn, yCut = 0) { g.save(); g.beginPath(); g.rect(0, 0, W, Y(yCut)); g.clip(); fn(); g.restore(); }
function tintNight(a = .5) { g.fillStyle = `rgba(10,16,48,${a})`; g.fillRect(0, 0, W, H); }
function grit(x, y0, y1, lt, k = 1) { for (let j = 0; j < 8; j++) { const q = fr(lt * 1.4 + j / 8); circ(x + Math.sin(j * 3.1) * .25, lerp(y0, y1, q), .05, `rgba(120,90,60,${.9 * k})`, 0); } }
function phone(x, y, flash) { rect(x - .12, y - .2, .24, .4, '#1E2430', .02); if (flash > 0) { g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y, 2.2, 'rgba(255,255,255,A)', .8 * flash); g.restore(); } }
const visitor = (x, y, lt, o = {}) => { shadow(x, y, .55, .22); return person(x, y, { h: 3.1, t: lt, head: 'cr', robe: o.robe || '#3E6FB0', armC: o.robe || '#3E6FB0', pants: '#2E3446', hair: '#2A2020', alive: true, ...o }); };
function scene(s, lt, t) { const n = s.n, d = s.d; T = t; const L = n === 'loop' ? lt - d : lt; if (n === 'loop') T = t - DUR; const fn = SC[n]; if (fn) fn(L, d); }

// ---- the home well at noon (hook + loop share it: loop's last frame == hook's first frame) ----
const WX = 1.25;
function homeBg(lt, o = {}) { sky(lt, 'day', { heat: 1, sunX: .78, sunY: .08 }); mountains(lt, { big: .8 }); village(lt, -9, 1, { p: .55 }); grove(lt, -26, 26, 0, 6.5, o.wilt ?? .85, .75, 1); ground(); heat(lt, .5, .14); }
function wellScene(L, o = {}) {
  homeBg(L, o); palmW(-6.5, 0, 8.4, L, 2, .85); palmW(5.4, 0, 7.6, L, 4, .85);
  // bucket height: hidden deep (L<-1) → over the rim (0) → tips (0.9) and pours sand
  const by = KEY(L, [[-2.2, -2.5], [-.9, -1.6], [0, 1.45], [.35, 2.15], [2.5, 2.15]]);
  const tilt = KEY(L, [[0, 0], [.8, 0], [1.15, -1.25], [2.5, -1.35]]);
  wellTop(WX, L, { spin: -by * 2.2 });
  const hx = KEY(L, [[-2.2, -4.4], [-1.0, -1.4], [1.5, -1.4], [1.75, -2.0], [2.5, -2.0]]); const walking = L < -1.0;
  const ex = EXP(L, [[-3, 'calm'], [-1.0, 'normal'], [.15, 'think'], [.85, 'wide'], [1.45, 'worried']]);
  const ar = walking ? GEST(L, [[-3, 'stand']]) : L < .9 ? pullA(L) : GEST(L, [[.9, [[1.5, .4], [1.3, .5]]], [1.45, 'cheeks']]);
  const r = host(hx, 0, L, { walk: walking, walkPh: WP(hx + 4.4), arms: ar, expr: ex, look: L < .9 ? [1, .5] : [1, -.5], sacc: L > .9 ? 0 : 1, lean: L < .9 && !walking ? -.12 : (L > 1.45 ? -.08 : 0), sweat: L > 1.2 });
  const pul = [WX - .1, 4.2];
  if (!walking) { rope(r.hf, pul); rope(r.hb, [r.hf[0] - .5, r.hf[1] - 1.2]); grip(r.hf); grip(r.hb); }
  const bx = WX + (L > .8 ? KEY(L, [[.8, 0], [1.2, -.55]]) : 0);
  if (by > .95) rope(pul, [bx, by + .62]); else { rope(pul, [bx, 1.0]); inHole(() => rope([bx, 1.0], [bx, by + .62]), .95); }
  if (by > .95) bucket(bx, by, tilt, { sand: L < .9 }); else inHole(() => bucket(bx, by, 0, { sand: true }), .95);
  // sand pours over his sandals
  if (L > .95) { const q = clamp((L - .95) / .5); for (let j = 0; j < 14; j++) { const qq = fr(L * 1.8 + j / 14); if (L > 1.9) break; circ(bx - .45 - qq * .5 + Math.sin(j) * .08, by + .2 - qq * (by + .1), .06, AF.sandD, 0); } shape([[bx - 1.9, 0], [bx - 1.2, .25 * q + .05], [bx - .3, 0]], AF.sandD, .03); puff(bx - 1.2, .1, clamp((L - 1.25) / .6), .8, '210,170,110'); }
  return r;
}
const SC = {
  // 1 «تنزّل الدلو في بيرك… ويطلع لك رمل» — frame 0: bucket clears the rim; it tips; sand pours on his sandals
  hook(lt) { wellScene(lt); },
  // 2 «نخلك يذبل، وعيالك عطشانين» — a dry frond falls past him; he walks to the kids, kneels; a kid tips an empty cup
  palms(lt, d) { homeBg(lt); wellTop(-3.2, lt, { spin: 0 }); palmW(-.6, 0, 8.6, lt, 2, .95);
    const fq = clamp((lt - .15) / .9); if (fq < 1) { const fx = -.4 + fq * 1.6, fy = 9 - fq * 9; g.save(); g.translate(X(fx), Y(fy)); g.rotate(fq * 2.2); g.translate(-X(fx), -Y(fy)); line([fx - 1, fy], [fx + 1, fy + .2], '#B8944E', .2); g.restore(); } else puff(1.2, .1, clamp((lt - 1.05) / .5), .7, '210,170,110');
    const hx = KEY(lt, [[0, -.2], [.4, -.2], [1.3, 2.6]], (q) => q); const kneel = lt > 1.35;
    const r = host(hx, 0, lt, { walk: lt > .4 && lt < 1.3, walkPh: WP(hx + .2), crouch: KEY(lt, [[1.3, 0], [1.6, .55]]), arms: GEST(lt, [[0, 'shield'], [.4, 'stand'], [1.4, 'open'], [1.75, 'shrugB']]), expr: EXP(lt, [[0, 'wide'], [.9, 'worried'], [1.75, 'sad']]), look: lt < .9 ? [-.2, .8] : [1, -.2], sacc: lt < .9 ? 0 : 1 });
    const k1 = kid(4.2, 0, lt, { f: -1, robe: '#E8E2D2', expr: EXP(lt, [[0, 'sad'], [1.6, 'worried']]), arms: GEST(lt, [[0, 'present'], [1.55, [[2.0, .5], [-.1, .2]]]]), look: [1, -.2] }); cup(k1.hf[0], k1.hf[1] - .15, 1); 
    if (lt > 1.6) { for (let j = 0; j < 2; j++) circ(k1.hf[0] - .1, k1.hf[1] - .2 - fr(lt * 2 + j * .5) * .6, .04, AF.sandD, 0); }
    const k2 = kid(5.5, 0, lt, { f: -1, h: 1.9, robe: '#D9C8A8', expr: 'sad', arms: 'present', look: [1, -.1], seed: 3 }); cup(k2.hf[0], k2.hf[1] - .15, .9);
    palmW(7.6, 0, 7.8, lt, 5, .9); },
  // 3 «كيف تلقى ماي بالصحراء؟» — he rises, steps forward shading his eyes, gaze darts, lands on the horizon
  question(lt) { homeBg(lt); palmW(-4.5, 0, 8, lt, 3, .9);
    const hx = KEY(lt, [[0, 0], [.4, 0], [1.0, .5]]);
    host(hx, 0, lt, { crouch: KEY(lt, [[0, .45], [.45, 0]]), walk: lt > .4 && lt < 1.0, walkPh: WP(hx), arms: GEST(lt, [[0, 'low'], [.45, 'stand'], [1.0, SHADE]]), expr: EXP(lt, [[0, 'worried'], [1.6, 'think']]), look: lt < 1.6 ? [Math.sin(lt * 6) > 0 ? 1 : -.6, .25] : [1, .55], sacc: 0, sweat: true, as: lt > 1.6 ? .6 : 0, browUp: lt > 1.6 ? .04 : 0 }); },
  // 4 «تطالع الجبل وتقول: أكيد الماي تحته» (WIDE #1) — he walks toward the mountain foot, stops, points, sly smile; hawk passes
  mountain(lt) { sky(lt, 'day', { heat: 1, sunX: .2, sunY: .08 }); mountains(lt, { big: 2.1 });
    shape([[1, 0], [3, .8], [4.5, 2.2], [5.6, 2.0], [7, 4.2], [8.2, 3.8], [9.6, 6.6], [11, 6.0], [12.5, 9.2], [14, 8.4], [16, 11.5], [40, 12], [40, 0]], AF.rockL, .05); shape([[5, 0], [7.5, 1.6], [9, 1.4], [11, 3.4], [13, 3.0], [15, 5.2], [40, 6], [40, 0]], AF.rock, 0); for (let i = 0; i < 9; i++) line([3 + i * 1.6, .4 + i * .9], [4 + i * 1.6, .2 + i * .6], 'rgba(90,55,30,.35)', .06);
    village(lt, -14, .8, { p: .8 }); grove(lt, -20, -8, 0, 5, .85, .9, 2); ground(); heat(lt, .4, .2);
    const hx = KEY(lt, [[0, -7.5], [1.2, -3.0]], (q) => q);
    host(hx, 0, lt, { walk: lt < 1.2, walkPh: WP(hx + 7.5), arms: GEST(lt, [[0, 'stand'], [1.2, 'point']]), expr: EXP(lt, [[0, 'worried'], [1.3, 'think'], [1.9, 'sly']]), look: [1, .4], sacc: 0, sweat: lt < 1.2 });
    bird(KEY(lt, [[0, 8], [d0(lt), -6]]), 9 + Math.sin(lt) * .3, lt, 1.2); },
  // 5 «فتحفر بير عند رجل الجبل… وتطلع ناشفة» — three pick strikes (wind-up / contact / follow-through), cut-in: dry bottom, he wipes sweat
  dig1(lt, d) { footBg(lt); hole(1.5, 1.0, 0); for (const tp of [.2, .8, 1.4]) { puff(1.25, .15, clamp((lt - tp) / .45), .8, '170,120,70'); for (let j = 0; j < 6; j++) { const q = clamp((lt - tp) / .5); if (q > 0 && q < 1) circ(1.25 + (j - 2.5) * .25 * q * 2, .1 + Math.sin(Math.PI * q) * (.6 + j % 3 * .3), .07, AF.earthD, 0); } }
    const sw = (t0) => { const q = lt - t0; return q < -.3 ? 0 : q < 0 ? (q + .3) / .3 : q < .12 ? 1 - q / .12 * 1.5 : -.5 + Math.min(.5, (q - .12) * 2); };
    const k = Math.max(...[.2, .8, 1.4].map(t0 => (lt > t0 - .3 && lt < t0 + .45) ? sw(t0) : -1), 0);
    const a1 = lt < 1.85 ? .75 + k * 2.2 : 2.85; const r = host(-.1, 0, lt, { crouch: lt < 1.85 ? .15 : 0, lean: lt < 1.85 ? .08 - k * .06 : 0, arms: lt < 1.85 ? [[a1, .25], [a1 - .2, .35]] : GEST(lt, [[1.85, [[2.9, 1.9 + Math.sin(lt * 14) * .15], [-.1, .2]]]]), expr: EXP(lt, [[0, 'angry'], [1.9, 'worried']]), look: [1, -.6], sacc: 0, sweat: lt > 1.6 });
    if (lt < 1.85) { let ang = Math.atan2(-Math.cos(a1 + .25), Math.sin(a1 + .25)); const TG = [1.25, .08]; const toT = Math.atan2(TG[1] - r.hf[1], TG[0] - r.hf[0]); if (k < .25) ang = lerp(toT, ang, clamp(k / .25)); const pl = k < .25 ? lerp(Math.hypot(TG[0] - r.hf[0], TG[1] - r.hf[1]) / 1.3, 1, clamp(k / .25)) : 1; pick(r.hf, ang, pl); grip(r.hf); grip(r.hb); }
    else pick([-.9, 0], 2.0, 1); },
  // 6 «تحفر ثانية… وثالثة» — climbs out of hole 2, tosses the pick, walks to a third spot, drops into it
  dig23(lt, d) { footBg(lt); hole(-3.6, .9, 0); spoil(-2.2, 0, .8); hole(-1.0, .9, 0); spoil(.4, 0, .8); hole(2.6, .9, 0);
    const hy = KEY(lt, [[0, -1.6], [.45, 0], [1.4, 0], [1.75, -1.4]]); const hx = KEY(lt, [[0, -1.0], [.5, -.8], [1.35, 2.5], [1.75, 2.6]], (q) => q);
    line([3.9, 0], [3.9, .9], '#7A4E28', .1); rope([3.9, .8], [3.3 + Math.sin(lt * 5) * .3 * clamp(lt - 1.5), -1.2]);
    const pq = clamp((lt - .2) / .6); if (pq < 1) { g.save(); const px = lerp(-.5, -2.6, pq), py = 1.8 + Math.sin(pq * Math.PI) * 1.6 - pq * 1.6; pick([px, py], 1 + pq * 6, .8); g.restore(); } else pick([-3.2, .05], .1, .8);
    inHole(() => host(hx, hy, lt, { walk: lt > .5 && lt < 1.35, walkPh: WP(hx + .8), arms: lt < .45 ? climbA(lt) : GEST(lt, [[.45, [[2.4, .4], [-.1, .2]]], [.9, 'stand'], [1.45, 'up']]), expr: EXP(lt, [[0, 'angry'], [.9, 'think'], [1.4, 'angry']]), look: lt < .9 ? [-1, 0] : [1, -.3], sacc: 0, hop: sinp(lt, 1.4, 1.65) * .5, sweat: true }), hy < -.05 ? 0 : -9); },
  // 7 «لين يطلع الطين مبلول» — ECU: his fist squeezes dark wet mud, a drop falls, joy + hop
  mud(lt) { footBg(lt); hole(1.6, 1.4, .35);
    const cr = KEY(lt, [[0, .7], [1.3, .7], [1.6, 0]]); const r = host(-.2, 0, lt, { crouch: cr, hop: sinp(lt, 1.45, 1.85) * .4, arms: GEST(lt, [[0, [[1.4, .6], [1.1, .6]]], [1.4, 'vee']]), expr: EXP(lt, [[0, 'think'], [.7, 'wide'], [1.3, 'joy']]), look: lt < 1.3 ? [1, -.4] : [1, .3], sacc: 0, browUp: .03 });
    const sq = sinp(lt, .3, 1.2); if (lt < 1.4) { ell(r.hf[0] + .1, r.hf[1], .2 - sq * .05, .14 + sq * .02, '#4A3A2A', .03); grip(r.hf, 1.3); for (let j = 0; j < 2; j++) ell(r.hf[0] + .05 + j * .12, r.hf[1] - .12 - sq * .1, .05, .07, '#3A2A1E', 0); }
    const dq = clamp((lt - .9) / .35); if (dq < 1 && lt > .9) ell(r.hf[0] + .1, r.hf[1] - .2 - dq * (r.hf[1] - .2), .07, .1, AF.water, 0); else if (lt > .9) splash(r.hf[0] + .1, .05, clamp((lt - 1.25) / .5), .35, 8); },
  // 8 «هذي بير الأم…» — cutaway: the mother well reaches the water layer, water seeps in and rises; the trial holes stayed dry (✗)
  mother(lt) { section(lt, { trials: [-6.5, -3.5], mdig: 1, mwl: KEY(lt, [[0, SEC.y0 - .5], [1.6, SEC.y0 + 1.4]]), tun: 0 });
    for (let j = 0; j < 6; j++) { const q = fr(lt * 1.2 + j / 6); circ(SEC.mw - .9 + q * .4 + (j % 2) * 1.4 * (1 - q), SEC.y0 - .2 + (j % 3) * .2, .07, 'rgba(200,235,255,.8)', 0); }
    host(-9.0, 0, lt, { h: 1.6, f: -1, arms: GEST(lt, [[0, 'low'], [.8, 'vee']]), expr: EXP(lt, [[0, 'think'], [.8, 'joy']]), look: [1, -.9], sacc: 0, hop: sinp(lt, .8, 1.1) * .4 });
    markPill(false, .78, .3, clamp((lt - 1.3) / .3)); },
  // 9 «وتخليها كم يوم تتأكد إن مايها ثابت…» — night: he waits by his oil lamp; day breaks; bucket comes up full (✓)
  wait(lt, d) { const dk = clamp((lt - .7) / .6); sky(lt, 'night', { mx: .8 }); g.globalAlpha = dk; sky(lt, 'day'); g.globalAlpha = 1;
    mountains(lt, { big: 1, night: dk < .5 }); shape([[3, 0], [7, 2.5], [12, 6], [40, 7], [40, 0]], AF.rockL, .05); ground(); wellTop(1.2, lt, { spin: lt * 3 });
    const by = KEY(lt, [[0, 3.2], [1.5, 3.2], [1.75, -.5], [2.0, -.5], [2.4, 1.6]]);
    const r = host(-1.4, 0, lt, { crouch: KEY(lt, [[0, .6], [1.0, .6], [1.3, 0]]), arms: lt < 1.3 ? GEST(lt, [[0, 'cross']]) : pullA(lt), expr: EXP(lt, [[0, 'sleep'], [.8, 'calm'], [1.9, 'wide'], [2.2, 'joy']]), look: [1, .3], lean: lt > 1.3 ? -.1 : .05 });
    if (lt > 1.3) { rope(r.hf, [1.1, 4.2]); grip(r.hf); grip(r.hb); }
    rope([1.1, 4.2], [1.2, by + .6]); if (by > .95) bucket(1.2, by, 0, { water: true }); else inHole(() => bucket(1.2, by, 0, { water: true }), .95);
    if (lt > 2.1) splash(1.2, by + .3, clamp((lt - 2.1) / .4), .4, 6);
    oilLamp(-.2, .05, lt, 1 - dk); tintNight(.55 * (1 - dk)); if (dk < 1) { g.save(); g.globalCompositeOperation = 'lighter'; glow(.3, .4, 3.5, 'rgba(255,170,70,A)', .35 * (1 - dk)); g.restore(); }
    markPill(true, .78, .3, clamp((lt - 2.2) / .3)); },
  // 10 «بس الماي بعيد عن مزرعتك…» — he staggers with two water skins on a pole; one leaks; he slumps, drops the pole, idea face
  far(lt, d) { sky(lt, 'day', { heat: 1 }); mountains(lt, { big: .8 }); layer(.45, () => { for (let i = 0; i < 6; i++) palmW(30 + i * 2.4, 0, 6, lt, i, .85); mudHouse(26, 29, 2.4); }); ground(); heat(lt, .4, .2);
    const hx = KEY(lt, [[0, -4.6], [1.7, -.6], [d, -.4]], (q) => q); const drop = lt > 2.55;
    const r = host(hx, 0, lt, { walk: lt < 1.7, walkPh: WP(hx + 4.6), crouch: KEY(lt, [[1.6, 0], [1.9, .35], [2.5, .3], [2.7, .1]]), lean: lt < 1.7 ? .1 + Math.sin(lt * 5) * .04 : .05, arms: drop ? GEST(lt, [[2.55, 'low'], [3.0, 'think']]) : [[2.7, .9], [2.5, 1.0]], expr: EXP(lt, [[0, 'worried'], [1.7, 'sad'], [2.6, 'think'], [3.2, 'wide']]), look: lt < 2.6 ? [1, -.2] : [1, -.8], sacc: 0, sweat: true, as: lt > 2.6 ? .6 : 0 });
    const sh = [r.hc[0], r.hc[1] - .55]; const leak = clamp((lt - .6) / 2);
    if (!drop) { line([sh[0] - 1.6, sh[1] + .05], [sh[0] + 1.6, sh[1] - .05], '#7A4E28', .12); qirba(sh[0] - 1.5, sh[1] - .7 + Math.sin(lt * 6) * .05, .1, 1); qirba(sh[0] + 1.5, sh[1] - .7 + Math.sin(lt * 6 + 1) * .05, -.1, 1 - leak);
      if (lt > .6) { const sx = sh[0] + 1.3, sy = sh[1] - 1.0; for (let j = 0; j < 6; j++) { const q = fr(lt * 2.2 + j / 6); circ(sx - q * .3, sy - q * sy, .05, AF.water, 0); } ell(sx - .4, .02, .4 + leak * .6, .08, 'rgba(90,60,30,.6)', 0); } }
    else { line([hx - 1.4, .1], [hx + 1.8, .15], '#7A4E28', .12); qirba(hx - 1.2, .3, 0, 1); qirba(hx + 1.6, .25, 0, .1); puff(hx, .1, clamp((lt - 2.55) / .5), .8, '210,170,110'); } },
  // 11 «فتحفر نفق تحت الأرض» — cutaway: the tunnel grows from the mother well toward the farm; tiny him digging at the face
  tunnel(lt) { const tg = KEY(lt, [[0, .12], [2.2, .62]]);
    section(lt, { tun: tg, digger: (x, y) => { const k = Math.sin(lt * 12); person(x, y, HOST({ h: .72, t: lt, crouch: .45, arms: [[1.6 + k * .9, .3], [1.4 + k * .9, .4]], expr: 'angry' })); const fx = x + .45; for (let j = 0; j < 3; j++) { const q = fr(lt * 2.4 + j / 3); circ(fx - q * .6, y + .3 + Math.sin(q * 3) * .3, .06, AF.earthD, 0); } } });
    layer(.6, () => { for (let i = 0; i < 5; i++) palmW(15 + i * 2.2, 0, 4.5, lt, i, .8); }); },
  // 12 «ينزل شوي شوي، والماي يمشي فيه بروحه» — the water front runs down the gentle slope by itself; he walks above it and points
  slope(lt, d) { const wf = KEY(lt, [[0, .02], [2.5, .62]], (q) => q); section(lt, { tun: 1, wf, shafts: 0 });
    const xw = lerp(SEC.mw, SEC.end, wf); const hx = xw - .4;
    host(hx, 0, lt, { h: 1.7, walk: lt < 1.8, walkPh: WP(hx - SEC.mw, 1.7), arms: GEST(lt, [[0, 'stand'], [1.8, [[1.3, .1], [-.1, .2]]]]), expr: EXP(lt, [[0, 'think'], [1.8, 'happy']]), look: [1, -.8], sacc: 0 });
    // gentle slope marker
    line([SEC.mw + 2, tunY(SEC.mw + 2) - .5], [SEC.mw + 8, tunY(SEC.mw + 8) - .5], 'rgba(255,255,255,.55)', .06); },
  // 13 «بس جوّا النفق الهوا يخنقك، والتراب…» — dark tunnel, only his lamp: the flame shrinks, he coughs, turns: spoil blocks the way
  choke(lt, d) { const fy = tunnelIn(lt, { slope: .04 });
    shape([[-6.5, fy(-6.5)], [-4.6, fy(-4.6) + 2.6], [-3.4, fy(-3.4) + 3.4], [-2.2, fy(-2.2)]], AF.earthD, .05); for (let j = 0; j < 5; j++) circ(-4.4 + j * .5, fy(-4) + .4 + (j % 2) * .5, .22, '#6A4422', .03);
    const hx = KEY(lt, [[0, 1.3], [1.0, .5], [2.0, .2]]); const turn = lt > 2.0;
    const r = host(hx, fy(hx), lt, { f: turn ? -1 : 1, crouch: turn ? .5 : .72, lean: turn ? .15 : .33 + Math.sin(lt * 7) * .03, arms: GEST(lt, [[0, [[1.4, .5], [1.2, .3]]], [1.15, [[1.7, 2.2], [1.1, .6]]], [2.0, 'shield']]), expr: EXP(lt, [[0, 'worried'], [1.15, 'sad'], [2.05, 'wide']]), look: turn ? [1, -.2] : [1, -.3], sacc: 0, sweat: true, tilt: sinp(lt, 1.15, 1.6) * .2 });
    const lk = KEY(lt, [[0, 1], [1.2, .42], [d, .38]]); oilLamp(hx + 1.3, fy(hx + 1.3) + .05, lt, lk);
    if (lt > 1.15 && lt < 1.8) puff(r.hc[0] + .5, r.hc[1] - .3, clamp((lt - 1.15) / .6), .5, '200,190,170');
    darkness(turn ? hx - 1.6 : hx + 1.6, fy(hx) + .8, turn ? 5.5 : 4.8 * lk + 1.2, turn ? .85 : .93); },
  // 14 «فتفتح فتحات من فوق» — cutaway: shafts punch up one after another, spoil rings on top
  shafts(lt) { const ns = KEY(lt, [[0, 0], [1.7, 1]], (q) => q); const xs = section(lt, { tun: 1, wf: 0, shafts: ns, air: true });
    const i = Math.min(xs.length - 1, Math.floor(ns * xs.length)); const x = xs[i]; host(x + .6, 0, lt, { h: 1.6, arms: (q) => [[1.2 + Math.sin(q * 12) * .5, .3], [1.0 + Math.sin(q * 12) * .5, .4]], expr: 'angry', look: [1, -.8], sacc: 0 }); },
  // 15 «تطلّع منها التراب، ويدخل منها الهوا» — under a shaft: he fills the basket, it rises up the shaft; daylight floods in, the flame grows
  basket(lt, d) { const fy = tunnelIn(lt, { slope: .04, shaft: 1.0, beam: KEY(lt, [[0, .05], [1.5, .1], [1.9, 1]]) });
    const hx = KEY(lt, [[0, -1.6], [.45, -.1]]); const by = KEY(lt, [[0, fy(.9) + 1.4], [1.05, fy(.9) + 1.4], [1.9, 7.5]]);
    const r = host(hx, fy(hx), lt, { walk: lt < .45, walkPh: WP(hx + 1.6), crouch: KEY(lt, [[.4, 0], [.6, .3], [1.0, .3], [1.2, 0]]), arms: GEST(lt, [[0, 'stand'], [.5, 'carry'], [1.1, 'up'], [1.9, 'open']]), expr: EXP(lt, [[0, 'worried'], [1.1, 'think'], [1.9, 'joy']]), look: lt < 1.1 ? [1, -.3] : [.3, 1], sacc: 0, nod: lt > 2.1 ? .4 : 0 });
    rope([.95, 9], [.95, by + .4]); basketD(.95, by, .8, 1);
    const lk = KEY(lt, [[0, .45], [1.9, .45], [2.3, 1]]); oilLamp(-2.4, fy(-2.4) + .05, lt, lk);
    darkness(.6, fy(.6) + 2.2, KEY(lt, [[0, 4.2], [1.9, 4.2], [2.3, 7.5]]), .9); },
  // 16 «وإذا الصخر لين…» — grit trickles from the soft-rock roof, a chunk falls, he steps back and shields his head
  roof(lt, d) { const fy = tunnelIn(lt, { slope: .04 }); oilLamp(-2.6, fy(-2.6) + .05, lt, .9);
    if (lt > .3) grit(.6, fy(.6) + 4.4, fy(.6) + .2, lt, clamp((lt - .3) / .3));
    const cq = clamp((lt - .9) / .32); const cy = lerp(fy(.9) + 4.3, fy(.9) + .35, cq * cq); g.save(); g.translate(X(.9), Y(cy)); g.rotate(cq * 1.2); g.translate(-X(.9), -Y(cy)); shape([[.5, cy], [1.3, cy + .1], [1.2, cy + .5], [.6, cy + .45]], '#6E5034', .04); g.restore(); puff(.9, fy(.9) + .2, clamp((lt - 1.22) / .6), 1, '140,110,80');
    const hx = KEY(lt, [[0, .1], [.95, .1], [1.3, -1.3]]); host(hx, fy(hx), lt, { crouch: .2, arms: GEST(lt, [[0, 'low'], [.4, 'think'], [1.25, 'shield']]), expr: EXP(lt, [[0, 'normal'], [.4, 'worried'], [1.0, 'wide']]), look: lt < 1.0 ? [.4, 1] : [1, .3], sacc: 0, hop: sinp(lt, 1.0, 1.3) * .2 });
    darkness(-1.5, fy(-1.5) + 1.8, 6.2, .9); },
  // 17 «تسند السقف بجذوع النخل وصفايح حجر عشان ما ينهار» — he carries a trunk in, jams it upright, slides a stone slab on top; the trickle stops
  props(lt, d) { const fy = tunnelIn(lt, { slope: .04, props: [[1.2, KEY(lt, [[0, 0], [.45, 0], [.5, .6], [.9, 1]])]] }); oilLamp(-2.8, fy(-2.8) + .05, lt, .9);
    
    if (lt < 1.9) grit(1.2, fy(1.2) + 4.4, fy(1.2) + .2, lt, 1 - clamp((lt - 1.55) / .3));
    const hx = KEY(lt, [[0, -3.4], [.45, .1], [.95, .1], [1.25, .2]], (q) => q); const r = host(hx, fy(hx), lt, { walk: lt < .45, walkPh: WP(hx + 3.4), arms: GEST(lt, [[0, 'carry'], [.5, 'push'], [.95, [[2.1, .4], [1.9, .5]]], [1.25, [[2.7, .2], [2.5, .3]]], [1.6, 'stand'], [1.9, 'present']]), expr: EXP(lt, [[0, 'angry'], [1.0, 'think'], [1.9, 'proud']]), look: lt < 1.0 ? [1, 0] : [.5, 1], sacc: 0, nod: lt > 1.9 ? .6 : 0 });
    if (lt < .45) { rect(r.hf[0] - 1.6, r.hf[1] - .2, 3.0, .44, '#8A6236', .04); grip(r.hf); }
    if (lt > .95 && lt < 1.6) { const k = clamp((lt - 1.0) / .55); const cx = lerp(r.hf[0] - .2, 1.2, ss(k)), cy = lerp(r.hf[1] + .05, fy(1.2) + 4.15, ss(k)); rect(cx - 1.1, cy, 2.2, .35, '#8E8478', .04); if (k < .98) { grip([cx - .9, cy + .05]); grip([cx + .2, cy + .05]); } }
    darkness(-1.0, fy(-1.0) + 2.0, 7, .88); },
  // 18 «بس قدامك وادي… وإذا جا السيل يكسر قناتك» (WIDE #2, storm) — flood rushes down the wadi and smashes the open channel; he runs back up the bank
  wadi(lt, d) { sky(lt, 'storm'); mountains(lt, { big: 1 }); ground(); wadiBed(lt, 2, 12, { depth: 2.6, flood: KEY(lt, [[0, 0], [1.1, 0], [1.8, .85]]) });
    for (let j = 0; j < 30; j++) { const q = fr(lt * 2.5 + j / 30); line([-12 + j * 1.1 + q, 14 - q * 16], [-12.3 + j * 1.1 + q, 13.4 - q * 16], 'rgba(200,210,230,.45)', .04); }
    const brk = lt > 1.9; channel(lt, -16, brk ? -.2 : 3.4, 0, 1); if (brk) { const q = clamp((lt - 1.9) / .8); for (let j = 0; j < 6; j++) { const x0 = -.1 + j * .6; g.save(); const px = x0 - q * (1.2 + j * .35), py = -.25 + Math.sin(Math.min(1, q * 1.3) * Math.PI) * (.6 + (j % 3) * .4); g.translate(X(px), Y(py)); g.rotate(q * (j % 2 ? 2.5 : -2)); g.translate(-X(px), -Y(py)); rect(px - .28, py - .15, .56, .3, AF.stoneD, .03); g.restore(); } shape([[-.2, 0], [3.4, 0], [3.4, .35 + .3 * Math.sin(lt * 8)], [1.2, .5 + .25 * Math.sin(lt * 9)], [-.2, .2]], '#A27A4C', .04); splash(-.1, .2, clamp((lt - 1.9) / .6), 1.6, 14); }
    const hx = KEY(lt, [[0, -.6], [1.2, -.6], [2.6, -3.0]], (q) => q); host(hx, 0, lt, { f: lt > 1.2 ? -1 : 1, walk: lt > 1.2, walkPh: WP(hx + .6), lean: lt > 1.2 ? .15 : 0, arms: lt > 1.2 ? runA(lt) : GEST(lt, [[0, 'present']]), expr: EXP(lt, [[0, 'think'], [1.1, 'wide'], [1.9, 'worried']]), look: [lt > 1.2 ? -1 : 1, 0], sacc: 0 });
    markPill(false, .75, .28, clamp((lt - 2.0) / .3)); },
  // 19 «فتسوي مثل بعض الأفلاج: مجرى مسكّر تحت الوادي» — cutaway: covered conduit dives under the bed; water enters the high inlet while the flood runs above
  siphon(lt, d) { siphonSet(lt, KEY(lt, [[0, 0], [1.2, .05], [d, .62]]), 1);
    const hx = KEY(lt, [[0, -8.2], [1.0, -6.6]]); host(hx, 0, lt, { h: 1.9, walk: lt < 1.0, walkPh: WP(hx + 8.2, 1.9), arms: GEST(lt, [[0, 'stand'], [1.0, 'point']]), expr: EXP(lt, [[0, 'think'], [1.2, 'happy']]), look: [1, -.6], sacc: 0 }); },
  // 20 «مدخله أعلى من مخرجه، فيطلع الماي من الجهة الثانية» — dashed levels: inlet higher than outlet; water rises at the outlet; he cheers (✓)
  siphon2(lt, d) { siphonSet(lt, KEY(lt, [[0, .62], [1.3, 1]]), 1, true);
    const hx = KEY(lt, [[0, 3.4], [1.3, 6.2]]); host(hx, -.6, lt, { h: 1.9, walk: lt < 1.3, walkPh: WP(hx - 3.4, 1.9), lean: lt < 1.3 ? .12 : 0, arms: lt < 1.3 ? runA(lt) : GEST(lt, [[1.3, 'open'], [2.0, 'pump']]), expr: EXP(lt, [[0, 'wide'], [1.3, 'happy'], [2.0, 'joy']]), look: [1, -.4], sacc: 0, hop: sinp(lt, 2.0, 2.4) * .4 });
    markPill(true, .78, .3, clamp((lt - 2.1) / .3)); },
  // 21 «وأخيرًا… الماي يطلع في مزرعتك» — water bursts into the farm channel; he runs beside the front; kids splash; palms perk up
  arrive(lt, d) { const wilt = KEY(lt, [[0, .85], [1.9, .85], [2.7, 0]]); farm(lt, { wilt, village: true, palmsAt: [[-7, 8, 1], [9, 8.6, 2]] });
    const wf = KEY(lt, [[0, .3], [1.9, .66], [2.4, 1]], (q) => q); channel(lt, -12, 14, -1.2, wf); const xw = lerp(-12, 14, wf);
    const hx = KEY(lt, [[0, -3.2], [1.9, 3.6]], (q) => q); host(hx, -1.0, lt, { walk: lt < 1.9, walkPh: WP(hx + 12), lean: lt < 1.9 ? .14 : 0, arms: lt < 1.9 ? runA(lt) : 'vee', expr: EXP(lt, [[0, 'wide'], [.6, 'happy'], [1.9, 'joy']]), look: [1, -.3], sacc: 0, hop: sinp(lt, 1.9, 2.3) * .4 });
    for (const [kx, sd] of [[5.6, 0], [6.9, 3]]) { const wet = xw > kx; const r = kid(kx, -1.0, lt, { f: -1, seed: sd, arms: wet ? 'pump' : 'present', expr: wet ? 'joy' : 'wide', hop: wet ? Math.abs(Math.sin(lt * 6 + sd)) * .25 : 0 }); if (wet) splash(kx, -1.2, fr(lt * 1.6 + sd * .3), .6, 8); } },
  // 22 «بس جيرانك يبون نصيبهم، وتبدأ الهوشة» — two neighbours shovel the water each way; shovels clash; he steps between, hands up
  quarrel(lt, d) { farm(lt, { wilt: 0, palmsAt: [[-8, 8, 1], [8.5, 8, 2]] }); channel(lt, -14, 14, -1.3, 1); sluice(0, -1.4, sinp(lt, .5, 1.6) * .6, 1.1);
    const pushK = Math.sin(lt * 5);
    const a = villager(-3.3 + pushK * .15, -1.0, lt, { f: 1, robe: ROBES[0], expr: EXP(lt, [[0, 'angry'], [2.0, 'worried']]), arms: (q) => [[1.1 + Math.sin(q * 5) * .3, .3], [.7 + Math.sin(q * 5) * .3, .9]], look: [1, -.2], seed: 1 });
    shovel(a.hb, Math.atan2(a.hf[1] - a.hb[1], a.hf[0] - a.hb[0]), 1.1); grip(a.hf); grip(a.hb); const b = villager(3.3 - pushK * .15, -1.0, lt, { f: -1, robe: ROBES[3], expr: EXP(lt, [[0, 'angry'], [2.0, 'sad']]), arms: (q) => [[1.1 - Math.sin(q * 5) * .3, .3], [.7 - Math.sin(q * 5) * .3, .9]], look: [1, -.2], seed: 4 }); shovel(b.hb, Math.atan2(b.hf[1] - b.hb[1], b.hf[0] - b.hb[0]), 1.1); grip(b.hf); grip(b.hb);
    if (lt > 1.5 && lt < 1.9) { sparks(0, 1.4, clamp((lt - 1.5) / .4), .6, 10); }
    const hx = KEY(lt, [[0, -5.8], [1.0, 0]], (q) => q);
    host(hx, -1.0, lt, { walk: lt < 1.0, walkPh: WP(hx + 5.8), lean: lt < 1.0 ? .12 : 0, arms: lt < 1.0 ? runA(lt) : GEST(lt, [[1.0, 'shield'], [1.7, 'up']]), expr: EXP(lt, [[0, 'worried'], [1.6, 'angry']]), look: [Math.sin(lt * 4) > 0 ? 1 : -1, .1], sacc: 0 }); },
  // 23 «فتقسمون الماي بالوقت: بالنهار تراقبون ظل العمود» — pole shadow slides to a marker stone; he walks to the gate and opens it; water turns
  sundial(lt, d) { farm(lt, { wilt: 0, sunX: .15, sunY: .1, palmsAt: [[-9, 8, 1], [10, 8, 2]] }); channel(lt, -16, 16, -1.6, 1);
    const sl = KEY(lt, [[0, 4.4], [1.6, 1.6]], (q) => q); sundial(-4.2, 0, lt, sl, { stones: [.8, 1.6, 2.4, 3.2, 4.0] }); if (lt > 1.6) { g.save(); g.globalCompositeOperation = 'lighter'; glow(-4.2 + 1.6, .05, 1.2, 'rgba(255,230,140,A)', .7 * Math.max(pulse(lt, 1.6, .1, .9), .35)); g.restore(); }
    const op = KEY(lt, [[0, 0], [2.3, 0], [2.7, 1]]); sluice(2.4, -1.9, op, 1); if (op > .5) { shape([[2.2, -1.6], [2.7, -1.6], [4.5, -3.5], [3.6, -3.5]], AF.water, 0); splash(4, -3.4, fr(lt * 1.7), .5, 6); }
    const hx = KEY(lt, [[0, -3.2], [.8, -3.2], [2.1, 1.6]], (q) => q); const rS = host(hx, -.2, lt, { walk: lt > .8 && lt < 2.1, walkPh: WP(hx + 3.2), crouch: KEY(lt, [[2.1, 0], [2.3, .35], [d, .3]]), arms: GEST(lt, [[0, 'think'], [.8, 'stand'], [2.2, 'pull'], [2.8, 'present']]), expr: EXP(lt, [[0, 'think'], [1.6, 'wide'], [2.4, 'happy']]), look: lt < 1.7 ? [-1, -.7] : [1, -.4], sacc: 0 }); if (lt > 2.15) { const gy = -1.9 + .35 + op * .8 + .35; line(rS.hf, [2.4, gy], '#6A4422', .08); grip(rS.hf); grip(rS.hb); } },
  // 24 «وببعض القرى، بالليل تضبطون دور الماي بطلوع نجوم تعرفونها» — night: a bright star rises over a horizon marker; he walks out with a lantern, points up
  stars(lt, d) { farm(lt, { mode: 'night', wilt: 0, moon: false, palmsAt: [[-9, 8, 1]] });
    shape([[3.5, 4.2], [4.3, 4.2], [4.1, 5.4], [3.7, 5.4]], '#3A3A55', .04);
    const sy = KEY(lt, [[0, 3.4], [2.1, 6.6]]); g.save(); g.globalCompositeOperation = 'lighter'; glow(3.9, sy, 1.6, 'rgba(220,235,255,A)', .7); g.restore(); star(3.9, sy, .32, '#FFFFFF');
    tintNight(.35); const hx = KEY(lt, [[0, -4.6], [1.2, -1.6]], (q) => q);
    const r = host(hx, 0, lt, { walk: lt < 1.2, walkPh: WP(hx + 4.6), arms: GEST(lt, [[0, 'carry'], [1.3, [[2.3, .3], [1.1, .5]]]]), expr: EXP(lt, [[0, 'calm'], [1.4, 'wide'], [1.8, 'happy']]), look: [1, .8], sacc: 0 });
    lantern(r.hb[0] + .1, r.hb[1] - .5, lt, .8, 1); darkness(r.hb[0], r.hb[1], 9, .55, '6,10,30'); },
  // 25 «تضبطون دور الماي…» — close: lantern down, he switches the sluice; water turns to the neighbour's plot; the neighbour nods
  lantern(lt, d) { farm(lt, { mode: 'night', wilt: 0, moon: false, village: false, palmsAt: [] }); channel(lt, -10, 10, -1.2, 1);
    const sw = KEY(lt, [[0, 0], [.9, 0], [1.3, 1]]); sluice(-.2, -1.5, 1 - sw, .9); sluice(1.7, -1.5, sw, .9);
    if (sw < .5) shape([[-.4, -1.0], [.1, -1.0], [-1.6, -3.2], [-2.4, -3.2]], AF.water, 0); else shape([[1.5, -1.0], [2.0, -1.0], [3.2, -3.2], [2.4, -3.2]], AF.water, 0);
    tintNight(.35);
    const r = host(.5, 0, lt, { crouch: KEY(lt, [[0, 0], [.3, .45]]), arms: GEST(lt, [[0, 'carry'], [.35, 'low'], [.9, 'pull'], [1.5, 'present']]), expr: EXP(lt, [[0, 'calm'], [1.3, 'happy']]), look: lt < 1.3 ? [1, -.6] : [1, .1], sacc: 0 });
    lantern(-.9, .45, lt, .8, 2);
    villager(4.0, 0, lt, { f: -1, robe: ROBES[5], expr: EXP(lt, [[0, 'normal'], [1.5, 'happy']]), arms: GEST(lt, [[0, 'stand'], [1.5, 'wave']]), nod: lt > 1.5 ? .6 : 0, look: [1, -.2] });
    darkness(-.4, 1.0, 7.5, .6, '6,10,30'); },
  // 26 «بس الماي صار كنز، والكل يطمع فيه» — dusk: masked raiders creep to the channel, one lifts a shovel; he spins round
  raiders(lt, d) { farm(lt, { mode: 'dusk', wilt: 0, palmsAt: [[-8, 8, 1]] }); channel(lt, -16, 16, -1.2, 1);
    for (const [x0, sd] of [[6.6, 0], [8.2, 2]]) { const x = KEY(lt, [[0, x0], [1.1, x0 - 2.4]], (q) => q); const r = raider(x, -1.0, lt, { f: -1, walk: lt < 1.1, walkPh: WP(x0 - x, 3.2), crouch: .3, lean: .15, seed: sd, arms: sd === 0 ? GEST(lt, [[0, 'low'], [1.2, 'up']]) : 'low', expr: 'sly', look: [1, -.4] }); if (sd === 0) shovel(r.hf, lt > 1.2 ? 1.9 : -2.4, .9); }
    const turn = lt > 2.0; host(-5.0, -.6, lt, { f: turn ? 1 : -1, arms: GEST(lt, [[0, 'low'], [2.0, 'shield']]), expr: EXP(lt, [[0, 'calm'], [2.05, 'wide']]), look: [1, 0], sacc: 0, hop: sinp(lt, 2.0, 2.3) * .3 }); },
  // 27 «فتبنون أبراج مراقبة تحرس الفلج» — night: he climbs onto the tower platform, the torch flares, he shouts; the raiders run off
  tower(lt, d) { farm(lt, { mode: 'night', wilt: 0, moon: true, village: false, palmsAt: [[-6, 7, 1]] }); channel(lt, -16, 16, -.6, 1);
    towerB(0, 0, 1, lt, { night: true }); tintNight(.3);
    const hy = KEY(lt, [[0, 6.2], [.4, 8.1]]); const r = host(.2, hy, lt, { arms: lt < .4 ? climbA(lt) : GEST(lt, [[.4, 'up'], [1.0, [[2.9, .2], [1.3, .4]]]]), expr: EXP(lt, [[0, 'angry'], [1.0, 'angry']]), look: [1, -.5], sacc: 0, talk: lt > 1.0 && lt < 1.8 ? 1 : 0 });
    torch(r.hf[0], r.hf[1] - .3, lt, KEY(lt, [[0, .6], [.35, 1.1]])); if (lt > 1.0) arcs(r.hc[0] + .5, r.hc[1], clamp((lt - 1.0) / .7), 1.2, 1, '255,230,170');
    for (const [x0, sd] of [[5.5, 0], [7.0, 2]]) { const x = KEY(lt, [[0, x0], [1.5, x0], [d, x0 + 6]], (q) => q); const run = lt > 1.5; raider(x, 0, lt, { f: run ? 1 : -1, walk: run, walkPh: WP(x - x0, 3.2), lean: run ? .15 : 0, arms: run ? runA(lt + sd) : 'shield', expr: run ? 'wide' : 'sly', look: [1, .1], seed: sd }); }
    darkness(r.hf[0], r.hf[1] + .8, 12, .55, '6,10,30'); },
  // 28 «تقول اليونسكو إن عُمان فيها حوالي ثلاث آلاف فلج…» (WIDE #3, today) — green oasis, channels glint, towers far; he walks through
  today(lt, d) { farm(lt, { wilt: 0, vx: 8, palmsAt: [[-10, 8.5, 1], [11, 8, 2]] }); layer(.6, () => { towerB(-14, 0, .7, lt); towerB(16, 0, .6, lt); });
    for (const [y, x0] of [[-1.0, -18], [-2.6, -12], [-4.4, -20]]) channel(lt, x0, 20, y, 1);
    const hx = KEY(lt, [[0, -5], [d, -1.2]], (q) => q); host(hx, -.6, lt, { walk: true, walkPh: WP(hx + 5), arms: GEST(lt, [[0, 'stand'], [1.2, 'present']]), expr: EXP(lt, [[0, 'calm'], [1.2, 'proud']]), look: [1, .1] });
    flock(lt, -10, 13, 1.6, 4, .8, 2); },
  // 29 «…للحين شغالة» — medium: clean channel today, kids splash, he walks along and smiles
  today2(lt, d) { farm(lt, { wilt: 0, palmsAt: [[-6, 8.4, 1], [8, 8, 3]] }); channel(lt, -14, 14, -1.3, 1);
    const hx = KEY(lt, [[0, -2.4], [d, 1.3]], (q) => q); host(hx, -.8, lt, { walk: true, walkPh: WP(hx + 2.4), arms: GEST(lt, [[0, 'stand'], [1.5, 'present']]), expr: EXP(lt, [[0, 'calm'], [1.5, 'happy']]), look: [1, -.2] });
    for (const [kx, sd] of [[4.2, 1], [5.6, 2]]) { kid(kx, -1.0, lt, { f: -1, seed: sd, arms: 'pump', expr: 'joy', hop: Math.abs(Math.sin(lt * 6 + sd)) * .25 }); splash(kx - .2, -1.2, fr(lt * 1.4 + sd * .4), .6, 8); } },
  // 30 «وفي ألفين وستة، دخلت خمسة منها قائمة التراث العالمي» — visitors arrive, one photographs the channel, he nods proudly
  y2006(lt, d) { farm(lt, { wilt: 0, palmsAt: [[-8, 8.4, 1], [9, 8, 3]] }); channel(lt, -14, 14, -1.3, 1);
    const hx = KEY(lt, [[0, -1.0], [1.2, -.4]]); host(hx, -.8, lt, { walk: lt < 1.2, walkPh: WP(hx + 1), arms: GEST(lt, [[0, 'present'], [1.6, 'talkL'], [2.5, 'cross']]), expr: EXP(lt, [[0, 'happy'], [2.5, 'proud']]), look: [1, 0], nod: lt > 2.5 ? .5 : 0 });
    const vx = KEY(lt, [[0, 7.5], [1.2, 3.2]], (q) => q); const v = visitor(vx, -.8, lt, { f: -1, walk: lt < 1.2, walkPh: WP(7.5 - vx, 3.1), robe: '#5E8A9A', hat: 'straw', arms: lt > 1.2 ? [[1.6, .7], [1.4, .8]] : 'stand', expr: EXP(lt, [[0, 'happy'], [1.4, 'wide']]), look: [1, -.4] });
    if (lt > 1.2) phone(v.hf[0], v.hf[1] + .1, pulse(lt, 1.45, .05, .35)); visitor(KEY(lt, [[0, 9.5], [1.4, 5.0]], (q) => q), -.8, lt, { f: -1, walk: lt < 1.4, walkPh: WP(9.5 - KEY(lt, [[0, 9.5], [1.4, 5.0]], (q) => q), 3.1), robe: '#8A6AA8', expr: 'happy', arms: 'stand', look: [1, -.2], seed: 2 }); },
  // 31 «والبير اللي نشف؟ الحين الماي يمشي تحته…» — he walks back to the old well; channel water runs past it; picks up the bucket, looks in, smiles
  wellA(lt, d) { homeBg(lt, { wilt: 0 }); palmW(-6.5, 0, 8.4, lt, 2, 0); palmW(5.4, 0, 7.6, lt, 4, 0); channel(lt, -16, 16, -1.6, 1); wellTop(WX, lt, { spin: 0 });
    const hx = KEY(lt, [[0, -5.5], [1.1, -1.4]], (q) => q); const pick = lt > 1.2;
    const r = host(hx, 0, lt, { walk: lt < 1.1, walkPh: WP(hx + 5.5), crouch: sinp(lt, 1.1, 1.6) * .4, arms: GEST(lt, [[0, 'stand'], [1.1, 'low'], [1.6, [[1.4, .5], [-.1, .2]]]]), expr: EXP(lt, [[0, 'calm'], [1.6, 'think'], [2.2, 'happy']]), look: lt < 2.0 ? [1, -.3] : [1, -.7], sacc: 0 });
    if (pick) { bucket(r.hf[0] + .2, r.hf[1] - .35, 0); grip(r.hf); } else bucket(-.2, .3, .3); },
  // 32 «…وأنت ما نزّلت الدلو» — back to frame 0: he walks in, grabs the rope and hauls; ends on the exact hook frame
  loop(L) { wellScene(L); },
};
function d0(lt) { return 2.6; }
// mountain foot set for the digging shots
function footBg(lt) { sky(lt, 'day', { heat: 1, sunX: .2 }); mountains(lt, { big: 1.6 }); shape([[3.5, 0], [5, .9], [6.2, 2.1], [7.2, 1.9], [8.6, 4.0], [9.8, 3.6], [11.5, 6.8], [13, 6.2], [15, 9.5], [40, 10], [40, 0]], AF.rockL, .05); shape([[6.5, 0], [9, 2.4], [13, 4.6], [40, 5], [40, 0]], AF.rock, 0); grove(lt, -24, -8, 0, 5.5, .85, .7, 2); ground(); heat(lt, .4, .14); }
// siphon cutaway: wadi dip in the middle; inlet (left, higher) → conduit under the bed → outlet (right, lower)
function siphonSet(lt, wf, flood, levels) {
  sky(lt, 'storm'); mountains(lt, { big: .8 });
  const IN = [-8, -.9], OUT = [8, -1.5], BOT = -5.2;
  const surf = [[-40, 0], [-4.5, 0], [-3, -2.2], [3, -2.2], [4.5, -.6], [40, -.6]]; shape([...surf, [40, -30], [-40, -30]], AF.earth, 0);
  for (let k = 0; k < 4; k++) line([-40, -3 - k * 2], [40, -3.4 - k * 2], 'rgba(70,40,20,.25)', .08);
  // flood in the wadi above
  const lv = -2.2 + 1.3 * flood; const fp = []; for (let i = 0; i <= 24; i++) { const x = -3.8 + i * 8.1 / 24; fp.push([x, Math.min(lv + Math.sin(lt * 6 + x * 1.4) * .12, x < -3 ? lv : 9)]); } shape([...fp, [4.3, -2.25], [-3.8, -2.25]], 'rgba(150,115,70,.95)', 0); for (let j = 0; j < 6; j++) { const q = fr(lt * 1.6 + j / 6); ell(-3.5 + q * 7.5, lv + .05, .35, .07, 'rgba(255,240,220,.7)', 0); }
  // conduit path
  const path = [IN, [-6, -1.2], [-5, BOT], [5, BOT], [6, -1.7], OUT]; const lenTot = path.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - path[i][0], p[1] - path[i][1]), 0);
  for (const [c, w] of [['#3A2A1E', .9], ['#24160C', .6]]) { g.beginPath(); path.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.strokeStyle = c; g.lineWidth = w * cam.s; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }
  if (wf > 0) { g.save(); g.beginPath(); path.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.strokeStyle = AF.water; g.lineWidth = .44 * cam.s; g.lineJoin = 'round'; g.lineCap = 'round'; g.setLineDash([wf * lenTot * cam.s, 9999]); g.stroke();
    g.restore(); for (let j = 0; j < 14; j++) { const q = fr(lt * .22 + j / 14); if (q > wf - .01) continue; const p = pathPt(path, q); g.save(); g.translate(X(p[0]), Y(p[1])); g.rotate(-p[2]); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = .07 * cam.s; g.lineCap = 'round'; g.beginPath(); g.moveTo(-.12 * cam.s, -.1 * cam.s); g.lineTo(.04 * cam.s, 0); g.lineTo(-.12 * cam.s, .1 * cam.s); g.stroke(); g.restore(); } }
  // open channels at each end
  channel(lt, -40, IN[0] + .3, -.6, 1); channel(lt, OUT[0] - .3, 40, -1.2, wf > .97 ? clamp((wf - .97) / .03) : 0);
  if (wf > .97) splash(OUT[0] + .2, -1.2, fr(lt * 1.8), .6, 8);
  if (levels) { const k = clamp(lt / .4); g.save(); g.globalAlpha = k; g.setLineDash([.25 * cam.s, .2 * cam.s]); line([IN[0] - 1, IN[1] + .4], [OUT[0] + 3, IN[1] + .4], '#FFFFFF', .07); line([OUT[0] - 3, OUT[1] + .4], [OUT[0] + 3, OUT[1] + .4], '#F2C94A', .07); g.setLineDash([]); g.restore();
     }
}
