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
// ===== CHAPTER 1 «السلف… قبل البحر» =====
// hook + loop share one scene: frame 0 == last frame. Host in the water beside the dhow, both hands on the zabeel rope, foot in its loop, stone under.
function hookScene(L) {
  seaSet(L, { bx: 12, bf: -1, far: [[-34, .7], [-14, .5]] }, (B) => {
    const sink = L > 1.42 ? 4.2 * Math.pow(L - 1.42, 2) : 0;
    const hx = L < -1.5 ? KEY(L, [[-2.81, -2.6], [-1.5, 1.6]]) : 1.6, hy = WY - sink;
    const swim = L < -1.5;
    const ex = EXP(L, [[-2.81, 'calm'], [-1.5, 'think'], [-.55, 'worried'], [.45, 'wide'], [1.0, 'worried'], [1.45, 'wide']]);
    const ar = swim ? TREAD(L) : GEST(L, [[-1.5, TREAD(-1.5)], [-1.35, UPR], [1.42, UPR], [1.6, [[2.9, .1], [2.7, .2]]]]);
    const loopY = KEY(L, [[-1.0, -3.6], [-.3, -2.42]]) - sink;
    // stone + loop under the feet (through the water)
    const lc = zabeel([hx + .15, loopY - .78], null, L, { s: 1.1 });
    const r = hostD(hx, hy, L, { f: 1, arms: ar, expr: ex, look: L > .9 && L < 1.5 ? [.4, 1] : (L > 1.5 ? [.2, -.6] : [1, .2]), sacc: L > .9 ? 0 : 1, clip: true, basket: 0, walk: swim, walkPh: swim ? WP(hx + 2.6) : 0, h: HH, tilt: L > .9 && L < 1.5 ? -.12 : 0 });
    // rope: loop → hands → up to the sib (released at 1.42: the upper rope goes slack and drops)
    const top = [r.hf[0] + .05, 9], rel = clamp((L - 1.42) / .5);
    if (!swim || L > -1.6) { ropeP([[lc[0], lc[1] + .16], [r.hb[0], r.hb[1]]]); grip(r.hb); grip(r.hf);
      if (rel <= 0) ropeP([r.hf, top]); else ropeP(sag2(r.hf, [top[0] + .6 * rel, top[1] - 5 * rel * rel], 1.2 * rel)); }
    else { ropeP([[lc[0], lc[1] + .16], [lc[0] + .1, 9]]); }
    if (L > 1.42 && L < 2.4) { splash(hx + .3, .1, clamp((L - 1.5) / .8), 1.2, 14); rippleAt(hx + .2, L, clamp((L - 1.5) / .9), 1.2); }
    if (L > 1.6) bubbles(hx + .2, hy + 3.4, L, 7, 3, .8);
    if (swim) rippleAt(hx + .6, L, fr(L * 1.3), .7);
  }); }
const SC = {
  // 1 «تحط رجلك في حبل، وتحته حجر ثقيل… وبعد ثانية، البحر يسحبك لتحت.»
  hook(lt) { hookScene(lt); },
  // 2 the stone drags him down: underwater, camera falls with him, rope streaming up, bubbles
  yank(lt) { const sf = 1 + 5 * lt + 2.2 * lt * lt;   // he stays framed; the surface races away above him
    underSet(lt, { surf: sf, dep: clamp(lt / 2.5) * .45, bed: false }, () => {
      ropeP([[1.75, -2.2], [1.85, sf + 1]], '#D8B888', .05); zabeel([1.75, -3.2], null, lt, { s: 1.1 });
      const r = hostD(1.6, WY, lt, { arms: GEST(lt, [[0, [[2.9, .1], [2.7, .2]]], [.5, [[1.6, .2], [1.4, .3]]], [1.4, [[.6, .3], [.5, .4]]]]), expr: EXP(lt, [[0, 'wide'], [.9, 'worried'], [1.7, 'think']]), look: [.2, -.8], sacc: 0, clip: true, basket: 0, tilt: .1 });
      for (let j = 0; j < 22; j++) { const q = fr(lt * 1.6 + j / 22); const bx = -8 + (j * 37 % 19), by = -6 + q * 16; circ(bx + Math.sin(q * 7 + j) * .3, by, .06 + (j % 3) * .04, 'rgba(235,250,255,.5)', 0); }
      bubbles(r.hc[0] + .3, r.hc[1] + .2, lt, 10, 7, 1, 3.2); burst(1.6, 1.2, clamp(lt / 1.0), 16, 5, 1.6);
      if (lt > 1.1) fish(-6 + (lt - 1.1) * 7, 2.5 - (lt - 1.1) * 3, .9, 1, lt); }); },
  // 3 «لو كنت غيص لؤلؤ في الخليج قبل النفط، هذي حياتك أربع شهور.» WIDE#1 — the oyster bank (الهير), divers dropping in
  sink1(lt) { underSet(lt, { dep: .35, fish: [[-14, 7, .8, 1, 1.2], [-13, 7.6, .7, 1, 1.2], [-12, 6.8, .75, 1, 1.2], [10, 9, .8, -1, 1]] }, () => {
      for (const [x, t0, sd] of [[-9, .9, 2], [8, 2.2, 3]]) { const q = clamp((lt - t0) / 1.6); if (q > 0) { const y = lerp(16, .1, ss(q)); ropeP([[x + .1, y + .6], [x + .2, 18]], '#D8B888', .04); stoneW(x, y - .6, .8); person(x - .1, y, { h: 2.6, t: lt, head: 'arab', ...DIVER, band: '#FFFFFF', robe: C.skin, alive: true, seed: sd, arms: UPR, expr: 'calm' }); if (q > .98) puff(x, 0, clamp((lt - t0 - 1.6) / .6), .8, '200,180,140'); bubbles(x, y + 3, lt, 4, sd, .6); } }
      const hy = KEY(lt, [[0, 12], [1.6, 0]], (q) => 1 - Math.pow(1 - q, 2)); const land = lt > 1.6;
      const r = hostD(0, hy, lt, { arms: GEST(lt, [[0, UPR], [1.6, [[1.2, .4], [1.0, .5]]], [2.6, [[2.2, .3], [-.1, .3]]]]), expr: EXP(lt, [[0, 'calm'], [1.6, 'think'], [2.6, 'happy']]), look: lt < 2.6 ? [.5, -.7] : [1, .3], sacc: 0, clip: true, basket: lt > 1.6 ? 1 : 0, crouch: KEY(lt, [[1.6, .35], [2.2, 0]]) });
      if (!land) { stoneW(.15, hy - .7, 1.1); ropeP([[.2, hy], [.3, 18]], '#D8B888', .05); bubbles(.3, hy + 3.5, lt, 6, 2, .9); }
      puff(0, 0, clamp((lt - 1.6) / .7), 1.2, '210,190,150');
      if (lt > 2.6) oyster(r.hf[0] + .1, r.hf[1] + .05, .8, .3); }); },
  // 4 «بس القصة تبدا قبل البحر بكثير… تبدا بالشتا.» winter shore: beached dhows, gusts, he walks hugging himself
  winter(lt) { townSet(lt, { mode: 'grey', beached: true, palms: true, shore: 8 }, () => {
      const hx = KEY(lt, [[0, -3.5], [1.9, 1.2]]); const w = lt < 1.9;
      host(hx, 0, lt, { walk: w, walkPh: WP(hx + 3.5), arms: GEST(lt, [[0, CROSS], [1.9, CROSS], [2.2, SHADE]]), expr: EXP(lt, [[0, 'sad'], [1.9, 'think'], [2.5, 'worried']]), look: lt < 1.9 ? [1, .1] : [1, .3], lean: w ? .06 : 0 });
      flock(lt, -10, 9, 1.4, 3, .6, 1); }); },
  // 5 «البيت فاضي، والفلوس خلصت، وعيالك يبون أكل.» courtyard: empty pot, empty purse, kids with empty bowls
  empty(lt) { courtyard(lt, { mode: 'grey' }); sack(-7.5, 0, 1, .2);
    const lid = sinp(lt, .25, 1.4);
    const r = host(-1.2, 0, lt, { crouch: KEY(lt, [[0, .35], [1.5, .1]]), arms: GEST(lt, [[0, HOLD], [1.4, [[1.2, -1.3], [-.1, .2]]], [2.4, 'cheeks']]), expr: EXP(lt, [[0, 'think'], [.8, 'sad'], [2.4, 'worried']]), look: lt < 1.4 ? [1, -.8] : [-1, -.2], sacc: lt < 1.4 ? 0 : 1, f: lt < 2.2 ? 1 : -1 });
    potE(.9, 0, 1.1, 0); ell(.9 + lid * .3, .95 + lid * .9, .62, .1, '#5A524C', .03);
    if (lt > 1.4 && lt < 2.4) { const q = clamp((lt - 1.4) / .5); coin(r.hf[0] + .2, r.hf[1] - q * .2, .8, lt * 5); }
    for (const [i, x0, t0] of [[0, 8, 1.2], [1, 9.5, 1.5]]) { const kx = KEY(lt, [[t0, x0], [t0 + 1.2, 1.9 + i * 1.3]]); const r2 = child(kx, 0, lt, i, { f: -1, walk: lt > t0 && lt < t0 + 1.2, walkPh: WP(kx - x0, 2), arms: lt > t0 + 1.2 ? HOLD : 'stand', expr: EXP(lt, [[0, 'sad'], [t0 + 1.3, 'worried']]), look: [1, .5] }); cup(r2.hf[0] - .1, r2.hf[1] - .2, 1); } },
  // 6 «فتروح للنوخذة، قائد السفينة،» he walks into the nakhoda's majlis; nakhoda sits by his chest and ledger
  toNakh(lt) { roomBg(lt, { lamp: [-6.5, 4.6] }); chest(3.6, 0, 1.2, 0); ledger(5.6, 0, 1, 3);
    nakh(2.0, 0, lt, { f: -1, crouch: .55, arms: GEST(lt, [[0, 'cross'], [1.5, 'open']]), expr: EXP(lt, [[0, 'calm'], [1.2, 'sly'], [2.0, 'proud']]), look: lt < 1 ? [1, -.5] : [1, .3], nod: lt > 1.9 ? .5 : 0 });
    const hx = KEY(lt, [[0, -8], [1.5, -2.2]]); host(hx, 0, lt, { walk: lt < 1.5, walkPh: WP(hx + 8), arms: GEST(lt, [[0, 'stand'], [1.5, 'low'], [2.0, 'present']]), expr: EXP(lt, [[0, 'worried'], [1.6, 'sad']]), lean: lt > 1.5 ? .14 : .04, look: [1, -.1] }); },
  // 7 «ويعطيك سلفة الشتا: التسقام.» coins fall into his palm one by one
  taqsam(lt) { roomBg(lt, { lamp: [-6.5, 4.6] }); chest(3.6, 0, 1.2, KEY(lt, [[0, .5], [.4, .8]]));
    const rn = nakh(1.2, 0, lt, { f: -1, crouch: .45, arms: GEST(lt, [[0, [[1.3, .5], [-.1, .2]]], [.2, [[1.5, .3], [-.1, .2]]]]), expr: EXP(lt, [[0, 'calm'], [1.0, 'sly']]), look: [1, -.4] });
    const rh = host(-1.6, 0, lt, { arms: [[1.45, .35], [1.2, .5]], expr: EXP(lt, [[0, 'worried'], [.9, 'happy'], [1.6, 'calm']]), look: [1, -.6], sacc: 0, crouch: .15, lean: .1 });
    for (let i = 0; i < 4; i++) { const q = clamp((lt - .25 - i * .35) / .3); const p = [lerp(rn.hf[0], rh.hf[0] + .05, q), lerp(rn.hf[1], rh.hf[1] + .1, q) + sinp(q, 0, 1) * .3]; if (q > 0) coin(p[0], p[1] + (q >= 1 ? i * .05 : 0), .8, q >= 1 ? 1.5 : lt * 9); } },
  // 8 «وقبل الموسم بأيام، يعطيك سلفة ثانية: السلف. أهلك ياكلون منها…» sack on his shoulder → cut-in to the family eating
  salaf(lt) { if (lt < 2.5) { roomBg(lt, { wall: '#EAD9B8', lamp: [-6.5, 4.6] }); chest(4.6, 0, 1.2, 0);
      nakh(2.6, 0, lt, { f: -1, arms: GEST(lt, [[0, 'present'], [1.2, 'hips']]), expr: EXP(lt, [[0, 'calm'], [1.0, 'proud']]), look: [1, -.2] });
      const up = KEY(lt, [[.6, 0], [1.3, 1]]); const r = host(-.6, 0, lt, { arms: GEST(lt, [[0, 'low'], [.5, [[1.0, .6], [.9, .7]]], [1.3, [[2.6, 1.3], [-.1, .3]]]]), crouch: KEY(lt, [[.3, 0], [.6, .45], [1.3, 0]]), expr: EXP(lt, [[0, 'think'], [1.3, 'happy']]), look: [1, -.3], hop: sinp(lt, 1.6, 1.95) * .12 });
      if (up < 1) sack(lerp(.9, r.hf[0] + .2, up), lerp(0, r.hf[1] - .6, up), .9, 1); else { sack(r.hc[0] - .95, r.hc[1] - .55, .75, 1); } }
    else { const l2 = lt - 2.5; courtyard(lt, { mode: 'day' }); plate(.2, .1, 1.1, { dates: 3 });
      wife(-2.4, 0, lt, { f: 1, crouch: .5, arms: EAT(l2), expr: EXP(l2, [[0, 'calm'], [.6, 'happy']]), look: [1, -.5] });
      child(2.6, 0, lt, 0, { f: -1, crouch: .45, arms: EAT(l2 + .4), expr: EXP(l2, [[0, 'happy'], [.8, 'joy']]), look: [1, -.5] }); child(4.2, 0, lt, 1, { f: -1, arms: 'stand', expr: 'joy', hop: Math.abs(Math.sin(l2 * 6)) * .2, look: [1, -.2] });
      host(-5.8, 0, lt, { arms: 'hips', expr: EXP(l2, [[0, 'happy'], [1.0, 'proud']]), look: [1, -.3], nod: .3 }); } },
  // 9 «بس كل شي تاخذه، ينكتب عليك دين.» close on the ledger: the pen writes, a red line; he swallows
  debt(lt) { roomBg(lt, { lamp: [-1, 4.6], rug: '#7A2A26' });
    host(-2.4, 0, lt, { arms: GEST(lt, [[0, 'low'], [1.3, 'clutch']]), expr: EXP(lt, [[0, 'think'], [.9, 'worried']]), look: [1, -.7], sacc: 0, lean: .12, sweat: lt > 1.4 });
    const nr = nakh(3.4, 0, lt, { f: -1, crouch: .55, arms: (q => [[1.55, .45 + Math.sin(q * 16) * .08], [-.1, .3]])(lt), expr: EXP(lt, [[0, 'calm'], [1.5, 'sly']]), look: [1, -.9], sacc: 0 });
    ledger(1.2, .05, 1.6, lt * 2.6); const pen = [nr.hf[0] - .1, nr.hf[1] - .1]; line(pen, [pen[0] - .5, pen[1] - .35], '#3A2A1A', .05); },
  // 10 «والدين هذا ما ينسد إلا من قاع البحر.» cutaway: from the dhow down the rope to the oyster bank
  seabedDebt(lt) { sectSet(lt, { bx: 0, beds: [[-3, 9], [3, 9], [-9, 6], [9, 6]] }, (B) => {
      ropeP([[.8, SURF + .4], [.6, .6]], '#D8B888', .05); const q = clamp((lt - .8) / 1.2); stoneW(.6, lerp(SURF - 1, .1, ss(q)), .9);
      for (let i = 0; i < 3; i++) { const k = sinp(lt, 1.2 + i * .35, 2.4 + i * .3); if (k > 0) oyster(-2 + i * 2, .45, 1.3, 0, { open: k * .5, pearl: i === 1 }); }
      if (q >= 1) puff(.6, 0, clamp((lt - 2.0) / .6), .8, '210,190,150'); bubbles(.7, 2, lt, 6, 4, .8); }); },
  // 11 «وحتى النوخذة نفسه، غالبًا متسلّف من تاجر اللؤلؤ: الطوّاش.» the nakhoda bows to the merchant; scale, purse, ledger
  nakhTawash(lt) { roomBg(lt, { wall: '#E6D2B0', niches: [-6, 6], rug: '#2E4A6A' });
    scaleB(.6, 0, 1, Math.sin(Math.min(lt, 2) * 3) * clamp(1 - lt / 2.4), lt, { L: (x, y) => { for (let i = 0; i < 3; i++) pearl(x - .12 + i * .12, y + .08, .07, lt, { glow: .15 }); } });
    const tr = tawash(3.4, 0, lt, { f: -1, arms: GEST(lt, [[0, 'cross'], [1.8, [[1.4, .3], [-.1, .2]]], [3.2, 'hips']]), expr: EXP(lt, [[0, 'sly'], [1.8, 'calm'], [3.0, 'proud']]), look: [1, -.2], glasses: true });
    const nx = KEY(lt, [[0, -7], [1.3, -2.4]]); const nr = nakh(nx, 0, lt, { walk: lt < 1.3, walkPh: WP(nx + 7), arms: GEST(lt, [[0, 'stand'], [1.3, 'low'], [2.1, [[1.4, .3], [-.1, .2]]], [2.9, 'carry']]), expr: EXP(lt, [[0, 'calm'], [1.3, 'worried'], [2.6, 'calm']]), lean: KEY(lt, [[1.3, .02], [1.6, .2], [2.4, .05]]) });
    const q = clamp((lt - 2.1) / .6); const bag = [lerp(tr.hf[0], nr.hf[0], q), lerp(tr.hf[1], nr.hf[1], q) + sinp(q, 0, 1) * .25]; if (lt > 1.8) { ell(bag[0], bag[1] - .15, .26, .22, '#A8743A', .03); line([bag[0] - .1, bag[1] + .05], [bag[0] + .1, bag[1] + .05], '#6A4424', .04); }
    ledger(5.4, 0, .9, clamp((lt - 2.8) * 3) * 2); },
  // 12 «يعني كلكم معلّقين بشي واحد…» all of them hang on strings from one closed oyster
  strings(lt) { stringsScene(lt, 0); },
  // 13 «محار ما شفتوه للحين.» the oyster cracks open … and slams shut
  oysterShut(lt) { stringsScene(lt, 1); },
  // 14 «يجي يوم الركبة، والسفن مصفوفة،» WIDE#2 departure day: dhows lined up at the shore, crowd, flags
  rakba(lt) { townSet(lt, { mode: 'day', shore: 2, far: [[18, 1], [30, .9]] }, (sh) => {
      for (const [x, ph] of [[13, 0], [30, 1.3]]) dhow(x, 0, lt, { f: 1, s: .55, oars: true, flag: '#C8433A', ph });
      for (let i = 0; i < 9; i++) { const x = -14 + i * 1.6, k = i % 3; const o = { f: 1, arms: GEST(lt + i * .3, [[0, 'stand'], [.6 + (i % 4) * .3, 'wave']]), expr: EXP(lt, [[0, 'calm'], [.8 + i * .1, 'happy']]), look: [1, .3], h: 2.9 };
        if (k === 0) wife(x, 0, lt, o); else if (k === 1) child(x, 0, lt, i, { ...o, h: 2.0, hop: Math.abs(Math.sin(lt * 5 + i)) * .15 }); else crew(x, 0, lt, i, o); }
      const hx = KEY(lt, [[0, -1], [1.6, 4.6]]); host(hx, 0, lt, { walk: lt < 1.6, walkPh: WP(hx + 1), arms: GEST(lt, [[0, 'carry'], [1.6, 'wave']]), expr: EXP(lt, [[0, 'calm'], [1.6, 'happy']]), look: [-1, .2], f: 1 }); }); },
  // 15 «والأهل واقفين على الساحل يودّعونك.» wife and kids wave; a kid runs to the water's edge
  farewell(lt) { townSet(lt, { mode: 'day', shore: 6 }, () => {
      wife(-1.5, 0, lt, { f: 1, arms: GEST(lt, [[0, 'cheeks'], [.7, 'wave']]), expr: EXP(lt, [[0, 'sad'], [1.2, 'calm']]), look: [1, .3], tears: true });
      const kx = KEY(lt, [[.2, .6], [1.3, 4.2]]); child(kx, 0, lt, 0, { f: 1, walk: lt > .2 && lt < 1.3, walkPh: WP(kx - .6, 2), arms: lt < 1.3 ? runA(lt) : 'wave', expr: EXP(lt, [[0, 'worried'], [1.3, 'sad']]), look: [1, .6] });
      child(-3.4, 0, lt, 1, { f: 1, arms: 'wave', expr: 'sad', look: [1, .4] });
      dhow(15, 0, lt, { f: 1, s: .6, oars: true, row: true }); host(10.2, DK * .6 + bobY(lt) * .6, lt, { h: HH * .6, f: -1, arms: 'wave', expr: EXP(lt, [[0, 'sad'], [1.0, 'calm']]), look: [1, .1] }); }); },
  // 16 «يبدا الغوص الكبير، من آخر مايو أو أول يونيو، لين آخر سبتمبر.» the fleet sails out; sun races across; four moons pop
  sailOut(lt) { const ph = clamp(lt / 4.4); seaSky(lt, 'day', { sunX: lerp(.1, .9, ph), sunY: .12 + .1 * Math.abs(ph - .5) }); seaBack(lt, { coast: true });
    for (const [x, s, p] of [[-16, .45, .2], [-4, .55, 1.1], [9, .6, 0]]) dhow(x + lt * .9, 0, lt, { f: 1, s, sail: 'up', oars: false, ph: p, flag: '#C8433A' });
    seaFront(lt, {});
    for (let i = 0; i < 4; i++) { const k = clamp((lt - .9 - i * .7) / .3); if (k > 0) UI.push(() => { const sx = W * (.3 + i * .13), sy = H * .2, r = 42 * K * back(k); g.fillStyle = '#FFF6D0'; g.beginPath(); g.arc(sx, sy, r, 0, 6.3); g.fill(); g.fillStyle = 'rgba(40,60,110,.55)'; g.beginPath(); g.arc(sx + r * (.9 - i * .45), sy, r, 0, 6.3); g.fill(); }); } },
  // 17 «تقول اليونسكو إن في المحرّق، تقريبًا كل الرجال الكبار» the men of the town file out to the boats
  unesco(lt) { townSet(lt, { mode: 'day', shore: 9, palms: true }, () => {
      for (let i = 0; i < 6; i++) { const x0 = -18 + i * 2.1, x = x0 + lt * 1.6; crew(x, 0, lt, i, { f: 1, walk: true, walkPh: WP(lt * 1.6, 3.2) + i, arms: i % 2 ? 'carry' : 'stand', expr: i % 3 ? 'calm' : 'think', look: [1, 0] }); }
      const hx = -5 + lt * 1.6; host(hx, 0, lt, { walk: true, walkPh: WP(lt * 1.6), arms: GEST(lt, [[0, 'carry'], [2.2, 'wave']]), expr: EXP(lt, [[0, 'calm'], [2.2, 'sad']]), look: lt < 2.2 ? [1, .1] : [-1, .2] });
      wife(-14, 0, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [1.4, 'wave']]), expr: 'sad', look: [1, .2] }); }); },
  // 18 «كانوا يغيبون أربع شهور وعشرة أيام.» 4 moons + 10 suns over the emptied quay
  away4(lt) { townSet(lt, { mode: 'day', shore: 4, beached: false }, () => {
      dhow(14 + lt * 2.2, 0, lt, { f: 1, s: .5, sail: 'up', oars: false });
      child(-2.5, 0, lt, 0, { f: 1, arms: GEST(lt, [[0, 'wave'], [1.4, 'stand']]), expr: EXP(lt, [[0, 'calm'], [1.2, 'sad']]), look: [1, .3] }); });
    for (let i = 0; i < 14; i++) { const k = clamp((lt - .15 - i * .1) / .25); if (k <= 0) continue; UI.push(() => { const moon = i < 4; const sx = moon ? W * (.2 + i * .09) : W * (.58 + (i - 4) * .037), sy = H * .2, r = (moon ? 40 : 15) * K * back(k);
      g.fillStyle = moon ? '#FFF6D0' : '#F6C445'; g.beginPath(); g.arc(sx, sy, r, 0, 6.3); g.fill(); g.strokeStyle = 'rgba(34,26,26,.55)'; g.lineWidth = 4 * K; g.stroke(); }); } },
  // 19 «والديرة تقعد تقريبًا كلها حريم وعيال.» lanes with only women and children
  womenTown(lt) { townSet(lt, { mode: 'day', shore: 12, palms: true }, () => {
      const wx = KEY(lt, [[0, -9], [2.8, -3]]); const wr = wife(wx, 0, lt, { f: 1, walk: true, walkPh: WP(wx + 9, 3), arms: [[2.7, 1.9], [-.1, .2]], expr: 'calm', look: [1, .1] }); ell(wr.hf[0] + .05, wr.hf[1] + .55, .4, .5, '#B86A3A', .04);
      wife(3.5, 0, lt, { f: -1, h: 2.9, arms: GEST(lt, [[0, 'stand'], [1.2, 'talkL']]), expr: EXP(lt, [[0, 'calm'], [1.2, 'happy']]), look: [1, -.1], seed: 3.9 });
      const bx = KEY(lt, [[0, 6], [2.8, -1]]); child(bx, 0, lt, 0, { f: -1, walk: true, walkPh: WP(6 - bx, 2), arms: runA(lt), expr: 'joy', look: [1, -.3] }); circ(bx - 1.1, .35 + Math.abs(Math.sin(lt * 7)) * .5, .3, '#C8433A', .04);
      child(1.2, 0, lt, 1, { f: 1, arms: GEST(lt, [[0, 'clap'], [1.6, 'vee']]), expr: 'joy', hop: Math.abs(Math.sin(lt * 6)) * .2 }); }); },
  // 20 «تطالع بيتك يصغر وراك… وما تدري:» from the stern he watches the coast shrink
  lookBack(lt) { deckSet(lt, { coast: true, coastS: KEY(lt, [[0, 1.6], [2.5, .7]]), sail: 'up', bx: 6 }, (dy) => {
      host(-1.2, dy, lt, { f: -1, arms: GEST(lt, [[0, 'stand'], [.8, SHADE], [1.8, 'low']]), expr: EXP(lt, [[0, 'calm'], [.8, 'sad'], [1.8, 'think']]), look: [1, .1], lean: KEY(lt, [[0, 0], [1, .1]]) });
      crew(4.2, dy, lt, 2, { f: 1, arms: HAUL(lt), expr: 'calm', look: [1, .4] }); ropeP([[5.2, dy + 2.6], [7.2, 12]], PL.rope, .05); }); },
  // 21 «ترجع ودينك انسد… ولا ترجع وهو أكبر؟» close: ✓ … then ✗
  doubt(lt) { deckSet(lt, { coast: true, sail: 'up', bx: 6 }, (dy) => {
      host(-1.2, dy, lt, { f: 1, arms: GEST(lt, [[0, 'think'], [1.1, 'shrugB'], [2.0, 'clutch']]), expr: EXP(lt, [[0, 'think'], [.4, 'happy'], [1.2, 'worried'], [2.0, 'sad']]), look: lt < 1.2 ? [-.5, .6] : [.5, .6], sacc: 0 }); });
    markPill(true, .72, .3, clamp((lt - .3) / .5)); markPill(false, .86, .3, clamp((lt - 1.3) / .5)); },
};
// strings: tawash, nakhoda, you and your family hang on strings tied to one closed oyster above them (k=1: it opens and slams shut)
function stringsScene(lt, k) { underSet(lt, { dep: .45, beds: [[-12, 5], [12, 5]] }, () => {
    const op = k ? Math.max(0, sinp(lt, .2, 1.1) * .55) : 0; const sh = k ? pulse(lt, 1.1, .05, .5) : 0;
    const ox = Math.sin(lt * 1.2) * .2, oy = 8.6 + sh * .3; oyster(ox, oy, 3.2, Math.sin(lt * 1.1) * .05, { open: op, pearl: op > .3 });
    if (k && lt > .4 && lt < 1.1) { g.save(); g.globalCompositeOperation = 'lighter'; glow(ox, oy + .3, 3, 'rgba(255,250,220,A)', .35 * op); g.restore(); }
    const ppl = [[-6, (x, y, o) => tawash(x, y, lt, o)], [-2.2, (x, y, o) => nakh(x, y, lt, o)], [1.8, (x, y, o) => host(x, y, lt, o)], [5.4, (x, y, o) => wife(x, y, lt, o)], [7.4, (x, y, o) => child(x, y, lt, 0, o)]];
    ppl.forEach(([x, fn], i) => { const lift = Math.sin(lt * 1.3 + i) * .12 + sh * .25; const r = fn(x, lift, { f: x < 0 ? 1 : -1, arms: GEST(lt, [[0, 'up'], [k ? 1.1 : 1.0 + i * .12, k ? 'shield' : 'low']]), expr: EXP(lt, [[0, 'worried'], [k ? .4 : 1.2, k ? 'wide' : 'think'], [k ? 1.2 : 9, 'sad']]), look: [x < 0 ? .4 : -.4, 1], sacc: 0, h: i === 4 ? 2.0 : undefined });
      ropeP([[r.hc[0], r.hc[1] + .4], [ox + (x - ox) * .08, oy - .5]], '#E8DCC0', .035); });
    bubbles(ox + 1, oy + 1, lt, 6, 8, .9); if (k) burst(ox, oy, clamp((lt - 1.1) / .8), 14, 6, 1.5); }); }
