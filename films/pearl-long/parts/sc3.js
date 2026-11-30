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
