
  // ===== CHAPTER 3 «الساعة 4 الفجر» =====
  // 21 «الساعة أربع الفجر. تفتح باب البيت…» the door swings open, you step out carrying your sister
  ch3open(lt) { streetNight(lt); mudHome(-8, 6.5, 4.8, { door: true, dx: .5, open: kin(lt, .3, .8), wet: true, win: true, lit: true }); const x = KEY(lt, [[0, -5], [1.2, -5], [3, -2.2]]);
    if (lt > .9) hostCarry(x, 0, lt, { f: 1, walk: lt > 1.2 && lt < 3, walkPh: WP(x + 5), expr: 'wide', look: [1, -.2] }); streetFront(lt, -.4, { debris: 2 }); rainFx(lt, 1.2); timeCard('الساعة 4:00 الفجر', kin(lt, .1), { y: .22 }); },
  // 22 «والسكة اللي تلعب فيها كل يوم، صارت نهر.» the lane is a river: current lines, floating poles
  river(lt) { streetNight(lt); hostCarry(-9, .6, lt, { f: 1, expr: 'wide', look: [1, -.3] }); streetFront(lt, .35, { debris: 6, flow: 3 }); rainFx(lt, 1.3); tPill('السكة صارت نهر', .5, .2, kin(lt, .8)); },
  // 23 «كل بيت له مرزام، مزراب يرمي ماي السطح بعيد عن الجدار.» close on a merzam: arrow shows the water thrown away from the wall
  merzam(lt) { rainSky(lt); shape([[-40, -60], [-40, 0], [40, 0], [40, -60]], '#5E4834', 0); mudHome(-4, 8, 5.4, { wet: true, merz: 1, flow: 1, lt, win: true, lit: true });
    const q = kin(lt, 1.0, .8); if (q > 0) { line([4.4, 2.2], [4.4 + 2.2 * q, 2.2], '#FFD43A', .12); if (q >= 1) shape([[6.6, 2.5], [7.2, 2.2], [6.6, 1.9]], '#FFD43A', 0); } rainFx(lt, .9); tPill('مرزام', .7, .2, kin(lt, .4)); },
  // 24 «بس الحين المرازيم كلها تصب بنفس اللحظة.» pull out: every spout in the lane gushing
  allPour(lt) { rainSky(lt); layer(.8, () => { shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#4E3C2C', 0); for (let i = 0; i < 8; i++) mudHome(-24 + i * 7, 6, 4 + (i % 3) * .7, { wet: true, merz: 1, flow: 1.3, lt, gy: 0, win: true, lit: i % 2 === 0 }); });
    streetFront(lt, -.2, { debris: 3, flow: 2 }); rainFx(lt, 1.3); },
  // 25 «وحفرة الفريج اللي يتجمع فيها ماي المطر… فاضت.» the drainage pit overflows into the lane
  hofra(lt) { streetNight(lt); const lv = KEY(lt, [[0, -.9], [1.3, -.15], [3, .25]]); ell(0, -.9, 3.6, .7, '#2E2620', .05); ell(0, -.9, 3.4 * clamp((lv + 1.2) / 1.2), .6 * clamp((lv + 1.2) / 1.2), `rgba(${HD.water},.9)`, 0);
    if (lt > 1.3) for (let j = 0; j < 4; j++) splash(-3 + j * 2, -.4, fr(lt * 1.5 + j * .25), .6, 7); streetFront(lt, lt > 1.3 ? lv : -2, { debris: 2, flow: 2 }); rainFx(lt, 1.2); tPill('حفرة الفريج… فاضت', .5, .2, kin(lt, 1.2), { foot: '#E2463A' }); },
  // 26 «شاعر كويتي عاش هالليلة قال: السكيك إلها هدير… من مشى فيها خطير.» poem lines over the roaring lane
  poem(lt) { streetNight(lt); hostCarry(-5, .6, lt, { f: 1, expr: 'worried', look: [1, 0] }); streetFront(lt, .4, { debris: 5, flow: 3 }); rainFx(lt, 1.2);
    timeCard('«السكيك إلها هدير…', kin(lt, 1.2), { y: .2, fs: 74, col: '#FFFFFF' }); timeCard('من مشى فيها خطير»', kin(lt, 2.4), { y: .32, fs: 74 }); },
  // 27 «جاركم أبو صالح طالع من بيته المهدوم، وعياله معه، الحمد لله سالمين.» the neighbour and his kids climb out of the ruin
  abuSaleh(lt) { streetNight(lt); ruinHome(1, 8, 4.8, { col: '#5A4636' }); const x = KEY(lt, [[0, 4.5], [2.4, 1.2]]);
    abuSaleh(x, 0, lt, { f: -1, walk: lt < 2.4, walkPh: WP(x - 4.5), arms: 'open', expr: 'worried', look: [-1, .1] }); child(x + 1.3, 0, lt, 0, { f: -1, walk: lt < 2.4, arms: 'stand', expr: 'sad' }); child(x + 2.4, 0, lt, 2, { f: -1, walk: lt < 2.4, arms: 'stand', expr: 'worried' });
    hostCarry(-5.2, 0, lt, { f: 1, expr: EXP(lt, [[0, 'wide'], [2.2, 'calm']]), look: [1, 0] }); streetFront(lt, -.5, { debris: 2 }); rainFx(lt, 1.1); },
  // 28 «بس يبي يرجع داخل! يقول: صندوقي… فلوسي كلها فيه!» close: he turns back toward the ruin, pointing
  box(lt) { streetNight(lt); ruinHome(3.6, 8, 4.8, { col: '#5A4636' }); abuSaleh(1.8, 0, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [.5, 'point'], [2.2, 'clutch']]), expr: EXP(lt, [[0, 'worried'], [1.8, 'sad']]), talk: lt > .6 && lt < 3 ? 1 : 0, look: [1, .1], walk: true, walkPh: lt * 2 });
    streetFront(lt, -.5, { debris: 1 }); rainFx(lt, 1.1); tPill('صندوقي!', .3, .2, kin(lt, .8), { foot: '#E2463A' }); },
  // 29 «تمسكه: لا ترجع! الجدار اللي طاح سقفه، ممكن يلحقه الباقي.» you grab his arm; the leftover wall wobbles
  hold(lt) { streetNight(lt); rot(6, 0, Math.sin(lt * 7) * .02 * kin(lt, 1), () => ruinHome(3.6, 8, 4.8, { col: '#5A4636' })); abuSaleh(2.4, 0, lt, { f: 1, lean: .12, arms: 'point', expr: 'sad', look: [1, .1] });
    host(.4, 0, lt, { f: 1, arms: 'pull', lean: -.1, expr: 'angry', talk: lt > .3 && lt < 1.6 ? 1 : 0, look: [1, .2] }); streetFront(lt, -.5, { debris: 1 }); rainFx(lt, 1.1); tPill('لا ترجع!', .5, .2, kin(lt, .4), { foot: '#E2463A' }); },
  // 30 «واحد من الجيران يصيح: البحر! نروح للسفن!» another neighbour shouts and points to the sea
  sea(lt) { streetNight(lt); npc(1.6, 0, lt, { f: 1, robe: '#8A6A3A', arms: GEST(lt, [[0, 'stand'], [.3, 'point']]), expr: 'wide', talk: lt < 1.8 ? 1 : 0, look: [1, .2] }); hostCarry(-1.4, 0, lt, { f: 1, expr: 'think', look: [1, .1] });
    abuSaleh(-3.6, 0, lt, { f: 1, arms: 'stand', expr: 'sad' }); streetFront(lt, -.5, { debris: 1 }); rainFx(lt, 1.1); tPill('البحر! السفن!', .6, .2, kin(lt, .4)); },
  // 31 «قبل ثلاث سنين، في مطر 1931، ناس لجأوا للسفن خوف من طيحة بيوتهم.» grey day 1931: families climbing onto dhows by the shore
  y1931(lt) { seaSky(lt, 'grey'); seaBack(lt, {}); dhow(2, 0, lt, { s: .9 }); dhow(-12, 0, lt, { s: .7, ph: 1 }); for (let i = 0; i < 4; i++) npc(-4 + i * 1.4, 0, lt + i, { f: 1, h: 2.8, robe: ROBES[i], walk: true, walkPh: lt * 3 + i, arms: i % 2 ? 'carry' : 'stand', seed: i });
    seaFront(lt, {}); rainFx(lt, .7); tPill('مطر 1931', .3, .2, kin(lt, .3)); tPill('لجأوا للسفن', .7, .2, kin(lt, 1.8)); },
  // 32 «بس البحر بالليل، والريح، والمطر… خطر ثاني.» night sea: the dhow pitches in the wind, lightning
  seaDanger(lt) { seaSky(lt, 'night'); seaBack(lt, { night: 1 }); rot(0, 0, Math.sin(lt * 2.2) * .12, () => dhow(0, 0, lt, { s: 1 })); seaFront(lt, { night: 1, wav: 2.2 }); rainFx(lt, 1.5, { wind: .4 }); flash(lt, [1.2], .5); bolt(.3, lt, 1.2); tPill('خطر ثاني', .5, .2, kin(lt, 1.4), { foot: '#E2463A' }); },
  // 33 «أبوك مسافر في البصرة، وأنت اليوم رجّال البيت.» map: Kuwait ↔ Basra
  father(lt) { const P3 = kwMap(lt, { names: ['الكويت', 'البصرة'], k: 640, lat0: 29.9, lon0: 47.9 }); const a = P3([29.37, 47.98]), b = P3([30.5, 47.81]); mapArrow(b, a, kin(lt, .5, 1), '#B0302A'); mapDot(b, pulse(lt, 1.6, .1, .6) + .6, '#B0302A');
    tPill('أبوك في البصرة', .72, .22, kin(lt, .5)); tPill('وأنت رجّال البيت', .28, .22, kin(lt, 2.0)); },
  // 34 «وتقرر: المسجد. قريب، وجدرانه أقوى.» you turn and point to the lit mosque down the lane
  decide(lt) { rainSky(lt); layer(.7, () => { shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#3E3228', 0); mosque(7, .8, lt, { lit: true, lamp: true }); });
    hostCarry(-2, 0, lt, { f: 1, arms: GEST(lt, [[0, 'carry'], [.6, 'point']]), expr: EXP(lt, [[0, 'think'], [.6, 'proud']]), look: [1, .2] }); mother(-4.6, 0, lt, { f: 1, arms: 'stand', expr: 'worried' });
    streetFront(lt, -.4, { debris: 2 }); rainFx(lt, 1.1); tPill('المسجد', .64, .2, kin(lt, .7)); },
  // 35 «تمشون في الماي لين الركبة، وأختك على كتفك.» wading knee-deep toward the mosque, the current tugging
  wade(lt) { streetNight(lt); const x = KEY(lt, [[0, -4], [4, 3]], t => t); hostCarry(x, 0, lt, { f: 1, walk: true, walkPh: WP(x + 4) * .7, expr: 'angry', look: [1, 0] });
    mother(x - 2.4, 0, lt, { f: 1, walk: true, walkPh: WP(x + 4) * .7 + 1, arms: 'stand', expr: 'worried' }); streetFront(lt, 1.05, { debris: 5, flow: 2.5 }); rainFx(lt, 1.3); },
  // ===== CHAPTER 4 «وقت الفجر» =====
  // 36 «تدخلون المسجد… وتلقونه مليان.» pull back: the mosque hall packed with families; you arrive at the door
  ch4open(lt) { mosqueIn(lt); crowdSit(lt, -14, 14, 0); hostCarry(KEY(lt, [[0, 9], [2, 6.5]]), 0, lt, { f: -1, expr: 'wide', look: [-1, -.2] }); mother(KEY(lt, [[0, 11], [2, 8.6]]), 0, lt, { f: -1, arms: 'stand', expr: 'worried' }); timeCard('وقت الفجر', kin(lt, .1), { y: .22 }); },
  // 37 «عوايل كاملة، ثيابهم مبلولة، وعيالهم يرجفون من البرد.» pan along wet families, kids shivering, drips from sleeves
  families(lt) { mosqueIn(lt); crowdSit(lt, -8, 8, 1, true); for (let i = 0; i < 8; i++) drip(-7 + i * 2.1, 1.6, 0, lt, i * .3, 1.1); },
  // 38 «تعصر ثوبك، وتلف أختك بعباية أمك.» you wring your sleeve; mother wraps your sister
  wring(lt) { mosqueIn(lt, { lamps: [-4, 5] }); const r = host(-1.2, 0, lt, { f: 1, arms: 'clutch', expr: 'calm', look: [1, -.4], tilt: .06 }); stream(r.hf[0], r.hf[1] - .1, 0, lt, .06); rings(r.hf[0], 0, fr(lt * 2), .4, '170,200,230');
    wifeSit(2.2, lt, { f: -1, arms: 'carry', expr: 'worried' }); sister(1.2, -.2, lt, { f: 1, h: 1.7, arms: 'cross', expr: 'sad', tilt: shiver(lt) }); ell(1.25, .75, .62, .75, '#24202A', .03); ell(1.25, 1.45, .4, .2, '#24202A', 0); },
  // 39 «وشايب جالس جنبك يقول: لو ما كنا صاحين للسحور…» an old man beside you speaks
  oldMan(lt) { mosqueIn(lt, { lamps: [-3, 6] }); npcSit(2.2, lt, { f: -1, beard: '#E8E4DC', robe: '#6A5A4A', expr: 'sad', talk: lt < 2.6 ? .8 : 0, arms: GEST(lt, [[0, 'low'], [.8, 'talkL']]), look: [-1, 0] });
    hostSit(-.6, lt, { f: 1, expr: 'think', look: [1, 0], arms: 'low' }); },
  // 40 «شاعر من ذاك الزمن كتب: لو ما حنا بالسحور… ما بقي منا مرور.» poem card over the dim hall
  poem2(lt) { mosqueIn(lt); crowdSit(lt, -10, 10, 2); tintC('10,10,20', .45); timeCard('«لو ما حنا بالسحور…', kin(lt, 1.0), { y: .36, fs: 80, col: '#FFFFFF' }); timeCard('ما بقي منا مرور»', kin(lt, 2.2), { y: .5, fs: 80 }); },
  // 41 «يأذن الفجر، وتصلون، وأول يوم صيام يبدأ… وأنتم بلا بيت.» rows of men praying; pale dawn at the door
  fajr(lt) { mosqueIn(lt, { cold: false }); glow(12, 2, 8, 'rgba(180,200,240,A)', .35); for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) { const x = -8 + i * 2.6 + row * 1.3;
      if (row === 0 && i === 3) host(x, -.6, lt, { f: 1, arms: KEY(lt, [[0, 0], [1.4, 1]]) > .5 ? 'cross' : 'stand', expr: 'calm', look: [1, -.3] }); else npc(x, -.6 * row - .6, lt + i, { f: 1, h: 3.1, robe: ROBES[(i + row * 3) % 8], arms: KEY(lt, [[0, 0], [1.4, 1]]) > .5 ? 'cross' : 'stand', seed: i + row }); } },
  // 42 «أختك تسأل السؤال اللي في بال الكل: بيتنا راح؟» close on your sister asking
  sisterQ(lt) { mosqueIn(lt, { lamps: [-2, 5] }); hostSit(1.4, lt, { f: -1, expr: 'calm', look: [-1, -.3], arms: 'low' }); sister(-.8, 0, lt, { f: 1, arms: 'clutch', expr: 'sad', talk: lt > 1.0 && lt < 2.4 ? 1 : 0, look: [1, .4] });
    tPill('بيتنا راح؟', .4, .2, kin(lt, 1.2)); },
  // 43 «تقول لها: إن شاء الله نرجع له.» you smile and put a hand on her head
  answer(lt) { mosqueIn(lt, { lamps: [-2, 5] }); hostSit(1.2, lt, { f: -1, expr: 'happy', talk: lt < 1.6 ? .8 : 0, look: [-1, -.3], arms: GEST(lt, [[0, 'low'], [.4, 'point']]) }); sister(-.7, 0, lt, { f: 1, arms: 'cross', expr: EXP(lt, [[0, 'sad'], [1.2, 'calm']]), look: [1, .4] }); },
  // 44 «بس في داخلك… ما تدري.» close on your face as the smile fades
  inside(lt) { mosqueIn(lt, { lamps: [-3] }); hostSit(.2, lt, { f: 1, expr: EXP(lt, [[0, 'happy'], [.8, 'worried']]), look: [0, -.6], arms: 'low' }); tintC('10,10,30', .3 * kin(lt, .5, 1.5)); },
  // 45 «ومو بس المساجد. المدارس والمباني الحكومية فتحت أبوابها.» grey dawn: people with bundles enter a school building
  schools(lt) { rainSky(lt, { mode: 'dawn' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#6A5038', 0); govBuilding(2, lt); for (let i = 0; i < 5; i++) { const x = KEY(lt, [[0, -12 + i * 2], [4, -5 + i * 2]], t => t); npc(x, 0, lt + i, { f: 1, h: 3, robe: ROBES[i + 2], arms: 'carry', walk: true, walkPh: WP(x) + i, seed: i }); }
    rainFx(lt, .9); tPill('المدارس', .35, .2, kin(lt, .8)); tPill('المباني الحكومية', .68, .2, kin(lt, 1.6)); },
  // 46 «وناس كثير راحوا لبيوت أهلهم اللي بيوتهم صمدت.» an uncle opens his door and welcomes a soaked family
  relatives(lt) { rainSky(lt, { mode: 'dawn' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#6A5038', 0); mudHome(0, 8, 5, { door: true, dx: .3, open: kin(lt, .2, .6), win: true, lit: true });
    npc(2.4, 0, lt, { f: 1, robe: '#3E6FB0', beard: '#3A2E28', arms: GEST(lt, [[0, 'stand'], [.7, 'open']]), expr: 'happy', look: [1, 0] }); const x = KEY(lt, [[0, 9], [3, 5]]);
    npc(x, 0, lt, { f: -1, robe: '#5D8A4A', walk: lt < 3, walkPh: WP(x - 9), arms: 'stand', expr: 'sad' }); wife(x + 1.5, 0, lt, { f: -1, walk: lt < 3, walkPh: WP(x - 9) + 1 }); child(x + 2.6, 0, lt, 0, { f: -1, walk: lt < 3 }); rainFx(lt, .9); },
  // 47 «وعدد اللي تركوا بيوتهم في هالكارثة… تقريباً ثمانية عشر ألف إنسان.» card: rows of tiny figures fill the frame
  n18000(lt) { g.fillStyle = '#1E2232'; g.fillRect(0, 0, W, H); const n = Math.floor(clamp(lt / 2.2) * 180); for (let i = 0; i < n; i++) { const c = i % 20, rw = Math.floor(i / 20); npc(-14 + c * 1.45 + (rw % 2) * .7, -2 + rw * .95 - 2.5, lt + i, { h: 1.3, robe: ROBES[i % 8], tb: i % 3 !== 0, seed: i % 9, f: 1 }); }
    tPill('≈ 18,000', .5, .2, kin(lt, 1.6), { fs: 96 }); },
  // 48 «لكن المطر… ما كان ناوي يوقف.» from inside the mosque door: the rain still pouring
  notStop(lt) { rainSky(lt, { mode: 'dawn' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#4E3C2C', 0); rainFx(lt, 1.3); floodW(lt, -.3, { flow: 2, debris: 2 });
    rect(-40, -2, 32, 22, HD.gyps, 0); rect(8, -2, 32, 22, HD.gyps, 0); rect(-8, 6.4, 16, 14, HD.gyps, 0); host(-5.4, 0, lt, { f: 1, arms: 'hips', expr: 'worried', look: [1, .5] }); },
