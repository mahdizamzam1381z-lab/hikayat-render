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
