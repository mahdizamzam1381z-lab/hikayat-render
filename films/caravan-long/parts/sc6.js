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
