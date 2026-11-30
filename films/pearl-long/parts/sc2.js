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
