
  // ===== CHAPTER 5 «اليوم الثاني» =====
  // 49 «اليوم الثاني من رمضان، والمطر للحين ينزل.» grey day, flooded lane, ruins between the houses
  ch5open(lt) { dayLane(lt); ruinHome(-2, 7, 4.4, { col: '#7A5C40', puddle: true }); npc(KEY(lt, [[0, -14], [4, -7]], t => t), 0, lt, { f: 1, robe: '#4A7A8A', walk: true, walkPh: lt * 3, arms: 'carry' }); floodW(lt, -.35, { flow: 1, debris: 3 }); rainFx(lt, .9);
    timeCard('اليوم الثاني', kin(lt, .1), { y: .22 }); },
  // 50 «وتقول الروايات إنه استمر ثلاث أيام، بنفس القوة تقريباً.» three day cards flip in over the rain
  threeDays(lt) { dayLane(lt); floodW(lt, -.3, { flow: 1, debris: 2 }); rainFx(lt, 1); for (let i = 0; i < 3; i++) dayCard(.3 + i * .2, .3, ['يوم 1', 'يوم 2', 'يوم 3'][i], kin(lt, .3 + i * .7)); tPill('3 أيام', .5, .62, kin(lt, 2.4)); },
  // 51 «وكميته؟ أكثر من اللي ينزل على الكويت في سنة كاملة.» a jar marked "سنة كاملة" overflows
  yearRain(lt) { g.fillStyle = '#1E2232'; g.fillRect(0, 0, W, H); rainFx(lt, .8); shape([[-40, -60], [-40, 0], [40, 0], [40, -60]], '#3A3030', 0); jar(0, 0, 2.2, KEY(lt, [[0, .1], [2.2, 1.15]]), lt);
    line([-1.4, 4.4], [1.4, 4.4], '#FFD43A', .08); tPill('سنة كاملة', .26, .3, kin(lt, .5)); tPill('أكثر!', .72, .3, kin(lt, 2.2), { foot: '#E2463A' }); },
  // 52 «تقول لأمك: بروح أشوف البيت.» in the mosque, you stand up and tell your mother
  tellMom(lt) { mosqueIn(lt, { lamps: [-3, 5] }); wifeSit(-1.6, lt, { f: 1, expr: 'worried', look: [1, .5], arms: 'low' }); host(1.4, 0, lt, { f: -1, arms: GEST(lt, [[0, 'stand'], [.5, 'talkL']]), talk: lt < 1.8 ? 1 : 0, expr: 'think', look: [-1, -.2] }); },
  // 53 «وهنا قرار خطير: البيت اللي نص سقفه طايح… تدخله؟» your house: half the roof gone; question
  danger(lt) { dayLane(lt); halfHouse(0, lt, kin(lt, 0, 1)); host(-6.5, 0, lt, { f: 1, arms: 'stand', expr: 'think', look: [1, .3] }); floodW(lt, -.6, { flow: .5, debris: 1 }); rainFx(lt, .8); tPill('تدخله؟', .5, .2, kin(lt, 1.2), { foot: '#E2463A' }); },
  // 54 «تطالع من الباب بس، ما تدخل.» you stop at the door frame and lean to look in
  lookOnly(lt) { dayLane(lt); halfHouse(0, lt, 1); host(-2.6, 0, lt, { f: 1, lean: KEY(lt, [[0, 0], [.8, .14]]), arms: 'hips', expr: 'worried', look: [1, .1] }); floodW(lt, -.6, { flow: .5 }); rainFx(lt, .8); },
  // 55 «وجاركم أبو صالح؟ ما صبر… دخل بيته يدور صندوقه.» the neighbour hurries into his ruined house
  abuIn(lt) { dayLane(lt); const x = KEY(lt, [[0, -6], [2.6, 1.6]]); ruinHome(.5, 9, 4.6, { col: '#7A5C40' }); abuSaleh(x, 0, lt, { f: 1, walk: lt < 2.6, walkPh: WP(x + 6), arms: 'stand', expr: 'angry', look: [1, 0] });
    host(-7, 0, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [1, 'point']]), expr: 'wide', talk: lt > 1 && lt < 2.2 ? 1 : 0 }); floodW(lt, -.6, { flow: .5 }); rainFx(lt, .8); },
  // 56 «وفجأة، جدار ثاني يطيح وراه.» the last wall slumps behind him
  wallFall(lt) { dayLane(lt); const q = clamp((lt - .3) / .7); ruinHome(.5, 9, 4.6, { col: '#7A5C40' }); rot(7, 0, -q * 1.2, () => rect(6.8, 0, 1.4, 4.8, '#7A5C40', .05)); chunks(5.5, 3, lt, .8, 6); abuSaleh(2.4, 0, lt, { f: -1, arms: 'shield', expr: 'wide', crouch: .3 }); rainFx(lt, .8); },
  // 57 «يطلع يركض، مغبّر، وماسك يده… بس عايش.» he runs out of the dust holding his arm
  runOut(lt) { dayLane(lt); ruinHome(2, 9, 3.2, { col: '#7A5C40' }); puff(4, 0, clamp(.5 + lt * .2), 3, '150,130,105'); const x = KEY(lt, [[0, 2], [2, -3.5]]);
    abuSaleh(x, 0, lt, { f: -1, walk: lt < 2, walkPh: WP(x - 2) * 1.4, arms: 'clutch', expr: EXP(lt, [[0, 'wide'], [2, 'sad']]), look: [-1, -.2] }); host(-6.5, 0, lt, { f: 1, arms: GEST(lt, [[0, 'shield'], [1.6, 'open']]), expr: 'worried' }); rainFx(lt, .7); tPill('بس عايش', .5, .2, kin(lt, 2.2)); },
  // 58 «والصندوق؟ للحين تحت الطين.» close: the chest's corner sticking out of the mud mound
  boxBuried(lt) { dayLane(lt); ell(1.5, .2, 4, 1.3, '#6A4E36', .05); rot(1.5, .4, -.3, () => chest(1.5, .4 - KEY(lt, [[0, 0], [2, .15]]), .8, 0)); ell(1.5, .2, 3, .5, '#6A4E36', 0); for (let i = 0; i < 3; i++) line([-.5 + i, .8], [.2 + i, 1.6], HD.pole, .09); rainFx(lt, .7); },
  // 59 «وأنت تطالع من بعيد… الغرفة اللي كنت نايم فيها، سقفها على الأرض.» your room seen through the broken wall: the roof lies on your mattress
  myRoom(lt) { dayLane(lt); rect(-6, 0, 12, 4.4, HD.wet, .05); shape([[-4, 0], [-4, 3.4], [-2.5, 4.4], [3, 4.4], [4, 3], [4, 0]], '#3A2A1E', .04); rect(-3, 0, 5, .34, '#7A3A3A', .03);
    for (let i = 0; i < 6; i++) rot(-2 + i * .9, .6, (i % 2 ? .4 : -.3), () => { line([-2.8 + i * .9, .6], [-1.6 + i * .9, .9], HD.pole, .14); }); ell(-.4, .7, 3.4, .6, '#6A4E36', .04); host(-8, 0, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [1.2, 'cheeks']]), expr: EXP(lt, [[0, 'think'], [1.2, 'wide']]), look: [1, -.2] }); rainFx(lt, .6); },
  // 60 «وفي فريج العوازم ومنطقة المسيل، تهدم قريب ستين بيت.» wide: a whole quarter melted into mounds
  awazem(lt) { dayLane(lt, { houses: false }); for (let i = 0; i < 6; i++) ruinHome(-16 + i * 5.6, 4.6, 3 + (i % 2), { col: '#7A5C40' }); floodW(lt, -.5, { flow: .5, debris: 4 }); rainFx(lt, .7); tPill('≈ 60 بيت', .5, .2, kin(lt, 1.2)); },
  // 61 «لين إن أهلها ما عرفوا وين كانت حدود بيوتهم.» people pace the mud, confused, a man measures with a stick
  borders(lt) { dayLane(lt, { houses: false }); ell(0, .1, 14, .8, '#6A4E36', .04); for (let i = 0; i < 3; i++) { const x = -5 + i * 4.6 + Math.sin(lt + i) * .6; npc(x, 0, lt + i, { f: i % 2 ? 1 : -1, robe: ROBES[i + 1], arms: i === 1 ? 'shrug' : 'scratch', expr: 'think', look: [i % 2 ? 1 : -1, -.4], seed: i }); }
    line([-7, .3], [-1, .3], 'rgba(255,212,58,.8)', .06); line([2, .3], [7, .3], 'rgba(255,212,58,.8)', .06); tPill('وين حدود بيتي؟', .5, .2, kin(lt, .8)); rainFx(lt, .5); },
  // 62 «وفي الجهرا، السيل نزل من المرتفعات، وشال معه الغنم والدجاج.» a flash flood down a wadi sweeps sheep and hens
  jahra(lt) { rainSky(lt, { mode: 'day' }); hill(-30, 2, 6, '#9A7A54'); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#8A6A48', 0); for (let i = 0; i < 4; i++) palm(8 + i * 3, 0, 4.6, lt, i);
    floodW(lt, .4, { flow: 4, debris: 2, col: '120,96,70', a: .85 }); for (let i = 0; i < 3; i++) { const x = -12 + fr(lt * .12 + i * .33) * 30; rot(x, .4, Math.sin(lt * 3 + i) * .3, () => sheep2(x, .1, lt, .8, 1)); } hen(-4 + fr(lt * .15) * 20, .45, lt);
    rainFx(lt, .8); tPill('الجهرا', .3, .2, kin(lt, .4)); },
  // 63 «وبالكويت كلها، طاح أكثر من خمسمية بيت، وبعض الروايات تقول أكثر بكثير.» map: Kuwait town, damage dots fill the worst area
  n500(lt) { kwMap(lt, { names: ['الكويت', 'الجهرا'], k: 1700, lat0: 29.42, lon0: 47.82, extra: (P3) => { const r = mulberry(8), c = P3([29.37, 47.98]), n = Math.floor(clamp(lt / 2) * 60); for (let i = 0; i < n; i++) mapDot([c[0] - 140 * K + r() * 280 * K, c[1] + 25 * K + r() * 60 * K], 1, '#B0302A', 7); } });
    tPill('أكثر من 500 بيت', .3, .22, kin(lt, .8)); tPill('وروايات تقول أكثر', .3, .36, kin(lt, 2.2), { fs: 52, foot: '#E2463A' }); },
  // 64 «ودائرة الصحة سجلت رسمياً إحدى عشر مصاب… توفي منهم اثنين، الله يرحمهم.» a health clerk writes in a ledger by lamplight
  health(lt) { roomBg(lt, { rug: false }); rect(-3, 0, 6, 1.4, '#7A5236', .04); const r = official(1.4, 0, lt, { f: -1, arms: GEST(lt, [[0, 'low'], [.6, 'count']]), expr: 'sad', look: [-1, -.5] }); ledger(-.6, 1.42, 1.4, 4, { a: -.05 }); pen(r.hf[0] - .1, r.hf[1] - .3, -.6); oilLamp(-2.2, 1.42, lt, 1); glow(-2.2, 2, 3, 'rgba(255,190,100,A)', .4);
    tPill('11 مصاب', .3, .2, kin(lt, .7)); tPill('توفي 2، الله يرحمهم', .68, .2, kin(lt, 2)); },
  // 65 «نجيت من الليلة الأولى… لكن هل انتهت المشكلة؟ للأسف لا.» you look up at the still-heavy sky
  notOver(lt) { dayLane(lt); host(0, 0, lt, { f: 1, arms: 'hips', expr: EXP(lt, [[0, 'calm'], [1.6, 'worried']]), look: [.4, 1] }); floodW(lt, -.6, { flow: .5 }); rainFx(lt, 1); tPill('للأسف لا', .5, .2, kin(lt, 2.0), { foot: '#E2463A' }); },
  // ===== CHAPTER 6 «اليوم الثالث» =====
  // 66 «اليوم الثالث. الغيم أخيراً يبدأ ينزاح.» clouds slide away, sun breaks over wet ruins
  ch6open(lt) { const q = kin(lt, 0, 3); rainSky(lt, { mode: 'clear', drift: 3 * q }); tintC('70,80,95', .5 * (1 - q)); dayLane(lt, { sky: false }); ruinHome(-3, 7, 4, { col: '#8A6A48', puddle: true }); sunRays(lt, q);
    host(5, 0, lt, { f: -1, arms: 'stand', expr: EXP(lt, [[0, 'worried'], [1.8, 'calm']]), look: [-.3, .8] }); timeCard('اليوم الثالث', kin(lt, .1), { y: .22 }); },
  // 67 «والسؤال اللي في بال الكل: من بيبني هالبيوت؟» neighbours stand in the ruins, shrugging
  whoBuild(lt) { rainSky(lt, { mode: 'clear' }); dayLane(lt, { sky: false, houses: false }); for (let i = 0; i < 3; i++) ruinHome(-14 + i * 9, 6, 3.6, { col: '#8A6A48' });
    abuSaleh(-3, 0, lt, { f: 1, arms: 'shrugB', expr: 'sad' }); npc(1.6, 0, lt, { f: -1, robe: '#8A6A3A', arms: 'shrug', expr: 'worried' }); hostCarry(5.2, 0, lt, { f: -1, expr: 'think' }); tPill('من بيبني؟', .5, .2, kin(lt, .8)); },
  // 68 «لأن الكويت هالسنة… ما فيها نفط.» empty desert, a derrick outline crossed out
  noOil(lt) { rainSky(lt, { mode: 'clear' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#D8B47C', 0); hill(-30, 30, 4, '#C8A06A'); g.save(); g.globalAlpha = .35; derrick(0, 0, .8, 1); g.restore();
    const q = kin(lt, .8, .5); if (q > 0) { line([-3, .5], [-3 + 6 * q, 8 * q + .5], '#E2463A', .3); line([3, .5], [3 - 6 * q, 8 * q + .5], '#E2463A', .3); } tPill('ما فيها نفط', .5, .2, kin(lt, .6)); },
  // 69 «وتجارة اللؤلؤ اللي عايشة عليها الديرة، طايحة، بعد ما غرق اللؤلؤ الصناعي الياباني السوق.» a pearl merchant's tray; cheap cultured pearls pour in, price arrow falls
  pearls(lt) { roomBg(lt, { rug: '#7A2E2A' }); npcSit(-2, lt, { f: 1, robe: '#3A5A7A', beard: '#5A4A40', expr: EXP(lt, [[0, 'calm'], [1.8, 'sad']]), arms: 'low' }); pearlTray(1.4, .3, 12, lt);
    for (let i = 0; i < Math.floor(clamp((lt - 1) / 2) * 24); i++) circ(3.4 + (i % 6) * .35, .4 + Math.floor(i / 6) * .3, .12, '#FFFFFF', .02);
    tPill('اللؤلؤ الياباني', .7, .22, kin(lt, 1)); },
  // 70 «ومن ثاني يوم رمضان، المجلس البلدي اجتمع، وأعلن حملة تبرعات.» the municipal council sits along the walls
  council(lt) { roomBg(lt, { rug: '#7A2E2A' }); for (let i = 0; i < 6; i++) npcSit(-8 + i * 3.2, lt + i, { f: i < 3 ? 1 : -1, robe: ROBES[i], beard: i % 2 ? '#3A2E28' : '#8A8680', expr: 'think', talk: i === 2 && lt > 1 ? .7 : 0, arms: i === 2 ? GEST(lt, [[0, 'low'], [1, 'talkL']]) : 'low', seed: i });
    tPill('المجلس البلدي', .5, .2, kin(lt, .5)); tPill('حملة تبرعات', .5, .34, kin(lt, 2), { fs: 54 }); },
  // 71 «وأول من يتبرع، حاكم الكويت الشيخ أحمد الجابر… بخمسة آلاف روبية.» the ruler sets a purse down first; 5,000 rupees
  sheikhGives(lt) { roomBg(lt, { rug: '#7A2E2A' }); const r = sheikh(-1.2, 0, lt, { f: 1, coat: '#2A2218', robe: '#E8E2D2', armC: '#E8E2D2', arms: GEST(lt, [[0, 'stand'], [1, 'present']]), expr: 'calm', look: [1, -.3] });
    rect(1.2, 0, 2.6, 1.2, '#7A5236', .04); if (lt > 1.4) { purse(2.3, 1.22, 1.1); coinPile(2.9, 1.25, 10, 1); } ledger(1.6, 1.22, .9, 2); tPill('5,000 روبية', .7, .24, kin(lt, 1.6)); },
  // 72 «والتجار والأهالي يمشون وراه، واحد ورا الثاني.» a line of men each dropping coins into the chest
  merchants(lt) { roomBg(lt, { rug: '#7A2E2A' }); chest(4, 0, 1.1, 1); for (let i = 0; i < 5; i++) { const x = KEY(lt, [[0, -6 - i * 2.6], [3.4, -1.4 - i * 2.6]], t => t); npc(Math.min(x, 2.2), 0, lt + i, { f: 1, robe: ROBES[(i + 2) % 8], walk: x < 2.2, walkPh: WP(x), arms: i === 0 && x >= 2.1 ? 'present' : 'carry', seed: i }); }
    for (let j = 0; j < 4; j++) { const q = fr(lt * .9 + j * .25); coin(3.6 + j * .2, 2.6 - q * 1.6, 1, lt * 8 + j); } },
  // 73 «لين يوصل المجموع لأكثر من واحد وثلاثين ألف روبية.» counter rolls up over a heap of coins
  total(lt) { roomBg(lt, { rug: '#7A2E2A' }); chest(0, 0, 1.4, 1); coinPile(0, 1.5, 20, 1.6); const v = Math.floor(31662 * clamp(lt / 2.2) / 100) * 100; tPill((lt > 2.2 ? '31,662' : v.toLocaleString('en-US')) + ' روبية', .5, .22, 1, { fs: 90 }); },
  // 74 «وتطلع لجنة تلف على البيوت، بيت بيت، وتحصي الضرر.» three committee men walk the lane with a ledger, ticking houses
  committee(lt) { rainSky(lt, { mode: 'clear' }); dayLane(lt, { sky: false, houses: false }); for (let i = 0; i < 4; i++) (i % 2 ? ruinHome : mudHome)(-14 + i * 7, 5.6, 3.6, { col: '#9A7A54', door: true });
    for (let i = 0; i < 3; i++) { const x = KEY(lt, [[0, -12 + i * 1.8], [4, -2 + i * 1.8]], t => t); const r = official(x, 0, lt + i, { f: 1, walk: true, walkPh: WP(x) + i, arms: i === 0 ? 'count' : 'stand', seed: i }); if (i === 0) ledger(r.hf[0] + .3, r.hf[1] - .2, .7, 3); }
    for (let i = 0; i < 4; i++) if (lt > .8 + i * .7) tPill('تم', .14 + i * .22, .3, 1, { fs: 56, foot: '#2DB45A' }); },
  // 75 «وكل روبية تنكتب في سجل خاص، يوقع عليه رئيس المجلس والأعضاء.» close on the register: lines appear, signatures
  register(lt) { roomBg(lt, { rug: false }); rect(-5, 0, 10, 1.3, '#7A5236', .04); letterP(0, 2.3, 1.6, kin(lt, 0, 2.2)); const r = npc(3.4, 0, lt, { f: -1, robe: '#2E3A5A', arms: 'count', expr: 'calm', look: [-1, -.6] }); pen(r.hf[0] - .2, r.hf[1] - .4, -.7);
    if (lt > 2.2) for (let i = 0; i < 3; i++) line([-1.5 + i * 1.1, .95], [-1 + i * 1.1, 1.15], '#1E2A5A', .05 * kin(lt, 2.2 + i * .3, .2)); },
  // 76 «وعند باب اللجنة زحمة، ورجّال يرفع صوته: بيتي قبل!» a crowd at the door; one man pushes forward shouting
  crowd(lt) { rainSky(lt, { mode: 'clear' }); dayLane(lt, { sky: false, houses: false }); govBuilding(6, lt); for (let i = 0; i < 5; i++) npc(-7 + i * 2.2, 0, lt + i, { f: 1, robe: ROBES[i], arms: i === 2 ? GEST(lt, [[0, 'stand'], [.6, 'pump']]) : 'stand', expr: i === 2 ? 'angry' : 'worried', talk: i === 2 && lt > .6 && lt < 2.4 ? 1 : 0, lean: i === 2 ? .1 : 0, seed: i });
    tPill('بيتي قبل!', .4, .2, kin(lt, .7), { foot: '#E2463A' }); },
  // 77 «وبعد ما يهدأ الوضع، تعرف إن أمه كبيرة بالسن، ونايمين عند ناس غرب.» the same man, calm now, his old mother leaning on him
  reveal(lt) { rainSky(lt, { mode: 'clear' }); dayLane(lt, { sky: false }); npc(0, 0, lt, { f: 1, robe: ROBES[2], arms: 'carry', expr: 'sad', look: [-1, -.3], seed: 2 }); wife(-1.4, 0, lt, { f: 1, h: 2.6, lean: .15, arms: 'carry', expr: 'sad' });
    host(3.6, 0, lt, { f: -1, arms: 'stand', expr: EXP(lt, [[0, 'think'], [1.4, 'sad']]), look: [-1, 0] }); tPill('أمه كبيرة بالسن', .5, .2, kin(lt, 1.2)); },
  // 78 «الخوف يطلع أسوأ ما في الناس… وأحياناً أحسن ما فيهم.» split: the shove / a man carrying an old woman's bundle
  lesson(lt) { rainSky(lt, { mode: 'clear' }); dayLane(lt, { sky: false, houses: false }); npc(-7, 0, lt, { f: 1, robe: ROBES[0], arms: 'push', expr: 'angry' }); npc(-4.6, 0, lt, { f: -1, robe: ROBES[3], arms: 'shield', expr: 'wide', lean: -.1 });
    rect(-.1, -2, .2, 20, '#FFFFFF', 0); npc(4.2, 0, lt, { f: 1, robe: ROBES[5], arms: 'carry', expr: 'happy', walk: true, walkPh: lt * 3 }); sack(5.4, 1.4, .7); wife(6.8, 0, lt, { f: -1, h: 2.6, expr: 'happy', walk: true, walkPh: lt * 3 + 1 });
    tPill('أسوأ ما فيهم', .25, .2, kin(lt, .3), { foot: '#E2463A' }); tPill('وأحسن ما فيهم', .75, .2, kin(lt, 1.6), { foot: '#2DB45A' }); },
  // 79 «لأن في نفس الأيام، ناس فتحوا بيوتهم للي ما عنده بيت.» doors open along a lane, families invited in
  openHomes(lt) { rainSky(lt, { mode: 'clear' }); dayLane(lt, { sky: false, houses: false }); for (let i = 0; i < 3; i++) { const x = -12 + i * 8; mudHome(x, 6.5, 4.4, { door: true, dx: .5, open: kin(lt, .3 + i * .5, .5), win: true }); npc(x + 4.5, 0, lt + i, { f: -1, robe: ROBES[i + 4], arms: GEST(lt, [[0, 'stand'], [.5 + i * .5, 'open']]), expr: 'happy', seed: i }); }
    hostCarry(KEY(lt, [[0, 9], [3, 6]]), 0, lt, { f: -1, walk: lt < 3, walkPh: WP(KEY(lt, [[0, 9], [3, 6]]) - 9), expr: 'happy' }); },
