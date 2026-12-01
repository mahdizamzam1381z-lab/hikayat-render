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
