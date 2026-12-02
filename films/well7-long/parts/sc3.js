
  // ===== CHAPTER 5 «بعد شهر» =====
  // 45 «مر شهر» dusk camp, wind and sand
  ch5open(lt) { daySite(lt, { mode: 'dusk', spin: .6 }); sandBlow(lt, .3, .3, 9); timeCard('بعد شهر', kin(lt, .2), { y: .2 }); },
  // 46 «والإشاعة تمشي في المخيم أسرع من الريح» a whisper chain along a row of workers, sound arcs hop man to man
  rumour(lt) { daySite(lt, { mode: 'dusk', spin: .6 }); for (let i = 0; i < 5; i++) { const x = -8 + i * 3.6, on = Math.floor(lt * 1.8) % 5 === i; const r = wk(x, 0, lt + i, i, { f: 1, arms: on ? 'cheeks' : 'low', expr: on ? 'worried' : 'think', lean: on ? .12 : 0, talk: on ? .8 : 0 }); if (on) arcs(r.hc[0] + .6, r.hc[1], fr(lt * 1.8), 1, 1, '255,240,200'); }
    sandBlow(lt, .4, .3, 9); },
  // 47 «يقولون رئيس الجيولوجيين انطلب لأمريكا… والشركة يمكن تسكّر» San Francisco office: suits around a table, one shakes his head
  geologist(lt) { roomBg(lt, { wall: '#D8D0C0' }); rect(-6, 3.2, 3.4, 2.4, '#8AB4D8', .05); line([-4.3, 3.2], [-4.3, 5.6], '#FFFFFF', .08); rect(-1.5, 0, 7, 1.4, '#6A4424', .05);
    for (let i = 0; i < 3; i++) official(-.5 + i * 2.6, 0, lt + i, { tb: false, f: i === 2 ? -1 : 1, arms: i === 1 ? 'shake' : (i === 2 ? 'shrug' : 'think'), expr: i === 1 ? 'angry' : 'worried', talk: i === 1 ? .8 : 0, tilt: i === 1 ? Math.sin(lt * 6) * .08 : 0 });
    tPill('سان فرانسيسكو', .3, .2, kin(lt, .3), { fs: 54 }); tPill('نسكّر؟', .7, .26, kin(lt, 1.3), { foot: '#E2463A' }); },
  // 48 «صرفوا ملايين الدولارات على حفر في الصحراء… وما طلع شي» banknotes fluttering down into a hole in the sand
  millions(lt) { desert(lt, { mode: 'day' }); hole(-1.5, 2.2); const r = mulberry(12); for (let j = 0; j < 20; j++) { const q = fr(lt * .5 + r()), x = (r() - .5) * 10 * (1 - q) + Math.sin(lt * 3 + j) * .4, y = 9 * (1 - q) + .2; rot(x, y, Math.sin(lt * 4 + j), () => { rect(x - .5, y - .25, 1, .5, '#6A9A5A', .03); circ(x, y, .14, '#4A7A3A', 0); }); }
    tPill('ملايين الدولارات', .5, .2, kin(lt, .4)); },
  // 49 «وعند طابور الأكل، واحد يتهاوش مع سالم» food line: a man shoves Salem
  fight(lt) { daySite(lt, { mode: 'dusk', spin: .3 }); potE(-6, 0, 1.4, 1, 1, lt); wk(-3.6, 0, lt, 3, { f: 1, arms: 'carry', expr: 'worried' }); const shove = kin(lt, .8, .25);
    wk(-.6, 0, lt, 0, { f: 1, arms: GEST(lt, [[0, 'low'], [.7, 'push']]), expr: 'angry', talk: .6, lean: .1 * shove }); salem(1.8 + shove * .6, 0, lt, { f: -1, arms: GEST(lt, [[0, 'carry'], [.85, 'shield']]), expr: EXP(lt, [[0, 'calm'], [.85, 'wide']]), lean: -.12 * shove });
    host(6, 0, lt, { f: -1, arms: 'low', expr: 'wide' }); },
  // 50 «يصرخ: إذا رحلت الشركة، وش نسوي؟ ولا ريال!» the angry man shouting, close
  noRiyal(lt) { daySite(lt, { mode: 'dusk', spin: .3, camp: false }); wk(0, 0, lt, 0, { f: 1, arms: 'shrugB', expr: 'angry', talk: 1, h: 3.3 }); tPill('ولا ريال!', .7, .24, kin(lt, 1), { foot: '#E2463A' }); },
  // 51 «وأبو ناصر يدخل بينهم: هدّوا! تكفون هدّوا!» Abu Nasser steps between them, arms wide
  abuStop(lt) { daySite(lt, { mode: 'dusk', spin: .3, camp: false }); wk(-3.2, 0, lt, 0, { f: 1, arms: 'push', expr: 'angry' }); salem(3.2, 0, lt, { f: -1, arms: 'shield', expr: 'angry' });
    const dx = KEY(lt, [[0, 3], [.7, 0]]); abuNasser(dx, 0, lt, { f: -1, walk: lt < .7, walkPh: WP(3 - dx), arms: 'vee', expr: 'angry', talk: .9 }); tPill('تكفون هدّوا!', .5, .2, kin(lt, .9)); },
  // 52 «وبعد ما يهدأ الوضع، تعرف إن سالم يرسل كل معاشه لأبوه المريض» Salem sits, thinking of his sick father
  reveal(lt) { daySite(lt, { mode: 'dusk', spin: .2, camp: false }); npcSit(-1, lt, { f: 1, robe: '#5D8A4A', armC: '#5D8A4A', beard: '#2A2220', tbc: '#FFFFFF', expr: 'sad', arms: 'low', seed: 2.2 }); coinPile(1, .1, 6, 1.2);
    thought(.66, .3, 170, kin(lt, .6), () => inBubble(60, 1.6, () => { rect(-3, .2, 6, .6, '#8A4A3A', .03); rot(.5, .9, -1.5708, () => villager(.5, .9, lt, { beard: '#D8D4CC', expr: 'sad', arms: 'stand', h: 2.6 })); })); },
  // 53 «وإن اللي تهاوش معه، عنده سبعة عيال ينتظرونه» the angry man softens; thought bubble with seven kids
  sevenKids(lt) { daySite(lt, { mode: 'dusk', spin: .2, camp: false }); wk(-2, 0, lt, 0, { f: 1, arms: 'low', expr: EXP(lt, [[0, 'angry'], [1, 'sad']]), look: [1, .4] });
    thought(.64, .3, 190, kin(lt, .5), () => inBubble(55, 1.4, () => { for (let i = 0; i < 7; i++) child(-4.2 + i * 1.4, 0, lt + i, i, { f: 1, h: 1.6 + (i % 3) * .2, arms: i % 2 ? 'wave' : 'up', expr: 'happy' }); })); wlabel('7', 4.6, 4.8, kin(lt, 1.4), { fs: 80 }); },
  // 54 «الخوف يطلّع أسوأ ما في الناس… وأحياناً أحسن ما فيهم» night campfire: they share food together
  fearLesson(lt) { desert(lt, { mode: 'night' }); layer(.5, () => rig(8, lt, { lights: true, spin: .3 })); flame(0, .1, lt, 1.6); glow(0, 1, 6, 'rgba(255,170,80,A)', .55);
    npcSit(-2.4, lt, { f: 1, robe: '#B0503E', expr: 'calm', arms: 'present', seed: 1 }); npcSit(2.4, lt, { f: -1, robe: '#5D8A4A', armC: '#5D8A4A', tbc: '#FFFFFF', expr: 'happy', arms: 'present', seed: 2.2 }); hostSit(-4.8, lt, { f: 1, expr: 'calm', arms: 'low' });
    npcSit(4.8, lt, { f: -1, robe: '#8A7A62', armC: '#8A7A62', beard: '#D8D4CC', expr: 'happy', talk: .5, seed: 3.3 }); plate(0, -.6, .9, { dates: 5 }); darkness(0, 1.2, 10, .55); },
  // 55 «وفي الليل، تكتب رسالة لأمك: لا تخافين علي… بس ادعي لنا» tent, oil lamp, you write
  letter(lt) { tentIn(lt, { night: true, lx: 1.4, ly: 1.2 }); oilLamp(2.2, .05, lt, 1.2); hostSit(-.6, lt, { f: 1, expr: 'calm', look: [1, -.8], arms: [[1.2, -.3], [1.0, -.2]] }); letterP(1.2, .25, .8, lt / 3, { a: -.1 }); pen(1.3, .3, .5 + Math.sin(lt * 9) * .1);
    tPill('لا تخافين علي', .62, .22, kin(lt, 1.2), { fs: 56 }); },
  // 56 «وسالم يقرر: بيصبر أسبوع واحد بس» Salem at the tent door, holding up one finger
  oneWeek(lt) { tentIn(lt, { night: true, lx: 0, ly: 2, lr: 11 }); oilLamp(-3.5, .05, lt, 1.1); salem(1.4, 0, lt, { f: -1, arms: GEST(lt, [[0, 'low'], [.5, 'count']]), expr: 'proud', talk: .6 }); hostSit(-2.4, lt, { f: 1, expr: 'happy', arms: 'low' });
    dayCard(.75, .28, 'أسبوع', kin(lt, .9)); },

  // ===== CHAPTER 6 «الساعة 4 العصر» =====
  // 57 «الساعة أربع العصر… أول أسبوع من مارس، 1938» golden afternoon rig
  ch6open(lt) { daySite(lt, { mode: 'dusk', spin: 1.4 }); timeCard('الساعة 4:00 العصر', kin(lt, .2), { y: .2 }); timeCard('مارس 1938', kin(lt, 1.2), { y: .33, fs: 64, col: '#FFFFFF' }); },
  // 58 «الحفارة نزلت أعمق من أي مرة» bore section going from 1,382 to 1,430 m
  deeper(lt) { const d = 1382 + 50 * clamp(lt / 2.2), by = boreCut(lt, { depth: d, mode: 'dusk' }); wlabel(Math.round(d).toLocaleString('en') + ' م', 2.8, by + .5, 1); },
  // 59 «وأبو ناصر يحط يده على الأنبوب… ويقول: حاسين؟» close on the drill floor, hand on the pipe, you and Salem lean in
  feel(lt) { const r = daySite(lt, { mode: 'dusk', spin: 0, drill: .9 }); abuNasser(-.9, r.fh, lt, { f: 1, arms: [[1.6, .5], [-.1, .2]], expr: 'think', talk: .5, look: [1, 0] });
    host(2.1, r.fh, lt, { f: -1, arms: 'low', expr: 'wide', lean: -.08, look: [-1, -.3] }); salem(3.8, r.fh, lt, { f: -1, arms: 'low', expr: 'wide', lean: -.06 }); tPill('حاسين؟', .3, .22, kin(lt, 1.2)); },
  // 60 «الأنبوب يرجف… والصوت تحت الأرض يتغير» the pipe vibrates; dust hops on the floor; sound rings
  tremble(lt) { const r = daySite(lt, { mode: 'dusk', spin: 0, drill: .9, shake: .5 }); for (let i = 0; i < 3; i++) arcs(0, r.fh + .5 + i * .3, fr(lt * 2.4 + i / 3), 1.6, i % 2 ? 1 : -1, '255,220,170');
    for (let j = 0; j < 10; j++) ell(-3 + j * .7, r.fh + .1 + Math.abs(Math.sin(lt * 20 + j)) * .12, .05, .05, 'rgba(120,100,80,.8)', 0); host(2.4, r.fh, lt, { f: -1, arms: 'clutch', expr: 'wide' }); },
  // 61 «لكن انتبه: بعد ليلة الانفجار… العجلة هنا خطيرة» a lamp is snuffed out, crew step back
  careful(lt) { daySite(lt, { mode: 'dusk', spin: 0 }); const w = wk(3, 0, lt, 2, { f: -1, arms: 'present', expr: 'worried' }); const out = kin(lt, 1, .3); if (out < 1) { lantern(w.hf[0] - .2, w.hf[1] - .9, lt, 1.1); } else smoke(w.hf[0] - .2, w.hf[1] - .5, lt, .5, 3);
    host(-2, 0, lt, { f: 1, arms: GEST(lt, [[0, 'low'], [.4, 'shake']]), expr: 'angry', talk: .7 }); tPill('لا نار!', .5, .2, kin(lt, .6), { foot: '#E2463A' }); },
  // 62 «فما أحد يقرب، وما أحد يولّع شي» wide: crew in a semicircle at a safe distance, foreground you
  nobody(lt) { daySite(lt, { mode: 'dusk', spin: 0 }); for (let i = 0; i < 6; i++) wk(-12 + i * 1.6 + (i > 2 ? 15 : 0), 0, lt + i, i, { f: i > 2 ? -1 : 1, arms: 'cross', expr: 'worried', h: 3.1 });
    fgAt(.2, .56, 165, () => host(0, 0, lt, { f: 1, arms: 'clutch', expr: 'worried', look: [1, .4] }), lt); },
  // 63 «والحفارين يفتحون الصمام شوي شوي» the driller turns the wellhead wheel slowly
  valve(lt) { desert(lt, { mode: 'dusk' }); layer(.6, () => rig(-8, lt, { spin: 0 })); wellhead(0, lt, { s: 1.5, turn: lt * .8 }); driller(-2.4, 0, lt, { f: 1, arms: [[2.2, .4], [2.0, .6]], expr: 'think' });
    host(6.6, 0, lt, { f: -1, arms: 'clutch', expr: 'wide' }); },
  // 64 «وفجأة… سائل أسود يندفع من الأنبوب!» THE GUSH: a black jet slams out, splash, crew jump, flash
  gush(lt) { desert(lt, { mode: 'dusk' }); layer(.6, () => rig(-8, lt, { spin: 0 })); const p = wellhead(0, lt, { s: 1.5, turn: 2 }); oilFountain(0, 3.4, 8, lt, kin(lt, .3, .5)); oilJet(p, 1, lt, kin(lt, .25, .3) * 1.6, 0, { v: 4.5 }); pit(10, 3, kin(lt, .5, 3), OW.oil, lt);
    driller(-2.4, 0, lt, { f: 1, arms: GEST(lt, [[0, 'pull'], [.3, 'up']]), expr: 'joy', hop: sinp(lt, .3, .7) * .2 }); host(-5, 0, lt, { f: 1, arms: GEST(lt, [[0, 'clutch'], [.35, 'up']]), expr: EXP(lt, [[0, 'wide'], [.6, 'joy']]), hop: sinp(lt, .35, .8) * .25 });
    tintC('255,240,210', .4 * pulse(lt, .25, .05, .5)); },
  // 65 «نفط! نفط حقيقي!» everyone cheering, oil drops raining, jumping
  oilReal(lt) { desert(lt, { mode: 'dusk' }); const p = wellhead(-6, lt, { s: 1.5, turn: 2 }); oilFountain(-6, 3.4, 8, lt, 1); oilJet(p, 1, lt, 1.3, 0, { v: 4 }); for (let i = 0; i < 3; i++) wk(-1 + i * 2.2, 0, lt + i, i, { f: -1, arms: 'pump', expr: 'joy', hop: Math.abs(Math.sin(lt * 6 + i)) * .25 });
    const h = host(6, 0, lt, { f: -1, arms: 'vee', expr: 'joy', hop: Math.abs(Math.sin(lt * 6)) * .3 }); mudSplat(h, 1.9, .6); tPill('نفط!', .5, .2, kin(lt, .3), { fs: 90 }); },
  // 66 «على عمق 1,440 متر… أقل من ستين متر» bore section: oil at the bottom, +60 m bracket
  depth1440(lt) { const by = boreCut(lt, { depth: 1440, oil: kin(lt, .3, 1.5) }); const b0 = -1382 / 100 * BORE.dk; line([1.4, b0], [1.4, by], '#F2C94A', .1); line([1.1, b0], [1.7, b0], '#F2C94A', .1); line([1.1, by], [1.7, by], '#F2C94A', .1);
    wlabel('1,440 م', -3.4, by, kin(lt, .6)); wlabel('أقل من 60 م', 4.6, (b0 + by) / 2, kin(lt, 1.4), { fs: 52 }); },
  // 67 «وسالم يصرخ ويرمي غترته في الهوا!» Salem throws his ghutra up; it flies and flutters
  ghutra(lt) { desert(lt, { mode: 'dusk' }); const p = wellhead(-8, lt, { s: 1.4, turn: 2 }); oilJet(p, 1, lt, 1.2, 0, { v: 4 }); salem(1, 0, lt, { f: -1, arms: GEST(lt, [[0, 'carry'], [.4, 'up']]), expr: 'joy', talk: 1, tb: false, hop: sinp(lt, .3, .7) * .2 });
    const q = clamp((lt - .4) / 2.2), gx = 1 + q * 2.4, gy = 6.4 + 4 * q - 4.5 * q * q; if (lt > .4) rot(gx, gy, lt * 3, () => { shape([[gx - .7, gy], [gx + .7, gy + .15], [gx + .4, gy - .5], [gx - .5, gy - .4]], '#FFFFFF', .04); });
    host(5, 0, lt, { f: -1, arms: 'clap', expr: 'joy' }); },
  // 68 «وفي أربعة مارس يقيسونه: 1,585 برميل في اليوم» oil flowing into the pit; a big count
  mar4(lt) { desert(lt, { mode: 'day' }); const p = wellhead(-9, lt, { s: 1.3, turn: 2 }); oilJet(p, 1, lt, 1, 0, { v: 3.5 }); pit(-1, 3, .9, OW.oil, lt); barrelRows(5, 0, 16, kin(lt, .4, 2));
    dayCard(.2, .28, '4 مارس', kin(lt, .2)); bigNum(Math.round(1585 * clamp((lt - .5) / 1.6)).toLocaleString('en'), kin(lt, .5), { y: .22, x: .62, fs: 120 }); tPill('برميل / يوم', .62, .36, kin(lt, 1.2), { fs: 52 }); },
  // 69 «يعني أكثر من ربع مليون لتر… كل يوم!» barrels fill the frame, litre count
  litres(lt) { desert(lt, { mode: 'day' }); barrelRows(0, 0, 60, kin(lt, 0, 2.2), 1.1); bigNum('+250,000', kin(lt, .6), { y: .22, fs: 130 }); tPill('لتر كل يوم', .5, .36, kin(lt, 1.3)); },
  // 70 «تخيل: لو سالم رحل قبل أسبوع… كان فاته كل هذا» a faded ghost of Salem walking away vs Salem cheering by the oil
  imagine(lt) { desert(lt, { mode: 'dusk' }); const p = wellhead(-9, lt, { s: 1.3, turn: 2 }); oilJet(p, 1, lt, 1.1, 0, { v: 3.5 }); g.save(); g.globalAlpha = .35; const dx = lt * 1.2; salem(5 + dx, 0, lt, { f: 1, walk: true, walkPh: WP(dx), arms: [[2.6, 1.6], [-.1, .2]], expr: 'sad' }); g.restore();
    salem(-1, 0, lt, { f: -1, arms: 'pump', expr: 'joy', hop: Math.abs(Math.sin(lt * 6)) * .2 }); host(1.8, 0, lt, { f: -1, arms: 'hips', expr: 'sly', look: [-1, .1] }); },
