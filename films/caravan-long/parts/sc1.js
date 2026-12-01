// ===== CHAPTER 1 «الذاهب مفقود» =====
const SC = {
  // 1 «أهلك يودّعونك عند الباب… كأنك ما راح ترجع.» dawn, family at the door, he waves then walks off with his pack
  hook(lt) { doorScene(lt); },
  // 2 «لو كنت في قافلة حج قبل أكثر من مية سنة، هذي رحلتك.» WIDE: the caravan crossing the dunes at golden hour
  ifYou(lt) { desert(lt, { mode: 'dusk', scroll: lt * 2, far: () => farCaravan(lt, 10, 2.2, 7, .35) }); camelLine(lt, 6, 4, { s: .9 }); hostCamel(-12.5, lt, { s: .9, look: [1, .2], expr: 'think' }); sandBlow(lt, .3, .15); },
  // 3 «تطلع من الشام، مع قافلة الحج الشامي.» Damascus skyline; the line leaves past the walls
  sham(lt) { sky(lt, 'day'); skyline(lt, 0, 1, { p: .6 }); shape([[-60, -40], [-60, 0], [60, 0], [60, -40]], DS.sand, 0); rect(-60, -.2, 120, .2, DS.sandD, 0);
    camelLine(lt, KEY(lt, [[0, -4], [4, 3]]), 3, { s: .85, walk: 1 }); hostCamel(KEY(lt, [[0, -16], [4, -9]]), lt, { s: .85, look: [-1, .3], expr: 'calm' }); flock(lt, -8, 8, 1.2, 4, .6); },
  // 4 «وكان فيه مثل منتشر… الذاهب للحج مفقود… والعائد منه مولود.» an old man says it to him at the gate; two pills
  saying(lt) { sky(lt, 'day'); skyline(lt, 4, .8, { p: .5 }); shape([[-60, -40], [-60, 0], [60, 0], [60, -40]], DS.sand, 0);
    villager(-3, 0, lt, { f: 1, beard: '#D8D4CC', arms: GEST(lt, [[0, 'talkL'], [2.2, 'point']]), talk: lt < 3.5 ? .7 : 0, expr: 'think', look: [1, .1] });
    host(2.4, 0, lt, { f: -1, arms: GEST(lt, [[0, 'stand'], [2.4, 'cheeks']]), expr: EXP(lt, [[0, 'calm'], [1.4, 'worried'], [2.6, 'wide']]), look: [1, .1] });
    tPill('الذاهب مفقود', .3, .2, kin(lt, .9), { foot: '#E2463A' }); tPill('والعائد مولود', .7, .2, kin(lt, 2.4), { foot: '#2DB45A' }); },
  // 5 «تتجمّعون برّا دمشق، آلاف الحجاج، وجمال ما تنعد.» the muster camp: tents, kneeling camels, crowds
  gather(lt) { desert(lt, { mode: 'day', far: () => { for (let i = 0; i < 14; i++) tentB(-26 + i * 4, 1.2, .6, i % 3 ? '#E8DCC0' : '#D8C8A8'); } });
    for (let i = 0; i < 6; i++) camel(-14 + i * 5.2, 0, lt + i, { s: .75, kneel: i % 2 ? 1 : 0, load: i % 3 ? 'bags' : 'water', f: i % 2 ? 1 : -1 });
    for (let i = 0; i < 7; i++) npc(-12 + i * 4 + Math.sin(i) * .8, -1.4, lt + i, { h: 2.7, f: i % 2 ? 1 : -1, robe: ROBES[i % ROBES.length], armC: ROBES[i % ROBES.length], arms: i % 3 ? 'stand' : 'talkL', talk: i % 3 ? 0 : .5, seed: i }); },
  // 6 «مجلة أرامكو تقول… بين خمسة وثمانية آلاف حاج، وتحتاج من خمسة وعشرين لثلاثين ألف جمل.» counting pills over the wide camp
  counts(lt) { desert(lt, { mode: 'day', far: () => farCaravan(lt, 14, 2, 14, .3) }); for (let i = 0; i < 9; i++) camel(-18 + i * 4.6, 0, lt + i * .3, { s: .65, walk: 1, load: i % 2 ? 'bags' : 'rider' });
    tPill('5,000 – 8,000 حاج', .32, .2, kin(lt, .6)); tPill('25,000 – 30,000 جمل', .68, .34, kin(lt, 2.6)); },
  // 7 «وكل واحد يدفع حق جمله، وأكله، ومايه.» he counts coins into the cameleer's palm; sack + water skin
  pay(lt) { sky(lt, 'day'); skyline(lt, 0, .8, { p: .4 }); shape([[-60, -40], [-60, 0], [60, 0], [60, -40]], DS.sand, 0);
    camel(5.6, 0, lt, { s: 1, load: 'bags', f: -1, kneel: 1 }); sack(-4.2, 0, 1); qirba(-5.6, .5, 0, 1);
    const r = npc(2.4, 0, lt, { f: -1, robe: '#8A5A3A', armC: '#8A5A3A', arms: HOLD, expr: EXP(lt, [[0, 'calm'], [1.6, 'happy']]), look: [1, -.3] });
    const h = host(-1.0, 0, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [.4, HOLD]]), expr: 'think', look: [1, -.4] });
    for (let i = 0; i < 3; i++) { const q = kin(lt, .6 + i * .55, .35); if (q > 0) coin(lerp(h.hf[0], r.hf[0], q), h.hf[1] + Math.sin(q * Math.PI) * .5, 1.1, lt * 6 + i); } },
  // 8 «وفي سجل عثماني من سنة ألف وسبعمية وخمسين، الرحلة من دمشق لمكة بسبعين قرش.» a register page; 1750 + 70
  register(lt) { roomBg(lt, { lamp: [-6.5, 4.6], wall: '#E6D2AE' }); ledger(0, 2.2, 3.2, Math.floor(kin(lt, .2, 2) * 8), { a: -.04 }); oilLamp(4.6, 2.2, lt);
    coinPile(-5.4, 2.3, Math.floor(kin(lt, 1.4, 1.2) * 14), 1.4); tPill('1750', .22, .2, kin(lt, .3), { ltr: true }); tPill('70 قرش', .74, .22, kin(lt, 1.9)); },
  // 9 «وراتب إمام الجامع الكبير في دمشق، بالسنة كلها… عشرين قرش.» a year's salary pile next to the fare pile
  imam(lt) { roomBg(lt, { wall: '#E6D2AE' }); coinPile(-3.4, 0, 20, 2.2); coinPile(3.4, 0, Math.floor(kin(lt, .8, 1.2) * 6), 2.2);
    host(0, 0, lt, { f: 1, arms: GEST(lt, [[0, 'present'], [2.2, 'cheeks']]), expr: EXP(lt, [[0, 'think'], [2.0, 'wide']]), look: [1, -.3] });
    tPill('الرحلة: 70', .24, .2, kin(lt, .3)); tPill('راتب سنة: 20', .76, .2, kin(lt, 1.2)); },
  // 10 «وعلى راس القافلة: أمير الحج، وكلمته ما تنرد.» the amir on horseback with banner, raises his hand; line obeys
  amir(lt) { desert(lt, { mode: 'day', scroll: lt * .3 }); camelLine(lt, -1.5, 3, { s: .8, walk: 0 });
    horseRider(3.6, 0, lt, { s: 1.15, f: -1, robe: '#6B2E5E', tbc: '#F6F0E0', flagC: '#3E7A4A', arms: GEST(lt, [[0, REINS], [1.1, [[2.7, .2], [.9, .6]]]]), expr: 'proud', look: [1, .1] }); },
  // 11 «ولا أحد يغيّر مكانه، ولا يطلع من القافلة، إلا بإذنه.» he steers out of line, a soldier blocks: back in line
  noOne(lt) { desert(lt, { mode: 'day' }); camelLine(lt, 8, 2, { s: .85, walk: 0 });
    const hx = KEY(lt, [[0, -2], [1, .8], [2.2, .8], [3.2, -2]]); hostCamel(hx, lt, { s: .85, walk: lt < 3.2 ? 1 : 0, f: lt < 2.2 ? 1 : -1, expr: EXP(lt, [[0, 'sly'], [1.1, 'wide'], [2.2, 'sad']]), look: [1, -.2] });
    soldier(4.4, 0, lt, { f: -1, arms: GEST(lt, [[0, 'stand'], [.9, 'shake']]), expr: 'angry', look: [1, .1] }); },
  // 12 «الجمال مربوطة ببعض، صفوف طويلة، والعسكر: ثلث قدام، وثلث بالنص، وثلث ورا.» a long tied line, soldiers front / middle / rear
  lines(lt) { desert(lt, { mode: 'day', scroll: lt * 2 }); const cs = camelLine(lt, 14, 7, { s: .7, gap: 3.6 });
    for (const [x, t0] of [[17.5, 1.6], [3, 2.4], [-11.5, 3.2]]) { if (lt > t0) { soldier(x, 0, lt, { h: 2.4, f: 1, arms: 'stand', expr: 'calm' }); numPill('⅓', x, 4.6, kin(lt, t0, .3)); } } },
  // 13 «المسافة من دمشق للمدينة تقريبًا ألف وثلاثمية كيلو.» map: route draws Damascus → Madinah
  dist(lt) { mapCard(lt, { rq: kin(lt, .2, 2.4) * .86, route: ['دمشق', 'المزيريب', 'عمان', 'معان', 'تبوك', 'العلا', 'المدينة'], names: ['دمشق', 'المدينة'] }); tPill('≈ 1,300 كم', .78, .2, kin(lt, 1.6)); },
  // 14 «وتاخذ منك أربعين يوم… وأحيانًا أكثر.» sun and moon wheel overhead while the line walks; day counter
  days(lt) { const day = lt * 9; const ph = fr(day); desert(lt, { mode: ph < .5 ? 'day' : 'night', scroll: lt * 3 }); camelLine(lt, 4, 3, { s: .85, night: ph >= .5 }); hostCamel(-9.5, lt, { s: .85, expr: 'sad', look: [1, .5] });
    tPill(String(Math.min(40, Math.floor(1 + lt * 9))) + ' يوم', .5, .18, 1); },
  // 15 «تطالع الصحرا قدامك، وتسأل نفسك سؤال واحد:» close on him on the camel looking out at an empty horizon
  stare(lt) { desert(lt, { mode: 'day', heat: .15, scroll: lt * .6 }); hostCamel(-2, lt, { s: 1.1, walk: 1, expr: EXP(lt, [[0, 'think'], [1.6, 'worried']]), look: [1, .2], sacc: .3 }); },
  // 16 «وين بنلقى الماي؟» he shakes the water skin: nearly empty
  whereWater(lt) { desert(lt, { mode: 'noon', heat: .2 }); const sh = Math.sin(lt * 18) * .25 * sinp(lt, .3, 1.8);
    const r = host(0, 0, lt, { f: 1, arms: GEST(lt, [[0, HOLD], [1.9, 'scratch']]), expr: EXP(lt, [[0, 'worried'], [1.0, 'wide']]), look: [1, -.2], sweat: true });
    qirba(r.hf[0] + .4, r.hf[1] + sh * .3, sh, .15); thought(.7, .25, 90, kin(lt, 1.2), () => { g.font = `800 ${90 * K}px Taj`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3A8AC0'; g.fillText('?', 0, 0); }); },
