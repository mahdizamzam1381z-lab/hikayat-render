
// ---------------- scenes per shot — «لو كنت في الكويت سنة الهدامة 1934» (hadama-long, 16:9 1920x1080, 30 Nov 2026) ----------------
const pulse = (lt, at, up = .08, dn = .3) => lt < at ? 0 : lt < at + up ? (lt - at) / up : Math.max(0, 1 - (lt - at - up) / dn);
const sinp = (lt, a, b) => (lt > a && lt < b) ? Math.sin(Math.PI * (lt - a) / (b - a)) : 0;
const WP = (dx, h = HH) => Math.abs(dx) / (.14 * h / 1.8);
const kin = (lt, a, d = .4) => clamp((lt - a) / d);
const shiver = (lt, k = 1) => Math.sin(lt * 38) * .012 * k;
function tintC(col, a) { g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); }
function scene(s, lt, t) { const n = s.n, d = s.d; T = t; const L = n === 'loop' ? lt - d : lt; if (n === 'loop') T = t - DUR; const fn = SC[n]; if (fn) fn(L, d); }
// the family room (mud walls, chandal ceiling); o.sag bends the ceiling around o.sx, o.drips = [[x, phase]], o.streams = [x]
function mudRoom(lt, o = {}) { const ceil = o.ceil ?? 6.6, sag = o.sag || 0, sx = o.sx ?? 0; const cy = (x) => ceil - sag * bump(x, sx, 5);
  g.fillStyle = '#2A1E16'; g.fillRect(0, 0, W, H); rect(-40, 0, 80, ceil + 2, HD.wall, 0); for (let i = 0; i < 6; i++) line([-40, 1.1 + i * 1.05], [40, 1.2 + i * 1.05], 'rgba(110,80,50,.14)', .05);
  if (o.wetWall) { const gr = g.createLinearGradient(0, Y(ceil), 0, Y(ceil - 3)); gr.addColorStop(0, 'rgba(60,40,25,.45)'); gr.addColorStop(1, 'rgba(60,40,25,0)'); g.fillStyle = gr; g.fillRect(0, Y(ceil + 2), W, (5) * cam.s); }
  const nx = o.niche ?? -5.5; shape([[nx - .8, 2.6], [nx + .8, 2.6], [nx + .8, 4.2], [nx, 4.9], [nx - .8, 4.2]], mixc(HD.wall, '#000000', .3), .04); oilLamp(nx, 2.62, lt, 1); glow(nx, 3.1, 3.2, 'rgba(255,190,100,A)', .4);
  const pts = []; for (let x = -40; x <= 40; x += .5) pts.push([x, cy(x)]); g.beginPath(); g.moveTo(X(-40), Y(ceil + 12)); for (const p of pts) g.lineTo(X(p[0]), Y(p[1])); g.lineTo(X(40), Y(ceil + 12)); g.closePath(); g.fillStyle = '#5A4030'; g.fill();
  g.strokeStyle = HD.mat; g.lineWidth = .14 * cam.s; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1] + .32)) : g.moveTo(X(p[0]), Y(p[1] + .32))); g.stroke();
  for (let x = -24; x <= 24; x += .9) circ(x, cy(x) + .1, .17, HD.pole, .02);
  if (o.crack) { const c = clamp(o.crack); g.save(); g.strokeStyle = '#1E140C'; g.lineWidth = 5 * K; g.beginPath(); let px = sx - 2.2, py = cy(sx - 2.2) + .4; g.moveTo(X(px), Y(py)); for (let i = 0; i < 10 * c; i++) { px += .45; py = cy(px) + .4 + (i % 2 ? .25 : -.1); g.lineTo(X(px), Y(py)); } g.stroke(); g.restore(); }
  shape([[-40, -60], [-40, 0], [40, 0], [40, -60]], HD.floor, 0); rect(-40, -.12, 80, .12, '#5E4834', 0);
  if (o.bed !== false) { rect(-1.5, 0, 5.2, .34, '#7A3A3A', .03); for (let i = 0; i < 6; i++) rect(-1.3 + i * .85, .05, .4, .24, '#B8863A', 0); }
  for (const [dx, ph] of (o.drips || [])) drip(dx, cy(dx), .05, lt, ph, o.rate || 1.4);
  for (const sx2 of (o.streams || [])) { stream(sx2, cy(sx2), .02, lt, o.sw || .1); rings(sx2, .02, fr(lt * 2), .5, '170,200,230'); }
  if (o.puddle) ell(o.px ?? 1, -.15, o.puddle, .18, `rgba(${HD.water},.6)`, 0); return cy; }
