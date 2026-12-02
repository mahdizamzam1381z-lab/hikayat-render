
  // ===== CHAPTER 7 «بعد 3 أيام» =====
  // 71 «مرت ثلاث أيام» day: the flow line roaring into the pit
  ch7open(lt) { desert(lt, { mode: 'day' }); jabal(lt, {}); layer(.6, () => rig(-10, lt, { spin: 0 })); const p = wellhead(-4, lt, { s: 1.4, turn: 2 }); oilJet(p, 1, lt, KEY(lt, [[0, 1], [3, 1.7]]), 0, { v: 4 }); pit(5.5, 3.2, .9, OW.oil, lt); host(-7.6, 0, lt, { f: 1, arms: 'hips', expr: 'joy', hop: Math.abs(Math.sin(lt * 5)) * .1 }); tPill('تزيد!', .62, .3, kin(lt, 1.6)); timeCard('بعد 3 أيام', kin(lt, .2), { y: .2 }); },
  // 72 «والبئر بدل ما تتعب… تزيد!» the jet grows stronger; you step back laughing
  grows(lt) { desert(lt, { mode: 'day' }); const p = wellhead(-5, lt, { s: 1.4, turn: 2 }); oilJet(p, 1, lt, KEY(lt, [[0, 1], [2, 1.6]]), 0, { v: 4 }); host(-8.4, 0, lt, { f: 1, arms: 'hips', expr: 'joy', hop: Math.abs(Math.sin(lt * 5)) * .1 }); tPill('تزيد!', .62, .22, kin(lt, .8)); },
  // 73 «3,690 برميل في اليوم… أكثر من الضعف» 1,585 struck through → 3,690
  n3690(lt) { desert(lt, { mode: 'day' }); barrelRows(-6, 0, 15, 1, .9); barrelRows(5.5, 0, 30, kin(lt, .8, 1.2), .9); tPill('1,585', .3, .25, kin(lt, .1), { strike: lt > .6, fs: 80 });
    bigNum('3,690', kin(lt, .9), { x: .68, y: .24, fs: 140 }); tPill('× 2', .5, .42, kin(lt, 1.6), { fs: 70 }); },
  // 74 «وهنا مشكلة… وين تحطون كل هالنفط؟» the pit is full and spilling; you scratch your head
  storage(lt) { desert(lt, { mode: 'day' }); const p = wellhead(-7, lt, { s: 1.3, turn: 2 }); oilJet(p, 1, lt, 1.2, 0, { v: 3.5 }); pit(1, 3.4, 1.2, OW.oil, lt); ell(1, -.1, 4.4 + lt * .3, .55, 'rgba(14,12,10,.8)', 0);
    host(6, 0, lt, { f: -1, arms: 'scratch', expr: 'worried', look: [-1, -.4] }); tPill('وين نحطه؟', .5, .2, kin(lt, .8)); },
  // 75 «ما فيه خزانات تكفي» one small tank overflowing
  noTanks(lt) { desert(lt, { mode: 'day' }); rect(-1.6, 0, 3.2, 3, '#9AA0A8', .05); ell(0, 3, 1.6, .25, '#7A8088', .04); for (let j = 0; j < 4; j++) stream(-1.5 + j * 1, 3, .05, lt, .12, 'rgba(14,12,10,.9)'); ell(0, 0, 3.6, .4, 'rgba(14,12,10,.85)', 0);
    crew(4.4, 0, lt, 2, { f: -1, arms: 'shrugB', expr: 'worried', talk: .5 }); markPill(false, .3, .3, kin(lt, .8)); },
  // 76 «وواحد يقترح: نحرقه!» a worker raises a torch toward the pit; red alarm
  burnIt(lt) { desert(lt, { mode: 'day' }); pit(-3, 3.2, 1, OW.oil, lt); const w = crew(2.4, 0, lt, 0, { f: -1, arms: [[2.4, .4], [-.1, .2]], expr: 'sly', talk: .7 }); torch(w.hf[0] - .1, w.hf[1] - .4, lt, 1.2);
    abuNasser(6, 0, lt, { f: -1, arms: GEST(lt, [[0, 'low'], [.9, 'shake']]), expr: 'angry', talk: .8 }); tintC('200,30,20', .14 * sinp(lt, .5, 2.8)); tPill('نحرقه؟', .3, .22, kin(lt, .4), { foot: '#E2463A' }); },
  // 77 «لكن الحفارين يسوون فكرة أذكى: يرجّعون النفط في البئر رقم واحد» section: pipe from well 7 back down into old well 1
  smarter(lt) { g.fillStyle = '#1A1612'; g.fillRect(0, 0, W, H); sky(lt, 'day'); shape([[-60, 0], [60, 0], [60, -80], [-60, -80]], '#9A7656', 0); for (let i = 1; i < 5; i++) rect(-60, -i * 1.6, 120, .08, 'rgba(0,0,0,.18)', 0);
    for (const [x, lab, oil] of [[-5, '7', 0], [5, '1', kin(lt, 1.2, 1.8)]]) { rect(x - .3, -8, .6, 8, '#1E1A16', .03); derrick(x, 0, .4, 1); wlabel(lab, x, 5, 1, { fs: 54 }); if (oil > 0) rect(x - .3, -8, .6, 8 * oil, 'rgba(14,12,10,.95)', 0); }
    rect(-5.3, -8, .6, 8, 'rgba(14,12,10,.95)', 0); pipeline(-4.6, 4.6, .3, '#5A5A64'); const q = fr(lt * .8); circ(-4.6 + 9.2 * q, .48, .14, '#0E0C0A', .02); wlabel('نخزنه تحت الأرض', 0, -3.8, kin(lt, 1.6), { fs: 54 }); },
  // 78 «وفي أمريكا، يوصلهم الخبر ببرقية… وردهم كلمة وحدة بس: مبروك» the telegram types CONGRATULATIONS → «مبروك»
  cable(lt) { roomBg(lt, { wall: '#3A3A4A' }); telegram(lt, kin(lt, .2, 1.6), { ar: kin(lt, 2.0, .5) }); },
  // 79 «وأبو ناصر يطالعك ويقول: شفت؟ الناقة العنيدة طلعت كريمة» Abu Nasser pats your shoulder; the camel kneels content
  kareema(lt) { daySite(lt, { spin: 0 }); camel(-7, 0, lt, { s: 1.1, f: 1, kneel: 1 }); abuNasser(.6, 0, lt, { f: 1, arms: GEST(lt, [[0, 'low'], [.6, [[2.0, .9], [-.1, .2]]]]), expr: 'joy', talk: .8, look: [1, 0] });
    host(3.4, 0, lt, { f: -1, arms: 'hips', expr: 'joy' }); tPill('كريمة', .3, .22, kin(lt, 1.4)); },

  // ===== CHAPTER 8 «بعد سنة» =====
  // 80 «مرت سنة… أول مايو 1939» desert morning, tents rising
  ch8open(lt) { desert(lt, { mode: 'day' }); jabal(lt, {}); for (let i = 0; i < 9; i++) { const k = kin(lt, .3 + i * .15, .3); if (k > 0) tentB(-16 + i * 4, 0, 1.2 * back(k), '#FFFFFF'); } timeCard('بعد سنة', kin(lt, .2), { y: .2 }); timeCard('1 مايو 1939', kin(lt, 1.2), { y: .33, fs: 64, col: '#FFFFFF' }); },
  // 81 «صارت مدينة… 350 خيمة بيضاء!» rows of white tents in parallax, crowd
  tents(lt) { desert(lt, { mode: 'day' }); for (let row = 3; row >= 0; row--) layer(.4 + row * .18, () => { for (let i = 0; i < 16; i++) tentB(-30 + i * 4 + (row % 2) * 2, 0, 1.1, '#FFFFFF'); });
    for (let i = 0; i < 5; i++) npc(-6 + i * 3, 0, lt + i, { f: i % 2 ? 1 : -1, robe: '#F4F1E8', armC: '#F4F1E8', beard: '#2A2220', arms: 'low', expr: 'happy', seed: i }); bigNum(String(Math.round(350 * clamp(lt / 1.5))), kin(lt, .3), { y: .24, fs: 140 }); tPill('خيمة', .5, .38, kin(lt, 1.2)); },
  // 82 «لأن الملك عبدالعزيز جاء من الرياض، بقافلة فيها 500 سيارة» a long line of old cars over the dunes, dust
  kingCars(lt) { desert(lt, { mode: 'day', scroll: lt * 3 }); for (let i = 0; i < 7; i++) { const x = 10 - i * 5.2 + lt * 2.4; oldCar(x, 0, lt + i, { s: 1, f: 1, drive: true, col: ['#2E3A4A', '#3A2E2A', '#2A3A2E'][i % 3] }); puff(x - 2.4, .3, fr(lt * 1.2 + i * .3), 1.4, '210,180,130'); }
    tPill('500 سيارة', .5, .2, kin(lt, .6)); },
  // 83 «وفي رأس تنورة، أنبوب طوله 69 كيلو، وسفينة تنتظر» the pipeline runs to the pier; the tanker waits
  rasTanura(lt) { seaSky(lt, 'day'); seaBack(lt, {}); tanker(8, 0, lt, { s: .9 }); rect(-40, -.2, 38, .2, '#D9B880', 0); shape([[-40, -60], [-40, 0], [-2, 0], [-2, -60]], DS.sand, 0); rect(-2, .5, 8, .3, PL.wood, .03);
    for (let x = -1.5; x < 6; x += 1.5) line([x, .5], [x, -1], PL.woodD, .1); pipeline(-30, 5, .9); const q = fr(lt * .6); circ(-30 + 35 * q, 1.08, .16, '#0E0C0A', .02); seaFront(lt, {}); tPill('69 كم', .3, .2, kin(lt, .5)); },
  // 84 «والملك بيده يدير الصمام… وأول شحنة نفط سعودي تطلع للعالم» hands (no face) turn the big wheel; flow arrow to the tanker
  valveKing(lt) { g.fillStyle = '#C9B08A'; g.fillRect(0, 0, W, H); seaSky(lt, 'day'); seaBack(lt, { hz: -2 }); layer(.5, () => tanker(14, -2, lt, { s: .8 })); rect(-40, -60, 80, 58, '#B8BCC4', 0);
    rect(-1, -10, 2, 10, '#9A9EA6', .05); handsOnWheel(0, 1, 2.2, lt * .9, lt); for (let i = 0; i < 4; i++) { const q = fr(lt * .7 + i / 4); shape([[4 + q * 8, -.8], [4.6 + q * 8, -.5], [4 + q * 8, -.2]], `rgba(242,201,74,${1 - q})`, 0); }
    tPill('أول شحنة', .72, .22, kin(lt, 1.2)); },
  // 85 «وأنت واقف بين الناس، تتذكر ليلة الانفجار… والطين على ثوبك» you in the crowd at the pier; a flash of the blowout night
  remember(lt) { const fl2 = sinp(lt, 1.2, 2.4); seaSky(lt, 'day'); seaBack(lt, {}); tanker(10, 0, lt, { s: .7 }); rect(-40, -60, 80, 60, DS.sand, 0); for (let i = 0; i < 5; i++) npc(-9 + i * 2.2, 0, lt + i, { f: 1, robe: '#F4F1E8', armC: '#F4F1E8', beard: '#2A2220', arms: i % 2 ? 'clap' : 'up', expr: 'joy', seed: i, h: 3 });
    if (fl2 > 0) { g.save(); g.globalAlpha = fl2 * .85; g.fillStyle = '#0A0C18'; g.fillRect(0, 0, W, H); g.restore(); g.save(); g.globalAlpha = fl2; rig(-8, lt, { lights: true, blow: 1, spin: 0, s: .7 }); g.restore(); }
    fgAt(.75, .55, 165, () => { const r = host(0, 0, lt, { f: -1, arms: 'low', expr: EXP(lt, [[0, 'happy'], [1.2, 'think'], [2.5, 'proud']]), look: [-1, .2] }); mudSplat(r, 1.65 * 1.9, fl2); }, lt); },
  // 86 «والبئر رقم سبعة؟ ما وقفت سنة ولا سنتين» the wellhead through the years; calendar leaves flip
  notStop(lt) { desert(lt, { mode: 'day' }); jabal(lt, {}); wellhead(-2, lt, { s: 1.6 }); pipeline(3.6, 20, 1.6); const yrs = [1940, 1950, 1960, 1970, 1982]; const i = Math.min(4, Math.floor(lt / .7)); dayCard(.74, .3, String(yrs[i]), 1); },
  // 87 «اشتغلت 45 سنة، وطلّعت أكثر من 32 مليون برميل» big counters
  years45(lt) { desert(lt, { mode: 'day' }); barrelRows(0, 0, 70, kin(lt, 0, 2.4), 1); bigNum('45 سنة', kin(lt, .2), { y: .2, fs: 120 }); bigNum('+32,000,000', kin(lt, 1.2), { y: .36, fs: 110, col: '#FFFFFF' }); tPill('برميل', .5, .5, kin(lt, 1.8)); },
  // 88 «والحين اسمها: بئر الخير» the plaque at the wellhead
  khair(lt) { desert(lt, { mode: 'day' }); jabal(lt, {}); wellhead(-3, lt, { s: 1.6 }); fence(-7, 1, 0, 1.2); plaque(3.5, .3, 1, kin(lt, .5)); line([3.5, 0], [3.5, .3], '#3A3A3A', .1); host(7.5, 0, lt, { f: -1, arms: 'present', expr: 'proud' }); },
  // 89 «والنجاح ما كان بالحظ… كان بناس ما وقفوا عند البئر رقم ستة» you walk past six grey derricks to the seventh, golden
  lesson(lt) { desert(lt, { mode: 'dusk' }); for (let i = 0; i < 6; i++) { g.save(); g.globalAlpha = .45; derrick(-16 + i * 3.6, 0, .4, 1); g.restore(); } derrick(9, 0, .8, 1); glow(9, 4, 6, 'rgba(255,200,90,A)', .45); wlabel('7', 9, 9, kin(lt, 1), { fs: 64 });
    const dx = lt * 1.6; host(-6 + dx, 0, lt, { f: 1, walk: true, walkPh: WP(dx), arms: 'low', expr: 'proud' }); },
  // 90 «وكل شي بدأ… في ليلة، آخر سنة سبعة وثلاثين، والأرض ترجف تحت رجولك» callback to the opening frame
  callback(lt) { nightSite(lt, { shake: kin(lt, 1.5, .5) * .6, drill: .4 }); fgAt(.8, .5, 165, () => host(0, 0, lt, { f: -1, arms: 'stand', expr: EXP(lt, [[0, 'calm'], [1.6, 'wide']]), look: [-1, .8] }), lt);
    timeCard('آخر ليلة من 1937', kin(lt, .4), { y: .2 }); tintC('0,0,0', clamp((lt - 3.2) / .8)); },
};
