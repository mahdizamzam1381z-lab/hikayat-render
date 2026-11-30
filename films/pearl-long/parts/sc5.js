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
