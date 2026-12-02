
  // ===== CHAPTER 3 «الساعة 6 الصبح» =====
  // 20 «الساعة ست الصبح، أول يوم من سنة 1938» dawn over the camp, the rig silent
  ch3open(lt) { daySite(lt, { mode: 'dawn', spin: 0, drill: .2, rate: .2 }); sunRays(lt, .8); timeCard('الساعة 6:00 الصبح', kin(lt, .2), { y: .2 }); timeCard('1 يناير 1938', kin(lt, 1.2), { y: .33, fs: 64, col: '#FFFFFF' }); },
  // 21 «المخيم ساكت، والكل يطالع البرج» workers from behind (foreground), looking at the rig
  silentCamp(lt) { daySite(lt, { mode: 'dawn', spin: 0, drill: .2, rate: .2 }); for (let i = 0; i < 5; i++) crew(-9 + i * 2.2, 0, lt + i, i, { f: 1, arms: 'low', expr: 'sad', look: [1, .6], h: 3 });
    fgAt(.82, .56, 160, () => abuNasser(0, 0, lt, { f: -1, arms: 'cross', expr: 'sad', look: [-1, .6] }), lt); fgAt(.62, .6, 150, () => host(0, 0, lt, { f: -1, arms: 'low', expr: 'sad', look: [-1, .7] }), lt); },
  // 22 «أنت جاي من نجد قبل كم شهر، تدوّر رزق» flashback: you walk across red dunes with a bundle
  fromNajd(lt) { desert(lt, { mode: 'dusk' }); camelLine(lt, 12 + lt * .4, 3, { s: .55, y: 2.2, f: 1 }); const dx = lt * 1.1; const r = host(-4 + dx, 0, lt, { f: 1, walk: true, walkPh: WP(dx), arms: [[2.6, 1.6], [-.1, .2]], expr: 'calm', look: [1, .1] });
    sack(r.hf[0] + .1, r.hf[1] + .1, .7, .8); tintC('255,180,120', .08); tPill('من نجد', .5, .2, kin(lt, .5)); },
  // 23 «وهنا أول مرة في حياتك تشتغل بوردية وساعة» shift clock: a big dial ticking, you look at it puzzled
  shiftWork(lt) { daySite(lt, { spin: 1 }); clockDial(.72, .32, 120, 6 + lt * .8, kin(lt, .2)); host(-2.5, 0, lt, { f: 1, arms: GEST(lt, [[0, 'low'], [.8, 'scratch']]), expr: 'think', look: [1, .9] });
    driller(1.5, 0, lt, { f: -1, arms: GEST(lt, [[0, 'low'], [.5, 'point']]), expr: 'happy', talk: .6 }); tPill('وردية', .25, .2, kin(lt, 1)); },
  // 24 «ومعك أكثر من ألف سعودي… 1,076» pull back revealing rows of workers + number
  n1076(lt) { daySite(lt, { spin: 1 }); for (let row = 0; row < 3; row++) layer(1 - row * .15, () => { for (let i = 0; i < 12; i++) crew(-14 + i * 2.5 + row * 1.2, -row * .2, lt + i + row, i + row, { f: 1, arms: i % 3 ? 'low' : 'cross', expr: i % 2 ? 'calm' : 'happy', h: 3 }); });
    host(0, -.6, lt, { f: 1, arms: 'hips', expr: 'proud' }); bigNum(String(Math.round(1076 * clamp(lt / 1.6))), kin(lt, .2), { y: .25, fs: 140 }); tPill('سعودي', .5, .4, kin(lt, 1.4), { fs: 56 }); },
  // 25 «بس المشكلة… الآبار ما طلعت شي» you frown at a line of earlier derricks
  problem(lt) { desert(lt, { mode: 'day' }); for (let i = 0; i < 6; i++) layer(.6, () => derrick(-14 + i * 5.2, 0, .45, 1)); host(4, 0, lt, { f: -1, arms: GEST(lt, [[0, 'low'], [1, 'shrug']]), expr: 'worried', look: [-1, .3] }); tPill('ما طلعت شي', .3, .2, kin(lt, 1)); },
  // 26–29 the wells board
  w1(lt) { wellsBoard(lt, { focus: 0, marks: { 0: 'x' }, at: .5 }); tPill('فشل', .5, .2, kin(lt, .7), { foot: '#E2463A' }); },
  w2(lt) { wellsBoard(lt, { focus: 1, marks: { 0: 'x', 1: 'water' }, at: .3 }); tPill('ماي × 8 أو 9', .5, .2, kin(lt, .8), { fs: 60 }); },
  w4(lt) { wellsBoard(lt, { focus: 3, marks: { 0: 'x', 1: 'water', 2: 'x', 3: 'dry' }, at: .4 }); tPill('ناشف', .5, .2, kin(lt, .7), { foot: '#E2463A' }); },
  w56(lt) { wellsBoard(lt, { focus: 4, also: [5], marks: { 0: 'x', 1: 'water', 2: 'x', 3: 'dry', 4: 'x', 5: 'x' }, at: .4 }); },
  // 30 «والبئر رقم سبعة؟ آخر أمل… أكثر من سنة» rig 7 alone at sunrise, rays, you look up
  w7hope(lt) { daySite(lt, { mode: 'dawn', spin: .3, camp: false }); sunRays(lt, 1); host(4, 0, lt, { f: -1, arms: 'low', expr: 'think', look: [-1, 1] }); tPill('آخر أمل', .3, .2, kin(lt, .8)); dayCard(.78, .3, '+ سنة', kin(lt, 2.2)); },
  // 31 «واليوم، الكل يسأل سؤال واحد: الشركة بتصبر علينا؟» breakfast talk: you, Abu Nasser, Salem
  question(lt) { daySite(lt, { spin: 0, rate: .2 }); potE(0, 0, 1.2, 1, 1, lt); abuNasser(-3, 0, lt, { f: 1, arms: 'think', expr: 'think' }); salem(3, 0, lt, { f: -1, arms: 'shrugB', expr: 'worried', talk: .7 });
    fgAt(.5, .62, 150, () => host(0, 0, lt, { f: 1, arms: 'low', expr: 'worried', look: [1, .2] }), lt); tPill('بتصبر علينا؟', .5, .2, kin(lt, 1.2)); },

  // ===== CHAPTER 4 «بعد أسبوع» =====
  // 32 «مر أسبوع» day rig at work
  ch4open(lt) { const r = daySite(lt, { spin: 1.4, pit: .6 }); driller(-2.4, r.fh, lt, { f: 1, arms: 'pull', expr: 'angry' }); crew(2.4, r.fh, lt, 2, { f: -1, arms: 'push', expr: 'angry' }); timeCard('بعد أسبوع', kin(lt, .2), { y: .2 }); },
  // 33 «ترجعون تحفرون… ما تعطيكم يوم مريح» you heave a pipe, sweating
  noRest(lt) { const r = daySite(lt, { spin: 1.2 }); const k = Math.sin(lt * 3); const h = host(3, r.fh, lt, { f: -1, arms: [[1.2, .9 + k * .2], [1.0, 1.0 + k * .2]], expr: 'angry', lean: .08 }); rect(h.hf[0] - 2.6, h.hf[1] - .12, 3.2, .24, '#5A5A64', .02); sweatDrop(h.hc, lt, 1.2); },
  // 34 «مرة الأنبوب يعلق تحت الأرض» bore section: pipe stuck, flashing red
  stuck(lt) { const by = boreCut(lt, { depth: 1250, stuck: 1 }); wlabel('علق!', 2.8, by + 2, kin(lt, .5), { foot: '#E2463A' }); for (let i = 0; i < 3; i++) arcs(0, by + 1.5 + i * 2, fr(lt * 2 + i / 3), 1, 1, '255,90,70'); },
  // 35 «ومرة السلسلة اللي تدوّر الحفارة تنقطع» drive chain snaps with sparks; crew flinch
  chain(lt) { daySite(lt, { spin: lt < 1.2 ? 1.5 : 0, camp: false }); const cx = 3, snap = lt > 1.2; rect(cx - 2, .3, 4, 1.4, '#4A4A52', .04); circ(cx - 1.4, 1, .55, '#2A2A30', .04); circ(cx + 1.4, 1, .55, '#2A2A30', .04);
    for (let i = 0; i < 12; i++) { const q = i / 12; const x = cx - 1.4 + 2.8 * q, y = 1.55 + (snap ? -q * q * 1.2 * kin(lt, 1.2, .3) : 0); if (snap && i === 6) continue; ell(x, y, .14, .08, '#9A9AA4', .02); }
    sparks(cx, 1.6, kin(lt, 1.2, .5), 1.2, 18); crew(-.5, 0, lt, 1, { f: 1, arms: GEST(lt, [[0, 'pull'], [1.25, 'shield']]), expr: EXP(lt, [[0, 'angry'], [1.25, 'wide']]), hop: sinp(lt, 1.2, 1.5) * .15 });
    tintC('255,255,255', .3 * pulse(lt, 1.2)); },
  // 36 «ومرة راس الحفر يطيح في البئر، وتقعدون تصيدونه من تحت» the bit falls; a fishing hook goes down after it
  bitLost(lt) { const by = boreCut(lt, { depth: 1300, lost: kin(lt, .2, .8), noPipe: true }); const hy = KEY(lt, [[1.2, 0], [3, by - 1.4]]); if (lt > 1.2) { line([0, .5], [0, hy], '#C8A070', .06); g.save(); g.strokeStyle = '#C0C4CC'; g.lineWidth = .1 * cam.s; g.beginPath(); g.arc(X(.15), Y(hy), .22 * cam.s, 0, 3.4); g.stroke(); g.restore(); }
    wlabel('نصيده!', 2.8, by + 2.5, kin(lt, 1.6)); },
  // 37 «وأبو ناصر يضحك: هذي مو بئر… هذي ناقة عنيدة» Abu Nasser laughs; a stubborn camel turns its head away
  stubborn(lt) { daySite(lt, { spin: 1, camp: false }); camel(-6, 0, lt, { s: 1.1, f: 1, kneel: 1 }); abuNasser(3, 0, lt, { f: -1, arms: GEST(lt, [[0, 'low'], [.6, 'point']]), expr: 'joy', talk: .9, look: [-1, .2], hop: Math.abs(Math.sin(lt * 7)) * .03 });
    host(6.4, 0, lt, { f: -1, arms: 'hips', expr: 'happy' }); tPill('ناقة عنيدة', .3, .22, kin(lt, 1.4)); },
  // 38 «لكن انتبه: هذي مو مثل بئر الماي اللي تعرفه في ديرتك» split: village well (shallow) vs the borehole
  notWater(lt) { boreCut(lt, { depth: 1382 * clamp(lt / 2), dk: .5 }); wellTop(-7, lt, {}); rect(-7.6, -1.6, 1.2, 1.6, '#3A6A8A', .03); wlabel('بئر ماي', -7, 3.4, kin(lt, .4), { fs: 52 }); wlabel('بئر نفط', 0, 3.4, kin(lt, 1.2), { fs: 52 }); },
  // 39 «عمقها… أطول من أربع أبراج إيفل فوق بعض!» four Eiffel towers stacked down the hole
  eiffel(lt) { const by = boreCut(lt, { depth: 1382, dk: .62 }); const eh = 312 / 100 * .62; for (let i = 0; i < 4; i++) { const k = kin(lt, .3 + i * .4, .3); if (k > 0) eiffel(2.4, -eh * (i + 1), eh * back(k), 'rgba(250,240,220,.85)'); }
    wlabel('×4', 5.2, by / 2, kin(lt, 2.0), { fs: 70 }); wlabel('+1,300 م', -3.5, by + 1, kin(lt, 2.4)); },
  // 40 «وجدران البئر أحياناً تطيح على الحفارة» walls cave in on the pipe
  cave(lt) { const by = boreCut(lt, { depth: 1340, cave: kin(lt, .4, 1.2) }); puff(0, by * .6, kin(lt, .6, 1.4), 1.4, '120,100,80'); wlabel('تطيح!', 2.8, by * .6, kin(lt, .8), { foot: '#E2463A' }); },
  // 41 «وفي أكتوبر اللي فات، طلع مع الطين شوي نفط» the driller holds up a bucket of mud with an oil sheen
  october(lt) { daySite(lt, { spin: .5, pit: .7, pitX: 6 }); const d = driller(2.5, 0, lt, { f: 1, arms: GEST(lt, [[0, 'low'], [.6, 'up']]), expr: 'wide' }); bucket(d.hf[0], d.hf[1] - .5); ell(d.hf[0], d.hf[1] + .1, .3, .07, 'rgba(14,12,10,.9)', 0);
    host(-1, 0, lt, { f: 1, arms: 'cheeks', expr: 'wide', look: [1, .8] }); dayCard(.78, .28, 'أكتوبر 1937', kin(lt, .3)); tPill('نفط؟!', .3, .22, kin(lt, 1.2)); },
  // 42 «ست لترات… ما تعبي حتى سطل» close: a bucket with a thin black film; you shrug
  sixLitres(lt) { daySite(lt, { spin: .5, camp: false }); const h = host(1.6, 0, lt, { f: -1, arms: GEST(lt, [[0, 'present'], [1.2, 'shrugB']]), expr: 'sly', talk: .5 }); bigBucket(-1.4, 0, 1.3); ell(-1.4, 1.82, .9, .16, 'rgba(14,12,10,.95)', 0);
    wlabel('≈ 6 لتر', -1.4, 3.4, kin(lt, .4), { fs: 64 }); },
  // 43 «وسالم ما عاد يصبر» Salem stuffs his things into a sack; you reach out
  salemQuit(lt) { tentIn(lt, {}); const s = salem(1, 0, lt, { f: -1, arms: [[1.3 + Math.sin(lt * 5) * .3, -.2], [1.1, -.1]], expr: 'angry', lean: .15 }); sack(-.6, 0, 1.1, .6 + lt * .1);
    host(-4, 0, lt, { f: 1, arms: GEST(lt, [[0, 'low'], [.8, 'present']]), expr: 'worried', talk: .5 }); },
  // 44 «يقول لك: أنا راجع للديرة» Salem walks off toward the horizon with his bundle, glances back
  quitLine(lt) { desert(lt, { mode: 'day' }); layer(.5, () => rig(-10, lt, { spin: 1 })); const dx = lt * 1.3; const r = salem(1 + dx, 0, lt, { f: 1, walk: true, walkPh: WP(dx), arms: [[2.6, 1.6], [-.1, .2]], expr: 'angry', look: [-1, 0] }); sack(r.hf[0] + .1, r.hf[1] + .1, .7, .8);
    fgAt(.18, .58, 160, () => host(0, 0, lt, { f: 1, arms: 'low', expr: 'sad', look: [1, 0] }), lt); tPill('راجع للديرة', .62, .22, kin(lt, .8)); },
