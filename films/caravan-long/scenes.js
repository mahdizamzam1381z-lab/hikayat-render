// ---------------- scenes per shot — «لو كنت في قافلة حج قبل مية سنة» (caravan-long, 16:9 1920x1080, 30 Nov 2026) ----------------
const pulse = (lt, at, up = .08, dn = .3) => lt < at ? 0 : lt < at + up ? (lt - at) / up : Math.max(0, 1 - (lt - at - up) / dn);
const sinp = (lt, a, b) => (lt > a && lt < b) ? Math.sin(Math.PI * (lt - a) / (b - a)) : 0;
const WP = (dx, h = HH) => Math.abs(dx) / (.14 * h / 1.8);
const kin = (lt, a, d = .4) => clamp((lt - a) / d);
const SHADE = [[2.85, 2.05], [-.1, .2]];
const HOLD = [[1.45, .35], [1.25, .4]];
const REINS = [[1.1, .5], [.9, .6]];
function tintC(col, a) { g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); }
function scene(s, lt, t) { const n = s.n, d = s.d; T = t; const L = n === 'loop' ? lt - d : lt; if (n === 'loop') T = t - DUR; const fn = SC[n]; if (fn) fn(L, d); }
// host riding a camel at x (camel walks in place, the ground scrolls)
function hostCamel(x, lt, o = {}) { const c = camel(x, 0, lt, { s: o.s || 1.05, walk: o.walk ?? 1, load: 'rider', blanket: DS.blanket, kneel: o.kneel || 0, f: o.f || 1, bell: o.bell, ph: o.ph });
  const r = person(c.seat[0] - (o.f || 1) * .05, c.seat[1] - .62, { head: 'arab', robe: '#F4F1E8', pants: C.skin, band: '#C8433A', t: lt, h: o.h || 2.9, crouch: .6, f: o.f || 1, alive: true, arms: o.arms || REINS, expr: o.expr || 'calm', look: o.look, sacc: o.sacc, tilt: o.tilt, nod: o.nod, talk: o.talk });
  shape([[c.seat[0] - .7, c.seat[1] - .45], [c.seat[0] + .7, c.seat[1] - .5], [c.seat[0] + .6, c.seat[1] + .02], [c.seat[0] - .6, c.seat[1] + .05]], DS.blanket, .04);
  if (o.qirba !== false) qirba(c.back[0] + .55 * (o.f || 1), c.back[1] + .55, .3, o.full ?? 1); return { c, r }; }
