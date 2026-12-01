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
