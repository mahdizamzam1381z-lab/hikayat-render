
// ===== CHAPTER 1 «الساعة 3 الفجر» =====
const SC = {
  // 1 «الساعة ثلاث الفجر… أول ليلة من رمضان، سنة 1934.» wide fareej at night in the rain, lit windows, time cards
  hook(lt) { streetNight(lt); host(9.5, 0, lt, { f: -1, arms: 'stand', expr: 'calm', look: [-1, .5] }); lantern(8.2, 3.2, lt, 1.1); streetFront(lt, -.6, { debris: 0 });
    rainFx(lt, .8); flash(lt, [2.2], .45); timeCard('الساعة 3:00 الفجر', kin(lt, .3), { y: .2 }); timeCard('أول ليلة من رمضان 1934', kin(lt, 1.6), { y: .33, fs: 60, col: '#FFFFFF' }); },
  // 2 «أنت في الكويت القديمة، وأمك تصحيك للسحور.» room: you asleep on the mattress, mother shakes you, you sit up
  wake(lt) { mudRoom(lt, {});
    hostSit(1.2, lt, { f: -1, tilt: KEY(lt, [[0, .35], [1.4, .35], [1.8, 0]]), hop: sinp(lt, 1.4, 1.8) * .12, expr: EXP(lt, [[0, 'sleep'], [1.5, 'calm']]), look: [-1, .3], arms: GEST(lt, [[0, 'low'], [2.4, 'scratch']]) });
    mother(-3.2, 0, lt, { f: 1, arms: GEST(lt, [[0, 'push'], [1.6, 'talkL']]), expr: 'happy', talk: .5, look: [1, -.3] }); darkness(-5.5, 3, 11, .55); },
  // 3 «وفوق السطح صوت مطر… طق، طق، طق.» the flat roof in the rain: drops hitting the mud, parapet, spout
  roofRain(lt) { rainSky(lt); layer(.5, () => { for (let i = 0; i < 6; i++) mudHome(-22 + i * 8, 7, 2.4 + (i % 2), { wet: true, col: '#3A3440' }); });
    rect(-40, -2, 80, 2, '#7A5A3E', 0); rect(-40, 0, 80, .12, '#5A4030', 0); rect(-9, 0, .5, 1.6, '#6A4A2E', .04); rect(8.5, 0, .5, 1.6, '#6A4A2E', .04); rect(-9, 1.6, 18, .35, '#6A4A2E', .04);
    const r = mulberry(4); for (let j = 0; j < 22; j++) { const x = -10 + r() * 20, ph = r(); splash(x, 0, fr(lt * 1.4 + ph), .4, 5); rings(x, 0, fr(lt * 1.4 + ph), .4, '190,210,235'); }
    for (const [i, at] of [[0, .6], [1, 1.2], [2, 1.8]]) tPill('طق', .3 + i * .2, .3 + (i % 2) * .08, kin(lt, at), { fs: 70 }); rainFx(lt, .6, { a: .5 }); },
  // 4 «الكل مستانس، لأن الكويت ديرة ما يجيها مطر كثير.» family smiling by the lamp, mother pours tea
  happy(lt) { mudRoom(lt, { bed: false }); hostSit(2.2, lt, { f: -1, expr: 'happy', look: [-1, .1], arms: GEST(lt, [[0, 'low'], [1.2, 'open']]) });
    sister(.2, 0, lt, { f: 1, arms: POSE.clap(lt), expr: 'joy', look: [1, .3] }); motherPour(-2.2, lt); darkness(-5.5, 3, 12, .45); },
  // 5 «حتى الأطفال يغنون للمطر من فرحتهم.» courtyard: kids circle and sing in light rain, sister joins
  kidsSing(lt) { rainSky(lt, { mode: 'night' }); rect(-40, 0, 80, 4.2, '#7A5E42', .0); rect(-40, 4.2, 80, .3, '#5A4030', 0); mudHome(-14, 6, 4.8, { door: true, wet: true, win: true, lit: true });
    shape([[-40, -60], [-40, 0], [40, 0], [40, -60]], '#6A5038', 0); lantern(-8, 3.6, lt, 1.1);
    for (let i = 0; i < 4; i++) { const a = lt * 1.6 + i * 1.57, x = 1.5 + Math.cos(a) * 2.6, z = Math.sin(a); child(x, z * .25, lt, i, { f: Math.cos(a + 1.57) > 0 ? 1 : -1, arms: 'up', expr: 'joy', talk: .8, hop: Math.abs(Math.sin(lt * 6 + i)) * .2 }); }
    host(-6, 0, lt, { f: 1, arms: 'hips', expr: 'happy', look: [1, .1] }); rainFx(lt, .35, { a: .35 }); tPill('طق يا مطر طق!', .5, .22, kin(lt, .5)); },
  // 6 «بس المطر هالمرة… ما يهدأ.» sky turns heavier; rain ramps up over the fareej
  noStop(lt) { streetNight(lt); streetFront(lt, KEY(lt, [[0, -.6], [2.5, -.3]]), { debris: 1 }); rainFx(lt, KEY(lt, [[0, .6], [2, 1.5]])); flash(lt, [1.4], .4); },
  // 7 «يزيد ويزيد، لين يصير مثل الهدير.» merzam spouts roar, lightning bolt
  roar(lt) { streetNight(lt); streetFront(lt, -.25, { debris: 3, flow: 2 }); rainFx(lt, 1.6, { wind: .3 }); bolt(.7, lt, .5); flash(lt, [.5, 1.9], .55); },
  // 8 «وفجأة، قطرة باردة تطيح على وجهك… من السقف.» close: you asleep, a drop lands on your face, eyes snap open
  drop(lt) { mudRoom(lt, { drips: [], ceil: 6.2 }); hostSit(.6, lt, { f: -1, tilt: lt < 1.05 ? .3 : 0, hop: sinp(lt, 1.05, 1.35) * .15, expr: EXP(lt, [[0, 'sleep'], [1.05, 'wide']]), look: [0, 1], arms: GEST(lt, [[0, 'low'], [1.2, 'cheeks']]) });
    const q = clamp(lt / 1.0), y = 6.2 - 3.2 * q * q; if (lt < 1.0) ell(.75, y + .3, .07, .12, 'rgba(170,200,230,.95)', .015); splash(.75, 3.3, clamp((lt - 1) / .4), .5, 8); darkness(-5.5, 3, 10, .55); },
  // 9 «لو رجعت تنام في هالغرفة، ممكن تكون آخر غلطة تسويها.» the ceiling above the bed bends; red warning
  mistake(lt) { mudRoom(lt, { sag: KEY(lt, [[0, 0], [2.5, .45]]), sx: 1.5, drips: [[1, .2], [2.4, .6]], crack: kin(lt, .8, 1.5) });
    hostSit(1.4, lt, { f: -1, expr: EXP(lt, [[0, 'calm'], [1.2, 'worried']]), look: [0, 1], arms: 'low' }); tintC('180,20,20', .12 * sinp(lt, 1, 3)); tPill('آخر غلطة؟', .5, .2, kin(lt, 1.1), { foot: '#E2463A' }); darkness(-5.5, 3, 12, .45); },
  // 10 «هذي اللي بيسمونها أهل الكويت: سنة الهدامة.» title: storm, a house falling into ruin, big title
  hadama(lt) { rainSky(lt); const q = clamp((lt - .5) / .6); shape([[-40, -60], [-40, 0], [40, 0], [40, -60]], '#2E2620', 0);
    if (q < 1) mudHome(-3, 6, 4.4 * (1 - q * .4), { wet: true, col: '#4A3C34', crack: clamp(lt * 2) }); else ruinHome(-3.5, 7, 4.2, { col: '#4A3C34' }); chunks(0, 4, lt, .5, 6); rainFx(lt, 1.3); flash(lt, [.45], .7);
    timeCard('سنة الهدامة', kin(lt, .7), { y: .26, fs: 150 }); },
  // 11 «خلنا نعيش هالأيام لحظة بلحظة… ونشوف: بتطلع منها سالم؟» you at the door with a lamp, looking out at the flooding lane
  promise(lt) { streetNight(lt); mudHome(-7, 6, 4.6, { door: true, open: 1, wet: true, win: true, lit: true }); host(-3.9, 0, lt, { f: 1, arms: 'carry', expr: 'worried', look: [1, .2] }); lantern(-2.9, 1.9, lt, .9);
    streetFront(lt, -.35, { debris: 2 }); rainFx(lt, 1.1); tPill('بتطلع سالم؟', .66, .22, kin(lt, 1.6)); },
  // ===== CHAPTER 2 «أول دقيقة» =====
  // 12 «نرجع للغرفة. تطالع فوق، والقطرة صارت خيط ماي.» time card; you look up; the drip turns into a thin stream
  ch2open(lt) { const st = lt > 1.2; mudRoom(lt, { drips: st ? [] : [[1.6, 0]], streams: st ? [1.6] : [], puddle: st ? KEY(lt, [[1.2, .2], [3, 1]]) : 0, px: 1.6 });
    hostSit(-.4, lt, { f: 1, expr: EXP(lt, [[0, 'calm'], [1.3, 'wide']]), look: [.3, 1], arms: GEST(lt, [[0, 'low'], [1.4, 'shield']]) }); sister(-3.2, 0, lt, { f: 1, arms: 'cross', expr: 'sleep' }); darkness(-5.5, 3, 12, .45);
    timeCard('أول دقيقة', kin(lt, .1), { y: .22 }); },
  // 13 «وتسمع صوت ما تبي تسمعه: طقطقة خشب.» close on the ceiling: poles creak, a crack runs, dust falls
  creak(lt) { mudRoom(lt, { ceil: 4.6, sag: KEY(lt, [[0, .15], [2, .35]]), sx: 0, crack: kin(lt, .4, 1.4), streams: [2.4], bed: false });
    motes(lt, -4, 4, 1.5, 4.2, 26, '200,170,130'); for (let i = 0; i < 6; i++) { const q = fr(lt * .9 + i / 6); circ(-2 + i * .8, 4.2 - q * 4, .05, '#8A6A4A', 0); } tPill('طق… طق…', .5, .78, kin(lt, .6), { foot: '#E2463A' }); },
  // 14 «السقف فوقك مو إسمنت.» you point up; pill
  notCement(lt) { mudRoom(lt, { sag: .2, sx: 1, streams: [1.6], puddle: .8, px: 1.6 }); host(-1.2, 0, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [.5, 'up']]), expr: 'worried', look: [.3, 1] });
    tPill('مو إسمنت!', .5, .3, kin(lt, .7), { foot: '#E2463A' }); darkness(-5.5, 3, 13, .4); },
  // 15 «جذوع خشب اسمها الجندل، جايبينها بالسفن من شرق أفريقيا.» a dhow under sail, bundles of poles on deck
  chandal(lt) { seaSky(lt, 'day'); seaBack(lt, {}); dhow(KEY(lt, [[0, -4], [4, 3]]), 0, lt, { s: 1.15, f: 1 }); for (let i = 0; i < 5; i++) line([KEY(lt, [[0, -4], [4, 3]]) - 3.2 + i * .15, 2.3 + i * .16], [KEY(lt, [[0, -4], [4, 3]]) + .8 + i * .15, 2.4 + i * .16], HD.pole, .16);
    seaFront(lt, {}); tPill('الجندل', .3, .2, kin(lt, .4)); tPill('من شرق أفريقيا', .7, .2, kin(lt, 1.6)); },
  // 16 «فوقها قصب وحصير، وفوقها طين وتبن، سماكته تقريباً ثلاثين سانتي.» cutaway of the roof layers building up
  layers(lt) { roofCut(lt, { k1: kin(lt, 0, .5), k2: kin(lt, .9, .5), k3: kin(lt, 1.8, .6) }); tPill('جندل', .16, .72, kin(lt, .2), { fs: 54 }); tPill('قصب + حصير', .5, .72, kin(lt, 1.0), { fs: 54 }); tPill('طين وتبن ≈ 30 سم', .8, .2, kin(lt, 2.0), { fs: 58 }); },
  // 17 «لكن انتبه: الطين يشرب الماي، ويثقل، ويلين.» same cutaway: rain soaks in, the mud darkens and sags
  absorb(lt) { roofCut(lt, { k1: 1, k2: 1, k3: 1, wet: kin(lt, .3, 2), sag: KEY(lt, [[1.4, 0], [3, .6]]) }); tPill('يشرب الماي', .2, .2, kin(lt, .4), { fs: 56 }); tPill('يثقل', .5, .2, kin(lt, 1.3), { fs: 56 }); tPill('يلين', .8, .2, kin(lt, 2.1), { fs: 56, foot: '#E2463A' }); },
  // 18 «والجدار نفسه؟ حجر بحر وطين.» wall section: sea stones in mud, wet seeping down
  wall(lt) { g.fillStyle = '#2A2228'; g.fillRect(0, 0, W, H); const r = mulberry(12); rect(-6, -2, 12, 9, '#9A7450', .05);
    for (let i = 0; i < 34; i++) { const x = -5.3 + (i % 6) * 2.05 + (Math.floor(i / 6) % 2) * .9, y = -1.3 + Math.floor(i / 6) * 1.45; if (x > 5.3) continue; ell(x, y, .8 + r() * .2, .5 + r() * .12, i % 3 ? '#B8B0A0' : '#A8A090', .04); }
    const wq = kin(lt, .5, 2.5); const gr = g.createLinearGradient(0, Y(7), 0, Y(7 - 9 * wq)); gr.addColorStop(0, 'rgba(40,30,20,.55)'); gr.addColorStop(1, 'rgba(40,30,20,0)'); g.fillStyle = gr; g.fillRect(X(-6), Y(7), 12 * cam.s, 9 * cam.s * wq);
    rainFx(lt, .5); tPill('حجر بحر + طين', .5, .14, kin(lt, .6)); },
  // 19 «ما تنتظر. تشيل أختك الصغيرة، وتصارخ: اطلعوا للحوش!» you scoop up your sister and shout, mother runs to the door
  grab(lt) { mudRoom(lt, { sag: .45, sx: 1.5, crack: 1, streams: [1.6, 2.8], puddle: 1.4, px: 2, bed: true }); const x = KEY(lt, [[0, 1.2], [1.0, 1.2], [3, -2.8]]);
    if (lt < .9) { host(x, 0, lt, { f: -1, arms: 'low', crouch: .4, expr: 'wide', look: [-1, -.4] }); sister(x - 1, 0, lt, { f: 1, arms: 'up', expr: 'worried' }); }
    else hostCarry(x, 0, lt, { f: -1, walk: lt > 1, walkPh: WP(x - 1.2), expr: 'angry', talk: lt > 1.2 && lt < 2.6 ? 1 : 0, look: [-1, .1] });
    mother(KEY(lt, [[0, -3.5], [1.5, -3.5], [3, -7]]), 0, lt, { f: -1, walk: lt > 1.5, walkPh: WP(KEY(lt, [[0, -3.5], [1.5, -3.5], [3, -7]]) + 3.5), arms: 'stand', expr: 'worried', look: [-1, .1] });
    tPill('اطلعوا للحوش!', .5, .2, kin(lt, 1.3), { foot: '#E2463A' }); darkness(-5.5, 3, 13, .4); },
  // 20 «وما تمر دقيقة… إلا وتسمع من بيت الجيران: طاااخ!» courtyard: the neighbour's roof collapses behind the wall, dust, flash
  crash(lt) { rainSky(lt); const q = clamp((lt - 1.0) / .5); mudHome(3, 9, 5.2 * (1 - q * .45), { wet: true, col: '#5A4838', win: true, lit: q < .2 }); chunks(7.5, 5, lt, 1.0, 8, 1.3);
    rect(-40, 0, 80, 1.5, '#6E5440', .04); shape([[-40, -60], [-40, 0], [40, 0], [40, -60]], '#5A4432', 0);
    hostCarry(-3, 0, lt, { f: 1, expr: EXP(lt, [[0, 'worried'], [1.05, 'wide']]), look: [1, .4] }); mother(-5.6, 0, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [1.1, 'cheeks']]), expr: EXP(lt, [[0, 'worried'], [1.1, 'wide']]) });
    rainFx(lt, 1.2); flash(lt, [1.0], .5); tPill('طاااخ!', .68, .2, kin(lt, 1.05), { foot: '#E2463A', fs: 80 }); },
