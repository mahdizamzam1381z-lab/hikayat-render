
// ---------------- scenes per shot — «لو كنت عامل في بئر الدمام رقم 7» (well7-long, 16:9 1920x1080, 1 Dec 2026) ----------------
const pulse = (lt, at, up = .08, dn = .3) => lt < at ? 0 : lt < at + up ? (lt - at) / up : Math.max(0, 1 - (lt - at - up) / dn);
const sinp = (lt, a, b) => (lt > a && lt < b) ? Math.sin(Math.PI * (lt - a) / (b - a)) : 0;
const WP = (dx, h = HH) => Math.abs(dx) / (.14 * h / 1.8);
const kin = (lt, a, d = .4) => clamp((lt - a) / d);
const shiver = (lt, k = 1) => Math.sin(lt * 38) * .012 * k;
function tintC(col, a) { if (a <= 0) return; g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); }
function scene(s, lt, t) { const n = s.n, d = s.d; T = t; const fn = SC[n]; if (fn) fn(lt, d); }
// foreground figure (closer to the lens than the set): world (0, 3) lands at screen (fx, fy), scale sc. Fixes "tiny people in wide shots".
function fgAt(fx, fy, sc, fn, lt = 0) { const s = sc * K; withCam({ x: -(fx * W - W / 2) / s + Math.sin(lt * .6) * .05, y: 3.0 + (fy * H - H / 2) / s, s }, fn); }
// label at a world point (UI layer)
function wlabel(txt, x, y, k, o = {}) { if (k <= 0) return; const sx = X(x) / W, sy = Y(y) / H; tPill(txt, sx, sy, k, o); }
// sets
function nightSite(lt, o = {}) { desert(lt, { mode: 'night' }); moon(W * .82, H * .16, 44 * K); jabal(lt, { night: true }); camp(lt, { night: true });
  boiler(o.bx ?? -9, lt, { night: true, rate: o.rate || .6 }); engineShed(o.ex ?? -15, 4, 2.6, { lit: true }); pipes(6.5, 0, 6, 5);
  return rig(o.x ?? 0, lt, { lights: true, spin: o.spin ?? 1, shake: o.shake || 0, blow: o.blow || 0, drill: o.drill }); }
function daySite(lt, o = {}) { desert(lt, { mode: o.mode || 'day' }); jabal(lt, {}); if (o.camp !== false) camp(lt, {}); boiler(o.bx ?? -9, lt, { rate: o.rate || .5 });
  engineShed(o.ex ?? -15, 4, 2.6, {}); if (o.pipes !== false) pipes(6.5, 0, 6, 5); if (o.pit) pit(o.pitX ?? 9, 2.6, o.pit, o.pitCol || OW.mud, lt);
  return rig(o.x ?? 0, lt, { spin: o.spin ?? 1, shake: o.shake || 0, blow: o.blow || 0, drill: o.drill, lights: o.lights }); }
// the six earlier wells as a board (focus i highlighted). o.marks: {i: 'x'|'water'|'dry'}
function wellsBoard(lt, o = {}) { desert(lt, { mode: 'day' }); const xs = [-11, -6.6, -2.2, 2.2, 6.6, 11];
  for (let i = 0; i < 6; i++) { const x = xs[i], on = o.focus === undefined || o.focus === i || (o.also || []).includes(i); g.save(); g.globalAlpha = on ? 1 : .45; derrick(x, 0, .55, 1); g.restore();
    wlabel(String(i + 1), x, 6.2, 1, { fs: 54, foot: on ? '#F2A33A' : '#9A9A9A' });
    const m = (o.marks || {})[i]; if (!m) continue; const k = kin(lt, o.at ?? .6);
    if (m === 'water') { for (let j = 0; j < 10; j++) { const q = fr(lt * 1.4 + j / 10); ell(x + Math.sin(j * 2) * q * 1.2, q * 4.5 - q * q * 3, .12, .16, `rgba(90,170,230,${(1 - q) * k})`, 0); } }
    if (m === 'dry') { puff(x, .2, fr(lt * .5), 1.6, '200,170,120'); }
    if (m === 'x' || m === 'dry' || m === 'water') markPill(false, X(x) / W, Y(3.2) / H, k); } }