// ===== CHAPTER 2 «عدّة الغيص» =====
Object.assign(SC, {
  // 22 «على خشمك قطعة عظم… وفي رقبتك سلة فاضية.» chapter open: ECU of the clipped nose → pull back to the diver at the rail with an empty basket
  ch2open(lt) { deckSet(lt, { far: [[-30, .6], [28, .8]] }, (dy) => {
      crew(-6.5, dy, lt, 0, { f: 1, arms: HAUL(lt), expr: 'calm', look: [1, .3] }); boy(5.2, dy, lt, { f: -1, arms: GEST(lt, [[0, 'stand'], [2.2, 'point']]), expr: EXP(lt, [[0, 'calm'], [2.2, 'happy']]), look: [1, .3] });
      hostD(0, dy, lt, { clip: true, basket: 0, arms: GEST(lt, [[0, 'stand'], [1.7, [[1.3, 1.3], [-.1, .2]]], [2.9, 'shrugB']]), expr: EXP(lt, [[0, 'calm'], [.5, 'think'], [1.8, 'sad'], [3.0, 'sly']]), look: lt < 1.6 ? [1, .1] : (lt < 2.9 ? [1, -.8] : [1, .2]), sacc: lt > 1.6 && lt < 2.9 ? 0 : 1, blinkAt: .45 }); }); },
  // 23 «وصلتوا الهير، مكان المحار، والسفينة توقف.» the dhow over the bank: sail comes down, the anchor splashes
  hayr(lt) { seaSet(lt, { boat: false, far: [[-26, .7], [30, .8]] }, () => {
      const vx = KEY(lt, [[0, -3], [1.8, 0]], (q) => 1 - (1 - q) * (1 - q)); const B = dhow(vx, 0, lt, { f: 1, sail: lt < 1.4 ? 'up' : 'furled', oars: lt > 1.6, s: .8 });
      nakh(vx - 7.2, B.deck + 1.1, lt, { h: 3.35 * .8, f: 1, arms: GEST(lt, [[0, 'stand'], [.6, 'point'], [1.6, 'hips']]), expr: EXP(lt, [[0, 'think'], [.8, 'proud']]), look: [1, -.5] });
      const aq = clamp((lt - 2.0) / .9); const ax = vx + 8.6; ropeP([[ax, B.deck + .4], [ax + .4, lerp(B.deck, -6, aq)]], PL.rope, .05); if (aq > 0) shape([[ax + .1, lerp(B.deck, -6, aq)], [ax + .7, lerp(B.deck, -6, aq) - .1], [ax + .4, lerp(B.deck, -6, aq) - .6]], '#4A4644', .03);
      splash(ax + .4, .1, clamp((lt - 2.3) / .8), 1.1); rippleAt(ax + .4, lt, clamp((lt - 2.3) / 1), 1.2); }); },
  // 24 «تشلح ثيابك، وما يبقى عليك إلا الشمشول، سروال أسود.» the thobe comes off over his head; black shorts; the crew laughs
  strip(lt) { deckSet(lt, {}, (dy) => {
      crew(4.4, dy, lt, 1, { f: -1, arms: GEST(lt, [[0, 'cross'], [2.2, 'clap']]), expr: EXP(lt, [[0, 'calm'], [2.2, 'joy']]), look: [1, -.2] });
      const off = lt > 1.45; const up = sinp(lt, .5, 1.6);
      const r = hostD(0, dy, lt, { dressed: !off, arms: GEST(lt, [[0, 'stand'], [.5, 'up'], [1.6, 'hips'], [2.6, 'shrugB']]), expr: EXP(lt, [[0, 'calm'], [.5, 'think'], [1.6, 'wide'], [2.6, 'sly']]), look: lt > 1.6 && lt < 2.6 ? [1, -.9] : [1, .2], sacc: 0 });
      if (lt > .5 && lt < 1.5) shape([[r.hc[0] - .7, r.hc[1] + .3 + up], [r.hc[0] + .7, r.hc[1] + .3 + up], [r.hc[0] + .9, r.hc[1] - 1.6 + up * 2], [r.hc[0] - .8, r.hc[1] - 1.6 + up * 2]], '#F4F1E8', .05);
      if (off) { const q = clamp((lt - 1.45) / .6); const p = [lerp(r.hc[0] + .5, -3, q), lerp(r.hc[1] + 1, dy + .25, q) + sinp(q, 0, 1) * 1.2]; shape([[p[0] - .9, p[1]], [p[0] + .9, p[1] + .1], [p[0] + .7, p[1] + .35], [p[0] - .6, p[1] + .4]], '#F4F1E8', .05); } }); },
  // 25 «تشبك الفطام على خشمك،» ECU: the clip comes to the nose and bites; eyes water
  clipOn(lt) { deckSet(lt, {}, (dy) => {
      const k = KEY(lt, [[0, 0], [.9, 1]]); hostD(0, dy, lt, { clip: k, arms: GEST(lt, [[0, [[2.2, 1.9], [-.1, .2]]], [1.1, [[2.5, 2.3], [-.1, .2]]], [1.5, 'stand']]), expr: EXP(lt, [[0, 'think'], [.9, 'angry'], [1.3, 'wide']]), look: [.3, .2], sacc: 0, blinkAt: .95, tears: lt > 1.0 && lt < 1.8 }); }); },
  // 26 «مشبك من عظم أو صدفة سلحفاة، يسكّر أنفك.» the two kinds held up; he sniffs — nothing passes; nods
  clipKinds(lt) { deckSet(lt, {}, (dy) => {
      const r = hostD(0, dy, lt, { clip: true, arms: GEST(lt, [[0, [[1.5, .9], [1.3, 1.0]]], [1.9, 'stand'], [2.5, 'vee']]), expr: EXP(lt, [[0, 'calm'], [1.9, 'think'], [2.3, 'wide'], [2.7, 'happy']]), look: lt < 1.9 ? [1, -.4] : [1, .2], nod: lt > 2.7 ? .6 : 0, tilt: sinp(lt, 1.9, 2.4) * -.12 });
      if (lt < 2.0) { const s = 2.2; for (const [p, c] of [[r.hf, '#EDE3C8'], [r.hb, '#9A5A2A']]) { shape([[p[0] - .04 * s, p[1] + .1 * s], [p[0] + .01 * s, p[1] + .12 * s], [p[0] + .02 * s, p[1] - .06 * s], [p[0] - .03 * s, p[1] - .07 * s]], c, .025); shape([[p[0] + .06 * s, p[1] + .1 * s], [p[0] + .02 * s, p[1] + .12 * s], [p[0] + .01 * s, p[1] - .06 * s], [p[0] + .05 * s, p[1] - .07 * s]], mixc(c, '#000000', .1), .025); if (c !== '#EDE3C8') for (let i = 0; i < 3; i++) circ(p[0] + .01 * s, p[1] + (.06 - i * .05) * s, .012 * s, '#E8B060', 0); grip(p); } }
      if (lt > 1.9 && lt < 2.5) arcs(r.hc[0] + .7, r.hc[1] - .1, clamp((lt - 1.9) / .5), .6, 1, '200,230,255'); }); },
  // 27 «وتحط قطن أو شمع في أذانك.» he pushes cotton into his ear, flinches
  earsPlug(lt) { deckSet(lt, {}, (dy) => {
      hostD(0, dy, lt, { clip: true, plug: KEY(lt, [[0, 0], [1.0, 1]]), arms: GEST(lt, [[0, [[1.1, 1.6], [-.1, .2]]], [.4, [[2.3, 2.6], [-.1, .2]]], [1.4, 'cheeks']]), expr: EXP(lt, [[0, 'calm'], [.8, 'angry'], [1.4, 'sly']]), look: [1, .1], tilt: KEY(lt, [[0, 0], [.6, .15], [1.4, 0]]), blinkAt: .9 }); }); },
  // 28 «وتلبس الخبط، جلد صغير على أطراف أصابعك،» leather finger caps slide on, one by one; he flexes
  guards(lt) { deckSet(lt, {}, (dy) => {
      const r = hostD(0, dy, lt, { clip: true, plug: true, guards: KEY(lt, [[.3, 0], [1.4, 1]]), arms: GEST(lt, [[0, [[1.2, .7], [1.0, .8]]], [1.6, [[1.4, .3], [1.3, .35]]], [2.5, 'pump']]), expr: EXP(lt, [[0, 'think'], [1.5, 'calm'], [2.5, 'proud']]), look: [1, -.6], sacc: lt < 2.4 ? 0 : 1 });
      for (let i = 0; i < 3; i++) { const q = clamp((lt - .3 - i * .35) / .3); if (q > 0 && q < 1) circ(r.hf[0] + .1, r.hf[1] + .3 - q * .3, .05, '#8A5A32', .02); } }); },
  // 29 «عشان الصخر والصدف ما يجرحك.» flash-forward: the capped hand on sharp shells — ✓
  guardsWhy(lt) { underSet(lt, { dep: .45, beds: [[0, 12]] }, () => {
      for (let i = 0; i < 5; i++) shape([[-2 + i * .9, 0], [-1.6 + i * .9, .9 + (i % 2) * .3], [-1.3 + i * .9, 0]], '#7A7468', .03);
      const r = hostRot(-.6, .55, 1.3, lt, { clip: true, guards: true, basket: 2, arms: GEST(lt, [[0, [[2.4, .3], [1.8, .4]]], [1.0, [[2.0, .5], [1.6, .5]]]]), expr: EXP(lt, [[0, 'think'], [1.1, 'proud']]), look: [1, -.4] });
      bubbles(1.8, 2.5, lt, 5, 3, .8); puff(1.2, .2, clamp((lt - .9) / .6), .6, '200,190,160'); });
    markPill(true, .78, .3, clamp((lt - 1.0) / .5)); },
  // 30 «وتعلّق الديين في رقبتك،» the sib loops the rope basket over his head
  basketOn(lt) { deckSet(lt, {}, (dy) => {
      const q = clamp((lt - .3) / .9); const rs = sib(-1.6, dy, lt, { f: 1, arms: GEST(lt, [[0, [[1.6, .5], [1.4, .6]]], [.3, [[2.5, .3], [2.3, .4]]], [1.2, [[1.3, .5], [-.1, .2]]]]), expr: EXP(lt, [[0, 'calm'], [1.2, 'happy']]), look: [1, .1] });
      hostD(.8, dy, lt, { clip: true, plug: true, guards: true, basket: q >= 1 ? 0 : false, arms: GEST(lt, [[0, 'stand'], [1.3, 'present']]), expr: EXP(lt, [[0, 'calm'], [1.3, 'happy']]), look: [1, .2], nod: lt > 1.3 ? .4 : 0 });
      if (q < 1) deyeen(lerp(rs.hf[0], 1.05, ss(q)), lerp(rs.hf[1] + .6, dy + 1.9, ss(q)), .55 * HU, 0); }); },
  // 31 «سلة من حبال تجمع فيها المحار.» close on the rope net; oysters drop in, one by one
  basketNet(lt) { deckSet(lt, {}, (dy) => {
      const n = Math.floor(clamp((lt - .2) / 1.4) * 4); const r = hostD(.8, dy, lt, { clip: true, plug: true, guards: true, basket: n, arms: GEST(lt, [[0, [[1.6, .9], [-.1, .2]]], [1.6, 'hips']]), expr: EXP(lt, [[0, 'calm'], [1.0, 'happy']]), look: [1, -.9], sacc: 0 });
      const q = fr((lt - .2) / .35); if (lt > .2 && lt < 1.6) oyster(r.hf[0], lerp(r.hf[1], dy + 2.1, q), .5, q * 3); }); },
  // 32 «وتحت رجلك حجر أو رصاص،» the sib swings the stone over the side; it hangs by his foot
  stone(lt) { sideScene(lt, { h: { arms: GEST(lt, [[0, TREAD(lt)], [1.4, [[1.7, .4], [-.1, .2]]]]), expr: EXP(lt, [[0, 'calm'], [1.5, 'wide']]), look: lt < 1.4 ? [1, .8] : [1, -.6], basket: 0, guards: true, plug: true }, s: { arms: GEST(lt, [[0, [[1.0, .6], [.9, .6]]], [.5, [[2.0, .4], [1.8, .5]]], [1.1, [[1.5, .2], [1.3, .3]]]]), expr: EXP(lt, [[0, 'angry'], [1.2, 'calm']]), sweat: lt < 1.1 },
    fx: (B, r, rs) => { const q = clamp((lt - .5) / 1.0); const sp = [lerp(rs.hf[0], 2.0, ss(q)), lerp(rs.hf[1], -3.6, ss(q))]; zabeel([sp[0], sp[1] - .7], rs.hf, lt, { s: 1.1, sag: .3 }); if (q > .7) splash(2.2, .05, clamp((q - .7) / .3 * .7), 1); } }); },
  // 33 «يقول تقرير بريطاني قديم» an old report with a red seal drops in beside the stone
  stoneKg(lt) { sideScene(lt, { h: { arms: TREAD(lt), expr: EXP(lt, [[0, 'calm'], [1.0, 'think']]), look: [1, .7], basket: 0, guards: true, plug: true }, s: { arms: 'hips', expr: 'proud' },
    fx: (B, r, rs) => { zabeel([2.0, -4.3], rs.hf, lt, { s: 1.1, sag: .3 }); const q = clamp((lt - .3) / .6); rot(-1.6, 3.4, (1 - q) * .6, () => { rect(-2.6, 3.4 - (1 - q) * 3, 2, 2.6, '#EFE6CE', .04); for (let i = 0; i < 7; i++) line([-2.4, 5.6 - i * .3 - (1 - q) * 3], [-.8 - (i % 2) * .4, 5.6 - i * .3 - (1 - q) * 3], 'rgba(60,50,40,.55)', .04); circ(-1.0, 3.75 - (1 - q) * 3, .26, '#B8342C', .03); }); } }); },
  // 34 «إن وزنه تقريبًا بين أربع وست كيلو.» he hefts it: heavy; 4–6
  kg(lt) { deckSet(lt, {}, (dy) => {
      const up = KEY(lt, [[.2, 0], [.8, 1], [1.6, .85]]); const r = hostD(0, dy, lt, { clip: true, plug: true, guards: true, basket: 0, crouch: KEY(lt, [[0, .2], [.5, .45], [.9, .1]]), arms: [[1.0 + up * .5, .6 - up * .2], [.9 + up * .5, .7 - up * .2]], expr: EXP(lt, [[0, 'think'], [.5, 'angry'], [1.3, 'wide']]), look: [1, -.4], sweat: lt > .6 });
      stoneW((r.hf[0] + r.hb[0]) / 2 + .1, (r.hf[1] + r.hb[1]) / 2 - .5, 1.1); grip(r.hf); });
    numPill('4 – 6 kg', -2.6, 6.0, clamp((lt - .9) / .4)); },
  // 35 «الحجر مربوط بحبل اسمه الزبيل، وفيه عروة تدخّل رجلك فيها.» underwater close: the loop, then his foot slides in
  zabeelRope(lt) { underSet(lt, { surf: 3.2, dep: .15, bed: false }, () => {
      const r = hostD(1.6, WY + KEY(lt, [[1.6, .5], [2.6, 0]]), lt, { clip: true, plug: true, guards: true, basket: 0, arms: UPR, expr: EXP(lt, [[0, 'calm'], [1.4, 'think'], [2.6, 'proud']]), look: [.3, -1], sacc: 0 });
      const lc = zabeel([2.0, -3.4 - .7 + .1], [2.3, 4], lt, { s: 1.4 }); ropeP([[r.hf[0], r.hf[1]], [r.hf[0] + .1, 4]], '#D8B888', .05);
      if (lt < 1.6) { const k = sinp(lt, .1, 1.5); g.beginPath(); g.arc(X(lc[0]), Y(lc[1]), (.45 + k * .1) * cam.s, 0, 6.3); g.strokeStyle = `rgba(255,230,120,${k * .8})`; g.lineWidth = 5 * K; g.stroke(); }
      bubbles(2.2, 1, lt, 4, 6, .6); }); },
  // 36 «وحبل ثاني، اليدا، مربوط فيك… وطرفه بيد السيب فوق.» the lifeline knotted at his waist → tilt up the rope to the sib's hands
  yidaTie(lt) { sideScene(lt, { h: { arms: GEST(lt, [[0, [[1.0, 1.0], [.9, 1.0]]], [1.5, TREAD(lt)]]), expr: EXP(lt, [[0, 'think'], [1.5, 'calm']]), look: lt < 1.5 ? [1, -.9] : [1, .8], sacc: 0, basket: 0, guards: true, plug: true }, s: { arms: GEST(lt, [[0, [[1.3, .4], [1.2, .4]]], [3.0, [[1.5, .3], [1.3, .35]]]]), expr: EXP(lt, [[0, 'calm'], [3.2, 'proud']]), nod: lt > 3.3 ? .6 : 0 },
    fx: (B, r, rs) => { zabeel([2.0, -4.3], [rs.hf[0] - .3, rs.hf[1]], lt, { s: 1.1, sag: .4 }); const k = sinp(lt, .2, 1.4); if (k > 0) { g.beginPath(); g.arc(X(r.waist[0]), Y(r.waist[1]), .4 * cam.s, 0, 6.3); g.strokeStyle = `rgba(255,230,120,${k * .8})`; g.lineWidth = 5 * K; g.stroke(); } } }); },
  // 37 «تاخذ نفس طويل… ويفلت السيب الحبل.» chest swells, breath held — the sib lets go and he drops
  breath(lt) { const sink = lt > 1.75 ? 4 * Math.pow(lt - 1.75, 2) : 0;
    sideScene(lt, { hy: WY - sink, h: { arms: lt < 1.75 ? UPR : [[2.9, .1], [2.7, .2]], expr: EXP(lt, [[0, 'calm'], [.3, 'wide'], [.9, 'sly'], [1.75, 'wide']]), look: [1, .7], hop: sinp(lt, .3, 1.7) * .08, basket: 0, guards: true, plug: true }, s: { arms: GEST(lt, [[0, [[1.5, .3], [1.3, .35]]], [1.7, [[.6, .4], [1.3, .35]]]]), expr: EXP(lt, [[0, 'calm'], [1.6, 'think']]), look: [1, -.8] },
    fx: (B, r, rs) => { const lc = zabeel([1.75, WY - sink - .7], null, lt, { s: 1.1 }); ropeP([[lc[0], lc[1] + .16], r.hb]); grip(r.hb); grip(r.hf);
      if (lt < 1.75) ropeP([r.hf, rs.hf]); else ropeP(sag2(r.hf, [r.hf[0] + 1.5, 1 + 3 * clamp((lt - 1.75) / .4)], .8)); splash(1.9, .1, clamp((lt - 1.85) / .7), 1.2); if (lt < 1.7) arcs(r.hc[0] + .6, r.hc[1] - .2, clamp((lt - .3) / 1.2), .5, 1, '230,240,255'); } }); },
  // 38 «تنزل بسرعة، والماي يضغط على أذانك.» the fall; pressure squeezes his ears
  descend(lt) { const sf = 1 + 5.5 * lt + 1.5 * lt * lt;
    underSet(lt, { surf: sf, dep: clamp(lt / 3) * .55, bed: false }, () => {
      ropeP([[1.75, -2.2], [1.85, sf + 1]], '#D8B888', .05); zabeel([1.75, -3.2], null, lt, { s: 1.1 }); ropeP([[1.5, -1.6], [1.0, sf + 1]], '#D8B888', .04);
      const r = hostD(1.6, WY, lt, { clip: true, plug: true, guards: true, basket: 0, arms: GEST(lt, [[0, UPR], [1.1, 'cheeks'], [2.4, [[1.2, .4], [1.0, .5]]]]), expr: EXP(lt, [[0, 'calm'], [1.0, 'angry'], [2.3, 'worried']]), look: [.2, -.6], sacc: 0, tilt: KEY(lt, [[1, 0], [1.4, .14], [2.4, .05]]) });
      earRings(r.hc, HU, 1, clamp((lt - .9) / .4), lt);
      for (let j = 0; j < 22; j++) { const q = fr(lt * 1.5 + j / 22); circ(-7 + (j * 37 % 17), -6 + q * 16, .06 + (j % 3) * .04, 'rgba(235,250,255,.45)', 0); } bubbles(r.hc[0] + .3, r.hc[1] + .2, lt, 6, 9, .8, 2.6); }); },
  // 39 «توصل القاع، وتطلّع رجلك من العروة،» the stone thumps the sand; he steps out of the loop
  bottom(lt) { underSet(lt, { dep: .5, beds: [[-4, 8], [4, 9]] }, () => {
      const sy = KEY(lt, [[0, 3], [.45, 0]], (q) => q * q); stoneW(1.75, sy, 1.1); ropeP([[1.8, sy + .65], [1.9, 14]], '#D8B888', .05); puff(1.75, 0, clamp((lt - .45) / .7), 1.1, '210,190,150');
      const r = hostD(1.6, sy + .7 + sinp(lt, .9, 1.5) * .3, lt, { clip: true, plug: true, guards: true, basket: 0, arms: GEST(lt, [[0, UPR], [.6, [[1.3, .4], [1.1, .5]]], [1.6, 'open']]), expr: EXP(lt, [[0, 'worried'], [.5, 'think'], [1.5, 'calm']]), look: lt < 1.5 ? [.3, -.9] : [-1, .2], sacc: 0, crouch: KEY(lt, [[.45, .4], [.9, .1]]), yida: [1.2, 14] }); }); },
  // 40 «والسيب يسحب الحجر لفوق. الحين أنت لحالك تحت.» the stone rises away; pull back: he is alone on the bank
  stoneUp(lt) { underSet(lt, { dep: .55, fish: [[-12, 5, .7, 1, 1.6], [-11, 5.6, .6, 1, 1.6]], beds: [[-6, 8], [3, 9], [10, 6], [-14, 6]] }, () => {
      const sy = KEY(lt, [[.2, 0], [2.2, 14]], ei); stoneW(1.75, sy, 1.1); ropeP([[1.8, sy + .65], [1.9, 20]], '#D8B888', .05);
      hostD(.4, 0, lt, { clip: true, plug: true, guards: true, basket: 0, arms: GEST(lt, [[0, 'open'], [1.6, 'cross'], [2.8, 'shrug']]), expr: EXP(lt, [[0, 'think'], [1.6, 'worried'], [2.8, 'sad']]), look: lt < 1.6 ? [.3, .9] : [Math.sin(lt * 5) > 0 ? 1 : -.6, .2], sacc: lt < 1.6 ? 1 : 0, yida: [1.0, 20] }); bubbles(.7, 3.3, lt, 4, 2, .7); }); },
  // 41 «تزحف على القاع، وبيدك تلقط المحار وتحطه في الديين.» he crawls along the bank, prying oysters, filling the basket
  crawl(lt) { underSet(lt, { dep: .5, taken: Math.floor(lt * 1.5), beds: [[2, 10], [-6, 7], [9, 7]] }, () => {
      const hx = KEY(lt, [[0, -3.2], [3.7, .6]]); const n = Math.floor(clamp(lt / 3.4) * 5);
      const r = hostRot(hx, .7, 1.35, lt, { clip: true, plug: true, guards: true, basket: n, arms: (q => [[2.4 + Math.sin(q * 4) * .5, .3], [1.9 - Math.sin(q * 4) * .5, .4]])(lt), expr: EXP(lt, [[0, 'think'], [1.4, 'calm'], [2.8, 'happy']]), look: [1, -.3], yida: [hx - 2, 20] });
      if (fr(lt * .66) > .5) oyster(r.hf[0], r.hf[1] - .05, .7, lt); puff(hx + 1.5, .1, fr(lt * .66), .5, '210,190,150'); bubbles(hx + 3, 1.2, lt, 4, 5, .6); }); },
  // 42 «تقول السجلات إن الغوصة عادة بين أربعين وخمسة وسبعين ثانية… وقليل اللي يطوّل أكثر من دقيقة.» the dive clock fills; past a minute it turns red
  secs(lt) { underSet(lt, { dep: .55, taken: 3, beds: [[1.5, 10], [-6, 7], [9, 7]] }, () => {
      const hx = KEY(lt, [[0, -1.4], [4.5, 1.2]]); const n = 3 + Math.floor(clamp(lt / 5) * 3);
      const r = hostRot(hx, .7, 1.35, lt, { clip: true, plug: true, guards: true, basket: n, arms: (q => [[2.4 + Math.sin(q * 4) * .5, .3], [1.9 - Math.sin(q * 4) * .5, .4]])(lt), expr: EXP(lt, [[0, 'calm'], [2.6, 'think'], [4.6, 'worried']]), look: lt > 4.5 ? [-.5, 1] : [1, -.3], sacc: 0, yida: [hx - 2, 20], sweat: lt > 4.6 });
      if (fr(lt * .6) > .5) oyster(r.hf[0], r.hf[1] - .05, .7, lt); bubbles(hx + 3, 1.2, lt, 3, 5, .6); });
    const q = clamp(lt / 6.2) * 80 / 60; timerRing(.82, .3, 95, q < 1 ? q : q - 1, q < 1 ? '#2DB45A' : '#E2463A', lt);
    numPill('40 – 75 s', cam.x + (W * .82 - W / 2) / cam.s, cam.y - (H * .55 - H / 2) / cam.s, clamp((lt - 1.4) / .4)); },
  // 43 «صدرك يولّع… وتهز اليدا.» close: puffed cheeks, a red glow in the chest, he yanks the lifeline
  chestBurn(lt) { underSet(lt, { dep: .6, beds: [[0, 9]] }, () => {
      const r = hostD(0, .1, lt, { clip: true, plug: true, guards: true, basket: 6, arms: GEST(lt, [[0, 'clutch'], [1.4, [[2.7, .1], [1.2, .5]]], [1.7, [[2.0, .4], [1.2, .5]]], [2.0, [[2.7, .1], [1.2, .5]]]]), expr: EXP(lt, [[0, 'worried'], [.8, 'angry'], [1.5, 'wide']]), look: [.2, 1], sacc: 0, sweat: true });
      g.save(); g.globalCompositeOperation = 'lighter'; glow(r.hc[0] - .05, r.hc[1] - 1.1, 1.3, 'rgba(255,60,40,A)', .25 + .2 * Math.abs(Math.sin(lt * 5))); g.restore();
      const top = [r.hf[0] + .2, 14]; ropeWave([r.hf[0], r.hf[1]], top, lt > 1.4 ? (lt - 1.4) * 1.2 : -1, .4); grip(r.hf); bubbles(r.hc[0] + .35, r.hc[1] - .1, lt, 5, 4, .7); }); },
  // 44 «بس السيب… ما حس؟» on deck the sib chats with a boy, the rope twitches unseen in his slack hand
  sibMiss(lt) { deckSet(lt, {}, (dy) => {
      const rs = sib(-1.0, dy, lt, { f: -1, arms: GEST(lt, [[0, [[1.0, .4], [-.1, .2]]], [.2, [[1.0, .4], [1.2, .5 + Math.sin(lt * 6) * .3]]]]), expr: EXP(lt, [[0, 'happy'], [1.2, 'joy']]), look: [1, .2], talk: 1 });
      boy(-4.2, dy, lt, { f: 1, arms: 'talkL', expr: 'happy', look: [1, .5], talk: .6 }); const tw = pulse(lt, .7, .05, .25) + pulse(lt, 1.4, .05, .25);
      ropeWave([rs.hf[0], rs.hf[1]], [3.6, dy + .3], lt > .4 ? (1.1 - (lt - .4) * 1.4) : -1, .35); ropeP([[3.6, dy + .3], [4.8, -3]], '#D8B888', .05); grip(rs.hf); if (tw > 0) arcs(rs.hf[0], rs.hf[1], tw * .99, .4, -1, '255,220,120'); }); },
});
// ===== CHAPTER 3 «حياتك بيد السيب» =====
Object.assign(SC, {
  // 45 «حياتك كلها معلّقة بحبل… ورجّال واحد ماسكه.» chapter open: the sib's fists on the rope → pull back down the whole line to the tiny diver on the bed
  ch3open(lt) { sectSet(lt, { bx: 0, bs: 1, beds: [[6, 9], [-4, 7], [14, 6]] }, (B) => {
      const dy = B.deck; const rs = sib(-1.5, dy, lt, { f: 1, arms: GEST(lt, [[0, [[1.5, .3], [1.3, .35]]], [2.4, HAUL]]), expr: EXP(lt, [[0, 'calm'], [1.4, 'think'], [2.5, 'worried']]), look: [1, -.6], sacc: 0 });
      dhowRail(0, SURF, lt, {}); const rail = [4.2, dy + .7];
      const hy = 0, hx = 6.2; const r = hostD(hx, hy, lt, { h: HH, clip: true, plug: true, guards: true, basket: 5, arms: GEST(lt, [[0, 'open'], [1.6, [[2.7, .1], [1.2, .5]]]]), expr: EXP(lt, [[0, 'worried'], [1.6, 'wide']]), look: [-.2, 1], sacc: 0 });
      ropeP([rs.hf, rail]); ropeWave(rail, r.waist, lt > 1.6 ? 1 - (lt - 1.6) * 1.2 : -1, .3); grip(rs.hf); grip(rs.hb); bubbles(hx + .3, 3.4, lt, 6, 3, .8);
      ropeP([[rail[0] + .6, dy + .6], [hx - 1.5, .6]], PL.rope, .04); stoneW(hx - 1.5, 0, .9); }); },
  // 46 «تهز اليدا مرة ثانية، أقوى.» two hard yanks, teeth clenched
  tug2(lt) { underSet(lt, { dep: .65, beds: [[0, 9]] }, () => {
      const y1 = pulse(lt, .35, .08, .35) + pulse(lt, 1.05, .08, .35);
      const r = hostD(0, .1, lt, { clip: true, plug: true, guards: true, basket: 6, arms: [[2.75 - y1 * .9, .1 + y1 * .4], [2.5 - y1 * .9, .2 + y1 * .4]], expr: EXP(lt, [[0, 'worried'], [.3, 'angry'], [1.5, 'wide']]), look: [0, 1], sacc: 0, sweat: true, crouch: y1 * .25 });
      ropeWave(r.hf, [r.hf[0] + .3, 15], lt > .35 ? (lt - .35) * 1.4 : -1, .45); if (lt > 1.05) ropeWave(r.hf, [r.hf[0] + .3, 15], (lt - 1.05) * 1.4, .45); grip(r.hf); grip(r.hb);
      bubbles(r.hc[0] + .35, r.hc[1], lt, 7, 5, .8, 2.4); burst(r.hc[0], r.hc[1] - .4, clamp((lt - .4) / .9), 8, 3, 1); }); },
  // 47 «وفوق، السيب يحس بالهزة،» the rope jerks in his fist; his eyes snap down
  sibFeels(lt) { deckSet(lt, {}, (dy) => {
      const j = pulse(lt, .25, .05, .3); const rs = sib(-1.0, dy, lt, { f: 1, arms: GEST(lt, [[0, [[1.0, .4], [-.1, .2]]], [.25, [[.7, .5], [-.1, .2]]], [.9, [[1.4, .3], [1.25, .35]]]]), expr: EXP(lt, [[0, 'calm'], [.3, 'wide'], [1.2, 'angry']]), look: lt < .4 ? [1, .3] : [1, -.9], sacc: 0, lean: KEY(lt, [[.9, 0], [1.4, -.12]]) });
      ropeP([rs.hf, [3.6, dy + .3 - j * .3], [4.4, -3]], '#D8B888', .05); grip(rs.hf); if (lt > .9) grip(rs.hb); arcs(rs.hf[0] + .2, rs.hf[1], clamp((lt - .25) / .5), .5, 1, '255,220,120');
      boy(-4.4, dy, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [.8, runA(lt)]]), expr: EXP(lt, [[0, 'calm'], [.6, 'wide']]), look: [1, -.2] }); }); },
  // 48 «ويسحب بكل قوته، يد ورا يد.» hand over hand, a boy hauls behind him, the coil grows on deck
  haul(lt) { deckSet(lt, {}, (dy) => {
      const rs = sib(-.6, dy, lt, { f: 1, arms: HAUL(lt), lean: -.16, expr: EXP(lt, [[0, 'angry'], [2.0, 'worried']]), look: [1, -.5], sweat: true, crouch: .15 });
      const rb = boy(-3.6, dy, lt, { f: 1, arms: HAUL(lt + .4), lean: -.2, expr: 'angry', look: [1, -.3], crouch: .2 });
      coil(-2.0, dy, clamp(lt / 2.9)); ropeP([rb.hf, rs.hb, rs.hf, [3.6, dy + .3], [4.4, -3]], '#D8B888', .05); grip(rs.hf); grip(rs.hb); grip(rb.hf);
      for (let k = 0; k < 4; k++) { const q = fr(lt * 2.2 + k / 4); circ(lerp(4.4, 3.6, q), lerp(-3, dy + .3, q), .07, '#8A6A3A', 0); }
      splash(4.4, .05, fr(lt * 1.1), .6, 6); }); },
  // 49 «لأنه إذا تأخر… أنت ما تطلع.» rising, but his eyes are closing; the dark closes in
  fading(lt) { const sf = 12 - 4 * lt;
    underSet(lt, { surf: sf, dep: .7 - lt * .2, bed: false, dark: .25 + .15 * Math.sin(lt * 6) }, () => {
      const r = hostD(0, -2.5, lt, { clip: true, plug: true, basket: 6, arms: [[2.9, .1], [.4, .5]], expr: EXP(lt, [[0, 'worried'], [.7, { ...EMO.sad, lid: .65 }], [1.6, { ...EMO.sad, lid: .85 }]]), look: [0, .5], sacc: 0, tilt: .14 });
      ropeP([r.waist, [.4, sf + 2]], '#D8B888', .05); for (let j = 0; j < 16; j++) { const q = fr(-lt * 1.3 + j / 16); circ(-6 + (j * 37 % 13), 6 - q * 14, .05 + (j % 3) * .04, 'rgba(235,250,255,.35)', 0); }
      bubbles(r.hc[0] + .3, r.hc[1], lt, 2, 8, .6); });
    darkness(0, .8, 4.6 - lt * 1.2, .85); },
  // 50 «يطلع راسك، وتشهق الهوا،» he bursts through the surface, gasping
  surface(lt) { sideScene(lt, { hy: WY + KEY(lt, [[0, -3.2], [.35, .35], [.8, 0]]), h: { arms: GEST(lt, [[0, [[2.9, .1], [2.7, .2]]], [.5, TREAD(lt)]]), expr: EXP(lt, [[0, 'sad'], [.3, 'wide'], [1.4, 'worried']]), look: [.2, .9], sacc: 0, basket: 6, guards: true, plug: true, hop: 0 },
      s: { arms: GEST(lt, [[0, HAUL(lt)], [.6, [[1.5, .3], [1.3, .35]]]]), expr: EXP(lt, [[0, 'angry'], [.6, 'happy']]) },
      fx: (B, r) => { splash(1.8, .1, clamp((lt - .25) / .8), 1.4, 16); rippleAt(1.8, lt, clamp((lt - .25) / 1.1), 1.4); arcs(r.hc[0] + .6, r.hc[1] - .2, clamp((lt - .45) / .8), .6, 1, '255,255,255'); for (let i = 0; i < 4; i++) { const q = fr(lt * 1.2 + i / 4); ell(r.hc[0] - .3 + i * .2, r.hc[1] - .1 - q * .9, .03, .05, 'rgba(150,215,245,.9)', 0); } } }); },
  // 51 «والشمس تعمي عيونك.» glare: he squints behind his hand
  sunBlind(lt) { seaSet(lt, { boat: false, sky: 'noon' }, () => { hostD(0, WY, lt, { clip: true, plug: true, basket: 6, arms: GEST(lt, [[0, TREAD(lt)], [.5, SHADE]]), expr: EXP(lt, [[0, { ...EMO.wide, lid: .5 }], [.5, { ...EMO.angry, lid: .7 }], [1.4, 'calm']]), look: [.4, .7], sacc: 0, blinkAt: .3, tilt: -.1 }); });
    sunSrc(.78, .12, .9); rays(.78, .12, Math.PI * .82, 1.1, .2 + .1 * Math.sin(lt * 3), lt); },
  // 52 «تعطيهم الديين، وفيه يمكن ثلاث محارات،» he hands the basket up; a boy leans over the rail and takes it
  handBasket(lt) { const q = clamp((lt - .5) / 1.0);
    sideScene(lt, { h: { arms: GEST(lt, [[0, TREAD(lt)], [.4, [[2.6, .2], [2.3, .3]]], [1.6, TREAD(lt)]]), expr: EXP(lt, [[0, 'calm'], [1.5, 'happy']]), look: [1, .9], sacc: 0, basket: q < .05 ? 3 : false, guards: true, plug: true },
      boys: (B) => { const rb = boy(4.6, B.deck, lt, { f: -1, lean: KEY(lt, [[0, .1], [.6, .35], [1.6, .05]]), arms: GEST(lt, [[0, 'stand'], [.5, [[1.9, .3], [1.7, .4]]], [1.6, HOLD]]), expr: EXP(lt, [[0, 'calm'], [1.7, 'happy']]), look: [1, -.6] });
        if (q > .05) deyeen(lerp(2.0, rb.hf[0], ss(q)), lerp(1.4, rb.hf[1] + .1, ss(q)), .9, 3); }, s: { arms: 'hips', expr: 'calm' } });
    numPill('3', cam.x + (W * .78 - W / 2) / cam.s, cam.y - (H * .28 - H / 2) / cam.s, clamp((lt - 1.8) / .35)); },
  // 53 «ويمكن عشرين… ويمكن ولا شي.» a basket pours many; the next one shakes out empty
  count(lt) { deckSet(lt, {}, (dy) => {
      oysterPile(.6, dy, 6 + Math.floor(clamp(lt / 1.2) * 16), 1.1);
      const rb = boy(-1.6, dy, lt, { f: 1, arms: GEST(lt, [[0, [[2.0, .5], [1.8, .6]]], [1.4, [[1.5, .4], [1.3, .5]]], [1.6, (q => [[1.9 + Math.sin(q * 18) * .3, .4], [1.7 + Math.sin(q * 18) * .3, .5]])(lt)], [2.2, 'shrugB']]), expr: EXP(lt, [[0, 'happy'], [1.5, 'think'], [2.1, 'sad']]), look: [1, -.5] });
      deyeen(rb.hf[0] + .2, rb.hf[1] + .1, .9, 0); if (lt < 1.2) for (let i = 0; i < 4; i++) { const qq = fr(lt * 3 + i / 4); oyster(rb.hf[0] + .3 + qq * .4, lerp(rb.hf[1], dy + 1, qq), .7, qq * 4); }
      sib(3.6, dy, lt, { f: -1, arms: GEST(lt, [[0, 'hips'], [1.9, 'cross']]), expr: EXP(lt, [[0, 'happy'], [1.9, 'sad']]), look: [1, -.4] }); });
    numPill('20', cam.x + (W * .74 - W / 2) / cam.s, cam.y - (H * .25 - H / 2) / cam.s, sinp(lt, .3, 1.5) > 0 ? 1 : 0); markPill(false, .86, .26, clamp((lt - 1.8) / .5)); },
  // 54 «ترتاح شوي في الماي، ماسك حبل معلّق على جنب السفينة.» he hangs on a rope from an oar, bobbing, catching his breath
  rest(lt) { sideScene(lt, { hx: 3.4, h: { arms: [[2.5, .4], [-.1, .4]], expr: EXP(lt, [[0, 'sad'], [1.2, { ...EMO.calm, lid: .5 }], [2.6, 'calm']]), look: [1, .5], basket: 0, guards: true, plug: true, hop: Math.sin(lt * 2) * .05, nod: .2 },
      s: { arms: 'cross', expr: 'calm' },
      fx: (B, r) => { const op = B.oars[3] || [5, .8]; ropeP([op, r.hf], PL.rope, .05); grip(r.hf);
        const cy = WY - Math.max(0, lt - 2.2) * 3; crew(-1.2, cy, lt, 4, { f: 1, arms: lt < 2.2 ? TREAD(lt) : UPR, expr: EXP(lt, [[0, 'calm'], [2.0, 'wide']]), look: [1, .4] }); splash(-1, .1, clamp((lt - 2.3) / .8), 1);
        arcs(r.hc[0] + .6, r.hc[1] - .2, fr(lt * .8), .4, 1, '230,240,255'); } }); },
  // 55 «وبعدها… تنزل مرة ثانية.» a breath — and under again
  again(lt) { const sink = lt > .9 ? 4.5 * Math.pow(lt - .9, 2) : 0;
    sideScene(lt, { hy: WY - sink, h: { arms: lt < .9 ? UPR : [[2.9, .1], [2.7, .2]], expr: EXP(lt, [[0, 'calm'], [.3, 'sly'], [.85, 'wide']]), look: [1, .1], hop: sinp(lt, .2, .8) * .1, basket: 0, guards: true, plug: true },
      s: { arms: GEST(lt, [[0, [[1.5, .3], [1.3, .35]]], [.9, [[.6, .4], [1.3, .35]]]]), expr: 'calm' },
      fx: (B, r) => { zabeel([1.75, WY - sink - .7], null, lt, { s: 1.1 }); splash(1.9, .1, clamp((lt - 1.0) / .7), 1.2); burst(1.8, -1.5, clamp((lt - 1.1) / .8), 10, 2, 1); } }); },
  // 56 «كل غوصة اسمها تبّة، وتعيدها مرة ورا مرة لين تخلص نوبتك.» cutaway: down and up, again and again; a tally ticks up
  tabba(lt) { sectSet(lt, { bx: 0, bs: .55, beds: [[6, 9], [-6, 7]] }, (B) => {
      const per = 1.3, ph = fr(lt / per), k = Math.floor(lt / per); const dive = ph < .5 ? ss(ph * 2) : 1 - ss((ph - .5) * 2); const hy = lerp(SURF - 2.6, .1, dive);
      ropeP([[5.6, B.deck], [5.4, hy + 3]], '#D8B888', .04); const r = hostD(5.2, hy, lt, { h: 2.6, clip: true, basket: 2, arms: ph < .5 ? UPR : [[2.9, .1], [2.7, .2]], expr: ph < .5 ? 'calm' : 'worried', look: [0, ph < .5 ? -1 : 1], sacc: 0 });
      if (ph < .5) stoneW(5.35, hy - .5, .8); bubbles(5.4, hy + 2.4, lt, 4, 6, .6);
      const c2 = clamp((lt - 3.0) / 1.0); if (c2 > 0) { const y2 = lerp(SURF - 2.6, .1, ss(c2)); crew(-5, y2, lt, 2, { h: 2.6, arms: UPR, expr: 'calm', look: [0, -1] }); stoneW(-4.85, y2 - .5, .8); }
      if (ph > .9 || ph < .05) splash(5.3, SURF, fr(ph + .1) * 4, .6, 6); });
    for (let i = 0; i < Math.min(9, Math.floor(lt / 1.3) + 1); i++) UI.push(() => { g.fillStyle = '#FFFFFF'; g.strokeStyle = 'rgba(34,26,26,.6)'; g.lineWidth = 4 * K; const x = W * .07 + i * 22 * K + Math.floor(i / 5) * 16 * K, y = H * .2; g.beginPath(); g.roundRect(x, y, 12 * K, 56 * K, 6 * K); g.fill(); g.stroke(); }); },
  // 57 «وإذا الجو زين،» WIDE: a glassy calm sea, heads bobbing all round the dhow
  calm(lt) { seaSet(lt, { bx: 0, bf: 1, sky: 'noon', wav: .35, far: [[-30, .6], [34, .7]] }, (B) => {
      for (let i = 0; i < 7; i++) { const x = -13 + i * 4.3 + (i > 3 ? 3 : 0); if (Math.abs(x) < 9) continue; const up = Math.sin(lt * 1.6 + i * 1.3) > -.2; const yy = WY + (up ? 0 : -2.4) + Math.sin(lt * 2 + i) * .1; (i % 2 ? crew : (x2, y2, l2, ii, oo) => hostD(x2, y2, l2, oo))(x, yy, lt, i, { h: 3.0, f: x < 0 ? 1 : -1, arms: up ? TREAD(lt + i) : UPR, expr: 'calm', clip: true, look: [1, .3] }); if (!up) rippleAt(x, lt, fr(lt * .6 + i * .3), .8); }
      for (let i = 0; i < 4; i++) { const x = -9 + i * 6; if (B) sib(x + 1, B.deck, lt, { f: i % 2 ? -1 : 1, h: 3.0, arms: HAUL(lt + i), expr: 'calm', look: [1, -.4] }); } });
  },
  // 58 «تقول السجلات البريطانية إن الغيص ممكن يغوص لين خمسين مرة باليوم.» 50 dives: the tally races, he surfaces again and again
  fifty(lt) { sideScene(lt, { sky: 'noon', hy: WY - Math.max(0, Math.sin(lt * 4.3)) * 2.6, h: { arms: Math.sin(lt * 4.3) > 0 ? UPR : TREAD(lt), expr: EXP(lt, [[0, 'calm'], [1.6, 'worried'], [2.4, 'sad']]), look: [1, .5], basket: 1, guards: true, plug: true, sweat: lt > 1.6 },
      s: { arms: HAUL(lt), expr: EXP(lt, [[0, 'calm'], [1.8, 'angry']]), sweat: true },
      fx: (B, r) => { splash(1.8, .1, fr(lt * 4.3 / 6.28 + .5), .9, 8); } });
    const n = Math.floor(clamp(lt / 2.6) * 50); numPill(String(n), cam.x + (W * .76 - W / 2) / cam.s, cam.y - (H * .26 - H / 2) / cam.s, 1); },
  // 59 «وعلى ظهر السفينة، صبيان صغار، التبّابة،» two boys run along the deck with rope and water
  boysRun(lt) { deckSet(lt, {}, (dy) => {
      for (const [i, x0, sd] of [[0, -9, 6.1], [1, -11.5, 7.7]]) { const bx = x0 + lt * 3.4; const rb = boy(bx, dy, lt, { f: 1, h: i ? 2.15 : 2.3, walk: true, walkPh: WP(lt * 3.4, 2.3), arms: i ? [[1.2, 1.3], [1.1, 1.3]] : runA(lt + i), expr: EXP(lt, [[0, 'happy'], [1.8, 'joy']]), look: [1, .1], lean: .12, seed: sd, robe: i ? '#C9973E' : '#E6D7B8' });
        if (i) ell(rb.hf[0] + .1, rb.hf[1] + .3, .3, .36, '#B86A3A', .03); else coil(rb.hf[0], rb.hf[1] - .3, .3, .6); }
      sib(3.6, dy, lt, { f: -1, arms: GEST(lt, [[0, 'hips'], [1.6, 'point'], [2.4, 'talkL']]), expr: EXP(lt, [[0, 'calm'], [1.6, 'angry'], [2.6, 'happy']]), look: [1, .1], talk: lt > 1.6 ? 1 : 0 }); }); },
  // 60 «أعمارهم بين عشر وأربعطعش، يساعدون السيب في السحب.» boys on the rope behind the sib; 10–14
  boysAge(lt) { deckSet(lt, {}, (dy) => {
      const rs = sib(1.4, dy, lt, { f: 1, arms: HAUL(lt), lean: -.14, expr: 'angry', look: [1, -.5], crouch: .1 });
      const b1 = boy(-1.2, dy, lt, { f: 1, arms: HAUL(lt + .3), lean: -.2, expr: EXP(lt, [[0, 'angry'], [2.0, 'joy']]), look: [1, -.2], crouch: .2 });
      const b2 = boy(-3.4, dy, lt, { f: 1, h: 2.1, arms: HAUL(lt + .6), lean: -.22, expr: EXP(lt, [[0, 'worried'], [2.4, 'happy']]), look: [1, -.2], crouch: .2, seed: 7.7, robe: '#C9973E' });
      ropeP([b2.hb, b1.hf, rs.hb, rs.hf, [5.6, dy + .3], [6.4, -3]], '#D8B888', .05); for (const p of [b2.hb, b1.hf, rs.hf]) grip(p); coil(-5.2, dy, clamp(lt / 3.5)); });
    numPill('10 – 14', cam.x + (W * .74 - W / 2) / cam.s, cam.y - (H * .24 - H / 2) / cam.s, clamp((lt - .6) / .4)); },
  // 61 «وبعضهم يتدرّب عشان يصير غيص مثلك.» a boy pinches his nose and jumps; you laugh and wave him over
  trainee(lt) { sideScene(lt, { hx: 0, h: { arms: GEST(lt, [[0, TREAD(lt)], [1.2, 'wave']]), expr: EXP(lt, [[0, 'calm'], [.9, 'joy'], [1.8, 'happy']]), look: [1, .6], basket: 0, plug: true },
      s: { arms: 'hips', expr: 'happy', look: [1, -.3] },
      fx: (B) => { const q = clamp((lt - .3) / .8); const bx = lerp(4.8, 2.6, q), by = lerp(B.deck, -1.2, q * q) + sinp(q, 0, .6) * 1.2; if (q < 1) boy(bx, by, lt, { f: -1, arms: [[2.4, 2.3], [2.6, .2]], expr: 'joy', look: [1, -.5] }); else { boy(2.6, WY + 1.0, lt, { f: -1, arms: TREAD(lt), expr: EXP(lt, [[0, 'wide'], [1.6, 'joy']]), look: [1, .2] }); }
        splash(2.6, .1, clamp((lt - 1.1) / .8), 1.2); } }); },
  // 62 «وجريدة قديمة تقول شي غريب:» an old newspaper page blows onto the deck; he catches it, frowns
  paper(lt) { deckSet(lt, {}, (dy) => {
      const r = hostD(0, dy, lt, { basket: 0, arms: GEST(lt, [[0, 'stand'], [.7, HOLD]]), expr: EXP(lt, [[0, 'calm'], [.8, 'wide'], [1.4, 'think']]), look: lt < .7 ? [-1, .5] : [1, -.4], sacc: 0 });
      const q = clamp(lt / .8); const p = [lerp(-7, (r.hf[0] + r.hb[0]) / 2 + .2, ss(q)), lerp(5.5, r.hf[1] + .3, ss(q)) + Math.sin(lt * 8) * .3 * (1 - q)]; newspaper(p[0], p[1], 1, (1 - q) * Math.sin(lt * 6) * .8); if (q >= 1) { grip(r.hf); grip(r.hb); } }); },
  // 63 «أول غوصة بالموسم، خشم الغيص ينزف شوي…» a diver surfaces with a drop of blood at his nose; the crew nod: a good sign
  nosebleed(lt) { sideScene(lt, { noHost: true, yida: false, s: { arms: GEST(lt, [[0, HAUL(lt)], [1.2, 'clap']]), expr: EXP(lt, [[0, 'calm'], [1.2, 'joy']]), look: [1, -.6] },
      fx: (B) => { const cy = WY + KEY(lt, [[0, -2.8], [.4, 0]]); const r = crew(1.6, cy, lt, 4, { f: 1, arms: GEST(lt, [[0, UPR], [.5, TREAD(lt)], [1.6, 'vee']]), expr: EXP(lt, [[0, 'worried'], [1.0, 'think'], [1.6, 'happy']]), look: [1, .7] }); splash(1.8, .1, clamp((lt - .3) / .8), 1.2);
        const u = 3.2 / 1.8; const drip = clamp((lt - .8) / .6); ell(r.hc[0] + .26 * u, r.hc[1] - .14 * u - drip * .1 * u, .028 * u, (.04 + drip * .05) * u, '#B8342C', 0);
        nakh(9.6, B.deck + 1.4, lt, { f: -1, arms: GEST(lt, [[0, 'cross'], [1.4, 'present']]), expr: EXP(lt, [[0, 'think'], [1.4, 'proud']]), look: [1, -.6], nod: lt > 1.5 ? .5 : 0 }); } }); },
  // 64 «وإذا ما نزف، يتشاءمون وما يخلونه يغوص.» no blood — frowns; the nakhoda holds him back
  noBleed(lt) { deckSet(lt, {}, (dy) => {
      const cx = KEY(lt, [[0, 3.6], [1.0, 2.2]]); crew(cx, dy, lt, 1, { f: -1, walk: lt < 1.0, walkPh: WP(3.6 - cx), arms: GEST(lt, [[0, 'stand'], [1.4, 'shrugB'], [2.4, 'clutch']]), expr: EXP(lt, [[0, 'happy'], [1.2, 'worried'], [2.4, 'sad']]), look: [1, .1] });
      nakh(-.2, dy, lt, { f: 1, arms: GEST(lt, [[0, 'cross'], [1.0, 'push']]), expr: EXP(lt, [[0, 'think'], [1.0, 'angry']]), look: [1, .1], tilt: lt > 1.2 ? Math.sin(lt * 9) * .08 : 0 });
      sib(-3.4, dy, lt, { f: 1, arms: 'cross', expr: EXP(lt, [[0, 'calm'], [1.4, 'sad']]), look: [1, -.2] }); });
    markPill(false, .8, .28, clamp((lt - 1.2) / .5)); },
  // 65 «والشمس تميل، وكومة المحار على السطح تكبر.» late light; the pile swells as baskets come up
  pile(lt) { deckSet(lt, { sky: 'dusk', skyO: { sunX: .85, sunY: .5 } }, (dy) => {
      oysterPile(.8, dy, 10 + Math.floor(clamp(lt / 2.8) * 22), 1.2);
      const bx = KEY(lt, [[0, -5], [1.0, -1.4], [2.0, -1.4], [2.9, -5]]); const rb = boy(bx, dy, lt, { f: lt < 2 ? 1 : -1, walk: lt < 1.0 || lt > 2.0, walkPh: WP(bx + 5, 2.3), arms: lt > 1.0 && lt < 2.0 ? [[2.0, .5], [1.8, .6]] : [[1.4, .5], [1.3, .5]], expr: EXP(lt, [[0, 'calm'], [1.1, 'happy']]), look: [1, -.4] });
      if (lt < 1.4) deyeen(rb.hf[0] + .2, rb.hf[1], .9, 4); else if (lt < 1.9) for (let i = 0; i < 3; i++) oyster(rb.hf[0] + .5, lerp(rb.hf[1], dy + 1, fr(lt * 2.5 + i / 3)), .7, lt * 4);
      hostD(4.6, dy, lt, { f: -1, basket: 0, guards: true, arms: GEST(lt, [[0, 'hips'], [1.8, 'cross']]), expr: EXP(lt, [[0, 'calm'], [1.8, 'think']]), look: [1, -.5] }); }); },
  // 66 «بس كل هذا المحار… يمكن ما فيه ولا لولوة وحدة.» he cracks one: empty — tosses it; ✗
  pileEmpty(lt) { deckSet(lt, { sky: 'dusk', skyO: { sunX: .85, sunY: .5 } }, (dy) => {
      oysterPile(-1.8, dy, 30, 1.2);
      const r = hostD(.8, dy, lt, { f: -1, crouch: .35, basket: false, guards: true, arms: GEST(lt, [[0, HOLD], [2.0, [[2.3, .3], [-.1, .2]]], [2.5, 'cheeks']]), expr: EXP(lt, [[0, 'think'], [.9, 'wide'], [1.4, 'sad'], [2.5, 'angry'], [3.0, 'sad']]), look: lt < 2 ? [1, -.7] : [1, .5], sacc: 0 });
      if (lt < 2.0) oyster((r.hf[0] + r.hb[0]) / 2, (r.hf[1] + r.hb[1]) / 2, 1.0, 0, { open: KEY(lt, [[.3, 0], [.9, .9]]) }); else { const q = clamp((lt - 2.0) / .6); oyster(lerp(r.hf[0], -6, q), lerp(r.hf[1], dy + 2, q) + sinp(q, 0, 1) * 1.6, 1.0, q * 6, { open: .9 }); } });
    markPill(false, .2, .28, clamp((lt - 1.1) / .5)); },
});
// ===== CHAPTER 4 «أكلة وحدة… وصوت النهام» =====
function nightDeck(lt, fn, o = {}) { deckSet(lt, { sky: 'night', night: true, far: [] }, (dy, B) => { const lp = [2.0, dy + 5.2]; lantern(lp[0], lp[1], lt, 1.2); if (fn) fn(dy, B, lp); }, ); }
function hearth(x, y, lt, k = 1) { rect(x - .7, y, 1.4, .35, '#8A7A6A', .03); flame(x, y + .35, lt, .9 * k); }
Object.assign(SC, {
  // 67 «من الفجر وأنت تغوص… وبطنك ما فيه إلا كم تمرة.» chapter open: three dates in his palm → pull back to the dhow at dawn, divers already in the water
  ch4open(lt) { deckSet(lt, { sky: 'dawn', far: [[-26, .6], [30, .6]] }, (dy) => {
      const r = hostD(0, dy, lt, { clip: lt > 2.2, basket: 0, guards: true, crouch: .2, arms: GEST(lt, [[0, [[1.2, 1.0], [-.1, .2]]], [1.3, [[2.3, 2.4], [-.1, .2]]], [1.7, [[1.0, 1.0], [.9, 1.1]]]]), expr: EXP(lt, [[0, 'sad'], [1.4, 'calm'], [2.2, 'worried']]), look: lt < 1.2 ? [1, -.9] : [1, .1], sacc: lt < 1.2 ? 0 : 1, thin: false });
      if (lt < 1.4) for (let i = 0; i < 3 - (lt > 1.0 ? 1 : 0); i++) date(r.hf[0] - .1 + i * .1, r.hf[1] + .1, 1.2);
      if (lt > 1.8) arcs(r.hc[0] - .1, r.hc[1] - 1.5, fr(lt * 1.2), .5, 1, '255,200,150');
      crew(-4.6, dy, lt, 3, { f: 1, arms: HAUL(lt), expr: 'calm', look: [1, -.4] }); }); },
  // 68 «الصبح: تمر وقهوة، وبس.» one date, a thimble of coffee — and that's it
  breakfast(lt) { deckSet(lt, { sky: 'dawn' }, (dy) => {
      const rb = boy(1.8, dy, lt, { f: -1, arms: [[1.5, .5 + sinp(lt, .2, 1.0) * .3], [-.1, .2]], expr: 'calm', look: [1, -.4] }); dallah2(rb.hf[0] - .1, rb.hf[1] - .2, 1.1, -sinp(lt, .2, 1.0) * .9);
      const r = hostD(-.4, dy, lt, { basket: false, arms: GEST(lt, [[0, [[1.4, .5], [-.1, .2]]], [1.0, [[2.3, 2.3], [-.1, .2]]], [1.6, 'shrugB']]), expr: EXP(lt, [[0, 'calm'], [1.1, 'happy'], [1.6, 'sad']]), look: lt < 1.0 ? [1, -.4] : [1, .2] });
      finjan(r.hf[0] + .05, r.hf[1] - .05, 1.4, sinp(lt, .4, 1.1) > 0 || lt > 1.1 ? 1 : 0); date(r.hb[0], r.hb[1] + .05, 1.1); }); },
  // 69 «الظهر، توقفون للصلاة،» noon: the crew stand in a quiet row on deck
  noon(lt) { deckSet(lt, { sky: 'noon' }, (dy) => {
      for (let i = 0; i < 5; i++) { const x = -5 + i * 2.2; const bow = KEY(lt, [[.7, 0], [1.1, .45], [1.7, .45], [2.0, 0]]); const o = { f: -1, arms: bow > .1 ? [[.6, .2], [.5, .2]] : CROSS, lean: bow, expr: 'calm', look: [1, -.3], sacc: 0 };
        if (i === 2) hostD(x, dy, lt, { ...o, basket: false }); else crew(x, dy, lt, i, o); } }); },
  // 70 «وفنجالين قهوة، وساعة راحة.» in the shade of the furled sail: two cups, eyes closing
  coffee(lt) { deckSet(lt, { sky: 'noon' }, (dy) => {
      shape([[-6, dy + 6.5], [5, dy + 6.5], [4, dy + 5.8], [-5, dy + 5.6]], 'rgba(40,30,20,.12)', 0);
      const rb = boy(2.6, dy, lt, { f: -1, arms: [[1.5, .5 + sinp(lt, .3, 1.2) * .3], [-.1, .2]], expr: 'happy', look: [1, -.5] }); dallah2(rb.hf[0] - .1, rb.hf[1] - .2, 1.1, -sinp(lt, .3, 1.2) * .9);
      const r = hostD(0, dy, lt, { crouch: .5, basket: false, arms: GEST(lt, [[0, [[1.5, .5], [-.1, .2]]], [1.3, [[2.2, 2.2], [-.1, .2]]], [1.9, 'cross']]), expr: EXP(lt, [[0, 'calm'], [1.4, 'happy'], [1.9, { ...EMO.calm, lid: .8 }]]), look: [1, -.3], nod: lt > 1.9 ? .2 : 0 });
      finjan(r.hf[0] + .05, r.hf[1] - .05, 1.4, 1); crew(-3.2, dy, lt, 5, { f: 1, crouch: .5, arms: 'cross', expr: { ...EMO.sleep }, look: [1, 0] }); }); },
  // 71 «وبعدها ترجع للماي لين يقرب المغرب.» he jumps back in; the sun slides down
  backIn(lt) { seaSet(lt, { bx: 4, bf: 1, skyO: { sunX: .85, sunY: KEY(lt, [[0, .25], [3, .4]]) } }, (B) => {
      const q = clamp((lt - .4) / 1.0); const hx = lerp(-.4, -4.5, q), hy = lerp(B.deck, -2, q * q) + sinp(q, 0, .6) * 1.4; const sw = q >= 1;
      if (!sw) hostD(hx, hy, lt, { f: -1, clip: true, basket: 0, arms: q > 0 ? [[2.9, .1], [2.7, .2]] : 'stand', expr: EXP(lt, [[0, 'calm'], [.4, 'wide'], [1.2, 'calm']]), look: [1, -.6], crouch: KEY(lt, [[.1, 0], [.35, .4], [.45, 0]]) });
      else { const y2 = WY + KEY(lt, [[1.4, -1.8], [2.0, 0]]); hostD(-4.5, y2, lt, { f: 1, clip: true, basket: 0, arms: TREAD(lt), expr: 'calm', look: [1, .4] }); }
      splash(-4.5, .1, clamp((lt - 1.4) / .8), 1.4, 14); rippleAt(-4.5, lt, clamp((lt - 1.4) / 1.2), 1.4); }); },
  // 72 «بعد صلاة المغرب، تجي الوجبة الوحيدة اللي تشبع: رز وسمك وتمر.» dusk, the cook stirs; then the platter — and you dig in
  cook(lt) { deckSet(lt, { sky: 'dusk' }, (dy) => {
      hearth(-3.4, dy, lt); potE(-3.4, dy + .35, .9, 1, 1, lt);
      const rc = crew(-5.6, dy, lt, 2, { f: 1, arms: (q => [[1.5 + Math.sin(q * 5) * .25, .6], [-.1, .2]])(lt), expr: EXP(lt, [[0, 'calm'], [1.4, 'happy']]), look: [1, -.6] }); line(rc.hf, [-3.3, dy + 1.3], '#7A4E28', .07);
      plate(1.0, dy + .1, 1.1, { fish: lt > 1.8, dates: lt > 2.6 ? 4 : 0, rice: lt > 1.0 });
      const r = hostD(2.8, dy, lt, { f: -1, crouch: .45, basket: false, thin: false, arms: lt < 2.0 ? GEST(lt, [[0, 'cross'], [1.2, 'open']]) : EAT(lt), expr: EXP(lt, [[0, 'sad'], [1.2, 'wide'], [2.0, 'joy']]), look: [1, -.6], sacc: 0 });
      crew(-.8, dy, lt, 4, { f: 1, crouch: .45, arms: lt > 2.2 ? EAT(lt + .3) : 'stand', expr: EXP(lt, [[0, 'calm'], [2.2, 'happy']]), look: [1, -.6] }); smoke(-3.4, dy + 1.4, lt, .8, 4); }); },
  // 73 «وأسبوع ورا أسبوع، جسمك ينحف، وعظامك تبان.» days flicker past; he grows thin, ribs showing
  thinner(lt) { const ph = fr(lt / 1.1); deckSet(lt, { sky: ph < .7 ? 'day' : 'dusk', skyO: { sunX: lerp(.1, .9, ph), sunY: .1 + .3 * Math.abs(ph - .5) } }, (dy) => {
      const r = hostD(0, dy, lt, { basket: false, thin: lt > .8, crouch: KEY(lt, [[0, 0], [3.3, .12]]), lean: KEY(lt, [[0, 0], [3.3, .08]]), arms: GEST(lt, [[0, 'stand'], [1.4, 'clutch'], [2.4, 'low']]), expr: EXP(lt, [[0, 'calm'], [1.2, 'sad'], [2.4, 'worried']]), look: lt < 2.4 ? [1, -.8] : [1, .1], sacc: 0 });
      line([2.7, dy + 1.0], [2.7, dy + 5], PL.woodD, .25); tally(2.95, dy + 3.6, Math.floor(clamp(lt / 3.2) * 20) + 1, .6, 1); }); },
  // 74 «وتقول المصادر إن الغاصة كانوا يرجعون آخر الموسم كأنهم ظلال.» sunset: the divers stand along the rail like shadows
  shadows(lt) { deckSet(lt, { sky: 'dusk', skyO: { sunX: .5, sunY: .5 } }, (dy) => {
      for (let i = 0; i < 5; i++) { const x = -7 + i * 2.6 + KEY(lt, [[0, -1], [4, 1]]) * (i % 2 ? .3 : -.2); const sk = { skin: '#2A2228', kit: '#2A2228', armC: '#2A2228', pants: '#2A2228', robe: '#2A2228', shorts: '#1A1418', beard: '#2A2228' };
        const r = crew(x, dy, lt, i, { f: i < 2 ? 1 : -1, ...sk, arms: i === 2 ? GEST(lt, [[0, 'stand'], [2.2, 'clutch']]) : 'stand', lean: .06, expr: EXP(lt, [[0, 'sad'], [2 + i * .3, { ...EMO.sad, lid: .5 }]]), look: [1, -.3], h: 3.2 - i % 2 * .1 }); }
      sunSrc(.5, .52, .7, 'rgba(255,140,80,A)'); }); },
  // 75 «بالليل، السفينة ساكتة… لين يرفع النهام صوته.» WIDE night: stars, one lantern, men asleep; the singer rises
  nightShip(lt) { seaSet(lt, { bx: 0, bf: 1, sky: 'night', night: true, far: [] }, (B) => {
      lantern(2.0, B.deck + 5.2, lt, 1.2);
      for (let i = 0; i < 3; i++) { rect(-9.6 + i * 3.2, B.deck, 3.0, .75, PL.woodL, .03); lieDown(-6.8 + i * 3.2, B.deck + .75, lt, () => crew(-6.8 + i * 3.2, B.deck + .75, lt, i, { f: 1, arms: CROSS, expr: 'sleep', h: 3.0 })); }
      const up = KEY(lt, [[2.0, 0], [3.0, 1]]); nahham(5.8, B.deck, lt, { f: -1, crouch: .5 * (1 - up), arms: GEST(lt, [[0, 'cross'], [2.6, CUP]]), expr: EXP(lt, [[0, 'sleep'], [1.8, 'calm'], [2.9, 'happy']]), look: [1, .4], talk: lt > 3.0 ? 1 : 0 }); });
    darkness(2.0, 2.1 + 5, 26, .55); },
  // 76 «يغني عن الأهل والبيت،» his song: a bubble of home — wife, children, the house
  homeSong(lt) { nightDeck(lt, (dy, B, lp) => {
      const rn = nahham(-1.0, dy, lt, { f: 1, arms: GEST(lt, [[0, CUP], [1.4, 'open']]), expr: EXP(lt, [[0, 'happy'], [1.2, 'sad'], [2.0, 'calm']]), look: [1, .6], talk: 1, sway: 1 });
      hostD(3.6, dy, lt, { f: -1, crouch: .5, basket: false, arms: 'cross', expr: EXP(lt, [[0, 'calm'], [1.0, 'sad'], [2.0, 'calm']]), look: [1, .4], tears: lt > 1.4 });
      arcs(rn.hc[0] + .6, rn.hc[1] - .1, fr(lt * .9), .6, 1, '255,220,160'); });
    darkness(2.0, 7.3, 13, .7);
    thought(.74, .26, 190, clamp((lt - .3) / .5), () => { const s = 1.3 * K; g.save(); g.scale(s, s); g.fillStyle = '#E2D2B0'; g.fillRect(-80, -20, 90, 80); g.fillStyle = '#7A4A28'; g.fillRect(-45, 20, 22, 40); g.fillStyle = '#C4AE88'; g.fillRect(-86, -26, 102, 10);
      g.fillStyle = '#24202A'; g.beginPath(); g.ellipse(45, 30, 18, 30, 0, 0, 6.3); g.fill(); g.fillStyle = '#D9A16B'; g.beginPath(); g.arc(45, -12, 13, 0, 6.3); g.fill(); g.fillStyle = '#16121C'; g.beginPath(); g.arc(45, -15, 14, Math.PI, 0); g.fill();
      for (const [x, h] of [[80, 24], [102, 20]]) { g.fillStyle = '#E8E2D2'; g.fillRect(x - 8, 60 - h * 2, 16, h * 1.6); g.fillStyle = '#D9A16B'; g.beginPath(); g.arc(x, 60 - h * 2 - 8, 10, 0, 6.3); g.fill(); } g.restore(); }); },
  // 77 «والبحارة يردّون وراه ويصفقون.» the crew answer him, clapping, swaying
  clapping(lt) { nightDeck(lt, (dy) => {
      for (let i = 0; i < 4; i++) { const x = -5 + i * 2.6; const o = { f: i < 2 ? 1 : -1, crouch: .45, arms: POSE.clap(lt + i * .1), expr: EXP(lt, [[0, 'happy'], [.8 + i * .2, 'joy']]), look: [1, .3], talk: .7, lean: Math.sin(lt * 4 + i) * .06 };
        if (i === 2) hostD(x, dy, lt, { ...o, basket: false }); else crew(x, dy, lt, i, o); }
      nahham(6.2, dy, lt, { f: -1, arms: CUP, expr: 'joy', look: [1, .5], talk: 1 }); });
    darkness(2.0, 7.3, 14, .65); },
  // 78 «وأول الصبح، يدعي بأغنيته» first light: the nahham raises open palms
  dawnSong(lt) { deckSet(lt, { sky: 'dawn' }, (dy) => {
      nahham(0, dy, lt, { f: 1, arms: GEST(lt, [[0, CUP], [.6, DUA]]), expr: EXP(lt, [[0, 'calm'], [.8, 'happy']]), look: [.6, .9], sacc: 0, talk: 1 });
      for (let i = 0; i < 3; i++) crew(-3.4 - i * 2.2, dy, lt, i + 2, { f: 1, crouch: .45, arms: 'cross', expr: EXP(lt, [[0, 'sleep'], [.5 + i * .4, 'calm']]), look: [1, .3] }); }); },
  // 79 «إن الله يرزقكم ويسهّل يومكم.» the sun clears the horizon; faces light up, heads nod
  blessing(lt) { deckSet(lt, { sky: 'dawn', skyO: { sunX: .8, sunY: KEY(lt, [[0, .5], [2, .38]]) } }, (dy) => {
      nahham(-3.2, dy, lt, { f: 1, arms: DUA, expr: 'happy', look: [1, .8], talk: 1 });
      hostD(1.4, dy, lt, { f: 1, basket: false, arms: GEST(lt, [[0, 'stand'], [.6, DUA]]), expr: EXP(lt, [[0, 'calm'], [.8, 'happy']]), look: [1, .6], nod: lt > 1.2 ? .5 : 0 });
      crew(4.2, dy, lt, 1, { f: -1, arms: DUA, expr: EXP(lt, [[0, 'calm'], [1.0, 'happy']]), look: [1, .6] }); rays(.8, .45, Math.PI * .95, .9, .12, lt); }); },
  // 80 «وصوته هو اللي ينسيك التعب… ولو شوي.» lying on deck, a small smile as his eyes close
  voiceRest(lt) { deckSet(lt, { sky: 'dawn' }, (dy) => {
      rect(-4.2, dy, 4.6, .8, PL.woodL, .04); rect(-4.2, dy + .8, 4.6, .12, PL.woodD, .02); lieDown(0, dy + .92, lt, () => hostD(0, dy + .92, lt, { f: 1, basket: false, thin: true, arms: [[3.0, .3], [2.8, .4]], expr: EXP(lt, [[0, 'sad'], [1.0, 'calm'], [1.9, { ...EMO.happy, lid: .8, op: 0 }]]), look: [0, 1], sacc: 0 }));
      for (let i = 0; i < 3; i++) arcs(-6 + i * .3, dy + 4.5, fr(lt * .6 + i * .3), .7, 1, '255,230,170'); }); },
  // 81 «وقبل ما تطلع شمس اليوم الثاني،» before dawn: men gather round the pile by lantern
  circle(lt) { deckSet(lt, { sky: 'night', night: true, far: [] }, (dy) => {
      lantern(1.0, dy + 4.4, lt, 1.1); oysterPile(1.0, dy, 26, 1.1);
      for (let i = 0; i < 4; i++) { const x0 = [-5, -2.8, 4.8, 7][i], x = KEY(lt, [[0, x0 + (x0 < 0 ? -3 : 3)], [1.4, x0]]); const o = { f: x0 < 0 ? 1 : -1, walk: lt < 1.4, walkPh: WP(x - x0), crouch: KEY(lt, [[1.4, 0], [1.9, .5]]), arms: 'stand', expr: EXP(lt, [[0, 'sleep'], [.6, 'calm']]), look: [1, -.5] };
        if (i === 1) hostD(x, dy, lt, { ...o, basket: false }); else crew(x, dy, lt, i, o); } });
    darkness(1.0, 6.5, 13, .7); },
  // 82 «تجلسون حول كومة المحار.» closer: they settle; he reaches for the first shell
  pileSit(lt) { deckSet(lt, { sky: 'night', night: true, far: [] }, (dy) => {
      lantern(.6, dy + 4.4, lt, 1.1); oysterPile(.6, dy, 26, 1.2);
      const r = hostD(-2.4, dy, lt, { f: 1, crouch: .5, basket: false, arms: GEST(lt, [[0, 'cross'], [.8, [[1.6, .2], [-.1, .2]]], [1.5, HOLD]]), expr: EXP(lt, [[0, 'calm'], [1.0, 'think']]), look: [1, -.6] });
      if (lt > 1.4) oyster((r.hf[0] + r.hb[0]) / 2, (r.hf[1] + r.hb[1]) / 2, .9, 0);
      crew(3.6, dy, lt, 1, { f: -1, crouch: .5, arms: HOLD, expr: 'calm', look: [1, -.6] }); });
    darkness(.6, 6.5, 12, .65); },
  // 83 «بسكاكين معقوفة، تفلقون المحار وحدة وحدة، والنوخذة عينه عليكم.» the curved knife; the nakhoda's eyes dart from hand to hand
  knives(lt) { deckSet(lt, { sky: 'dawn', far: [] }, (dy) => {
      oysterPile(-.6, dy, 18, 1.1);
      const r = hostD(-2.8, dy, lt, { f: 1, crouch: .5, basket: false, arms: (q => [[1.5 + Math.sin(q * 7) * .15, .3], [1.3, .55]])(lt), expr: EXP(lt, [[0, 'think'], [2.0, 'calm']]), look: [1, -.7], sacc: 0 });
      const op = fr(lt / 1.2); oyster(r.hb[0] + .2, r.hb[1], 1.0, 0, { open: op > .5 ? (op - .5) * 2 : 0 }); mifalaqa(r.hf, -.4 + Math.sin(lt * 7) * .15, 1.2);
      for (let i = 0; i < Math.floor(lt / 1.2); i++) oyster(-5.4 + i * .5, dy + .1, .7, 3.1, { open: 1 });
      const rn = nakh(4.4, dy + .0, lt, { f: -1, crouch: .45, arms: 'cross', expr: EXP(lt, [[0, 'sly'], [2.6, 'think']]), look: [Math.sin(lt * 2.4) > 0 ? 1 : .3, -.5], sacc: 0 }); chest(6.6, dy, 1.1, 0); }); },
  // 84 «ممكن يمر يوم كامل… وأسبوع… وما تلقون شي.» time-lapse: suns and moons race, the empty shells mount; nothing
  days(lt) { const ph = fr(lt / .9); deckSet(lt, { sky: ph < .55 ? 'day' : 'night', night: ph >= .55, skyO: { sunX: lerp(.05, .95, ph / .55), sunY: .15 } }, (dy) => {
      oysterPile(2.6, dy, 4 + Math.floor(lt * 6), 1.0);
      hostD(-.6, dy, lt, { f: 1, crouch: .5, basket: false, thin: true, arms: (q => [[1.5 + Math.sin(q * 9) * .2, .3], [1.3, .55]])(lt), expr: EXP(lt, [[0, 'think'], [1.4, 'sad'], [2.8, 'angry'], [3.3, 'sad']]), look: [1, -.6], sacc: 0 });
      crew(-4, dy, lt, 2, { f: 1, crouch: .5, arms: 'cross', expr: EXP(lt, [[0, 'calm'], [2, 'sad']]), look: [1, -.4] }); });
    markPill(false, .82, .28, clamp((lt - 2.6) / .5)); },
  // 85 «وفجأة… تفتح محارة، وتلمع بيدك» a shell opens — light spills out; his eyes go wide
  suddenly(lt) { deckSet(lt, { sky: 'dawn', far: [] }, (dy) => {
      const r = hostD(-1.0, dy, lt, { f: 1, crouch: .5, basket: false, thin: true, arms: GEST(lt, [[0, HOLD], [1.4, [[1.8, .5], [1.6, .6]]]]), expr: EXP(lt, [[0, 'calm'], [.8, 'wide'], [1.8, 'joy']]), look: [1, -.6], sacc: 0, hop: sinp(lt, 1.7, 2.2) * .15 });
      const p = [(r.hf[0] + r.hb[0]) / 2 + .1, (r.hf[1] + r.hb[1]) / 2]; const op = KEY(lt, [[.2, 0], [.9, 1]]); oyster(p[0], p[1], 1.2, 0, { open: op, pearl: true, big: 1.6 });
      if (op > .3) pearl(p[0] + .06, p[1] + .1, .16, lt, { glow: .5 * op, spark: true }); }); },
  // 86 «حبة بيضا كبيرة: دانة!» ECU: the big white pearl in his palm; the crew gasp behind
  dana(lt) { deckSet(lt, { sky: 'dawn', far: [] }, (dy) => {
      crew(3.6, dy, lt, 1, { f: -1, arms: GEST(lt, [[0, 'stand'], [.4, 'cheeks']]), expr: EXP(lt, [[0, 'calm'], [.4, 'wide']]), look: [1, -.3] }); crew(5.6, dy, lt, 3, { f: -1, arms: GEST(lt, [[0, 'stand'], [.6, 'vee']]), expr: EXP(lt, [[0, 'calm'], [.6, 'joy']]), look: [1, -.3] });
      const r = hostD(-.4, dy, lt, { f: 1, basket: false, thin: true, arms: [[1.7, .7], [-.1, .2]], expr: EXP(lt, [[0, 'wide'], [.5, 'joy']]), look: [1, -.4], sacc: 0 });
      pearl(r.hf[0] + .05, r.hf[1] + .2, .26, lt, { glow: .55, spark: true }); }); },
  // 87 «وتقول المصادر إن النوخذة يكافئ عادة اللي يلقى دانة كبيرة.» the nakhoda pats his shoulder, presses a reward into his hand
  reward(lt) { deckSet(lt, { sky: 'day' }, (dy) => {
      const nx = KEY(lt, [[0, 5], [1.0, 1.4]]); const rn = nakh(nx, dy, lt, { f: -1, walk: lt < 1.0, walkPh: WP(5 - nx), arms: GEST(lt, [[0, 'stand'], [1.1, [[2.0, .4], [-.1, .2]]], [1.9, [[1.4, .4], [-.1, .2]]]]), expr: EXP(lt, [[0, 'calm'], [1.0, 'happy'], [2.2, 'proud']]), look: [1, .1] });
      const r = hostD(-.8, dy, lt, { f: 1, basket: false, thin: true, arms: GEST(lt, [[0, [[1.6, .6], [-.1, .2]]], [2.0, [[1.5, .4], [-.1, .2]]]]), expr: EXP(lt, [[0, 'happy'], [1.3, 'proud'], [2.3, 'joy']]), look: [1, .2], lean: KEY(lt, [[2.1, 0], [2.4, .15], [2.8, 0]]) });
      pearl(r.hf[0] + .05, r.hf[1] + .2, .16, lt, { glow: .35 }); if (lt > 1.9) { const q = clamp((lt - 1.9) / .4); coin(lerp(rn.hf[0], r.hf[0] - .2, q), lerp(rn.hf[1], r.hf[1] + .05, q), .9, lt * 6); } }); },
  // 88 «بس هو اللي يستلمها، ويلفها بقطعة قماش حمرا،» the pearl leaves your palm for his; red cloth folds round it
  takes(lt) { deckSet(lt, { sky: 'day' }, (dy) => {
      const rn = nakh(1.4, dy, lt, { f: -1, arms: GEST(lt, [[0, [[1.4, .4], [-.1, .2]]], [1.4, [[1.2, .9], [1.1, 1.0]]]]), expr: EXP(lt, [[0, 'calm'], [1.0, 'sly'], [2.4, 'proud']]), look: [1, -.4] });
      const r = hostD(-1.0, dy, lt, { f: 1, basket: false, thin: true, arms: GEST(lt, [[0, [[1.5, .4], [-.1, .2]]], [1.3, [[1.0, .4], [-.1, .2]]]]), expr: EXP(lt, [[0, 'happy'], [.9, 'think'], [1.6, 'sad']]), look: [1, -.3] });
      const q = clamp((lt - .5) / .7); const pp = [lerp(r.hf[0] + .05, rn.hf[0], q), lerp(r.hf[1] + .2, rn.hf[1] + .15, q)];
      if (lt > 1.4) redCloth((rn.hf[0] + rn.hb[0]) / 2, (rn.hf[1] + rn.hb[1]) / 2 - .1, 1, clamp((lt - 1.6) / 1.2));
      if (lt < 2.4) pearl(pp[0], pp[1], .15, lt, { glow: .35 * (1 - clamp((lt - 1.8) / .6)) }); }); },
  // 89 «ويقفل عليها الصندوق. تطالعها وهي تختفي…» into the chest; the lid drops, the key turns; the glow is gone
  lock(lt) { deckSet(lt, { sky: 'day' }, (dy) => {
      const lid = KEY(lt, [[0, .9], [.7, .9], [1.3, 0]]); const rn = nakh(-1.2, dy, lt, { f: 1, crouch: .35, arms: GEST(lt, [[0, [[1.6, .8], [-.1, .2]]], [.8, [[1.9, .3], [1.7, .4]]], [1.6, [[1.2, .9], [-.1, .2]]]]), expr: EXP(lt, [[0, 'calm'], [1.6, 'sly']]), look: [1, -.6] });
      chest(.8, dy, 1.25, lid, { lock: clamp((lt - 1.6) / .5) }); if (lt < 1.2) { g.save(); g.globalCompositeOperation = 'lighter'; glow(.8, dy + 1.6, 1.6, 'rgba(255,250,220,A)', .4 * lid); g.restore(); redCloth(.8, dy + 1.0, .8, 1); }
      hostD(4.8, dy, lt, { f: -1, basket: false, thin: true, arms: GEST(lt, [[0, 'low'], [1.3, 'clutch']]), expr: EXP(lt, [[0, 'sad'], [1.3, 'worried'], [2.2, 'sad']]), look: [1, -.5], sacc: 0 }); }); },
  // 90 «أنت اللي لقيتها… بس مو لك.» close: an empty hand opens, closes
  notYours(lt) { deckSet(lt, { sky: 'day' }, (dy) => {
      const r = hostD(0, dy, lt, { f: 1, basket: false, thin: true, arms: GEST(lt, [[0, [[1.4, .6], [-.1, .2]]], [1.5, [[1.0, 1.2], [-.1, .2]]], [2.2, 'cross']]), expr: EXP(lt, [[0, 'sad'], [1.2, 'angry'], [1.9, 'sad']]), look: lt < 1.5 ? [1, -.7] : [1, .1], sacc: 0, tears: lt > 1.9 });
      nakh(KEY(lt, [[0, 4.2], [2.7, 8]]), dy, lt, { f: 1, walk: true, walkPh: WP(lt * 1.4), arms: 'hips', expr: 'proud', look: [1, .1] }); }); },
});
// ===== CHAPTER 5 «الدول والجرجور» =====
const crawlArms = (q) => [[2.4 + Math.sin(q * 4) * .5, .3], [1.9 - Math.sin(q * 4) * .5, .4]];
function clinic(lt) { roomBg(lt, { wall: '#ECE8DE', niches: [-6], rug: false, floor: '#A89478' }); rect(3.4, 3.2, 2.6, 2.6, '#DDE6EA', .04); line([4.7, 3.2], [4.7, 5.8], '#8A9AA4', .04); line([3.4, 4.5], [6, 4.5], '#8A9AA4', .04);
  rect(-2.6, 0, 2.4, 1.1, '#7A5434', .04); rect(-2.8, 1.1, 2.8, .18, '#9A6A40', .03); }
