
// draw world things inside a thought bubble (origin = bubble centre); world (0, cy0) at the centre
function inBubble(s, cy0, fn) { const ss = s * K; withCam({ x: W / 2 / ss, y: cy0 - H / 2 / ss, s: ss }, fn); }
function dayCard(sx, sy, txt, k, top = '#B0302A') { if (k <= 0) return; UI.push(() => { const kk = back(clamp(k)); g.save(); g.translate(sx * W, sy * H); g.scale(kk, kk); const w = 300 * K, h = 230 * K; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-w / 2 + 8 * K, -h / 2 + 10 * K, w, h);
  g.fillStyle = '#F4EEDC'; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = top; g.fillRect(-w / 2, -h / 2, w, 56 * K); g.font = `800 ${70 * K}px Taj, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillStyle = '#2A1E14'; g.fillText(txt, 0, 30 * K); g.restore(); }); }
function bigNum(txt, k, o = {}) { timeCard(txt, k, { fs: o.fs || 150, y: o.y ?? .3, x: o.x ?? .5, col: o.col }); }

// ===== CHAPTER 1 «الساعة 11 الليل» =====
const SC = {
  // 1 «الساعة إحدعش بالليل… آخر ليلة من سنة 1937» wide night rig + big foreground you looking up
  hook(lt) { nightSite(lt, { drill: .4 + lt * .03 }); for (let i = 0; i < 3; i++) crew(-5 + i * 1.6, 0, lt + i, i, { f: 1, arms: 'low', expr: 'calm', h: 3 });
    fgAt(.8, .5, 165, () => host(0, 0, lt, { f: -1, arms: 'stand', expr: 'calm', look: [-1, .8] }), lt);
    timeCard('الساعة 11:00 الليل', kin(lt, .3), { y: .2 }); timeCard('31 ديسمبر 1937', kin(lt, 1.4), { y: .33, fs: 64, col: '#FFFFFF' }); },
  // 2 «أنت واقف تحت برج حديد طويل، في صحراء الظهران» on the drill floor, you look up the derrick
  underRig(lt) { const r = nightSite(lt, {}); host(2.6, r.fh, lt, { f: -1, arms: GEST(lt, [[0, 'stand'], [1.2, 'think']]), expr: EXP(lt, [[0, 'calm'], [1.2, 'wide']]), look: [-.4, 1] });
    driller(-2.4, r.fh, lt, { f: 1, arms: 'pull', expr: 'think' }); tPill('صحراء الظهران', .5, .2, kin(lt, .8), { fs: 58 }); },
  // 3 «ومكينة البخار تدق وتدق، والحفارة تنزل في الأرض» boiler + firebox, worker shovels, kelly turning
  steamDrill(lt) { desert(lt, { mode: 'night' }); jabal(lt, { night: true }); rig(7, lt, { lights: true, spin: 1.5, drill: .3 + lt * .08 }); boiler(-1, lt, { night: true, rate: 1.1, s: 1.3 });
    const k = Math.sin(lt * 4); const r = crew(-5.2, 0, lt, 1, { f: 1, arms: [[1.6 + k * .5, .4], [1.4 + k * .5, .5]], expr: 'angry', lean: .1 + k * .05 }); shovel(r.hf, -.4 + k * .3, .9);
    for (const [i, at] of [[0, .4], [1, 1.1], [2, 1.8]]) tPill('دق', .62 + i * .1, .28 + (i % 2) * .07, kin(lt, at), { fs: 60 }); },
  // 4 «وفجأة، الأرض تحت رجولك ترجف» medium you on the floor, the rig shakes, dust drops
  quake(lt) { const sh = kin(lt, .5, .2); const r = nightSite(lt, { shake: sh, spin: 1 - sh }); host(1.8, r.fh, lt, { f: -1, arms: GEST(lt, [[0, 'stand'], [.6, 'shield']]), expr: EXP(lt, [[0, 'calm'], [.55, 'wide']]), hop: sinp(lt, .5, .8) * .1, look: [0, -.6] });
    salem(-1.8, r.fh, lt, { f: 1, arms: GEST(lt, [[0, 'low'], [.7, 'clutch']]), expr: EXP(lt, [[0, 'calm'], [.7, 'worried']]) });
    if (sh > 0) for (let j = 0; j < 14; j++) { const q = fr(lt * 1.2 + j / 14); ell(-3 + (j * 1.7) % 6, 13 - q * 11, .06, .06, 'rgba(200,180,150,.8)', 0); } tintC('255,255,255', .25 * pulse(lt, .5)); },
  // 5 «وصوت يطلع من البئر… مثل وحش يصارخ» close on the rotary table: mud boils up, sound rings
  roar(lt) { const r = nightSite(lt, { shake: .6, blow: kin(lt, .8, 1.5) * .35, spin: 0 }); arcs(0, r.fh + .4, fr(lt * 1.6), 2.4, 1, '255,230,200'); arcs(0, r.fh + .4, fr(lt * 1.6), 2.4, -1, '255,230,200');
    host(2.9, r.fh, lt, { f: -1, arms: 'cheeks', expr: 'wide', hop: Math.abs(Math.sin(lt * 9)) * .04, look: [-1, -.2] }); },
  // 6 «طين وغاز يطيرون لفوق البرج!» THE BLOWOUT: full plume above the derrick, crew run, you shield (foreground)
  blowout(lt) { nightSite(lt, { blow: .4 + kin(lt, 0, .6) * .6, shake: 1, spin: 0 }); for (let i = 0; i < 4; i++) { const x = -2 - i * 1.5 - lt * 2.2; crew(x, 0, lt + i, i, { f: -1, walk: true, walkPh: WP(lt * 2.2) + i, arms: 'up', expr: 'wide', h: 3 }); }
    tintC('255,240,220', .35 * pulse(lt, .15, .06, .5)); fgAt(.18, .52, 175, () => { const r = host(0, 0, lt, { f: 1, arms: 'shield', expr: 'wide', look: [1, .6] }); mudSplat(r, 175 / 100, kin(lt, .8)); }, lt); },
  // 7 «وأول شي يجي في بالك: تركض تشوف… يمكن هذا النفط؟» you take a step toward the plume, thought «نفط؟»
  tempt(lt) { const r = nightSite(lt, { blow: .9, shake: .4, spin: 0 }); const dx = KEY(lt, [[0, 0], [1.8, 1.4]]); host(7 - dx, 0, lt, { f: -1, walk: lt < 1.8, walkPh: WP(dx), arms: 'low', expr: 'think', look: [-1, .7] });
    tPill('نفط؟', .62, .28, kin(lt, .6), { fs: 80 }); },
  // 8 «لكن المشكلة إنك لو قربت الحين، أو أحد ولّع كبريت… ممكن تكون آخر غلطة تسويها» a worker lifts a lamp toward the gas cloud: red alarm
  mistake(lt) { desert(lt, { mode: 'night' }); const r = rig(-6, lt, { lights: true, blow: .9, spin: 0 }); for (let j = 0; j < 7; j++) ell(-3 + j * 1.3 + Math.sin(lt + j) * .3, 2.5 + (j % 3) * 1.1, 2.2, 1.4, `rgba(${OW.gas},.28)`, 0);
    const w = crew(3.4, 0, lt, 2, { f: -1, arms: [[2.2, .6], [-.1, .2]], expr: 'calm', look: [-1, .3] }); lantern(w.hf[0], w.hf[1] - .9, lt, 1.1); glow(w.hf[0], w.hf[1] - .5, 3, OW.lamp, .5);
    host(7, 0, lt, { f: -1, arms: GEST(lt, [[0, 'low'], [.8, 'point']]), expr: 'wide', talk: .8 }); tintC('200,20,20', .18 * sinp(lt, .8, 3.5)); tPill('آخر غلطة؟', .5, .2, kin(lt, 1.2), { foot: '#E2463A', fs: 76 }); },
  // 9 «وهذي البئر اسمها: بئر الدمام رقم سبعة» title card over the night rig silhouette
  title(lt) { desert(lt, { mode: 'night' }); rig(0, lt, { lights: true, blow: .6, spin: 0 }); tintC('6,8,20', .45); bigNum('7', kin(lt, .2), { fs: 300, y: .44 }); timeCard('بئر الدمام رقم 7', kin(lt, .8), { y: .18, fs: 110 }); },
  // 10 «خلنا نعيش الشهرين الجاية… ونشوف» you and Salem on a dune, the rig far behind, big figures
  promise(lt) { desert(lt, { mode: 'night' }); layer(.5, () => rig(4, lt, { lights: true, blow: .5, spin: 0 })); host(-2.2, 0, lt, { f: 1, arms: 'cross', expr: 'think', look: [1, .5] });
    salem(.8, 0, lt, { f: -1, arms: 'low', expr: 'worried', look: [-1, .1] }); tPill('بتطلع شي؟', .7, .22, kin(lt, 1.6)); },

  // ===== CHAPTER 2 «أول دقيقة» =====
  // 11 «نرجع لصوت البئر» back on the floor in the blowout
  ch2open(lt) { const r = nightSite(lt, { blow: 1, shake: .8, spin: 0 }); driller(-2.4, r.fh, lt, { f: 1, arms: 'shield', expr: 'wide' }); crew(2.4, r.fh, lt, 3, { f: -1, arms: 'shield', expr: 'wide' }); timeCard('أول دقيقة', kin(lt, .2), { y: .2 }); },
  // 12 «أبو ناصر… يصرخ: طفوا النار! ابعدوا عن البرج!» Abu Nasser close, pointing away, plume behind
  abuShout(lt) { nightSite(lt, { blow: 1, shake: .5, spin: 0 }); abuNasser(3, 0, lt, { f: -1, arms: GEST(lt, [[0, 'up'], [1, 'point']]), expr: 'angry', talk: 1, look: [-1, 0] });
    crew(-.5, 0, lt, 4, { f: 1, arms: 'shield', expr: 'wide' }); tPill('طفوا النار!', .62, .2, kin(lt, .9), { foot: '#E2463A' }); },
  // 13 «لكن انتبه: الغاز… ما تشوفه… وشرارة وحدة تكفي» the invisible gas cloud shown as a dashed outline; a spark → orange flash
  gasWarn(lt) { desert(lt, { mode: 'night' }); rig(-7, lt, { lights: true, blow: .7, spin: 0 }); const R = 4 + lt * .8;
    g.save(); g.setLineDash([18 * K, 14 * K]); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 5 * K; g.beginPath(); g.ellipse(X(-4), Y(3), R * cam.s, R * .55 * cam.s, 0, 0, 6.3); g.stroke(); g.restore();
    ell(-4, 3, R, R * .55, 'rgba(200,200,190,.12)', 0); lantern(4.5, 2.5, lt, 1.2); sparks(4.5, 2.6, kin(lt, 1.6, .5), 1.4, 16); tintC('255,140,40', .35 * pulse(lt, 2.0, .08, .6));
    tPill('غاز ما تشوفه', .3, .2, kin(lt, .5), { fs: 56 }); tPill('شرارة وحدة!', .72, .28, kin(lt, 1.5), { foot: '#E2463A', fs: 60 }); },
  // 14 «فتركض عكس الريح، وتسحب سالم صاحبك من يده» you run pulling Salem, sand blowing the other way
  runWind(lt) { nightSite(lt, { blow: .9, spin: 0 }); const dx = lt * 3.2; const h = host(3 + dx, 0, lt, { f: 1, walk: true, walkPh: WP(dx) * 1.2, arms: [[1.6, -.4], [.6, .4]], expr: 'wide', lean: .12 });
    salem(.8 + dx, 0, lt, { f: 1, walk: true, walkPh: WP(dx) * 1.2 + 1.5, arms: [[1.6, .4], [.5, .4]], expr: 'wide', lean: .1 }); sandBlow(lt, .5, .35, 10); tPill('عكس الريح', .5, .2, kin(lt, .6), { fs: 58 }); },
  // 15 «الحفارين يحاولون يمسكون البئر… بس المعدات… ما تمسك» drillers wrestle a big valve wheel, mud spraying past them
  cantHold(lt) { const r = nightSite(lt, { blow: .8, spin: 0, shake: .5 }); const a = lt * 2.2; valveWheel(-1.2, r.fh + 1.2, .8, a); driller(-3, r.fh, lt, { f: 1, arms: [[1.4 + Math.sin(lt * 7) * .2, .3], [1.3, .4]], expr: 'angry', lean: .12 });
    crew(1.2, r.fh, lt, 0, { f: -1, arms: 'push', expr: 'angry', lean: .1 }); markPill(false, .78, .3, kin(lt, 2)); },
  // 16 «دقايق طويلة… وبعدين، شوي شوي، يهدأ الصوت» the plume shrinks; crew lower their arms
  calm(lt) { nightSite(lt, { blow: KEY(lt, [[0, .8], [3, .05]]), spin: 0 }); for (let i = 0; i < 4; i++) crew(-8 + i * 1.8, 0, lt + i, i, { f: 1, arms: GEST(lt, [[0, 'shield'], [2 + i * .2, 'low']]), expr: 'worried', h: 3.1 });
    host(6, 0, lt, { f: -1, arms: GEST(lt, [[0, 'shield'], [2.2, 'low']]), expr: 'worried' }); },
  // 17 «تطالع ثوبك: طين وبس… ما فيه نفط» close: you look at your mud-covered robe, open hands
  mudRobe(lt) { desert(lt, { mode: 'night' }); layer(.5, () => rig(-6, lt, { lights: true, spin: 0 })); const r = host(0, 0, lt, { f: -1, arms: 'present', expr: EXP(lt, [[0, 'think'], [1.3, 'sad']]), look: [0, -1] }); mudSplat(r, 1.9, 1);
    for (let j = 0; j < 5; j++) ell(r.hf[0] + (j - 2) * .08, r.hf[1] + .05, .07, .05, 'rgba(58,44,32,.9)', 0); markPill(false, .75, .3, kin(lt, 1.5)); },
  // 18 «ألف وثلاثمية واثنين وثمانين متر… ويقولون ما لقوا نفط يعبي ماطور سيارة» bore section to 1,382 m; a truck with an empty tank
  depth1382(lt) { const by = boreCut(lt, { depth: 1382 * clamp(lt / 1.6), mode: 'night' }); wlabel('1,382 م', 2.6, Math.min(-1, by + .4), kin(lt, 1.4)); oldCar(-6, 0, lt, { s: .9, f: 1 }); wlabel('فاضي', -6, 3.2, kin(lt, 2.3), { foot: '#E2463A', fs: 50 }); },
  // 19 «وسالم يهمس لك: خلاص… هذي آخرتها» two-shot sitting on the pipe rack, Salem whispers
  salemWhisper(lt) { desert(lt, { mode: 'night' }); layer(.5, () => rig(6, lt, { lights: true, spin: 0 })); pipes(-4, 0, 6, 8); hostSit(-1.2, lt, { f: 1, expr: 'sad', look: [1, -.2], arms: 'low' });
    npcSit(1.4, lt, { f: -1, robe: '#5D8A4A', armC: '#5D8A4A', beard: '#2A2220', tbc: '#FFFFFF', expr: 'sad', talk: .4, look: [-1, -.3], arms: 'low', seed: 2.2 }); darkness(0, 2, 9, .5); },