// the farewell at the door (hook + loop share it: last frame of loop == frame 0)
function doorScene(L, o = {}) { seaSky(L, 'dawn'); houseDoor(0, 0, 1.1, 1, { plant: true, lt: L }); shape([[-60, -40], [-60, 0], [60, 0], [60, -40]], DS.sand, 0); rect(-60, -.2, 120, .2, DS.sandD, 0);
  const w = wife(-1.6, 0, L, { f: 1, arms: POSE.wave(L), expr: o.modern ? 'happy' : 'sad', look: [1, .1], tears: !o.modern });
  child(-3.2, 0, L, 0, { f: 1, arms: POSE.wave(L + .4), expr: o.modern ? 'joy' : 'worried', look: [1, .3] }); child(.0, 0, L, 1, { f: 1, arms: 'stand', expr: o.modern ? 'happy' : 'sad', look: [1, .2] });
  const hx = KEY(L, [[-3, 2.4], [0, 2.4], [2.6, 5.4]]); host(hx, 0, L, { f: L < .3 ? -1 : 1, walk: L > .3, walkPh: WP(hx - 2.4), arms: L < .3 ? POSE.wave(L) : 'stand', expr: o.modern ? 'happy' : 'worried', look: L < .3 ? [1, .1] : [1, 0], pack: '#8A6A3A' });
  if (o.modern) { rect(9, 0, 3.6, 1.6, '#3A5A8A', .05); } }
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
  amir(lt) { desert(lt, { mode: 'day', scroll: lt * .3 }); camelLine(lt, -6, 3, { s: .8, walk: 0 });
    horseRider(3.6, 0, lt, { s: 1.15, f: -1, robe: '#6B2E5E', tbc: '#F6F0E0', flagC: '#3E7A4A', arms: GEST(lt, [[0, REINS], [1.1, [[2.7, .2], [.9, .6]]]]), expr: 'proud', look: [1, .1] }); },
  // 11 «ولا أحد يغيّر مكانه، ولا يطلع من القافلة، إلا بإذنه.» he steers out of line, a soldier blocks: back in line
  noOne(lt) { desert(lt, { mode: 'day' }); camelLine(lt, 8, 2, { s: .85, walk: 0 });
    const hx = KEY(lt, [[0, -2], [1, .8], [2.2, .8], [3.2, -2]]); hostCamel(hx, lt, { s: .85, walk: lt < 3.2 ? 1 : 0, f: lt < 2.2 ? 1 : -1, expr: EXP(lt, [[0, 'sly'], [1.1, 'wide'], [2.2, 'sad']]), look: [1, -.2] });
    soldier(4.4, 0, lt, { f: -1, arms: GEST(lt, [[0, 'stand'], [.9, 'shake']]), expr: 'angry', look: [1, .1] }); },
  // 12 «الجمال مربوطة ببعض، صفوف طويلة، والعسكر: ثلث قدام، وثلث بالنص، وثلث ورا.» a long tied line, soldiers front / middle / rear
  lines(lt) { desert(lt, { mode: 'day', scroll: lt * 2 }); const cs = camelLine(lt, 14, 7, { s: .7, gap: 3.6 });
    for (const [x, t0] of [[17.5, 1.6], [3, 2.4], [-11.5, 3.2]]) { if (lt > t0) { soldier(x, 0, lt, { h: 2.4, f: 1, arms: 'stand', expr: 'calm' }); numPill('⅓', x, 4.6, kin(lt, t0, .3)); } } },
  // 13 «المسافة من دمشق للمدينة تقريبًا ألف وثلاثمية كيلو.» map: route draws Damascus → Madinah
  dist(lt) { mapCard(lt, { rq: kin(lt, .2, 2.4) * .86, route: ['دمشق', 'المزيريب', 'عمّان', 'معان', 'تبوك', 'العلا', 'المدينة'], names: ['دمشق', 'المدينة'] }); tPill('≈ 1,300 كم', .78, .2, kin(lt, 1.6)); },
  // 14 «وتاخذ منك أربعين يوم… وأحيانًا أكثر.» sun and moon wheel overhead while the line walks; day counter
  days(lt) { const day = lt * 9; const ph = fr(day); desert(lt, { mode: ph < .5 ? 'day' : 'night', scroll: lt * 3 }); camelLine(lt, 4, 3, { s: .85, night: ph >= .5 }); hostCamel(-9.5, lt, { s: .85, expr: 'sad', look: [1, .5] });
    tPill(String(Math.min(40, Math.floor(1 + lt * 9))) + ' يوم', .5, .18, 1); },
  // 15 «تطالع الصحرا قدامك، وتسأل نفسك سؤال واحد:» close on him on the camel looking out at an empty horizon
  stare(lt) { desert(lt, { mode: 'day', heat: .15, scroll: lt * .6 }); hostCamel(-2, lt, { s: 1.1, walk: 1, expr: EXP(lt, [[0, 'think'], [1.6, 'worried']]), look: [1, .2], sacc: .3 }); },
  // 16 «وين بنلقى الماي؟» he shakes the water skin: nearly empty
  whereWater(lt) { desert(lt, { mode: 'noon', heat: .2 }); const sh = Math.sin(lt * 18) * .25 * sinp(lt, .3, 1.8);
    const r = host(0, 0, lt, { f: 1, arms: GEST(lt, [[0, HOLD], [1.9, 'scratch']]), expr: EXP(lt, [[0, 'worried'], [1.0, 'wide']]), look: [1, -.2], sweat: true });
    qirba(r.hf[0] + .4, r.hf[1] + sh * .3, sh, .15); thought(.7, .25, 90, kin(lt, 1.2), () => { g.font = `800 ${90 * K}px Taj`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3A8AC0'; g.fillText('?', 0, 0); }); },
  // ===== CHAPTER 2 «الماي» =====
  // 17 «قربة جلد على جملك… وهي كل اللي بينك وبين العطش.» close: the skin swaying on the camel's flank, his hand on it
  ch2open(lt) { desert(lt, { mode: 'noon', heat: .15, scroll: lt * 1.5 }); const o = hostCamel(0, lt, { s: 1.5, expr: 'think', look: [-1, -.6], arms: GEST(lt, [[0, REINS], [1.0, [[.6, .3], [.9, .6]]]]) });
    qirba(o.c.back[0] + .9, o.c.back[1] + .5, Math.sin(lt * 5) * .08, 1); },
  // 18 «الصحرا هنا ما فيها أنهار، والآبار قليلة.» WIDE: empty plain, one dry well, bleached bones of a camel
  noRiver(lt) { desert(lt, { mode: 'noon', heat: .25 }); wellTop(3, lt, { frame: false }); birka(-6, -.6, 2.4, 0, lt, { cracks: true });
    for (let i = 0; i < 5; i++) ell(-1 + i * .45, .08, .35, .07, '#F2EAD8', .02); flock(lt, -12, 8.5, 1.1, 2, .6, 4); },
  // 19 «عشان كذا، العثمانيين بنوا على الطريق قلاع صغيرة.» a fort rises block by block
  forts(lt) { desert(lt, { mode: 'day' }); const q = kin(lt, .2, 2.2); g.save(); g.beginPath(); g.rect(0, Y(5.8 * q), W, H); g.clip(); fort(0, 0, 1, { lt }); g.restore();
    for (let i = 0; i < 3; i++) npc(-7 + i * 1.6, 0, lt + i, { h: 2.7, f: 1, robe: ROBES[i + 2], armC: ROBES[i + 2], arms: hammerArms(lt + i * .4), expr: 'calm', seed: i }); },
  // 20 «تقول مجلة أرامكو إن بين دمشق والعقبة كان فيه خمسطعش قلعة، شغلتها الأولى: تحرس الماي.» map: 15 dots pop along the road
  fifteen(lt) { mapCard(lt, { k: 120, lat0: 31.5, lon0: 36, cx: .5, cy: .5, rq: 1, route: ['دمشق', 'المزيريب', 'عمّان', 'معان', 'العقبة'], names: ['دمشق', 'العقبة'], extra: (P3) => {
      const a = GEO['دمشق'], b = GEO['العقبة']; for (let i = 0; i < 15; i++) { const q = (i + .5) / 15; const p = P3([lerp(a[0], b[0], q) + Math.sin(i * 1.7) * .08, lerp(a[1], b[1], q) - .35 + Math.sin(i * 2.3) * .15]); mapDot(p, kin(lt, .3 + i * .14, .25), '#6A4A2A', 14); } } });
    tPill('15 قلعة', .8, .2, kin(lt, 2.4)); },
  // 21 «وكل قلعة جنبها بركة كبيرة، على بُعد طلقة بندق.» fort + pool; a dotted musket-shot arc from the wall to the pool
  birka(lt) { desert(lt, { mode: 'day' }); fort(-5, 0, .9, { lt }); birka(5.4, -.8, 3.2, 1, lt);
    const q = kin(lt, .8, 1.2); if (q > 0) { const pts = []; for (let i = 0; i <= 20 * q; i++) { const u = i / 20; pts.push([lerp(-1.2, 4.6, u), 4 + Math.sin(Math.PI * u) * 2.2 - u * 4.2]); } for (const p of pts) circ(p[0], p[1], .08, '#B0302A', 0); }
    soldier(-1.2, 3.8, lt, { h: 2.2, f: 1, arms: 'stand', gun: true, expr: 'calm' }); },
  // 22 «وفي القلعة عسكر قليل… عشرين رجّال أو أقل.» the wall top with a handful of guards
  garrison(lt) { desert(lt, { mode: 'day' }); fort(0, 0, 1.25, { lt, flag: true }); for (let i = 0; i < 5; i++) soldier(-4 + i * 2, 5.7, lt + i, { h: 2.1, f: i % 2 ? 1 : -1, arms: 'stand', expr: 'calm', seed: i });
    tPill('≤ 20', .8, .2, kin(lt, .8), { ltr: true }); },
  // 23 «البرك هذي تتعبّى من سيول الشتا، وتنحفظ للقافلة.» winter rain, a channel fills the pool
  fill(lt) { seaSky(lt, 'grey'); shape([[-60, -40], [-60, 0], [60, 0], [60, -40]], '#C9A878', 0); fort(-6, 0, .8, {}); birka(4, -.8, 3.2, kin(lt, .3, 3), lt);
    rect(-14, -.55, 14.5, .3, '#6A8AA0', 0); for (let j = 0; j < 8; j++) { const q = fr(lt * .8 + j / 8); line([-14 + q * 14.5, -.4], [-13.4 + q * 14.5, -.4], 'rgba(255,255,255,.7)', .04); }
    for (let j = 0; j < 60; j++) { const x = -12 + (j * 37 % 24), y = 9 - fr(lt * 1.4 + j / 60) * 10; line([x, y], [x - .15, y - .5], 'rgba(200,220,240,.55)', .03); } },
  // 24 «وفي سنين الجفاف، حتى الماي ينشال على ظهور الجمال.» camels loaded with water skins
  drought(lt) { desert(lt, { mode: 'noon', heat: .2, scroll: lt * 2 }); camelLine(lt, 8, 4, { s: .9, loads: ['water'] }); },
  // 25 «وتنزلون عند المحطات اللي فيها ماي كثير، وترتاحون من يومين لأربعة.» camp by a full pool, filling skins
  rest(lt) { desert(lt, { mode: 'dusk' }); fort(-8, 0, .7, {}); birka(1, -.9, 3.6, 1, lt); tentB(8, 0, 1); tentB(12, 0, .8, '#D8C8A8');
    const r = host(-2.6, -.8, lt, { f: 1, crouch: .5, arms: HOLD, expr: 'happy', look: [1, -.5] }); qirba(r.hf[0] + .5, r.hf[1], .2, kin(lt, .4, 2));
    for (let i = 0; i < 2; i++) camel(5 + i * 4, -2, lt + i, { s: .7, kneel: 1, load: 'bags' }); tPill('2 – 4 أيام', .78, .2, kin(lt, 1.6)); },
  // 26 «بس الماي نفسه ممكن يصير خطر.» his smile fades; the sky darkens
  danger(lt) { desert(lt, { mode: 'day' }); tintC('40,40,70', kin(lt, .4, 1.4) * .35); host(0, 0, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [1.0, 'think']]), expr: EXP(lt, [[0, 'happy'], [.8, 'think'], [1.6, 'worried']]), look: [1, .4] }); },
  // 27 «في الشتا، السيل ينزل فجأة في الوادي.» flash flood in a wadi, the line scatters up the bank
  flood(lt) { seaSky(lt, 'grey'); shape([[-60, -40], [-60, 0], [60, 0], [60, -40]], '#C9A878', 0); wadiBed(lt, -8, 8, { flood: kin(lt, .3, 1.6), depth: 2 });
    camel(-12, 0, lt, { s: .8, walk: 1, f: -1, load: 'bags' }); host(11, 0, lt, { f: -1, arms: 'up', expr: 'wide', look: [1, -.4] }); },
  // 28 «وفي الربيع والخريف، عواصف رمل تعمي العين.» a brown wall of sand swallows the line
  storm(lt) { sky(lt, 'storm'); desert(lt, { mode: 'day' }); camelLine(lt, 4, 3, { s: .85, walk: 0 }); const q = kin(lt, .2, 1.8);
    tintC('170,120,70', q * .7); sandBlow(lt, .5, .6, 14); sandBlow(lt + .5, 2.5, .6, 14); sandBlow(lt + 1, 5, .5, 14); },
  // 29 «وفي الصيف… السراب.» blazing heat, shimmer lines
  summer(lt) { desert(lt, { mode: 'noon', heat: .4 }); sunSrc(.5, .08, .9); hostCamel(-6, lt, { s: .9, walk: 1, expr: 'sweat', look: [1, .2] }); },
  // 30 «تشوف قدامك ماي يلمع… تمشي له… وهو مو موجود.» a shining lake on the horizon; he walks; it vanishes
  mirage(lt) { desert(lt, { mode: 'noon', heat: .35, scroll: lt * 2 }); const a = sinp(lt, .3, 3.2);
    g.globalAlpha = a * .85; ell(6, .3, 5, .35, '#8CC8E8', 0); for (let j = 0; j < 5; j++) line([2 + j * 1.6 + Math.sin(lt * 3 + j) * .3, .3], [3 + j * 1.6, .3], 'rgba(255,255,255,.8)', .05); g.globalAlpha = 1;
    const hx = KEY(lt, [[0, -6], [3, -1]]); host(hx, 0, lt, { f: 1, walk: 1, walkPh: WP(hx + 6), arms: lt > 2.2 ? 'shrug' : 'point', expr: EXP(lt, [[0, 'happy'], [2.4, 'sad']]), look: [1, .1] }); },
  // 31 «والشمس فوقك، والقربة تخف…» the skin shrinks in his hand
  sunUp(lt) { desert(lt, { mode: 'noon', heat: .3 }); sunSrc(.5, .05, .9); const r = host(0, 0, lt, { f: 1, arms: HOLD, expr: 'sweat', look: [1, -.4] }); qirba(r.hf[0] + .5, r.hf[1], .1, 1 - kin(lt, .2, 2.4)); },
  // 32 «والقافلة لازم تمشي… بالليل.» the sun drops, stars come out
  mustNight(lt) { const q = kin(lt, .2, 2); desert(lt, { mode: q < .5 ? 'dusk' : 'night' }); camelLine(lt, 4, 3, { s: .85, walk: 0 }); tintC('10,10,30', q * .2); },
  // ===== CHAPTER 3 «الليل والدليل» =====
  // 33 «الساعة ثنتين بالليل… والقافلة تتحرك.» moonlight: camels rise from kneeling, the line starts
  ch3open(lt) { desert(lt, { mode: 'night' }); for (let i = 0; i < 4; i++) camel(-10 + i * 6, 0, lt + i, { s: .9, kneel: 1 - kin(lt, .4 + i * .3, .8), load: i % 2 ? 'bags' : 'saddle' }); clockDial(.84, .22, 95, 2 + lt * .05, kin(lt, .2)); },
  // 34 «ليش بالليل؟ عشان الشمس.» the noon sun blazing over him
  why(lt) { desert(lt, { mode: 'noon', heat: .45 }); sunSrc(.5, .1, 1.0); host(0, 0, lt, { f: 1, arms: SHADE, expr: 'sweat', look: [.3, .9], sacc: 0 }); },
  // 35 «…من ثنتين أو ثلاث الفجر، لين عشر الصبح.» clock 2 → 10 while the line walks into dawn
  sched1(lt) { const q = kin(lt, .3, 4); desert(lt, { mode: q < .45 ? 'night' : 'dawn', scroll: lt * 2 }); camelLine(lt, 6, 4, { s: .8 }); clockDial(.84, .22, 95, 2 + q * 8, 1); },
  // 36 «وبعدها ترتاحون لين العصر، لين تخف الحرارة.» midday rest under shade cloths
  sched2(lt) { desert(lt, { mode: 'noon', heat: .3 }); tentB(-4, 0, 1.2); tentB(5, 0, 1.1, '#D8C8A8'); camel(10, 0, lt, { s: .8, kneel: 1, load: 'bags' });
    host(0, 0, lt, { f: -1, crouch: .55, arms: 'cross', expr: 'sleep', look: [1, -.3] }); clockDial(.84, .22, 95, 10 + kin(lt, .2, 3) * 5, 1); },
  // 37 «وترجعون تمشون لين سبع أو ثمان بالليل.» walking into dusk
  sched3(lt) { desert(lt, { mode: 'dusk', scroll: lt * 2 }); camelLine(lt, 6, 4, { s: .8 }); clockDial(.84, .22, 95, 3 + kin(lt, .2, 3) * 5, 1); },
  // 38 «يعني تقريبًا اثنعش ساعة مشي باليوم، بسرعة أكثر من ثلاث كيلو بالساعة بشوي.» pills 12 h + 3 km/h
  twelve(lt) { desert(lt, { mode: 'day', scroll: lt * 2, ruts: true }); hostCamel(0, lt, { s: 1.1, expr: 'calm', look: [1, .2] }); tPill('≈ 12 ساعة', .24, .2, kin(lt, .3)); tPill('+3 كم/ساعة', .76, .2, kin(lt, 1.8)); },
  // 39 «وبالليل، يشبّون مشاعل قدام صف الجمال.» torchbearers lead the line in the dark
  torches(lt) { desert(lt, { mode: 'night', scroll: lt * 1.5 }); camelLine(lt, 2, 3, { s: .85, night: true });
    for (const x of [6, 9.5]) { const r = npc(x, 0, lt + x, { f: 1, walk: 1, walkPh: lt * 6 + x, robe: '#6A5A4A', armC: '#6A5A4A', arms: [[2.5, .2], [-.1, .2]], expr: 'calm' }); torch(r.hf[0], r.hf[1] - .3, lt + x, 1); } },
  // 40 «وابن بطوطة كتب إن الصحرا تلمع بالضو، كأن الليل صار نهار.» WIDE: a river of torches across the dark desert
  battuta(lt) { desert(lt, { mode: 'night' }); for (let i = 0; i < 26; i++) { const x = -24 + i * 1.9 + fr(lt * .1) * 1.9, y = 1.2 + Math.sin(i * .5) * .6; g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y + .4, 1.4 * (1 + .1 * Math.sin(lt * 9 + i)), 'rgba(255,160,70,A)', .5); g.restore(); flame(x, y + .3, lt + i, .5); }
    farCaravan(lt, 18, .2, 14, .3, 'rgba(30,20,30,.85)'); tintC('255,180,90', kin(lt, .5, 2) * .12); },
  // 41 «والركاب يغفون على ظهور الجمال… ويصحون… ويرجعون يغفون.» he dozes, head drops, jerks awake
  doze(lt) { desert(lt, { mode: 'night', scroll: lt * 1.2 }); const nod = sinp(fr(lt / 1.6) * 1.6, .2, 1.4); hostCamel(0, lt, { s: 1.2, expr: nod > .3 ? 'sleep' : 'wide', tilt: nod * .35, look: [1, .2] }); },
  // 42 «بس فيه ناس في القافلة ما يحق لهم ينامون.» the guide at the front, wide awake
  awake(lt) { desert(lt, { mode: 'night', scroll: lt }); const r = npc(0, 0, lt, { f: 1, walk: 1, walkPh: lt * 6, robe: '#4A5A3A', armC: '#4A5A3A', beard: '#3A2E28', arms: [[2.5, .2], [.6, .4]], expr: 'think', look: [1, .5], sacc: 0 }); torch(r.hf[0], r.hf[1] - .3, lt, 1); camel(-6, 0, lt, { s: .9, walk: 1 }); },
  // 43 «القافلة فيها أدلّاء، وكشّافة، وسقّايين، وحاملين مشاعل، وطبّاخين، وأطباء.» a lineup of the crew, each pops in with a label
  staff(lt) { desert(lt, { mode: 'day' }); const roles = ['دليل', 'كشّاف', 'سقّا', 'مشعل', 'طبّاخ', 'طبيب'];
    roles.forEach((nm, i) => { const x = -8.5 + i * 3.4, k = kin(lt, .2 + i * .45, .35); if (k <= 0) return; const r = npc(x, (1 - back(k)) * -1, lt + i, { h: 2.8, f: 1, robe: ROBES[i], armC: ROBES[i], arms: i === 3 ? [[2.5, .2], [-.1, .2]] : (i === 0 ? 'point' : 'stand'), expr: 'calm', seed: i });
      if (i === 2) qirba(r.hb[0], r.hb[1], 0, 1); if (i === 3) torch(r.hf[0], r.hf[1] - .3, lt, .7); if (i === 4) potE(x + .9, 0, .5); tPill(nm, (W / 2 + (x - cam.x) * cam.s) / W, .22 + (i % 2) * .08, k, { fs: 44 }); }); },
  // 44 «والدليل يعرف وين الماي، ووين الطريق.» the guide points to a fort on the horizon
  guide(lt) { desert(lt, { mode: 'dawn', far: () => layer(.55, () => fort(16, 0, .5, {})) }); npc(-2, 0, lt, { f: 1, robe: '#4A5A3A', armC: '#4A5A3A', beard: '#3A2E28', arms: GEST(lt, [[0, 'stand'], [.6, 'point']]), expr: 'proud', look: [1, .3] });
    host(-5.5, 0, lt, { f: 1, arms: SHADE, expr: EXP(lt, [[0, 'think'], [1.4, 'happy']]), look: [1, .2] }); },
  // 45 «وحتى الأرض تدلّك: آلاف الجمال، على مدى قرون، حفرت في الصحرا خطوط عميقة.» deep parallel ruts
  ruts(lt) { desert(lt, { mode: 'day', ruts: true }); for (let k = 0; k < 6; k++) { const q = kin(lt, .2 + k * .2, .8); line([-60, -.6 - k * .55], [-60 + q * 120, -.65 - k * .55], 'rgba(110,70,30,.55)', .14); } host(4, 0, lt, { f: -1, crouch: .5, arms: 'low', expr: 'think', look: [1, -.7] }); },
  // 46 «وإذا ضاع الطريق… الحر ما يرحم.» lost: the guide turns around, no track; heat
  lost(lt) { desert(lt, { mode: 'noon', heat: .45 }); sunSrc(.5, .08, 1); const a = Math.sin(lt * 2) * 1; npc(0, 0, lt, { f: a > 0 ? 1 : -1, robe: '#4A5A3A', armC: '#4A5A3A', beard: '#3A2E28', arms: 'shrug', expr: 'worried' }); host(-4, 0, lt, { f: 1, arms: 'cheeks', expr: 'sweat', look: [1, .1] }); },
  // 47 «تقول أرامكو إن في سنة ألف وأربعمية وثلاثين، مات تقريبًا ثلاث آلاف حاج مصري من الحر والعطش.» abandoned saddles and skins in the sand
  y1430(lt) { desert(lt, { mode: 'noon', heat: .35 }); for (let i = 0; i < 6; i++) { qirba(-10 + i * 4, .2, .4, 0); rect(-8.6 + i * 4, 0, 1.2, .5, '#7A4A28', .04); }
    tPill('1430', .3, .2, kin(lt, .3), { ltr: true }); tPill('≈ 3,000', .7, .2, kin(lt, 1.6), { ltr: true, foot: '#E2463A' }); },
  // 48 «وتطلع الشمس، وتشوف على طرف التل… خيّالة واقفين يطالعونكم.» dawn: riders on a hilltop
  riders(lt) { desert(lt, { mode: 'dawn' }); shape([[2, 0], [7, 3.2], [14, 3.6], [20, 0]], '#B8885E', .05);
    for (let i = 0; i < 3; i++) if (lt > .4 + i * .4) horseRider(9 + i * 2.6, 3.4, lt + i, { s: .7, f: -1, spear: true, expr: 'calm', seed: i }); hostCamel(-8, lt, { s: .9, walk: 0, expr: EXP(lt, [[0, 'calm'], [1.4, 'wide']]), look: [1, .3], sacc: 0 }); },
  // ===== CHAPTER 4 «الخاوة» =====
  // 49 «خيّالة على التل… وما تدري: يحمونك، ولا يغزونك؟» closer: riders on the ridge, his face below
  ch4open(lt) { desert(lt, { mode: 'dawn' }); shape([[-4, 0], [1, 3.4], [12, 3.8], [18, 0]], '#B8885E', .05);
    for (let i = 0; i < 3; i++) horseRider(3 + i * 3, 3.6, lt + i, { s: .85, f: -1, spear: i !== 1, expr: 'calm', seed: i, look: [1, -.4] }); host(-6, 0, lt, { f: 1, arms: 'stand', expr: EXP(lt, [[0, 'think'], [1.6, 'worried']]), look: [1, .5], sacc: 0 }); },
  // 50 «القبايل على الطريق تعرف إن القافلة فيها مال، وأكل، وجمال.» riders look down at the loaded line
  know(lt) { desert(lt, { mode: 'day', scroll: lt * 1.5 }); camelLine(lt, 2, 4, { s: .8, loads: ['bags', 'rider', 'water'] }); horseRider(11, 0, lt, { s: .9, f: -1, expr: 'sly', look: [1, -.2] });
    tPill('مال', .26, .2, kin(lt, .5), { fs: 50 }); tPill('أكل', .46, .2, kin(lt, 1.0), { fs: 50 }); tPill('جمال', .66, .2, kin(lt, 1.5), { fs: 50 }); },
  // 51 «عشان كذا، الدولة العثمانية كانت تدفع لهم فلوس كل سنة: الصُرّة.» an official hands a red purse to a sheikh
  surra(lt) { desert(lt, { mode: 'day' }); tentB(8, 0, 1.3, '#3A2E28'); const q = kin(lt, .6, 1);
    const o = official(-2.4, 0, lt, { f: 1, arms: HOLD, expr: 'calm', look: [1, .1] }); const s = sheikh(2.6, 0, lt, { f: -1, arms: HOLD, expr: EXP(lt, [[0, 'calm'], [1.5, 'happy']]), look: [1, -.1] });
    purse(lerp(o.hf[0] + .4, s.hf[0] - .4, q), o.hf[1] - .3, .9); tPill('الصُرّة', .5, .2, kin(lt, 1.4)); },
  // 52 «ومعكم في القافلة موظف جاي من إسطنبول، أمين الصرة… يعني حارس الكيس.» the purse officer rides with a chest, guarded
  amin(lt) { desert(lt, { mode: 'day', scroll: lt * 1.5 }); const c = camel(0, 0, lt, { s: 1.1, walk: 1, load: 'saddle', blanket: '#6B2E5E' }); official(c.seat[0], c.seat[1] - .6, lt, { crouch: .6, h: 2.9, arms: HOLD, expr: 'proud', look: [1, .1] }); chest(c.back[0] + .4, c.back[1] - .2, .5);
    soldier(-5, 0, lt, { f: 1, walk: 1, walkPh: lt * 6, arms: 'stand', expr: 'calm' }); soldier(5.4, 0, lt, { f: 1, walk: 1, walkPh: lt * 6 + 1, arms: 'stand', expr: 'calm' }); },
  // 53 «ومقابل الفلوس، القبيلة ما تهجم، وتحرس القافلة، وتدلها، وتهتم بالآبار.» riders escort the line; four ✓
  deal(lt) { desert(lt, { mode: 'day', scroll: lt * 1.5 }); camelLine(lt, -1, 3, { s: .8 }); horseRider(6.5, 0, lt, { s: .95, f: 1, run: false, flagC: '#3E7A4A', expr: 'proud' });
    for (let i = 0; i < 4; i++) markPill(true, .2 + i * .2, .2, kin(lt, .4 + i * .7, .4)); },
  // 54 «وهذي فكرة قديمة في الجزيرة، يسمونها: الخاوة.» title moment
  khawa(lt) { desert(lt, { mode: 'dusk' }); tentB(-6, 0, 1.4, '#3A2E28'); sheikh(-1.5, 0, lt, { f: 1, arms: 'present', expr: 'proud', look: [1, .1] }); host(3, 0, lt, { f: -1, arms: 'think', expr: 'think', look: [1, .1] }); tPill('الخاوة', .5, .2, kin(lt, .6), { fs: 90 }); },
  // 55 «الضعيف يدفع للقوي… والقوي ملزوم يحميه، وإذا صار له شي، يعوّضه.» a shepherd gives a sheep, the sheikh stands guard in front of him
  weakStrong(lt) { desert(lt, { mode: 'day' }); const sx = KEY(lt, [[0, -5], [1.2, -1.5]]); sheep(sx + 1.2, 0, lt, .9, 1);
    npc(-5.5, 0, lt, { h: 2.8, f: 1, robe: '#8A8A6A', armC: '#8A8A6A', arms: 'present', expr: 'worried', look: [1, .2] });
    sheikh(KEY(lt, [[0, 4], [2.0, 4], [2.8, -2.2]]), 0, lt, { f: lt < 2.8 ? -1 : 1, walk: lt > 2 && lt < 2.8, walkPh: lt * 7, arms: lt > 2.8 ? 'shield' : 'stand', expr: 'proud', look: [1, .1] });
    if (lt > 3) horseRider(10, 0, lt, { s: .9, f: -1, expr: 'angry' }); },
  // 56 «بس إذا تأخرت الفلوس… أو قلّت…» the purse comes back empty; the sheikh frowns
  late(lt) { desert(lt, { mode: 'day' }); const s = sheikh(1.6, 0, lt, { f: -1, arms: HOLD, expr: EXP(lt, [[0, 'calm'], [1.0, 'angry']]), look: [1, -.3] }); purse(s.hf[0] - .4, s.hf[1] - .3, .9, 0);
    official(-2.8, 0, lt, { f: 1, arms: 'shrug', expr: 'worried', look: [1, .1] }); },
  // 57 «بعض القبايل تهجم.» riders charge down the slope, dust
  attack(lt) { desert(lt, { mode: 'day' }); shape([[-4, 0], [4, 3], [20, 3.4], [24, 0]], '#B8885E', .05); const q = kin(lt, .1, 1.6);
    for (let i = 0; i < 3; i++) { const x = lerp(10 + i * 3, 2 + i * 3, q), y = lerp(3.2, 0, clamp(q * 1.2 - i * .1)); horseRider(x, y, lt + i, { s: .85, f: -1, run: true, spear: true, expr: 'angry', seed: i }); puff(x + 1.4, y, fr(lt * 2 + i * .3), 1, '200,170,120'); }
    hostCamel(-9, lt, { s: .9, walk: 0, expr: 'wide', look: [1, 0], sacc: 0, arms: 'shield' }); },
  // 58 «وتقول دراسة أردنية إن أحيانًا القافلة تمر بسلام في أرض قبيلة، وتنهجم في أرض قبيلة ثانية.» map: green stretch then red stretch
  twoTribes(lt) { mapCard(lt, { k: 120, lat0: 30.5, lon0: 36.3, cx: .5, cy: .5, rq: kin(lt, .2, 3), route: ['عمّان', 'معان', 'تبوك'], names: ['عمّان', 'معان', 'تبوك'], rc: '#2A1E14', extra: (P3) => {
      const a = P3(GEO['عمّان']), b = P3(GEO['معان']), c = P3(GEO['تبوك']); g.globalAlpha = .35; g.fillStyle = '#2DB45A'; g.beginPath(); g.arc((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 130 * K, 0, 6.3); g.fill(); g.fillStyle = '#E2463A'; g.beginPath(); g.arc((b[0] + c[0]) / 2, (b[1] + c[1]) / 2, 130 * K, 0, 6.3); g.fill(); g.globalAlpha = 1; } });
    markPill(true, .3, .25, kin(lt, 1.2)); markPill(false, .7, .75, kin(lt, 2.8)); },
  // 59 «وفي سنة ألف وسبعمية وسبعة وخمسين، تقريبًا كل قافلة الشام راحت… في غارة.» scattered loads, overturned litter, dust
  y1757(lt) { desert(lt, { mode: 'dusk' }); for (let i = 0; i < 5; i++) { sack(-9 + i * 4.4, 0, .8, .4); qirba(-7.6 + i * 4.4, .2, .5, 0); } smoke(3, 0, lt, 2, 6); tPill('1757', .5, .2, kin(lt, .4), { ltr: true, foot: '#E2463A' }); },
  // 60 «ووالي دمشق العثماني خسر منصبه… وبعدها خسر حياته.» the governor in his hall; his seal ring drops; the lamp goes dark
  wali(lt) { roomBg(lt, { wall: '#D8C4A0', lamp: [5.5, 4.6] }); emir(0, 0, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [1.0, 'low']]), expr: EXP(lt, [[0, 'proud'], [.9, 'wide'], [2.0, 'sad']]), look: [1, -.3] });
    const q = kin(lt, 1.0, .6); circ(1.6, lerp(2.4, .1, q * q), .14, '#E8C25A', .03); tintC('0,0,0', kin(lt, 2.2, 1.2) * .6); },
  // 61 «وتقول أرامكو إن حماية القوافل كانت تكلّف الدولة، كأنها حرب كبيرة كل سنة.» a mountain of coins turns into soldiers and cannons
  war(lt) { desert(lt, { mode: 'day' }); coinPile(-5, 0, Math.floor(30 * (1 - kin(lt, 1.4, 1.2))), 3); for (let i = 0; i < 5; i++) if (lt > 1.6 + i * .2) soldier(-1 + i * 2.2, 0, lt + i, { h: 2.7, f: 1, arms: 'stand', expr: 'calm', seed: i }); tPill('حرب كل سنة', .72, .2, kin(lt, 2.4)); },
  // 62 «تمشي وعينك على التلال…» he scans the ridges
  watch(lt) { desert(lt, { mode: 'day', scroll: lt * 1.4 }); hostCamel(0, lt, { s: 1.2, expr: 'worried', look: [Math.sin(lt * 1.4), .5], sacc: 0 }); },
  // 63 «وفجأة، الرجّال اللي جنبك يطيح من على جمله.» the rider beside him slumps and falls
  fall(lt) { desert(lt, { mode: 'day' }); const o = hostCamel(-5, lt, { s: .95, walk: lt < 1, expr: EXP(lt, [[0, 'calm'], [1.0, 'wide']]), look: [1, -.2], sacc: 0 }); const c = camel(3, 0, lt, { s: .95, walk: lt < 1, load: 'saddle', blanket: DS.blanket2 });
    const q = kin(lt, .6, .8); rot(c.seat[0], c.seat[1], -q * 1.4, () => npc(c.seat[0] + q * 1.2, c.seat[1] - .3 - q * 2.6, lt, { h: 2.7, crouch: .6 * (1 - q), robe: ROBES[3], armC: ROBES[3], arms: 'low', expr: 'sleep' })); if (q >= 1) puff(c.seat[0] + 1.8, 0, fr(lt), 1); },
  // ===== CHAPTER 5 «الكوليرا… والمحجر» =====
  // 64 «عدو ما يركب خيل… ولا تشوفه بعينك.» night camp; green germs drifting between the tents
  ch5open(lt) { desert(lt, { mode: 'night' }); for (let i = 0; i < 5; i++) tentB(-12 + i * 6, 0, 1.1, '#9A9080', { dark: true }); germs(lt, 22, kin(lt, .3, 1.5) * .8); host(1, 0, lt, { f: 1, arms: 'stand', expr: 'worried', look: [-1, .3] }); },
  // 65 «في سنة ألف وثمنمية وخمسة وستين، وصلت الكوليرا للحج.» pill 1865; a sick man lies under a shade
  y1865(lt) { desert(lt, { mode: 'day' }); tentB(-4, 0, 1.6); rot(1, .4, -Math.PI / 2, () => npc(1, .4, lt, { h: 2.8, robe: ROBES[2], armC: ROBES[2], arms: 'low', expr: 'sleep' })); germs(lt, 10, .6, [-4, 8, .5, 5]); tPill('1865', .7, .2, kin(lt, .3), { ltr: true, foot: '#E2463A' }); },
  // 66 «وتقول موسوعة تاريخ أوروبية إنها قتلت تقريبًا ثلث الحجاج… من تسعين ألف.» 9 figures, 3 grey out
  third(lt) { desert(lt, { mode: 'day' }); for (let i = 0; i < 9; i++) { const x = -10 + i * 2.5, dead = i % 3 === 1 && lt > 1.4 + i * .1; g.globalAlpha = dead ? .25 : 1; npc(x, 0, lt + i, { h: 2.6, f: 1, robe: dead ? '#888' : ROBES[i % ROBES.length], armC: dead ? '#888' : ROBES[i % ROBES.length], arms: 'stand', expr: dead ? 'sleep' : 'worried', seed: i }); g.globalAlpha = 1; }
    tPill('90,000', .3, .2, kin(lt, .3), { ltr: true }); tPill('⅓', .7, .2, kin(lt, 1.6), { ltr: true, foot: '#E2463A' }); },
  // 67 «والحجاج اللي رجعوا لبلدانهم، نقلوا المرض معهم، لين وصل أوروبا وروسيا وأمريكا.» map: arrows out of the Hijaz
  spread(lt) { mapCard(lt, { k: 26, lat0: 30, lon0: 36, rq: 0, names: ['مكة'], extra: (P3) => { const m = P3(GEO['مكة']); mapArrow(m, [W * .12, H * .12], kin(lt, .4, 1.2), '#5A8A3A'); mapArrow(m, [W * .8, H * .06], kin(lt, 1.2, 1.2), '#5A8A3A'); mapArrow(m, [W * .04, H * .5], kin(lt, 2.0, 1.2), '#5A8A3A'); } });
    tPill('أوروبا', .16, .1, kin(lt, 1.4), { fs: 50 }); tPill('روسيا', .78, .1, kin(lt, 2.2), { fs: 50 }); tPill('أمريكا', .1, .62, kin(lt, 3.0), { fs: 50 }); },
  // 68 «فاجتمعت الدول في إسطنبول، سنة ألف وثمنمية وستة وستين، وقرروا شي جديد للحجاج: المحجر.» a conference table
  conf(lt) { roomBg(lt, { wall: '#D8C4A0' }); rect(-6, 1.4, 12, .4, '#6A4426', .05); for (let i = 0; i < 4; i++) { const x = -4.5 + i * 3; (i % 2 ? doctor : official)(x, 0, lt + i, { f: i < 2 ? 1 : -1, arms: i === 1 ? 'talkL' : 'cross', talk: i === 1 ? .6 : 0, expr: 'think', seed: i }); }
    ledger(0, 1.8, 1.3, 6); tPill('1866', .2, .2, kin(lt, .3), { ltr: true }); tPill('المحجر', .78, .2, kin(lt, 2.6), { fs: 80 }); },
  // 69 «يعني الحاج يوقف أيام، ويفحصونه، قبل ما يكمل طريقه.» doctor checks him at a fenced camp gate
  mahjar(lt) { desert(lt, { mode: 'day' }); fence(-14, -2, 0); fence(2, 14, 0); for (let i = 0; i < 3; i++) tentB(-10 + i * 9, -2.5, .9);
    doctor(1.6, 0, lt, { f: -1, arms: GEST(lt, [[0, 'stand'], [.6, 'point']]), expr: 'think', look: [1, .3] }); host(-1.4, 0, lt, { f: 1, arms: 'stand', expr: 'worried', look: [1, .1], pack: '#8A6A3A' }); },
  // 70 «اللي جاي بالبحر من آسيا، يوقف في جزيرة كمران، عند مدخل البحر الأحمر.» map: Kamaran
  kamaran(lt) { mapCard(lt, { k: 46, lat0: 22, lon0: 39, rq: 0, names: ['مكة', 'كمران'], extra: (P3) => { const p = P3(GEO['كمران']); mapDot(p, kin(lt, .3), '#E2A33A', 26); mapArrow([W * .95, H * .98], p, kin(lt, 1.0, 1.4), '#2A5A8A'); } }); },
  // 71 «واللي راجع للشمال، يوقف في الطور، في سيناء.» map: Tor
  tor(lt) { mapCard(lt, { k: 46, lat0: 24, lon0: 37, rq: 0, names: ['مكة', 'الطور'], extra: (P3) => { const p = P3(GEO['الطور']), j = P3(GEO['جدة']); mapDot(p, kin(lt, .3), '#E2A33A', 26); mapArrow(j, p, kin(lt, .8, 1.4), '#2A5A8A'); } }); },
  // 72 «وفي ملف بريطاني قديم: إذا كان فيه كوليرا أو طاعون، الحجاج يقعدون تحت المراقبة سبع أيام كاملة.» 7 day marks
  seven(lt) { desert(lt, { mode: 'day' }); fence(-14, 14, 0); for (let i = 0; i < 4; i++) tentB(-9 + i * 6, 1, .9);
    for (let i = 0; i < 7; i++) { const k = kin(lt, .5 + i * .3, .3); if (k > 0) { const sx = .2 + i * .1; markPill(true, sx, .22, k); } } tPill('7 أيام', .5, .42, kin(lt, 2.8)); },
  // 73 «وثيابهم وأغراضهم، يطهّرونها.» a steam drum with clothes going in
  disinfect(lt) { desert(lt, { mode: 'day' }); drumSteam(0, 0, lt, 1.5); const q = fr(lt / 1.6); rect(lerp(-6, -1, q), lerp(2.4, 3.2, q), 1, .8, ROBES[Math.floor(lt / 1.6) % 4], .04);
    npc(-5, 0, lt, { f: 1, arms: HOLD, robe: '#E8E2D2', armC: '#E8E2D2', expr: 'calm' }); },
  // 74 «وبعدها، حتى على طريق الشام، صار فيه محاجر.» a fenced camp by the desert road
  railQ(lt) { desert(lt, { mode: 'day', ruts: true }); fence(-12, 4, 0); for (let i = 0; i < 3; i++) tentB(-9 + i * 5, 0, 1); flag(6, 0, 4.4, lt, '#E8C030', 1); camelLine(lt, 16, 2, { s: .75 }); },
  // 75 «تخيّل: بعد كل هالتعب… تقعد أيام محجوز، تنتظر: المرض فيكم ولا لا؟» he sits behind the fence, waiting
  wait(lt) { desert(lt, { mode: 'dusk' }); tentB(-5, 0, 1.3); host(0, 0, lt, { f: 1, crouch: .55, arms: 'cross', expr: EXP(lt, [[0, 'sad'], [1.6, 'think']]), look: [1, .2] }); fence(-12, 12, -1.2, 1.8); },
  // 76 «وآخر مرة طلعت فيها الكوليرا بمكة كانت سنة ألف وتسعمية وثمنطعش.» germs fade out; pill 1918
  y1918(lt) { desert(lt, { mode: 'day' }); germs(lt, 18, 1 - kin(lt, .6, 2)); host(0, 0, lt, { f: 1, arms: 'stand', expr: EXP(lt, [[0, 'worried'], [1.8, 'calm']]), look: [1, .3] }); tPill('1918', .5, .18, kin(lt, .3), { ltr: true }); },
  // 77 «ومع التطعيم، والنظافة، والمحاجر… المرض بدا يختفي.» a vaccination; three ✓
  vaccine(lt) { desert(lt, { mode: 'day' }); tentB(-7, 0, 1.4); doctor(2, 0, lt, { f: -1, arms: HOLD, expr: 'calm', look: [1, -.1] }); host(-.6, 0, lt, { f: 1, arms: [[1.3, .2], [-.1, .2]], expr: EXP(lt, [[0, 'worried'], [1.0, 'happy']]), look: [1, -.3] });
    for (let i = 0; i < 3; i++) markPill(true, .3 + i * .2, .2, kin(lt, .5 + i * .6, .4)); },
  // 78 «بس فيه شي ثاني كان يتغيّر في الصحرا…» wind; he looks up
  change(lt) { desert(lt, { mode: 'day' }); sandBlow(lt, .3, .3); host(0, 0, lt, { f: 1, arms: 'stand', expr: 'think', look: [1, .6], sacc: 0 }); },
  // 79 «صوت صفّارة… من بعيد.» a puff of black smoke far on the horizon
  whistle(lt) { desert(lt, { mode: 'day', far: () => layer(.4, () => { smoke(14, 1, lt, 1.6, 7); }) }); host(-4, 0, lt, { f: 1, arms: SHADE, expr: EXP(lt, [[0, 'think'], [.8, 'wide']]), look: [1, .4], sacc: 0 }); arcs(10, 4, fr(lt * .8), .8, -1, '80,80,90'); },
  // ===== CHAPTER 6 «القطار… والسيارة… واليوم» =====
  // 80 «دخان أسود في الصحرا… وحديد يمشي بدون جمل.» the locomotive storms into frame
  ch6open(lt) { desert(lt, { mode: 'day' }); rails(0, lt * 8); loco(KEY(lt, [[0, 20], [1.6, 2]]), 0, lt, { s: 1.4, f: -1 }); camel(-12, -1.5, lt, { s: .8, f: 1, headUp: .3 }); },
  // 81 «هذي سكة حديد الحجاز.» WIDE: the train crosses the desert
  hijaz(lt) { desert(lt, { mode: 'day' }); rails(0, 0); train(KEY(lt, [[0, 12], [3, 2]]), 0, lt, { s: .75, f: -1, n: 4 }); tPill('سكة حديد الحجاز', .5, .2, kin(lt, .4)); },
  // 82 «في سنة ألف وتسعمية، السلطان عبدالحميد طلب من المسلمين في كل العالم يتبرعون لها.» coins pour into a donation box
  y1900(lt) { roomBg(lt, { wall: '#D8C4A0' }); chest(0, 0, 1.6, .9); for (let i = 0; i < 12; i++) { const q = fr(lt * .9 + i / 12); coin(-6 + (i * 37 % 12), 9 - q * 7.4, 1.2, lt * 5 + i); }
    for (let i = 0; i < 3; i++) npc(-7 + i * 2.6, 0, lt + i, { h: 2.9, f: 1, robe: ROBES[i + 1], armC: ROBES[i + 1], arms: 'present', expr: 'happy', seed: i }); tPill('1900', .8, .2, kin(lt, .3), { ltr: true }); },
  // 83 «وفي سنة ألف وتسعمية وثمان، وصل القطار من دمشق للمدينة المنورة.» the train pulls into a station
  y1908(lt) { desert(lt, { mode: 'dawn' }); rect(-14, 0, 9, 4, '#D8C4A0', .05); for (let i = 0; i < 4; i++) shape([[-13 + i * 2.2, 0], [-11.6 + i * 2.2, 0], [-11.6 + i * 2.2, 2.6], [-12.3 + i * 2.2, 3.2], [-13 + i * 2.2, 2.6]], '#5A4030', .03);
    rails(0, 0); train(KEY(lt, [[0, 14], [2.6, 0]], eo), 0, lt, { s: .8, f: -1, n: 2, sp: 6 * (1 - kin(lt, 0, 2.6)) }); tPill('1908', .8, .2, kin(lt, .4), { ltr: true }); },
  // 84 «والرحلة اللي كانت تقريبًا أربعين يوم… صارت تقريبًا خمس أيام.» split: camel (40) vs train (5)
  fiveDays(lt) { desert(lt, { mode: 'day' }); rails(-3, lt * 8); camel(-8, 0, lt, { s: .8, walk: 1 }); loco(6, -3, lt, { s: .8, f: -1 }); tPill('40 يوم', .25, .2, kin(lt, .2), { strike: lt > 2 }); tPill('5 أيام', .7, .2, kin(lt, 1.8), { foot: '#2DB45A' }); },
  // 85 «بس القطار ما وصل مكة أبد.» map: the line stops at Madinah; ✗ to Makkah
  noMakkah(lt) { mapCard(lt, { rq: 1, route: ['دمشق', 'معان', 'تبوك', 'العلا', 'المدينة'], rc: '#2A1E14', names: ['دمشق', 'المدينة', 'مكة'], extra: (P3) => { const a = P3(GEO['المدينة']), b = P3(GEO['مكة']); g.globalAlpha = kin(lt, .4); g.strokeStyle = '#E2463A'; g.setLineDash([10 * K, 14 * K]); g.lineWidth = 6 * K; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; } }); markPill(false, .64, .72, kin(lt, 1.0)); },
  // 86 «وفي الحرب العالمية الأولى، تفجّرت أجزاء من السكة، ووقفت.» an explosion lifts the rails; a wreck
  ww1(lt) { desert(lt, { mode: 'dusk' }); rails(0, 0); const q = kin(lt, .5, .3); if (lt > .5) { smokeBall(0, 0, kin(lt, .5, 2) * 1.6, 3); puff(0, 0, kin(lt, .5, 1.2), 3, '90,80,80'); } rot(8, 0, -.25 * q, () => wagon(8, 0, lt, { s: .9 })); },
  // 87 «وبعدها بسنين، تتغيّر الجزيرة كلها.» sunrise over the desert, a calm new day
  years(lt) { desert(lt, { mode: 'dawn' }); sunSrc(.5, .55 - kin(lt, 0, 3) * .2, .8, 'rgba(255,190,120,A)'); flock(lt, -10, 7, 1.2, 4, .6); },
  // 88 «الملك عبدالعزيز يدخل مكة آخر سنة ألف وتسعمية وأربعة وعشرين.» a proclamation scroll with a seal (no portrait); pill 1924
  y1924(lt) { roomBg(lt, { wall: '#D8C4A0' }); const q = kin(lt, .2, 1.2); rect(-4, 1.4, 8, 6 * q, '#F2E8D0', .05); for (let i = 0; i < 7 * q; i++) line([-3.2, 6.6 - i * .75], [3.2, 6.6 - i * .75], 'rgba(90,70,40,.5)', .06); if (q >= 1) circ(2.2, 2.2, .55, '#3E7A4A', .04);
    tPill('1924', .8, .2, kin(lt, .6), { ltr: true }); },
  // 89 «ويخلّي شيخ كل قبيلة مسؤول عن أي جريمة تصير في أرضه.» a sheikh with a green banner escorts the line, no purse
  sheikhResp(lt) { desert(lt, { mode: 'day', scroll: lt * 1.5 }); camelLine(lt, -1, 3, { s: .8 }); horseRider(6.5, 0, lt, { s: .95, f: 1, flagC: '#3E7A4A', expr: 'proud', tbc: '#E8DCC4' }); markPill(true, .82, .2, kin(lt, 1.2)); },
  // 90 «وفي العشرينات، الخاوة تبدا تنتهي… والقبايل الضعيفة تتحرر منها.» the shepherd keeps his sheep and smiles
  khawaEnd(lt) { desert(lt, { mode: 'day' }); sheep(-1, 0, lt, .9, -1); npc(-3.4, 0, lt, { h: 2.8, f: 1, robe: '#8A8A6A', armC: '#8A8A6A', arms: GEST(lt, [[0, 'stand'], [1.2, 'vee']]), expr: EXP(lt, [[0, 'calm'], [1.2, 'joy']]), look: [1, .3] }); tPill('الخاوة', .7, .2, kin(lt, .3), { strike: lt > 1.4 }); },
  // 91 «وفي سنة ألف وتسعمية وسبعة وعشرين، الناس يركبون السيارة لأول مرة من مكة للمدينة.» a 1920s car on the dirt track
  car1927(lt) { desert(lt, { mode: 'day', scroll: lt * 4, ruts: true }); const p = oldCar(0, 0, lt, { s: 1.3, drive: true }); circ(p[0] + .6, p[1] + 1.0, .3, '#F1EAD8', .03); tPill('1927', .8, .2, kin(lt, .3), { ltr: true }); },
  // 92 «وتقول دارة الملك عبدالعزيز إن السيارات صارت توصل الحجاج من جدة للمدينة في ستطعش ساعة.» cars pass; clock spins 16 h
  darah(lt) { desert(lt, { mode: 'day', scroll: lt * 5 }); oldCar(-4, 0, lt, { s: 1, drive: true }); oldCar(5, 0, lt + .3, { s: 1, drive: true, col: '#5A3A2A' }); clockDial(.84, .22, 95, lt * 4, 1); tPill('16 ساعة', .5, .2, kin(lt, 1.2)); },
  // 93 «أربعين يوم… صارت ستطعش ساعة.» two pills: 40 days crossed out → 16 hours
  fortyTo16(lt) { desert(lt, { mode: 'dusk' }); camel(-6, 0, lt, { s: .9 }); oldCar(5, 0, lt, { s: 1 }); tPill('40 يوم', .3, .25, kin(lt, .2), { strike: lt > 1 }); tPill('16 ساعة', .7, .25, kin(lt, 1.1), { foot: '#2DB45A' }); },
  // 94 «واليوم؟» a jet crosses the sky
  today(lt) { seaSky(lt, 'noon'); shape([[-60, -40], [-60, 0], [60, 0], [60, -40]], '#CDB48A', 0); plane(KEY(lt, [[0, -16], [2.4, 14]]), 6, lt, 1.2, 1); },
  // 95 «في حج ألفين وخمسة وعشرين، حج مليون وستمية وثلاثة وسبعين ألف حاج.» a sea of tiny white figures; the big number
  y2025(lt) { seaSky(lt, 'day'); shape([[-60, -40], [-60, 0], [60, 0], [60, -40]], '#D8CDB8', 0); const r = mulberry(4); for (let i = 0; i < 380; i++) { const x = -18 + r() * 36, y = -1.2 - r() * 5; if (r() < kin(lt, .1, 2)) { circ(x, y + .35, .12, '#F4F1E8', 0); circ(x, y + .58, .07, C.skin, 0); } }
    tPill('1,673,230', .5, .2, kin(lt, .5), { ltr: true, fs: 84 }); },
  // 96 «وأكثر من مليون وأربعمية ألف منهم، وصلوا بالطيارة.» planes landing in a row
  planes(lt) { seaSky(lt, 'day'); shape([[-60, -40], [-60, 0], [60, 0], [60, -40]], '#9A9A9A', 0); for (let i = 0; i < 3; i++) { const q = fr(lt * .3 + i / 3); plane(lerp(-20, 16, q), lerp(9, .6, q), lt, .8, 1); }
    tPill('+1,400,000', .5, .2, kin(lt, .4), { ltr: true }); },
  // 97 «والقلاع اللي كانت تحرس الماي، بعضها للحين واقف في الصحرا.» the old fort in ruins at sunset, dry pool
  fortsNow(lt) { desert(lt, { mode: 'dusk' }); fort(0, 0, 1.1, { ruin: true }); birka(8, -.8, 2.6, 0, lt, { cracks: true }); flock(lt, -10, 8, 1.1, 3, .6, 2); },
  // 98 «والبيوت للحين تودّع حجاجها عند الباب…» same door today, the family smiles
  door(lt) { doorScene(lt - 3, { modern: true }); },
  // 99 «بس هالمرة، يودّعونهم وهم يدرون… إنهم راجعين.» back to the farewell (last frame == frame 0)
  loop(L) { doorScene(L); },
};
