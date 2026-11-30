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