Object.assign(SC, {
  // 91 «تحت الماي، شي شفاف يلمس ظهرك… ويحرقك.» chapter open: a jellyfish drifts close … touches his back; he jerks
  ch5open(lt) { underSet(lt, { dep: .5, taken: 2, beds: [[1, 9], [-7, 7], [9, 7]] }, () => {
      const hit = lt > 2.6; const jx = KEY(lt, [[0, 3.0], [2.6, .2]]), jy = KEY(lt, [[0, 4.4], [2.6, 2.2]]);
      const r = hostRot(-.6 + (hit ? pulse(lt, 2.6, .05, .4) * -.4 : 0), .7, 1.35, lt, { clip: true, plug: true, guards: true, basket: 3, arms: hit ? [[.5, .4], [.4, .5]] : crawlArms(lt), expr: EXP(lt, [[0, 'calm'], [2.6, 'wide'], [3.2, 'angry']]), look: hit ? [-1, .5] : [1, -.3], sacc: hit ? 0 : 1 });
      jelly(jx, jy, 1.1, lt, { a: .85 }); if (hit) { const k = 1 - clamp((lt - 2.7) / 1.2); for (let i = 0; i < 4; i++) line([-1.4 + i * .35, 1.9], [-1.1 + i * .35, 1.5], `rgba(230,60,60,${.9 * k + .3})`, .06); burst(-.6, 2, clamp((lt - 2.6) / .9), 10, 3, 1); } }); },
  // 92 «هذا الدول، قنديل البحر. وإذا كثر في الهير،» WIDE: a bloom of them drifting over the bank, he ducks between
  dool(lt) { underSet(lt, { dep: .45, beds: [[-6, 7], [3, 8], [12, 6]], fish: [] }, () => {
      for (let i = 0; i < 11; i++) jelly(-14 + i * 2.9 + Math.sin(lt * .6 + i) * .5, 3.5 + (i * 37 % 9) + Math.sin(lt * .9 + i * 2) * .4, .8 + (i % 3) * .25, lt + i, { a: .8 });
      const hx = KEY(lt, [[0, -4], [3.1, 1]]); hostRot(hx, .7, 1.4, lt, { clip: true, guards: true, basket: 4, arms: crawlArms(lt), expr: EXP(lt, [[0, 'worried'], [1.4, 'wide'], [2.4, 'worried']]), look: [0, 1], sacc: 0 }); bubbles(hx + 3, 1.4, lt, 4, 5, .6); }); },
  // 93 «تلبس ثوب غوص أسود، أكمامه طويلة، يغطيك.» on deck he pulls on the black long-sleeved diving shirt
  suit(lt) { deckSet(lt, {}, (dy) => {
      const on = lt > 1.4, up = sinp(lt, .4, 1.5);
      const r = hostD(0, dy, lt, { suit: on, basket: false, arms: GEST(lt, [[0, HOLD], [.4, 'up'], [1.5, [[1.3, .2], [1.1, .3]]], [2.4, 'pump']]), expr: EXP(lt, [[0, 'think'], [.5, 'calm'], [1.6, 'sly'], [2.4, 'proud']]), look: lt > 1.5 && lt < 2.3 ? [1, -.8] : [1, .2], sacc: 0 });
      if (!on) shape([[r.hc[0] - .7, r.hc[1] + .3 + up], [r.hc[0] + .7, r.hc[1] + .3 + up], [r.hc[0] + .8, r.hc[1] - 1.2 + up * 2.2], [r.hc[0] - .8, r.hc[1] - 1.2 + up * 2.2]], '#1C1C22', .05);
      crew(3.8, dy, lt, 4, { f: -1, arms: GEST(lt, [[0, 'cross'], [2.2, 'present']]), expr: EXP(lt, [[0, 'calm'], [2.2, 'happy']]), look: [1, -.2], nod: lt > 2.4 ? .5 : 0 }); }); },
  // 94 «بس الدول مو الخطر الوحيد.» the stings slide off the black sleeves — then the water starts to pull
  notOnly(lt) { underSet(lt, { dep: .5, beds: [[0, 9], [-8, 6]] }, () => {
      const r = hostRot(-.4, .7, 1.35, lt, { suit: true, clip: true, guards: true, basket: 4, arms: crawlArms(lt), expr: EXP(lt, [[0, 'proud'], [1.2, 'think'], [1.7, 'worried']]), look: lt < 1.2 ? [-.5, .8] : [-1, 0], sacc: 0 });
      const q = clamp(lt / 1.0); jelly(lerp(.4, -1.2, q), 2.5 + sinp(q, 0, 1) * .5 + q * .8, 1.0, lt, { a: .8 }); arcs(-.6, 2.0, clamp((lt - .5) / .5), .4, 1, '255,255,255');
      current(lt, -10, 10, .6, 6, clamp((lt - 1.1) / .6) * .5, -1, 16); }); },
  // 95 «فيه تيار يسحبك بعيد عن السفينة، وتطلع وأنت ما فيك نفس.» the current drags him off; he surfaces far from the dhow, empty-lunged
  currentPull(lt) { if (lt < 2.6) { underSet(lt, { dep: .55, bed: true, beds: [[-4, 6], [6, 6]] }, () => {
        current(lt * 3, -10, 10, -1, 8, .7, -1, 26); const hx = -lt * 2.2;
        const r = hostRot(hx, 1.6 + Math.sin(lt * 3) * .3, 1.35 + Math.sin(lt * 4) * .5, lt, { suit: true, clip: true, basket: 4, arms: SWIM(lt), expr: EXP(lt, [[0, 'wide'], [1.2, 'angry'], [2.0, 'worried']]), look: [1, .5], sacc: 0, yida: [hx + 5, 14], yidaSag: -.3 });
        bubbles(hx + .4, 3, lt, 6, 7, .8); }); }
    else { const l2 = lt - 2.6; seaSet(lt, { bx: 22, bf: -1, bs: .5, far: [[-30, .6]] }, () => { hostD(0, WY + KEY(l2, [[0, -2], [.4, 0]]), lt, { suit: true, clip: true, basket: 4, arms: GEST(l2, [[0, UPR], [.4, TREAD(lt)]]), expr: EXP(l2, [[0, 'wide'], [.6, 'sad']]), look: [1, .2], sweat: true }); splash(0, .1, clamp(l2 / .8), 1.2); }); } },
  // 96 «فيخلون حبل طويل يجر ورا السفينة، تسبح له، ويسحبك السيب.» a long line trails astern; he swims to it, grabs; the sib hauls
  trailRope(lt) { seaSet(lt, { bx: 13, bf: 1, sail: 'up', far: [[-30, .6]] }, (B) => {
      const end = [-7, .05]; const pts = []; for (let i = 0; i <= 14; i++) { const q = i / 14; pts.push([lerp(B.P(-10.8, 3.2)[0], end[0], q), lerp(B.P(-10.8, 3.2)[1], .05, Math.sqrt(q)) + (q > .3 ? Math.sin(q * 12 - lt * 4) * .08 : 0)]); } ropeP(pts, PL.rope, .06);
      const sx = B.P(-9.6, 3.5)[0]; sib(sx, B.deck + 1.4, lt, { f: -1, arms: lt > 3.0 ? HAUL(lt) : [[1.5, .3], [1.3, .35]], lean: lt > 3 ? -.15 : 0, expr: EXP(lt, [[0, 'worried'], [3.0, 'angry']]), look: [1, -.6] });
      const sw = lt < 2.4; const hx = KEY(lt, [[0, -12], [2.4, -7.4], [4.8, -6.2]]);
      if (sw) { const r = hostRot(hx, -1.2, 1.45, lt, { suit: true, clip: true, basket: 4, arms: SWIM(lt), expr: EXP(lt, [[0, 'worried'], [1.6, 'angry']]), look: [1, .3], sacc: 0 }); rippleAt(hx + 2.5, lt, fr(lt * 1.5), .6); }
      else hostD(hx, WY, lt, { suit: true, clip: true, basket: 4, arms: [[1.8, .2], [1.6, .3]], expr: EXP(lt, [[2.4, 'happy'], [3.4, 'calm']]), look: [1, .2], lean: -.1 }); }); },
  // 97 «وتطلع على السطح، وذراعك ما تقدر ترفعها من التعب.» on the rope, exhausted: he tries to lift his arm — it drops
  armLimp(lt) { sideScene(lt, { hx: 1.4, h: { suit: true, basket: 0, arms: GEST(lt, [[0, [[2.4, .3], [-.3, .2]]], [.8, [[2.4, .3], [1.0, .3]]], [1.5, [[2.4, .3], [-.4, .1]]], [2.3, [[2.4, .3], [.9, .3]]], [2.9, [[2.4, .3], [-.4, .1]]]]), expr: EXP(lt, [[0, 'sad'], [.8, 'angry'], [1.5, 'sad'], [2.3, 'worried'], [2.9, { ...EMO.sad, lid: .6 }]]), look: [1, .3], sweat: true, tilt: .1 },
      s: { arms: HAUL(lt), expr: 'worried', look: [1, -.7] },
      fx: (B, r) => { ropeP([B.oars[3] || [5, .8], r.hf], PL.rope, .05); grip(r.hf); } }); },
  // 98 «وفيه القرش… الجرجور، وأخوه الصغير، كلب البحر.» a big shark shadow glides behind; then a small one; he freezes
  sharkBig(lt) { underSet(lt, { dep: .6, beds: [[0, 9], [8, 6]] }, () => {
      shark(KEY(lt, [[0, -16], [2.2, 14]], (q) => q), 6.2, 1.5, 1, lt); shark(KEY(lt, [[1.6, 15], [3.6, -14]], (q) => q), 3.6, .7, -1, lt, { small: true });
      hostD(1.2, .1, lt, { clip: true, guards: true, basket: 5, crouch: .3, arms: GEST(lt, [[0, 'low'], [.4, 'shield']]), expr: EXP(lt, [[0, 'think'], [.4, 'wide'], [2.4, 'worried']]), look: lt < 1.8 ? [Math.cos(lt * 1.4), .9] : [-1, .4], sacc: 0, sweat: true }); bubbles(1.6, 3.4, lt, 3, 4, .6); }); },
  // 99 «تقول السجلات البريطانية إن هجومه كان نادر.» it turns away into the dark; he lets out his breath
  rare(lt) { underSet(lt, { dep: .6, beds: [[0, 9]] }, () => {
      shark(KEY(lt, [[0, 6], [2.8, 18]], (q) => q), 5, 1.3, 1, lt, { col: 'rgba(46,58,70,.6)' });
      hostD(-1.2, .1, lt, { f: 1, clip: true, guards: true, basket: 5, arms: GEST(lt, [[0, 'shield'], [1.0, 'low']]), expr: EXP(lt, [[0, 'worried'], [1.0, 'calm']]), look: [1, .6], sacc: 0 }); burst(-.9, 3.2, clamp((lt - 1.0) / 1.0), 9, 5, .9); });
    markPill(true, .2, .28, clamp((lt - 1.4) / .5)); },
  // 100 «بس في سنة ألف وتسعمية، طلعت قروش كثيرة عند المغاصات،» fins circle among the dhows
  y1900(lt) { seaSet(lt, { boat: false, far: [[-28, .7], [32, .7]] }, () => {
      for (const [x, s, p] of [[-12, .55, 0], [12, .6, 1.2]]) dhow(x, 0, lt, { f: 1, s, oars: true, ph: p });
      for (let i = 0; i < 6; i++) { const a = lt * (.6 + i * .07) + i * 1.05; finTop(Math.cos(a) * (6 + i % 3 * 2.5), lt, 1.1, Math.sin(a) > 0 ? -1 : 1); } });
    numPill('1900', cam.x, cam.y - (H * .2 - H / 2) / cam.s, clamp((lt - .3) / .4)); },
  // 101 «وهجمت على قرابة ثلاثين غيص… وبعضهم ما رجع.» divers scramble up the ropes; then one rope hangs empty
  attack(lt) { sideScene(lt, { noHost: true, yida: false, s: { arms: HAUL(lt), expr: 'angry', lean: -.15, sweat: true },
      fx: (B) => { for (let i = 0; i < 2; i++) { const x = .2 + i * 2.3, up = KEY(lt, [[.2 + i * .4, 0], [1.4 + i * .4, 2.2]]); ropeP([[x + .3, B.deck + .5], [x + .3, -3]], PL.rope, .05); crew(x, WY + up, lt, i + 1, { f: 1, arms: UPR, expr: 'wide', look: [0, 1], sacc: 0, sweat: true }); }
        finTop(-3 + Math.sin(lt * 1.5) * 2, lt, 1.2, 1); finTop(-7 + lt * 1.2, lt, 1, 1);
        if (lt > 2.4) { const k = clamp((lt - 2.4) / .6); ropeP([[5.1, B.deck + .5], [5.0 + Math.sin(lt * 2) * .2, -3]], `rgba(200,160,112,${k})`, .05); } } });
    numPill('~30', cam.x + (W * .2 - W / 2) / cam.s, cam.y - (H * .22 - H / 2) / cam.s, clamp((lt - .8) / .4)); },
  // 102 «والخطر الأكبر… ما تشوفه بعينك.» on deck he rubs his ear; a thin ringing
  hidden(lt) { deckSet(lt, {}, (dy) => {
      const r = hostD(0, dy, lt, { crouch: .45, basket: false, thin: true, arms: GEST(lt, [[0, 'cross'], [.6, [[2.4, 2.5], [-.1, .2]]]]), expr: EXP(lt, [[0, 'calm'], [.7, 'think'], [1.6, 'worried']]), look: [-1, .2], tilt: KEY(lt, [[.6, 0], [1.0, .15]]) });
      earRings(r.hc, HU, 1, clamp((lt - .6) / .4), lt); }); },
  // 103 «طبيب في البحرين ذاك الوقت كتب إن كثير من الغاصة» a doctor of that time looks into his ear with a lamp, writes
  doctorEar(lt) { clinic(lt);
    const rh = hostD(-1.4, .1, lt, { dressed: true, crouch: .55, arms: 'cross', expr: EXP(lt, [[0, 'worried'], [1.6, 'think']]), look: [-1, .2], f: -1, tilt: -.12 });
    const rd = doctor(1.6, 0, lt, { f: -1, arms: GEST(lt, [[0, [[1.6, .5], [-.1, .2]]], [2.4, [[1.2, 1.0], [1.0, 1.1]]]]), expr: EXP(lt, [[0, 'think'], [1.4, 'worried']]), look: [1, -.3], lean: .12 });
    if (lt < 2.4) { g.save(); g.globalCompositeOperation = 'lighter'; glow(rd.hf[0] - .2, rd.hf[1], 1.0, 'rgba(255,240,180,A)', .5); g.restore(); circ(rd.hf[0], rd.hf[1], .14, '#E8C25A', .03); }
    else { ledger(rd.hf[0] - .1, rd.hf[1] - .5, .7, (lt - 2.4) * 4); } },
  // 104 «ينثقب عندهم طبل الأذن ويضعف سمعهم، وتتعب ريتهم.» a drawn ear: the drum tears, the sound thins; then the cough
  eardrum(lt) { clinic(lt);
    hostD(-1.4, .1, lt, { dressed: true, crouch: .55, arms: GEST(lt, [[0, 'cross'], [2.2, 'clutch']]), expr: EXP(lt, [[0, 'worried'], [1.0, 'sad'], [2.2, 'angry']]), look: [-1, .2], f: -1, nod: lt > 2.2 ? .6 : 0 });
    doctor(1.6, 0, lt, { f: -1, arms: 'cross', expr: EXP(lt, [[0, 'worried'], [2.4, 'sad']]), look: [1, -.2] });
    thought(.76, .3, 170, clamp(lt / .4), () => { const s = K, q = clamp((lt - .5) / .8); g.save(); g.scale(s, s); g.fillStyle = '#E8B08A'; g.beginPath(); g.ellipse(-70, 0, 45, 80, 0, 0, 6.3); g.fill(); g.fillStyle = '#C98A6A'; g.fillRect(-40, -18, 90, 36);
      g.fillStyle = '#F4E2D0'; g.beginPath(); g.ellipse(55, 0, 14, 40, 0, 0, 6.3); g.fill(); g.strokeStyle = '#B8342C'; g.lineWidth = 5; if (q > 0) { g.beginPath(); g.moveTo(55, -30 * q); g.lineTo(50, -5 * q); g.lineTo(60, 8 * q); g.lineTo(54, 32 * q); g.stroke(); }
      const a = 1 - clamp((lt - 1.2) / 1.0) * .8; g.strokeStyle = `rgba(40,90,160,${a})`; g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-125 - i * 18, 0, 20 + i * 14, -.6, .6); g.stroke(); } g.restore(); });
    if (lt > 2.2) arcs(-.4, 5.2, clamp((lt - 2.3) / .6), .5, -1, '255,255,255'); },
  // 105 «والملح ياكل جلدك، وتطلع فيه حبوب ما تطيب وأنت في البحر.» close: sores on salt-cracked skin; he scratches, winces
  salt(lt) { deckSet(lt, {}, (dy) => {
      const r = hostD(0, dy, lt, { basket: false, thin: true, arms: GEST(lt, [[0, [[1.3, .9], [-.1, .2]]], [1.6, [[1.3, .9], [1.0, 1.4 + Math.sin(lt * 14) * .2]]], [2.8, 'clutch']]), expr: EXP(lt, [[0, 'think'], [1.0, 'worried'], [1.8, 'angry'], [2.8, 'sad']]), look: [1, -.8], sacc: 0 });
      const n = Math.floor(clamp((lt - .4) / 1.2) * 7); for (let i = 0; i < n; i++) circ(r.hf[0] - .35 - i * .09, r.hf[1] + .06 + Math.sin(i * 2.3) * .06, .035, '#C0483A', .01);
      for (let i = 0; i < 9; i++) circ(r.hc[0] - .8 + (i * 37 % 13) * .12, r.hc[1] - 1.2 - (i % 4) * .25, .02, 'rgba(255,255,255,.7)', 0); }); },
  // 106 «ومع هذا، كل يوم ترجع للماي… لأن الدين ما ينتظر.» he gets up, clips his nose, ties on — the ledger hangs in his mind
  again2(lt) { deckSet(lt, {}, (dy) => {
      const r = hostD(0, dy, lt, { basket: 0, thin: true, clip: lt > 1.4, crouch: KEY(lt, [[0, .45], [.8, 0]]), arms: GEST(lt, [[0, 'cross'], [.8, [[2.4, 2.4], [-.1, .2]]], [1.5, [[1.0, 1.0], [.9, 1.0]]], [2.6, 'pump']]), expr: EXP(lt, [[0, 'sad'], [1.0, 'think'], [2.4, 'angry'], [3.2, 'proud']]), look: [1, .2], yida: [3.6, dy + .4] });
      sib(4.2, dy, lt, { f: -1, arms: [[1.3, .4], [1.2, .4]], expr: EXP(lt, [[0, 'calm'], [2.6, 'proud']]), look: [1, .1], nod: lt > 2.8 ? .5 : 0 }); });
    thought(.22, .26, 120, sinp(lt, 1.6, 4.1) > 0 ? 1 : 0, () => { g.fillStyle = '#F2E8D0'; g.fillRect(-55 * K, -40 * K, 110 * K, 80 * K); g.strokeStyle = '#B8342C'; g.lineWidth = 5 * K; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-45 * K, (-25 + i * 16) * K); g.lineTo((-45 + 80 * clamp((lt - 1.6) * 1.5 - i * .3)) * K, (-25 + i * 16) * K); g.stroke(); } }); },
  // 107 «وتعد الأيام، يوم ورا يوم…» he cuts another notch in the mast
  tallyDays(lt) { deckSet(lt, {}, (dy) => {
      const mx = 3.6; const n = 70 + Math.floor(lt * 4);
      const r = hostD(1.4, dy, lt, { f: 1, basket: false, thin: true, arms: (q => [[1.9 + Math.sin(q * 10) * .12, .5], [1.6, .9]])(lt), expr: EXP(lt, [[0, 'think'], [1.4, 'sad']]), look: [1, .3], sacc: 0 });
      line([mx, dy + 1], [mx, dy + 6], PL.woodD, .25); for (let i = 0; i < Math.min(n, 60); i++) { const c = Math.floor(i / 10), j = i % 10; line([mx - .1, dy + 2.2 + c * .45 + j * .04], [mx + .1, dy + 2.2 + c * .45 + j * .04], '#3A2414', .03); }
      mifalaqa(r.hf, .2, .9); }); },
  // 108 «لين تسمع صوت… طاخ!» he freezes, cups an ear; far off, a puff of smoke
  listen(lt) { deckSet(lt, { far: [[30, .7]] }, (dy) => {
      const r = hostD(-1.6, dy, lt, { f: 1, basket: false, thin: true, arms: GEST(lt, [[0, 'stand'], [.5, CUP]]), expr: EXP(lt, [[0, 'calm'], [.5, 'think'], [1.5, 'wide']]), look: [1, .2], sacc: 0, blinkAt: 1.5 });
      layer(.35, () => smokeBall(30 * .35 + 18, (DK + 1.2) + 1.5, clamp((lt - 1.4) / .8) * 1.3, 1.2), 0); arcs(r.hc[0] + 1.2, r.hc[1], clamp((lt - 1.5) / .5), .8, -1, '255,240,200'); }); },
});
// ===== CHAPTER 6 «القفال… والحساب» =====
function shop(lt, o = {}) { roomBg(lt, { wall: '#E6D2B0', niches: [-6, 6], rug: '#2E4A6A' }); if (o.cloth !== false) { rect(-1.6, 1.4, 3.2, .12, '#6A4424', .03); rect(-1.7, 0, .2, 1.4, '#6A4424', .03); rect(1.5, 0, .2, 1.4, '#6A4424', .03); rect(-1.5, 1.52, 3, .06, PL.red, 0); } }
const ADM = { coat: '#8A2E2E' };
Object.assign(SC, {
  // 109 «طلقة مدفع تهز البحر… وكل السفن تسابق للبر.» chapter open: the muzzle → BOOM → pull back: the whole fleet hoists sail
  ch6open(lt) { seaSet(lt, { boat: false, far: [[-30, .7], [34, .7]] }, () => {
      for (const [x, s, p, sl] of [[-18, .5, .4, 1.6], [16, .55, 1.1, 1.9], [-4, .62, 0, 2.2]]) dhow(x + Math.max(0, lt - sl) * 1.5, 0, lt, { f: 1, s, sail: lt > sl ? 'up' : 'furled', oars: true, ph: p, row: lt > 1.2 });
      const B = dhow(4, 0, lt, { f: -1, s: .8, oars: false, flag: '#C8433A' }); const cp = cannon(1.0, B.deck, .9, -1, pulse(lt, .4, .04, .5));
      nakh(2.6, B.deck, lt, { h: 3.35 * .8, f: -1, ...ADM, arms: GEST(lt, [[0, [[1.3, .3], [-.1, .2]]], [.4, 'up'], [1.6, 'pump']]), expr: EXP(lt, [[0, 'sly'], [.4, 'wide'], [1.2, 'joy']]), look: [1, .2] });
      if (lt > .38) { smokeBall(cp[0] - .3, cp[1], (lt - .38) * 1.1, 1.0); g.save(); g.globalCompositeOperation = 'lighter'; glow(cp[0] - .3, cp[1], 2.2, 'rgba(255,200,120,A)', .9 * pulse(lt, .4, .03, .25)); g.restore(); }
      rippleAt(-1, lt, clamp((lt - .45) / 1.2), 2.4); }); },
  // 110 «هذا القفال، نهاية الغوص الكبير.» on deck: cheers, hops, the flag goes up
  qaffal(lt) { deckSet(lt, { sail: 'up', flag: '#C8433A' }, (dy) => {
      hostD(-.6, dy, lt, { basket: false, thin: true, arms: GEST(lt, [[0, 'stand'], [.3, 'vee'], [1.4, 'pump']]), expr: EXP(lt, [[0, 'wide'], [.3, 'joy']]), look: [1, .5], hop: Math.abs(Math.sin(lt * 6)) * .25 * clamp(lt / .4) });
      for (let i = 0; i < 3; i++) crew(-5 + i * 2.2 + (i > 0 ? 6.4 : 0), dy, lt, i, { f: i ? -1 : 1, arms: GEST(lt + i * .2, [[0, 'stand'], [.4 + i * .15, i % 2 ? 'clap' : 'wave']]), expr: EXP(lt, [[0, 'wide'], [.5 + i * .1, 'joy']]), look: [1, .4], hop: Math.abs(Math.sin(lt * 5 + i)) * .2 }); }); },
  // 111 «أمير الأسطول يعلنه بطلقة،» the fleet admiral by his gun, arm raised; the smoke still rolling
  admiral(lt) { deckSet(lt, { sail: 'up', flag: '#C8433A', bx: 2 }, (dy) => {
      const cp = cannon(-3.6, dy, 1.2, 1, pulse(lt, 1.6, .04, .5)); smokeBall(cp[0] + .4, cp[1], .5 + lt * .3, 1.2); if (lt > 1.58) { smokeBall(cp[0] + .4, cp[1], (lt - 1.58) * 1.1, 1.3); }
      nakh(-.4, dy, lt, { f: -1, ...ADM, arms: GEST(lt, [[0, 'up'], [1.2, 'point'], [1.6, 'shield'], [2.2, 'up']]), expr: EXP(lt, [[0, 'proud'], [1.5, 'sly'], [2.2, 'joy']]), look: [1, .4], talk: lt > 2.2 ? 1 : 0 });
      boy(-6.2, dy, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [1.4, 'cheeks']]), expr: EXP(lt, [[0, 'happy'], [1.6, 'wide'], [2.2, 'joy']]), look: [1, .2] }); }); },
  // 112 «وعلى الساحل، الديرة كلها تنتظركم،» WIDE: the whole town on the beach, boats racing in
  shoreWait(lt) { townSet(lt, { mode: 'day', shore: 2, flags: true, far: [[24, 1], [36, .9]] }, (sh) => {
      for (const [x, s, p] of [[14 - lt * 1.5, .55, 0], [26 - lt * 1.6, .5, 1]]) dhow(x, 0, lt, { f: -1, s, sail: 'up', ph: p, flag: '#C8433A' });
      for (let i = 0; i < 11; i++) { const x = -15 + i * 1.5, k = i % 3; const o = { f: 1, arms: GEST(lt + i * .2, [[0, 'stand'], [.3 + (i % 4) * .2, 'wave']]), expr: EXP(lt, [[0, 'calm'], [.5 + i * .08, 'joy']]), look: [1, .2], hop: Math.abs(Math.sin(lt * 5 + i)) * .12, h: 2.9 };
        if (k === 0) wife(x, 0, lt, o); else if (k === 1) child(x, 0, lt, i, { ...o, h: 2.0 }); else crew(x, 0, lt, i, { ...o, dressed: true }); } }); },
  // 113 «والبيوت مزيّنة بالبيارق.» banners crack in the wind over the houses
  flagsUp(lt) { townSet(lt, { mode: 'day', shore: 10, flags: true, palms: true }, () => {
      for (const [x, h, c] of [[-14, 6.2, '#C8433A'], [-10, 5.4, '#FFFFFF'], [-6.4, 5.0, '#3E8A4A']]) flag(x, 0, h, lt * 1.6, c, 1.4);
      child(-8.4, 0, lt, 0, { f: 1, arms: GEST(lt, [[0, 'wave'], [1.2, 'vee']]), expr: 'joy', look: [1, .6], hop: Math.abs(Math.sin(lt * 6)) * .2 }); }); },
  // 114 «تنزل من السفينة، وأخيرًا…» he drops off the bow into the shallows and wades in
  wade(lt) { townSet(lt, { mode: 'day', shore: -1, flags: true, houses: false }, () => {
      dhow(10, -.8, lt, { f: -1, s: .8, sail: 'furled', oars: false, bob: false });
      const q = clamp((lt - .2) / .7); const jx = lerp(1.6, -.2, q), jy = lerp(DK * .8 - .8, -1.1, q * q) + sinp(q, 0, .6) * .8;
      const hx = q < 1 ? jx : KEY(lt, [[.9, -.2], [2.7, -3.2]]); hostD(hx, q < 1 ? jy : -1.1, lt, { f: -1, dressed: true, thin: true, walk: q >= 1, walkPh: WP(hx + .2), arms: q < 1 ? 'up' : GEST(lt, [[.9, 'open'], [1.8, 'wave']]), expr: EXP(lt, [[0, 'happy'], [1.0, 'joy']]), look: [1, .2] });
      splash(-.2, -.6, clamp((lt - .85) / .7), 1.2); }); },
  // 115 «تشوف عيالك. بس الفرحة ما تكمل، لأن الحين وقت الحساب.» the kids crash into him — then a hand on his shoulder
  joyEnds(lt) { townSet(lt, { mode: 'day', shore: 6, flags: true }, () => {
      const r = hostD(0, 0, lt, { f: -1, dressed: true, thin: true, crouch: KEY(lt, [[0, .3], [1.2, 0]]), arms: GEST(lt, [[0, 'open'], [.6, HOLD], [1.6, 'low']]), expr: EXP(lt, [[0, 'joy'], [1.6, 'wide'], [2.0, 'sad']]), look: lt < 1.6 ? [1, -.4] : [-1, .3], sacc: 0 });
      child(KEY(lt, [[0, -3.5], [.6, -1.3]]), 0, lt, 0, { f: 1, arms: GEST(lt, [[0, runA(lt)], [.6, 'up']]), expr: 'joy', look: [1, .6], hop: sinp(lt, .6, 1.2) * .2 }); child(KEY(lt, [[0, -5], [.8, -2.6]]), 0, lt, 1, { f: 1, arms: GEST(lt, [[0, runA(lt)], [.8, 'clap']]), expr: 'joy', look: [1, .5] });
      const nx = KEY(lt, [[1.0, 5], [1.7, 1.6]]); nakh(nx, 0, lt, { f: -1, walk: lt > 1.0 && lt < 1.7, walkPh: WP(5 - nx), arms: GEST(lt, [[0, 'stand'], [1.7, [[2.0, .3], [-.1, .2]]]]), expr: EXP(lt, [[0, 'calm'], [1.7, 'sly']]), look: [1, .1] }); }); },
  // 116 «النوخذة يبيع اللؤلؤ للطوّاش.» the red bundle is unwrapped on the merchant's cloth; the scale settles
  sells(lt) { shop(lt);
    scaleB(.2, 1.52, .8, Math.sin(lt * 4) * clamp(1 - lt / 1.8), lt, { L: (x, y) => pearl(x, y + .12, .12, lt, { glow: .3 }) });
    tawash(2.8, 0, lt, { f: -1, glasses: true, arms: GEST(lt, [[0, 'cross'], [.6, [[1.5, .4], [-.1, .2]]]]), expr: EXP(lt, [[0, 'sly'], [1.0, 'think']]), look: [1, -.4] });
    const rn = nakh(-3.0, 0, lt, { f: 1, arms: GEST(lt, [[0, [[1.4, .5], [-.1, .2]]], [1.0, 'hips']]), expr: EXP(lt, [[0, 'calm'], [1.2, 'proud']]), look: [1, -.3] }); redCloth(rn.hf[0] + .2, rn.hf[1] - .1, .8, 1 - clamp(lt / .8)); },
  // 117 «تنقص مصاريف الموسم، وياخذ النوخذة خمس الباقي.» coins: a heap swept aside for expenses, then a fifth to the nakhoda
  expenses(lt) { shop(lt, { cloth: false }); rect(-3.2, 0, 6.4, .9, '#6A4424', .04); rect(-3.4, .9, 6.8, .12, PL.red, .02);
    const all = 25, sweep = Math.floor(clamp((lt - .3) / .8) * 7), fifth = Math.floor(clamp((lt - 1.6) / .8) * 4);
    coinPile(-.4, 1.05, all - sweep - fifth, 1.2); coinPile(-2.4, 1.05, sweep, 1.0); coinPile(2.4, 1.05, fifth, 1.0);
    tawash(-5.0, 0, lt, { f: 1, glasses: true, arms: GEST(lt, [[0, 'cross'], [.3, [[1.5, .4], [-.1, .2]]], [1.2, 'cross']]), expr: EXP(lt, [[0, 'calm'], [.4, 'sly']]), look: [1, -.6] });
    nakh(5.0, 0, lt, { f: -1, arms: GEST(lt, [[0, 'hips'], [1.6, [[1.5, .4], [-.1, .2]]]]), expr: EXP(lt, [[0, 'calm'], [1.8, 'proud']]), look: [1, -.6] });
    numPill('1/5', 2.4, 3.4, clamp((lt - 2.2) / .4)); },
  // 118 «والباقي ينقسم أسهم:» the rest is split into little stacks, one per share
  shares(lt) { shop(lt, { cloth: false }); rect(-4.6, 0, 9.2, .9, '#6A4424', .04); rect(-4.8, .9, 9.6, .12, PL.red, .02);
    const k = clamp((lt - .2) / 2.2); for (let i = 0; i < 8; i++) { const q = clamp(k * 8 - i); if (q <= 0) continue; coinPile(lerp(0, -3.9 + i * 1.1, q), 1.05 + sinp(q, 0, 1) * .4, 4, .7); }
    nakh(-6.2, 0, lt, { f: 1, arms: GEST(lt, [[0, 'present'], [1.4, 'count']]), expr: EXP(lt, [[0, 'calm'], [1.4, 'think']]), look: [1, -.6] });
    hostD(6.2, 0, lt, { f: -1, dressed: true, thin: true, arms: 'cross', expr: EXP(lt, [[0, 'think'], [1.8, 'worried']]), look: [1, -.6] }); },
  // 119 «بحسب ملف بريطاني، الغيص له ثلاثة أسهم، والسيب سهمين.» three stacks slide to you, two to the sib
  threeTwo(lt) { shop(lt, { cloth: false }); rect(-3.6, 0, 7.2, .9, '#6A4424', .04);
    const q = clamp((lt - .3) / .9); for (let i = 0; i < 3; i++) coinPile(lerp(-1.6 + i * .8, -2.8 + i * .7, q), 1.0, 4, .7); for (let i = 0; i < 2; i++) coinPile(lerp(1.2 + i * .8, 2.4 + i * .7, q), 1.0, 4, .7);
    hostD(-5.6, 0, lt, { f: 1, dressed: true, thin: true, arms: GEST(lt, [[0, 'cross'], [1.2, 'present']]), expr: EXP(lt, [[0, 'think'], [1.2, 'happy']]), look: [1, -.5] });
    sib(5.6, 0, lt, { f: -1, kit: undefined, robe: '#3E6E82', armC: '#3E6E82', arms: GEST(lt, [[0, 'cross'], [1.2, 'open']]), expr: EXP(lt, [[0, 'calm'], [1.3, 'happy']]), look: [1, -.5] });
    numPill('3', -2.0, 3.2, clamp((lt - 1.1) / .3)); numPill('2', 2.8, 3.2, clamp((lt - 1.3) / .3)); },
  // 120 «ومن نصيبك، يخصمون السلف اللي أخذته قبل الموسم.» the nakhoda reads his ledger and takes coins back from your stacks
  deduct(lt) { shop(lt, { cloth: false }); rect(-3.6, 0, 7.2, .9, '#6A4424', .04);
    const take = Math.floor(clamp((lt - .8) / 1.8) * 9); coinPile(-1.6, 1.0, 12 - take, .9); coinPile(1.8, 1.0, take, .9);
    const rn = nakh(4.4, 0, lt, { f: -1, arms: GEST(lt, [[0, [[1.4, .9], [1.2, 1.0]]], [.8, [[1.6, .4], [1.2, 1.0]]]]), expr: EXP(lt, [[0, 'think'], [.8, 'sly']]), look: [1, -.6] }); ledger(rn.hb[0] - .3, rn.hb[1] - .3, .8, 6);
    hostD(-4.6, 0, lt, { f: 1, dressed: true, thin: true, arms: GEST(lt, [[0, 'present'], [1.4, 'clutch']]), expr: EXP(lt, [[0, 'happy'], [1.0, 'worried'], [2.2, 'sad']]), look: [1, -.6], sacc: 0 }); },
  // 121 «إذا الموسم زين… يمكن تسد دينك. وإذا الموسم ضعيف…» the debt line struck out ✓ — or growing ✗
  good(lt) { shop(lt, { cloth: false });
    const r = hostD(-3.4, 0, lt, { f: 1, dressed: true, thin: true, arms: GEST(lt, [[0, 'stand'], [.4, 'pump'], [1.9, 'cheeks']]), expr: EXP(lt, [[0, 'happy'], [.4, 'joy'], [1.9, 'worried'], [2.6, 'sad']]), look: [1, .2], hop: sinp(lt, .4, 1.4) * .2 });
    ledger(1.4, 1.0, 1.8, lt < 1.9 ? 4 : 4 + (lt - 1.9) * 4); if (lt > .6 && lt < 1.9) line([.2, 2.2], [.2 + 2.4 * clamp((lt - .6) / .5), 2.6], '#2DB45A', .08);
    markPill(true, .78, .26, lt < 1.9 ? clamp((lt - .6) / .5) : 0); markPill(false, .78, .26, clamp((lt - 2.1) / .5)); },
  // 122 «تبدا السنة الجاية وأنت مديون، والدين يكبر سنة ورا سنة.» winter again; he trudges back to the nakhoda's door; the pages pile up
  nextYear(lt) { townSet(lt, { mode: 'grey', beached: true, shore: 9 }, () => {
      const hx = KEY(lt, [[0, -8], [3.4, -1]]); hostD(hx, 0, lt, { dressed: true, thin: true, walk: lt < 3.4, walkPh: WP(hx + 8), arms: GEST(lt, [[0, CROSS], [3.4, 'low']]), expr: EXP(lt, [[0, 'sad'], [2.0, 'worried']]), look: [1, -.3], lean: .08 });
      nakh(2.2, 0, lt, { f: -1, arms: GEST(lt, [[0, 'cross'], [3.0, [[1.4, .9], [1.2, 1.0]]]]), expr: 'sly', look: [1, .1] });
      for (let i = 0; i < Math.min(4, Math.floor(lt * 1.2) + 1); i++) ledger(4.8 + i * .12, .0 + i * .12, 1.0, 8, { a: (i - 1.5) * .1 }); }); },
  // 123 «وبعض المصادر تقول: إذا مات الغيص، ينتقل دينه لولده.» at home: the father's empty peg; the son is handed the basket and the ledger
  son(lt) { courtyard(lt, { mode: 'grey' });
    line([-1.4, 3.6], [-1.0, 3.6], '#6A4424', .1); shape([[-1.5, 3.6], [-.9, 3.6], [-.7, 2.4], [-1.7, 2.4]], '#F4F1E8', .04); rect(-1.7, 3.3, 1.0, .12, '#C8433A', .02);
    wife(-4.4, 0, lt, { f: 1, arms: GEST(lt, [[0, 'cheeks'], [1.6, 'clutch']]), expr: 'sad', look: [1, -.2], tears: true });
    const rb = boy(.8, 0, lt, { f: 1, h: 2.5, arms: GEST(lt, [[0, 'stand'], [1.4, HOLD]]), expr: EXP(lt, [[0, 'worried'], [1.6, 'sad']]), look: [1, .3], robe: '#E8E2D2', kit: undefined, armC: '#E8E2D2' });
    const rn = nakh(4.2, 0, lt, { f: -1, arms: GEST(lt, [[0, [[1.4, .9], [1.2, 1.0]]], [1.2, [[1.5, .4], [1.2, 1.0]]]]), expr: EXP(lt, [[0, 'calm'], [1.2, 'sly']]), look: [1, -.3] });
    const q = clamp((lt - .6) / .9); ledger(lerp(rn.hf[0], (rb.hf[0] + rb.hb[0]) / 2, q), lerp(rn.hf[1], rb.hf[1] - .3, q), .7, 6); if (lt > 1.6) deyeen(rb.hb[0] - .1, rb.hb[1] - .5, .7, 0); },
  // 124 «وبعدين يجي شي ما حسب حسابه أحد.» the merchant opens a crate from abroad — rows of perfect, identical pearls
  unknown(lt) { shop(lt, { cloth: false }); rect(-1.2, 0, 2.6, 1.2, '#B8956A', .04); for (let i = 0; i < 4; i++) line([-1.2, .3 * i], [1.4, .3 * i], 'rgba(90,60,30,.4)', .03);
    const lid = KEY(lt, [[.3, 0], [1.0, 1]]); rot(-1.2, 1.2, -lid * 1.6, () => rect(-1.2, 1.2, 2.6, .2, '#A8855A', .04));
    if (lid > .2) for (let i = 0; i < 12; i++) pearl(-.95 + (i % 6) * .4, 1.35 + Math.floor(i / 6) * .22, .1, lt, { glow: i === 0 ? .4 : false });
    tawash(-3.4, 0, lt, { f: 1, glasses: true, arms: GEST(lt, [[0, [[1.5, .5], [1.3, .5]]], [1.0, 'cheeks']]), expr: EXP(lt, [[0, 'think'], [1.0, 'wide'], [2.0, 'worried']]), look: [1, -.5], sacc: 0 }); },
  // 125 «في اليابان، صاروا يزرعون اللؤلؤ في المحار…» a calm bay with rafts; workers lift baskets of oysters
  japan(lt) { skyGrad('#7FB8DA', '#CDE6EE', '#F2EEDC'); layer(.3, () => { for (let i = 0; i < 6; i++) ell(-30 + i * 11, 0, 8, 3 + (i % 2) * 1.6, i % 2 ? '#5E8A5A' : '#6E9A62', 0); }); seaBack(lt, {});
    raft(-6, 0, 1, lt, KEY(lt, [[.6, 0], [1.6, 1]])); raft(6, 0, 1, lt, 0);
    jworker(-5.6, .3, lt, { f: 1, arms: GEST(lt, [[0, [[1.0, .5], [.9, .6]]], [.6, [[1.8, .3], [1.6, .4]]], [1.8, HOLD]]), expr: EXP(lt, [[0, 'calm'], [1.8, 'happy']]), look: [1, -.6] });
    jworker(6.4, .3, lt, { f: -1, i: 1, arms: HAUL(lt), expr: 'calm', look: [1, -.5] }); seaFront(lt, { wav: .4 }); },
  // 126 «لؤلؤ مستزرع. أكثر بكثير،» close: a tiny bead goes into a shell — then pearls pour out by the handful
  nucleus(lt) { skyGrad('#7FB8DA', '#CDE6EE', '#F2EEDC'); rect(-20, -20, 40, 20.5, '#C8B08A', 0);
    const op = KEY(lt, [[0, .5], [.9, .5], [1.1, 0], [1.5, 0], [1.8, .9]]); oyster(-2.0, .7, 2.6, 0, { open: op, pearl: lt > 1.7, big: 1.4 });
    const r = jworker(1.6, 0, lt, { f: -1, arms: GEST(lt, [[0, [[1.5, .4], [-.1, .2]]], [.9, [[1.2, .5], [-.1, .2]]]]), expr: EXP(lt, [[0, 'think'], [1.0, 'happy']]), look: [1, -.7] });
    if (lt < .95) { const q = clamp(lt / .9); line(r.hf, [lerp(r.hf[0], -1.7, q), lerp(r.hf[1], .95, q)], '#9AA0A8', .05); circ(lerp(r.hf[0], -1.7, q), lerp(r.hf[1], .95, q), .08, PL.pearl, .02); }
    if (lt > 1.9) for (let i = 0; i < 24; i++) { const q = clamp((lt - 1.9 - i * .03) / .5); pearl(-5 + (i % 8) * .45, lerp(5, .25 + Math.floor(i / 8) * .2, q * q), .11, lt, { glow: false }); } },
  // 127 «وسعره ممكن يوصل لعُشر سعر لؤلؤ الخليج.» the scale: one Gulf pearl against ten cultured ones — 1/10
  tenth(lt) { shop(lt, { cloth: false });
    const tip = KEY(lt, [[.3, -1], [1.4, 0]]); scaleB(0, 0, 1.4, tip, lt, { L: (x, y) => pearl(x, y + .16, .16, lt, { glow: .35 }), R: (x, y) => { for (let i = 0; i < Math.min(10, Math.floor(lt * 8)); i++) pearl(x - .4 + (i % 5) * .2, y + .12 + Math.floor(i / 5) * .17, .085, lt, { glow: false }); } });
    tawash(-4.2, 0, lt, { f: 1, glasses: true, arms: GEST(lt, [[0, 'think'], [1.4, 'shrugB']]), expr: EXP(lt, [[0, 'think'], [1.4, 'sad']]), look: [1, .2] });
    numPill('1/10', cam.x + (W * .78 - W / 2) / cam.s, cam.y - (H * .25 - H / 2) / cam.s, clamp((lt - 1.2) / .4)); },
  // 128 «وتقول اليونسكو إن تجارة اللؤلؤ انهارت فجأة في الثلاثينات.» the merchant's cloth stays full, nobody buys; he rolls it up
  crash(lt) { shop(lt);
    for (let i = 0; i < 9; i++) pearl(-1.2 + (i % 5) * .5, 1.7 + Math.floor(i / 5) * .2, .1, lt, { glow: false });
    const r = tawash(2.6, 0, lt, { f: -1, glasses: true, arms: GEST(lt, [[0, 'cross'], [1.6, 'cheeks'], [3.0, 'low']]), expr: EXP(lt, [[0, 'think'], [1.2, 'worried'], [2.6, 'sad']]), look: lt < 1.6 ? [-1, .2] : [1, -.4], sacc: 0, tears: lt > 3.0 });
    const vx = KEY(lt, [[0, -8], [1.2, -3.2], [2.0, -3.2], [3.4, -9]]); visitor2(vx, 0, lt, { f: lt < 1.8 ? 1 : -1, walk: lt < 1.2 || lt > 2.0, walkPh: WP(vx + 8), arms: lt > 1.2 && lt < 2.0 ? 'shake' : 'stand', expr: EXP(lt, [[0, 'calm'], [1.3, 'sly']]), look: [1, -.2], robe: '#6A5A8A' });
    numPill('1930s', cam.x + (W * .2 - W / 2) / cam.s, cam.y - (H * .22 - H / 2) / cam.s, clamp((lt - .4) / .4)); },
  // 129 «وبعدها بسنين يطلع النفط…» a derrick rises in the desert; black oil gushes
  oil(lt) { sky(lt, 'day'); mountains(lt, { big: .6 }); ground({}); heat(lt, .4, .12);
    derrick(0, 0, 1, KEY(lt, [[0, .2], [1.2, 1]]), { gush: clamp((lt - 1.4) / .6), lt }); derrick(-14, 0, .7, KEY(lt, [[.4, 0], [1.6, 1]]));
    const vx = KEY(lt, [[0, 9], [2.9, 4.2]]); crew(vx, 0, lt, 2, { f: -1, dressed: true, walk: lt < 2.9, walkPh: WP(9 - vx), arms: GEST(lt, [[0, 'stand'], [2.0, 'cheeks']]), expr: EXP(lt, [[0, 'calm'], [1.6, 'wide']]), look: [1, .7] });
    for (let i = 0; i < 6; i++) { const q = fr(lt * .9 + i / 6); circ(Math.sin(i * 2) * 1.6, 9 + 1 - q * 9.5, .12, `rgba(20,18,16,${q > .1 ? .8 : 0})`, 0); } },
  // 130 «ومع بداية الخمسينات، الغوص تقريبًا اختفى من الخليج.» dhows rotting on an empty beach; one more fades away
  vanish(lt) { townSet(lt, { mode: 'grey', shore: 6, houses: false, palms: true, dust: true }, () => {
      for (const [x, a] of [[-4, -.12], [-12, .06]]) rot(x, 0, a, () => dhow(x, -.5, lt, { f: 1, s: .6, bob: false, mast: false, oars: false }));
      g.globalAlpha = 1 - clamp((lt - .5) / 1.4); dhow(14, 0, lt, { f: 1, s: .5, sail: 'up' }); g.globalAlpha = 1; flock(lt, -8, 9, 1.2, 3, .6, 3); }); },
  // 131 «وفي ألفين واثنعش، دخل موقع للؤلؤ في البحرين قائمة التراث العالمي.» the old pearling house in Muharraq; visitors; 2012 ✓
  y2012(lt) { sky(lt, 'day'); rect(-60, -60, 120, 60, '#D8C8A8', 0); rect(-60, -.2, 120, .2, '#C4B08A', 0);
    heritageHouse(0, 0, 1, lt); coralHouse(-14, 6, 4.6, {}); coralHouse(8, 6, 4.2, { tower: true });
    const vx = KEY(lt, [[0, -11], [3.0, -4]]); const v1 = visitor2(vx, 0, lt, { f: 1, walk: lt < 3.0, walkPh: WP(vx + 11), arms: GEST(lt, [[0, 'stand'], [3.2, 'point'], [4.6, 'stand']]), expr: EXP(lt, [[0, 'calm'], [3.1, 'happy']]), look: [1, .4], hat: 'straw' });
    child(KEY(lt, [[.4, -12.6], [3.4, -5.6]]), 0, lt, 0, { f: 1, walk: lt > .4 && lt < 3.4, walkPh: WP(lt * 2.3, 2), arms: GEST(lt, [[0, 'stand'], [3.6, 'vee']]), expr: EXP(lt, [[0, 'calm'], [3.6, 'joy']]), look: [1, .7] });
    host(5.0, 0, lt, { f: -1, arms: GEST(lt, [[0, 'present'], [2.6, 'open']]), expr: EXP(lt, [[0, 'happy'], [2.6, 'proud']]), look: [1, .1], talk: lt > 1.2 && lt < 2.6 ? .6 : 0 });
    numPill('2012', cam.x + (W * .78 - W / 2) / cam.s, cam.y - (H * .2 - H / 2) / cam.s, clamp((lt - .3) / .4)); markPill(true, .9, .2, clamp((lt - 3.6) / .5)); },
  // 132 «واليوم، ما بقى من الموسم إلا الأغاني…» an old singer at a heritage evening; children and visitors clap
  songs(lt) { sky(lt, 'dusk'); rect(-60, -60, 120, 60, '#C8B898', 0); heritageHouse(0, 0, .9, lt); lantern(-6, 4.6, lt, 1.1); lantern(6, 4.6, lt, 1.1);
    nahham(0, 0, lt, { f: 1, beard: '#D8D4CC', arms: GEST(lt, [[0, CUP], [2.0, 'open']]), expr: EXP(lt, [[0, 'calm'], [.8, 'happy']]), look: [1, .5], talk: 1 });
    for (let i = 0; i < 4; i++) { const x = [-6.4, -4.2, 4.2, 6.6][i]; const o = { f: x < 0 ? 1 : -1, arms: POSE.clap(lt + i * .15), expr: EXP(lt, [[0, 'calm'], [.6 + i * .2, 'joy']]), look: [1, .3] }; if (i % 2) child(x, 0, lt, i, o); else visitor2(x, 0, lt, { ...o, robe: i ? '#8A6AA8' : '#5E8A9A' }); }
    arcs(.9, 5.6, fr(lt * .9), .7, 1, '255,220,160'); },
  // 133 «وحبل، وتحته حجر ثقيل،» the old rope still hangs from an oar, the stone turning slowly beneath — no one on it
  ropeLoop(lt) { seaSet(lt, { bx: 12, bf: -1, far: [[-34, .7], [-14, .5]] }, () => {
      const sway = Math.sin(lt * 1.4) * .12; const lc = zabeel([1.75 + sway, -3.2 - .7], null, lt, { s: 1.1 }); ropeP([[lc[0], lc[1] + .16], [1.65, 9]]); rippleAt(1.7, lt, fr(lt * .7), .8); }); },
  // 134 «ينتظر رجل غيص.» he swims in, takes the rope, his foot finds the loop → frame 0
  loop(L) { hookScene(L); },
});
