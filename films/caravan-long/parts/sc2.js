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
