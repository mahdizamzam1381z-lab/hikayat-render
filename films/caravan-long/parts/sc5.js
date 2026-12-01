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
  whistle(lt) { desert(lt, { mode: 'day', far: () => layer(.6, () => { for (let j = 0; j < 9; j++) { const q = fr(lt * .45 + j / 9); ell(10 - q * 4, 1.2 + q * 5, .5 + q * 1.6, .4 + q * 1.1, `rgba(50,46,50,${.6 * (1 - q)})`, 0); } }) }); host(-4, 0, lt, { f: 1, arms: SHADE, expr: EXP(lt, [[0, 'think'], [.8, 'wide']]), look: [1, .4], sacc: 0 }); arcs(10, 4, fr(lt * .8), .8, -1, '80,80,90'); },
