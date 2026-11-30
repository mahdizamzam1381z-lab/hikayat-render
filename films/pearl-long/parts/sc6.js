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
