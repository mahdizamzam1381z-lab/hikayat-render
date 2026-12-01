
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