// roof pieces falling at lt=at from (x, y0), then a dust cloud
function chunks(x, y0, lt, at, n = 7, s = 1) { const q = lt - at; if (q < 0) return; for (let i = 0; i < n; i++) { const off = (i - n / 2) * .55 * s, tq = Math.max(0, q - i * .03), py = Math.max(.25, y0 - 4.9 * tq * tq * (1 + i * .08)), px = x + off + tq * off * .5;
    rot(px, py, tq * (i % 2 ? 2 : -2), () => { shape([[px - .4 * s, py - .2 * s], [px + .45 * s, py - .25 * s], [px + .35 * s, py + .2 * s], [px - .3 * s, py + .25 * s]], i % 3 ? HD.wet : '#6A4A30', .04); if (i % 3 === 0) line([px - .7 * s, py], [px + .7 * s, py + .1], HD.pole, .1 * s); }); }
  puff(x, 0, clamp((q - .25) / 1.2), 3.4 * s, '150,130,105'); puff(x + 1.5, 0, clamp((q - .35) / 1.3), 2.6 * s, '150,130,105'); }
// mother (abaya) and the neighbour أبو صالح
function mother(x, y, lt, o = {}) { return wife(x, y, lt, { h: 3.1, ...o }); }
function abuSaleh(x, y, lt, o = {}) { return villager(x, y, lt, { robe: '#5A6A7A', armC: '#5A6A7A', beard: '#5A4A40', tbc: '#E8E0D0', ...o }); }
// night street: fareej in the rain (wet houses, lit windows, merzam spouts), flood level lvl
function streetNight(lt, o = {}) { rainSky(lt, { mode: o.mode || 'night' }); fareej(lt, { night: o.mode !== 'dawn', flow: o.flow ?? true, lit: true }); }
function streetFront(lt, lvl, o = {}) { floodW(lt, lvl, { flow: o.flow ?? 1, debris: o.debris ?? 3, a: o.a }); }
// mother sitting, pouring from a dallah
function motherPour(x, lt) { const r = wifeSit(x, lt, { f: 1, expr: 'happy', look: [1, -.2], arms: 'present' }); dallah2(r.hf[0] + .15, r.hf[1] - .1, 1.2, -.5 - .2 * Math.sin(lt * 2)); finjan(x + 1.3, .05, 1.4, 1); plate(x + .6, .05, .6, { rice: false }); return r; }
// roof cutaway (world coords around 0): o.k1 poles, o.k2 basjeel+mat, o.k3 mud, o.wet 0..1 darkening, o.sag bend
function roofCut(lt, o = {}) { g.fillStyle = '#231C1E'; g.fillRect(0, 0, W, H); const sag = o.sag || 0, cy = (x) => -sag * bump(x, 0, 7);
  rect(-8, -4, 1.4, 6, HD.wall, .05); rect(6.6, -4, 1.4, 6, HD.wall, .05);
  if (o.k1 > 0) for (let i = 0; i < 9; i++) { const x = -6.4 + i * 1.6; circ(x, cy(x) + 0, .38 * back(o.k1), HD.pole, .04); circ(x, cy(x), .2 * back(o.k1), '#6A4A32', 0); }
  if (o.k2 > 0) { const top = .5; g.save(); g.globalAlpha = clamp(o.k2); for (let x = -7.2; x < 7.2; x += .5) rect(x, cy(x) + .38, .45, .22, '#D8B870', .02); for (let x = -7.2; x < 7.2; x += .5) rect(x, cy(x) + .6, .5, .12, '#A88A50', 0); g.restore(); }
  if (o.k3 > 0) { const th = 1.9 * clamp(o.k3), wq = o.wet || 0; const pts = []; for (let x = -7.4; x <= 7.4; x += .4) pts.push([x, cy(x) + .72]); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); for (let i = pts.length - 1; i >= 0; i--) g.lineTo(X(pts[i][0]), Y(pts[i][1] + th)); g.closePath();
    g.fillStyle = mixc('#B08A5E', '#5A3E26', wq); g.fill(); g.strokeStyle = 'rgba(30,20,10,.6)'; g.lineWidth = 3 * K; g.stroke(); const r = mulberry(6); for (let i = 0; i < 40 * clamp(o.k3); i++) { const x = -7 + r() * 14; line([x, cy(x) + .9 + r() * (th - .3)], [x + .3, cy(x) + 1 + r() * (th - .3)], 'rgba(230,200,120,.5)', .03); }
    if (wq > 0) { for (let j = 0; j < 10; j++) { const x = -6.5 + j * 1.45, q = fr(lt * .8 + j * .3); ell(x, cy(x) + .72 + th * (1 - q), .08, .13, 'rgba(160,190,220,.9)', .01); } rainFx(lt, .5); } }
  shape([[-40, -60], [-40, -4], [40, -4], [40, -60]], '#3A2E28', 0); }