// sitting on a pipe rack (cut legs below y .55 like hadama sitters)
function sitPipe(fn) { return sitter(fn, 0, '#000', { cut: .9 }); }
function sunRays(lt, q) { if (q <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const a = .5 + i * .12 + Math.sin(lt * .4 + i) * .02; g.fillStyle = `rgba(255,230,170,${.06 * q})`; g.beginPath(); g.moveTo(W * .8, -20); g.lineTo(W * .8 - Math.cos(a) * W * 1.5 - 60 * K, Math.sin(a) * W * 1.5); g.lineTo(W * .8 - Math.cos(a) * W * 1.5 + 60 * K, Math.sin(a) * W * 1.5); g.fill(); } g.restore(); }
function bigBucket(x, y, s = 1) { shape([[x - .8 * s, y + 1.4 * s], [x + .8 * s, y + 1.4 * s], [x + .6 * s, y], [x - .6 * s, y]], '#8A8E96', .05); ell(x, y + 1.4 * s, .8 * s, .18 * s, '#3A3430', .04); line([x - .75 * s, y + .9 * s], [x + .75 * s, y + .9 * s], 'rgba(0,0,0,.25)', .05 * s);
  g.beginPath(); g.arc(X(x), Y(y + 1.4 * s), .8 * s * cam.s, Math.PI, 0); g.strokeStyle = '#4A4A52'; g.lineWidth = .06 * cam.s; g.stroke(); }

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

  // ===== CHAPTER 5 «بعد شهر» =====
  // 45 «مر شهر» dusk camp, wind and sand
  ch5open(lt) { daySite(lt, { mode: 'dusk', spin: .6 }); sandBlow(lt, .3, .3, 9); timeCard('بعد شهر', kin(lt, .2), { y: .2 }); },
  // 46 «والإشاعة تمشي في المخيم أسرع من الريح» a whisper chain along a row of workers, sound arcs hop man to man
  rumour(lt) { daySite(lt, { mode: 'dusk', spin: .6 }); for (let i = 0; i < 5; i++) { const x = -8 + i * 3.6, on = Math.floor(lt * 1.8) % 5 === i; const r = crew(x, 0, lt + i, i, { f: 1, arms: on ? 'cheeks' : 'low', expr: on ? 'worried' : 'think', lean: on ? .12 : 0, talk: on ? .8 : 0 }); if (on) arcs(r.hc[0] + .6, r.hc[1], fr(lt * 1.8), 1, 1, '255,240,200'); }
    sandBlow(lt, .4, .3, 9); },
  // 47 «يقولون رئيس الجيولوجيين انطلب لأمريكا… والشركة يمكن تسكّر» San Francisco office: suits around a table, one shakes his head
  geologist(lt) { roomBg(lt, { wall: '#D8D0C0' }); rect(-6, 3.2, 3.4, 2.4, '#8AB4D8', .05); line([-4.3, 3.2], [-4.3, 5.6], '#FFFFFF', .08); rect(-1.5, 0, 7, 1.4, '#6A4424', .05);
    for (let i = 0; i < 3; i++) official(-.5 + i * 2.6, 0, lt + i, { f: i === 2 ? -1 : 1, arms: i === 1 ? 'shake' : (i === 2 ? 'shrug' : 'think'), expr: i === 1 ? 'angry' : 'worried', talk: i === 1 ? .8 : 0, tilt: i === 1 ? Math.sin(lt * 6) * .08 : 0 });
    tPill('سان فرانسيسكو', .3, .2, kin(lt, .3), { fs: 54 }); tPill('نسكّر؟', .7, .26, kin(lt, 1.3), { foot: '#E2463A' }); },
  // 48 «صرفوا ملايين الدولارات على حفر في الصحراء… وما طلع شي» banknotes fluttering down into a hole in the sand
  millions(lt) { desert(lt, { mode: 'day' }); hole(-1.5, 2.2); const r = mulberry(12); for (let j = 0; j < 20; j++) { const q = fr(lt * .5 + r()), x = (r() - .5) * 10 * (1 - q) + Math.sin(lt * 3 + j) * .4, y = 9 * (1 - q) + .2; rot(x, y, Math.sin(lt * 4 + j), () => { rect(x - .5, y - .25, 1, .5, '#6A9A5A', .03); circ(x, y, .14, '#4A7A3A', 0); }); }
    tPill('ملايين الدولارات', .5, .2, kin(lt, .4)); },
  // 49 «وعند طابور الأكل، واحد يتهاوش مع سالم» food line: a man shoves Salem
  fight(lt) { daySite(lt, { mode: 'dusk', spin: .3 }); potE(-6, 0, 1.4, 1, 1, lt); crew(-3.6, 0, lt, 3, { f: 1, arms: 'carry', expr: 'worried' }); const shove = kin(lt, .8, .25);
    crew(-.6, 0, lt, 0, { f: 1, arms: GEST(lt, [[0, 'low'], [.7, 'push']]), expr: 'angry', talk: .6, lean: .1 * shove }); salem(1.8 + shove * .6, 0, lt, { f: -1, arms: GEST(lt, [[0, 'carry'], [.85, 'shield']]), expr: EXP(lt, [[0, 'calm'], [.85, 'wide']]), lean: -.12 * shove });
    host(6, 0, lt, { f: -1, arms: 'low', expr: 'wide' }); },
  // 50 «يصرخ: إذا رحلت الشركة، وش نسوي؟ ولا ريال!» the angry man shouting, close
  noRiyal(lt) { daySite(lt, { mode: 'dusk', spin: .3, camp: false }); crew(0, 0, lt, 0, { f: 1, arms: 'shrugB', expr: 'angry', talk: 1, h: 3.3 }); tPill('ولا ريال!', .7, .24, kin(lt, 1), { foot: '#E2463A' }); },
  // 51 «وأبو ناصر يدخل بينهم: هدّوا! تكفون هدّوا!» Abu Nasser steps between them, arms wide
  abuStop(lt) { daySite(lt, { mode: 'dusk', spin: .3, camp: false }); crew(-3.2, 0, lt, 0, { f: 1, arms: 'push', expr: 'angry' }); salem(3.2, 0, lt, { f: -1, arms: 'shield', expr: 'angry' });
    const dx = KEY(lt, [[0, 3], [.7, 0]]); abuNasser(dx, 0, lt, { f: -1, walk: lt < .7, walkPh: WP(3 - dx), arms: 'vee', expr: 'angry', talk: .9 }); tPill('تكفون هدّوا!', .5, .2, kin(lt, .9)); },
  // 52 «وبعد ما يهدأ الوضع، تعرف إن سالم يرسل كل معاشه لأبوه المريض» Salem sits, thinking of his sick father
  reveal(lt) { daySite(lt, { mode: 'dusk', spin: .2, camp: false }); npcSit(-1, lt, { f: 1, robe: '#5D8A4A', armC: '#5D8A4A', beard: '#2A2220', tbc: '#FFFFFF', expr: 'sad', arms: 'low', seed: 2.2 }); coinPile(1, .1, 6, 1.2);
    thought(.66, .3, 170, kin(lt, .6), () => inBubble(60, 1.6, () => { rect(-3, .2, 6, .6, '#8A4A3A', .03); rot(.5, .9, -1.5708, () => villager(.5, .9, lt, { beard: '#D8D4CC', expr: 'sad', arms: 'stand', h: 2.6 })); })); },
  // 53 «وإن اللي تهاوش معه، عنده سبعة عيال ينتظرونه» the angry man softens; thought bubble with seven kids
  sevenKids(lt) { daySite(lt, { mode: 'dusk', spin: .2, camp: false }); crew(-2, 0, lt, 0, { f: 1, arms: 'low', expr: EXP(lt, [[0, 'angry'], [1, 'sad']]), look: [1, .4] });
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
  careful(lt) { daySite(lt, { mode: 'dusk', spin: 0 }); const w = crew(3, 0, lt, 2, { f: -1, arms: 'present', expr: 'worried' }); const out = kin(lt, 1, .3); if (out < 1) { lantern(w.hf[0] - .2, w.hf[1] - .9, lt, 1.1); } else smoke(w.hf[0] - .2, w.hf[1] - .5, lt, .5, 3);
    host(-2, 0, lt, { f: 1, arms: GEST(lt, [[0, 'low'], [.4, 'shake']]), expr: 'angry', talk: .7 }); tPill('لا نار!', .5, .2, kin(lt, .6), { foot: '#E2463A' }); },
  // 62 «فما أحد يقرب، وما أحد يولّع شي» wide: crew in a semicircle at a safe distance, foreground you
  nobody(lt) { daySite(lt, { mode: 'dusk', spin: 0 }); for (let i = 0; i < 6; i++) crew(-12 + i * 1.6 + (i > 2 ? 15 : 0), 0, lt + i, i, { f: i > 2 ? -1 : 1, arms: 'cross', expr: 'worried', h: 3.1 });
    fgAt(.2, .56, 165, () => host(0, 0, lt, { f: 1, arms: 'clutch', expr: 'worried', look: [1, .4] }), lt); },
  // 63 «والحفارين يفتحون الصمام شوي شوي» the driller turns the wellhead wheel slowly
  valve(lt) { desert(lt, { mode: 'dusk' }); layer(.6, () => rig(-8, lt, { spin: 0 })); wellhead(0, lt, { s: 1.5, turn: lt * .8 }); driller(-2.4, 0, lt, { f: 1, arms: [[2.2, .4], [2.0, .6]], expr: 'think' });
    host(6.6, 0, lt, { f: -1, arms: 'clutch', expr: 'wide' }); },
  // 64 «وفجأة… سائل أسود يندفع من الأنبوب!» THE GUSH: a black jet slams out, splash, crew jump, flash
  gush(lt) { desert(lt, { mode: 'dusk' }); layer(.6, () => rig(-8, lt, { spin: 0 })); const p = wellhead(0, lt, { s: 1.5, turn: 2 }); oilJet(p, 1, lt, kin(lt, .25, .3) * 1.4, 0, { v: 4 }); pit(10, 3, kin(lt, .5, 3), OW.oil, lt);
    driller(-2.4, 0, lt, { f: 1, arms: GEST(lt, [[0, 'pull'], [.3, 'up']]), expr: 'joy', hop: sinp(lt, .3, .7) * .2 }); host(-5, 0, lt, { f: 1, arms: GEST(lt, [[0, 'clutch'], [.35, 'up']]), expr: EXP(lt, [[0, 'wide'], [.6, 'joy']]), hop: sinp(lt, .35, .8) * .25 });
    tintC('255,240,210', .4 * pulse(lt, .25, .05, .5)); },
  // 65 «نفط! نفط حقيقي!» everyone cheering, oil drops raining, jumping
  oilReal(lt) { desert(lt, { mode: 'dusk' }); const p = wellhead(-6, lt, { s: 1.5, turn: 2 }); oilJet(p, 1, lt, 1.3, 0, { v: 4 }); for (let i = 0; i < 3; i++) crew(-1 + i * 2.2, 0, lt + i, i, { f: -1, arms: 'pump', expr: 'joy', hop: Math.abs(Math.sin(lt * 6 + i)) * .25 });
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
