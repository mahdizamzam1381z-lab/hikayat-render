
  // ===== CHAPTER 7 «بعد أسبوعين» =====
  // 80 «تجلس تكتب رسالة لأبوك في البصرة.» lamp-lit room, you write a letter on the floor
  ch7open(lt) { mudRoom(lt, { bed: false, niche: -4 }); const r = hostSit(.6, lt, { f: -1, expr: 'think', look: [-1, -.6], arms: 'count' }); letterP(-1.2, .25, .7, kin(lt, .3, 3), { a: 0 }); pen(r.hf[0] - .1, r.hf[1] - .4, -.6);
    darkness(-4, 3, 10, .5); timeCard('بعد أسبوعين', kin(lt, .1), { y: .22 }); },
  // 81 «وفيه فعلاً رسالة من هالأيام، كتبها ولد كويتي لأبوه في البصرة…» an old letter on parchment, lines writing themselves
  realLetter(lt) { g.fillStyle = '#2A2228'; g.fillRect(0, 0, W, H); letterP(0, 0, 3.2, kin(lt, .2, 3), { a: -.04 }); circ(2.6, -1.9, .35, '#8A2A2A', .03); tPill('رسالة حقيقية من 1934', .5, .22, kin(lt, .6)); },
  // 82 «ويطمّنه إن صدقات رمضان للفقراء… ما تأخرت ولا يوم.» at sunset, men hand out food plates at the mosque door
  charity(lt) { rainSky(lt, { mode: 'clear', sunY: .45 }); tintC('255,140,60', .15); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#9A7A54', 0); mosque(6, .7, lt, { lit: true });
    for (let i = 0; i < 2; i++) { const r = npc(-1 + i * 2.2, 0, lt + i, { f: -1, robe: ROBES[i + 5], arms: 'present', expr: 'happy', seed: i }); plate(r.hf[0] - .3, r.hf[1] - .1, .4); }
    for (let i = 0; i < 3; i++) npc(-4.6 - i * 1.9, 0, lt + i, { f: 1, h: 2.9, robe: ['#8A8070', '#6A6050', '#7A7060'][i], arms: i === 0 ? 'open' : 'stand', expr: 'calm', seed: i + 3 }); tPill('صدقات رمضان', .5, .2, kin(lt, .6)); },
  // 83 «وبعد الهدامة بأسبوعين بس، يصير شي محد كان يتوقعه.» calendar leaves flip to 23 Dec
  twoWeeks(lt) { g.fillStyle = '#1E2232'; g.fillRect(0, 0, W, H); const n = Math.min(4, Math.floor(lt / .5)); for (let i = 0; i < 4; i++) if (i <= n) dayCard(.2 + i * .2, .45, ['8', '13', '18', '23'][i], 1); tPill('ديسمبر 1934', .5, .18, kin(lt, .2)); },
  // 84 «في ثلاثة وعشرين ديسمبر، الشيخ أحمد الجابر يوقّع امتياز النفط مع شركة نفط الكويت.» a signing at a table; through the window a derrick rises
  oil(lt) { roomBg(lt, { rug: '#7A2E2A', niches: [] }); rect(3, 2.4, 5, 3.6, '#8CB8D8', .06); g.save(); g.beginPath(); g.rect(X(3), Y(6), 5 * cam.s, 3.6 * cam.s); g.clip(); rect(3, 2.4, 5, 1, '#D8B47C', 0); derrick(5.5, 3.2, .3, kin(lt, 1.8, 1.4)); g.restore();
    rect(-3.6, 0, 5, 1.3, '#7A5236', .04); const r = sheikh(-4.8, 0, lt, { f: 1, coat: '#2A2218', robe: '#E8E2D2', armC: '#E8E2D2', arms: 'count', expr: 'calm', look: [1, -.5] }); letterP(-1.2, 1.5, .8, 1); pen(r.hf[0] + .1, r.hf[1] - .2, -.5);
    official(1.8, 0, lt, { f: -1, arms: 'stand', expr: 'calm', look: [-1, -.2] }); tPill('23 ديسمبر 1934', .3, .2, kin(lt, .4)); tPill('امتياز النفط', .7, .2, kin(lt, 2.2)); },
  // 85 «بس النفط ما يطلع بيوم وليلة.» a lone derrick far in the desert, sun moving fast across the sky
  notFast(lt) { rainSky(lt, { mode: 'clear', sunX: .9 - fr(lt * .3) * .8, sun: true }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#D8B47C', 0); hill(-40, 40, 2.6, '#C8A06A'); derrick(4, 0, .55, 1); tPill('سنين…', .5, .2, kin(lt, .8)); },
  // 86 «وأنتم؟ ترجعون تبنون بيتكم… بنفس الطين.» you and the neighbours raise mud walls again
  rebuild(lt) { rainSky(lt, { mode: 'clear' }); dayLane(lt, { sky: false, houses: false }); const h = KEY(lt, [[0, 1.2], [3.6, 3.4]]); rect(-4, 0, 8, h, HD.mudL, .05); for (let j = 0; j < h / .55; j++) line([-4, j * .55], [4, j * .55], 'rgba(120,90,60,.35)', .03);
    const r = host(-5.6, 0, lt, { f: 1, arms: POSE.pump(lt), expr: 'proud', look: [1, .2] }); ell(r.hf[0] + .3, r.hf[1], .3, .18, '#8A6644', .02); abuSaleh(5.6, 0, lt, { f: -1, arms: 'carry', expr: 'happy' }); rect(4.6, 1.5, .8, .45, '#9A7450', .03); sister(-8, 0, lt, { f: 1, arms: 'clap', expr: 'joy' }); },
  // ===== CHAPTER 8 «بعد عشرين سنة» =====
  // 87 «بعد عشرين سنة، في 1954… يرجع المطر.» the town has new concrete houses beside old mud ones; rain again
  ch8open(lt) { rainSky(lt, { mode: 'day' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#6A5A4A', 0); for (let i = 0; i < 5; i++) (i % 2 ? blockHome : mudHome)(-16 + i * 6.6, 5.8, 3.8 + (i % 2) * .6, { wet: true, win: true, merz: 1, flow: .7, lt, door: i === 2 });
    floodW(lt, -.4, { flow: 1, debris: 2 }); rainFx(lt, KEY(lt, [[0, .2], [2, 1.1]])); timeCard('بعد عشرين سنة', kin(lt, .1), { y: .22 }); tPill('1954', .5, .3, kin(lt, 1.4), { fs: 72 }); },
  // 88 «هدامة ثانية، ومطرها أطول.» day cards keep stacking while it rains
  second(lt) { rainSky(lt, { mode: 'day' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#6A5A4A', 0); mudHome(-8, 7, 4, { wet: true, merz: 1, flow: 1, lt }); blockHome(2, 7, 4.4, { flow: 1, lt }); floodW(lt, -.2, { flow: 1, debris: 2 }); rainFx(lt, 1.2);
    for (let i = 0; i < 6; i++) dayCard(.14 + i * .145, .42, String(i + 1), kin(lt, .2 + i * .35)); tPill('هدامة ثانية', .5, .2, kin(lt, .2)); },
  // 89 «وأكثر من ألف بيت يطيح، حسب أوراق رجّال كويتي عاشها.» wide: rows of ruins; an old notebook page
  n1000(lt) { rainSky(lt, { mode: 'day' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#6A5A4A', 0); for (let i = 0; i < 7; i++) ruinHome(-20 + i * 6, 5, 3 + (i % 3) * .6, { col: '#7A5C40' }); floodW(lt, -.3, { flow: 1, debris: 4 }); rainFx(lt, 1);
    tPill('أكثر من 1,000 بيت', .5, .2, kin(lt, .6)); },
  // 90 «بس هالمرة، الكويت غير.» you (older now) look up from under a new metal gutter
  different(lt) { rainSky(lt, { mode: 'day' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#6A5A4A', 0); blockHome(-6, 7, 4.6, { flow: 1, lt, door: true }); host(4.6, 0, lt, { f: -1, arms: 'hips', beard: '#5A5A5A', expr: EXP(lt, [[0, 'think'], [1.2, 'proud']]), look: [-1, .5] }); rainFx(lt, .9); tPill('هالمرة… غير', .6, .2, kin(lt, .8)); },
  // 91 «الحكومة توزع خيام، وأغطية للسقوف، وتفتح المدارس.» tent camp, tarpaulins over roofs, a school open
  tents(lt) { rainSky(lt, { mode: 'day' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#7A6A54', 0); govBuilding(-14, lt); for (let i = 0; i < 4; i++) tentB(-2 + i * 4.2, 0, 1.1, i % 2 ? '#E8DCC0' : '#D8C8A8'); mudHome(15, 6, 4, { wet: true }); tarpRoof(15, 6, 4, lt);
    for (let i = 0; i < 3; i++) { const x = KEY(lt, [[0, 6 + i * 2], [4, 1 + i * 2]], t => t); official(x, 0, lt + i, { f: -1, walk: true, walkPh: WP(x) + i, arms: 'carry', seed: i }); } rainFx(lt, .6); tPill('خيام', .3, .2, kin(lt, .4)); tPill('أغطية', .5, .2, kin(lt, 1.2)); tPill('مدارس', .7, .2, kin(lt, 2.0)); },
  // 92 «ولجنة تقدّر الأضرار، وتعوّض الناس، أو تبني لهم بيوتهم.» an engineer with plans hands you a paper; a new house rises behind
  compensate(lt) { rainSky(lt, { mode: 'clear' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#BFA47E', 0); blockHome(-2, 8, 4.6 * kin(lt, 0, 3) + .3, {}); const r = official(-4, 0, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [.8, 'present']]), expr: 'happy' });
    letterP(r.hf[0] + .5, r.hf[1], .45, 1); host(-1.6, 0, lt, { f: -1, beard: '#5A5A5A', arms: GEST(lt, [[0, 'stand'], [1.2, 'present']]), expr: EXP(lt, [[0, 'calm'], [1.4, 'joy']]) }); tPill('تعويض', .7, .2, kin(lt, 1)); },
  // 93 «وشوي شوي، الطين يروح… ويجي الإسمنت.» the mud house morphs into a concrete one
  cement(lt) { rainSky(lt, { mode: 'clear' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#BFA47E', 0); const q = kin(lt, .6, 2); g.save(); g.globalAlpha = 1 - q; mudHome(-5, 10, 4.6, { door: true, win: true, merz: 1 }); g.globalAlpha = q; blockHome(-5, 10, 4.6, { door: true }); g.restore();
    tPill('طين', .3, .2, kin(lt, .2)); tPill('إسمنت', .7, .2, kin(lt, 1.8)); },
  // 94 «وصار الأطفال يغنون تحت المطر: طق يا مطر طق… بيتنا جديد، ومرزامنا حديد.» kids dance under the metal gutter's stream
  song(lt) { rainSky(lt, { mode: 'day' }); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#8A7A64', 0); blockHome(-9, 8, 4.8, { flow: 1.2, lt, door: true });
    for (let i = 0; i < 4; i++) child(1 + i * 1.8, 0, lt, i, { f: i % 2 ? 1 : -1, arms: POSE.wave(lt + i), expr: 'joy', talk: .9, hop: Math.abs(Math.sin(lt * 5 + i)) * .3 }); rainFx(lt, .6); timeCard('«طق يا مطر طق…', kin(lt, .6), { y: .17, fs: 70, col: '#FFFFFF' }); timeCard('بيتنا جديد، ومرزامنا حديد»', kin(lt, 2.2), { y: .29, fs: 70 }); },
  // 95 «والكويتيين صاروا يأرخون فيها أعمارهم: فلان مولود سنة الهدامة.» an old man tells a boy his birth year
  bornYear(lt) { roomBg(lt, { rug: '#7A2E2A' }); npcSit(-1.4, lt, { f: 1, beard: '#E8E4DC', robe: '#6A5A4A', expr: 'happy', talk: lt < 2.4 ? .8 : 0, arms: GEST(lt, [[0, 'low'], [.6, 'talkL']]), look: [1, -.2] }); child(1.8, 0, lt, 0, { f: -1, arms: 'cross', expr: 'joy', look: [-1, .2] });
    tPill('مولود سنة الهدامة', .5, .2, kin(lt, 1)); },
  // 96 «والنجاة في تلك الليلة؟ ما كانت بالحظ بس.» back to the stormy night lane
  notLuck(lt) { streetNight(lt); streetFront(lt, -.3, { debris: 2 }); rainFx(lt, 1.2); flash(lt, [.9], .35); tintC('20,10,10', .2); tPill('مو بالحظ بس', .5, .2, kin(lt, .8)); },
  // 97 «كانت قرار: تطلع من الغرفة قبل ما يطيح السقف… وما ترجع عشان صندوق.» callback: you run out with your sister as the ceiling sags
  decision(lt) { mudRoom(lt, { sag: KEY(lt, [[0, .3], [2.4, .9]]), sx: 1.5, crack: 1, streams: [1.6], puddle: 1.2, px: 2 }); const x = KEY(lt, [[0, 1], [2, -3.6]]); hostCarry(x, 0, lt, { f: -1, walk: lt < 2, walkPh: WP(x - 1), expr: 'angry' });
    if (lt > 2.2) chunks(1.5, 5.6, lt, 2.2, 6); tPill('قرار', .5, .2, kin(lt, .4)); darkness(-5.5, 3, 13, .4); },
  // 98 «وكانت جيران: يفتحون لك بيوتهم، وفلوس تنجمع من كل بيت.» doors open, a hand drops coins into the chest
  neighbors(lt) { rainSky(lt, { mode: 'clear' }); dayLane(lt, { sky: false, houses: false }); mudHome(-11, 6.5, 4.4, { door: true, dx: .5, open: kin(lt, .2, .5), win: true }); npc(-6.6, 0, lt, { f: 1, robe: ROBES[4], arms: 'open', expr: 'happy' });
    chest(3, 0, 1, 1); for (let i = 0; i < 3; i++) { const r = npc(.6 + i * 2.3 + (i > 0 ? 3 : 0), 0, lt + i, { f: i === 0 ? 1 : -1, robe: ROBES[i + 1], arms: 'present', expr: 'calm', seed: i }); } for (let j = 0; j < 4; j++) { const q = fr(lt * .9 + j * .25); coin(2.8 + j * .15, 2.4 - q * 1.2, 1, lt * 8 + j); } tPill('جيران', .5, .2, kin(lt, .4)); },
  // 99 «وكل ما تسمع المطر على السقف… ترجع لتلك الليلة.» years later: you sit under a concrete roof, eyes close at the sound of rain
  listen(lt) { mudRoom(lt, { bed: false, ceil: 6.2 }); g.fillStyle = 'rgba(190,190,185,.35)'; g.fillRect(0, 0, W, H); hostSit(0, lt, { f: 1, beard: '#7A7A7A', expr: EXP(lt, [[0, 'calm'], [1.2, 'sleep']]), look: [.3, .8], arms: 'low' });
    const r = mulberry(3); for (let j = 0; j < 8; j++) tPill('طق', .15 + r() * .7, .24 + r() * .2, sinp(lt, .3 + j * .35, 1 + j * .35) > .1 ? 1 : 0, { fs: 40 }); },
  // 100 «أول ليلة من رمضان… الساعة ثلاث الفجر.» loop: back to the opening frame (last frame == hook frame 0)
  loop(lt) { SC.hook(lt); timeCard('الساعة 3:00 الفجر', clamp(-lt / .45), { y: .2 }); },
};