// you asleep on the mattress (head on the pillow at the left, face up)
function lyingHost(lt, expr) { ell(-.6, .5, .55, .22, '#E8D8B8', .03); rot(3.2, .42, -1.5708, () => host(3.2, .42, lt, { arms: 'stand', expr, look: [1, 0] })); rect(.4, .3, 3.1, .58, '#8A4A3A', .03); }
// seated families across [x0, x1] (mosque / shelter), optional shivering
function crowdSit(lt, x0, x1, sd = 0, shv = false) { let i = 0; for (let x = x0; x <= x1; x += 2.3, i++) { const k = (i + sd) % 4, tl = shv ? shiver(lt + i, 1.5) : 0;
    if (k === 0) npcSit(x, lt + i, { f: i % 2 ? 1 : -1, robe: ROBES[(i + sd) % 8], beard: i % 3 ? '#3A2E28' : '#D8D4CC', expr: shv ? 'sad' : 'worried', tilt: tl, seed: i });
    else if (k === 1) wifeSit(x, lt + i, { f: i % 2 ? 1 : -1, expr: 'worried', tilt: tl });
    else if (k === 2) child(x, 0, lt + i, i, { f: i % 2 ? 1 : -1, h: 1.8, arms: 'cross', expr: shv ? 'sad' : 'worried', tilt: tl });
    else npcSit(x, lt + i, { f: i % 2 ? 1 : -1, robe: ROBES[(i + 3) % 8], expr: 'think', tilt: tl, seed: i + 4 }); } }
// a whitewashed public building (school / government office)
function govBuilding(x, lt) { shadow(x, 0, 9, .25); rect(x - 8, 0, 16, 6, HD.gyps, .05); rect(x - 8.2, 6, 16.4, .4, HD.gypsD, .04); for (let i = 0; i < 6; i++) { const wx = x - 6.6 + i * 2.6; if (i === 2 || i === 3) continue; rect(wx - .5, 3, 1, 1.6, '#4A5A6A', .04); rect(wx - .5, .9, 1, 1.4, '#4A5A6A', .04); }
  shape([[x - 1.4, 0], [x - 1.4, 3.2], [x, 4.2], [x + 1.4, 3.2], [x + 1.4, 0]], '#5E3C22', .04); glow(x, 1.6, 2.2, 'rgba(255,190,100,A)', .3); }
// grey (or clear) day lane: wet mud houses in the back, ground
function dayLane(lt, o = {}) { if (o.sky !== false) rainSky(lt, { mode: 'day' }); if (o.houses !== false) layer(.6, () => { shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#6A5038', 0); for (let i = 0; i < 8; i++) mudHome(-26 + i * 7, 6.2, 3.6 + (i % 3) * .7, { wet: true, win: true, merz: 1, flow: o.flow ?? .4, lt, col: mixc(HD.wet, '#556070', .15) }); });
  shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], '#7A5E42', 0); rect(-90, -.15, 180, .15, '#5A4430', 0); }
// a day card (calendar leaf) at screen fraction
function dayCard(sx, sy, txt, k) { if (k <= 0) return; UI.push(() => { const kk = back(clamp(k)); g.save(); g.translate(sx * W, sy * H); g.scale(kk, kk); const w = 210 * K, h = 230 * K; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-w / 2 + 8 * K, -h / 2 + 10 * K, w, h);
  g.fillStyle = '#F4EEDC'; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = '#B0302A'; g.fillRect(-w / 2, -h / 2, w, 56 * K); g.font = `800 ${64 * K}px Taj, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillStyle = '#2A1E14'; g.fillText(txt, 0, 30 * K); g.restore(); }); }
// your own house: right half of the roof fallen in (k grows the damage)
function halfHouse(x, lt, k = 1) { mudHome(x - 4, 9, 4.8, { wet: true, door: true, dx: .3, open: .8, win: false }); const q = clamp(k); shape([[x + .6, 4.8], [x + 5.2, 4.8], [x + 5.2, 4.8 - 3 * q], [x + 3.5, 4.8 - 2.2 * q], [x + 1.6, 4.8 - 1.2 * q]], '#3A2A1E', .04);
  for (let i = 0; i < 4; i++) line([x + 1.4 + i * 1, 4.6 - .6 * q * i], [x + 2.2 + i * 1, 4.2 - .8 * q * i], HD.pole, .12); ell(x + 3, .3, 2.2, .5 * q, '#6A4E36', .04); }
function sunRays(lt, q) { if (q <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const a = .5 + i * .12 + Math.sin(lt * .4 + i) * .02; g.fillStyle = `rgba(255,230,170,${.06 * q})`; g.beginPath(); g.moveTo(W * .8, -20); g.lineTo(W * .8 - Math.cos(a) * W * 1.5 - 60 * K, Math.sin(a) * W * 1.5); g.lineTo(W * .8 - Math.cos(a) * W * 1.5 + 60 * K, Math.sin(a) * W * 1.5); g.fill(); } g.restore(); }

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
    rect(-40, 0, 80, 2.6, '#6E5440', .04); shape([[-40, -60], [-40, 0], [40, 0], [40, -60]], '#5A4432', 0);
    hostCarry(-3, 0, lt, { f: 1, expr: EXP(lt, [[0, 'worried'], [1.05, 'wide']]), look: [1, .4] }); mother(-5.6, 0, lt, { f: 1, arms: GEST(lt, [[0, 'stand'], [1.1, 'cheeks']]), expr: EXP(lt, [[0, 'worried'], [1.1, 'wide']]) });
    rainFx(lt, 1.2); flash(lt, [1.0], .5); tPill('طاااخ!', .68, .2, kin(lt, 1.05), { foot: '#E2463A', fs: 80 }); },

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
