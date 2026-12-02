
// ================= well7-long world: Dammam Well No. 7, Dhahran 1937–1939 — code-drawn only (1 Dec 2026) =================
const OW = { steel: '#3A3A46', steelL: '#5A5A68', rust: '#8A4A2A', wood: '#8A6040', woodD: '#5E3E26', canvas: '#E8DCC0', canvasD: '#C8B898',
  mud: '#4A3A2E', oil: '#0E0C0A', oilH: 'rgba(120,110,100,.55)', gas: '200,196,190', lamp: 'rgba(255,200,110,A)', lime: '#D8C49C', limeD: '#B49C74' };
// ---------- Jabal Dhahran: low limestone hills behind the rig ----------
function jabal(lt, o = {}) { const n = o.night; layer(o.p ?? .35, () => { const col = n ? '#2E2C46' : (o.col || '#C9A87A'), cd = n ? '#24223A' : mixc(o.col || '#C9A87A', '#000000', .14);
  for (const [x0, w, h] of [[-30, 9, 3.2], [-19, 7, 4.4], [-9, 10, 3.6], [3, 8, 4.8], [13, 9, 3.4], [24, 8, 4.0]]) { const pts = [[x0, 0]]; for (let i = 0; i <= 12; i++) { const q = i / 12; pts.push([x0 + w * q, h * Math.pow(Math.sin(Math.PI * q), .7) * (1 + .06 * Math.sin(q * 17 + x0))]); } pts.push([x0 + w, 0]); shape(pts, col, .03);
    line([x0 + w * .3, h * .55], [x0 + w * .7, h * .62], cd, .08); } }); }
// ---------- the derrick (rig). o: floor height fh, spin (kelly turning), drill 0..1 pipe going down, shake, lights, blow 0..1 (blowout plume), flow (oil on floor) ----------
function rig(x, lt, o = {}) { const s = o.s || 1, fh = 1.7 * s, top = fh + 12 * s, sh = (o.shake || 0) * Math.sin(lt * 47) * .06; x += sh;
  shadow(x, 0, 4.5 * s, .3);
  // substructure (wooden/steel base) + drill floor
  rect(x - 3.6 * s, 0, 7.2 * s, fh, OW.woodD, .05); for (let i = 0; i < 4; i++) { line([x - 3.6 * s + i * 2.4 * s, 0], [x - 1.2 * s + i * 2.4 * s, fh], OW.wood, .1 * s); line([x - 1.2 * s + i * 2.4 * s, 0], [x - 3.6 * s + i * 2.4 * s, fh], OW.wood, .1 * s); }
  rect(x - 4 * s, fh, 8 * s, .3 * s, OW.wood, .05);
  // derrick legs + girts + braces
  const L = (q) => lerp(x - 3.0 * s, x - .5 * s, q), R = (q) => lerp(x + 3.0 * s, x + .5 * s, q), Yq = (q) => fh + .3 * s + (top - fh - .3 * s) * q;
  for (const lg of [[x - 3.0 * s, x - .5 * s], [x + 3.0 * s, x + .5 * s]]) line([lg[0], fh + .3 * s], [lg[1], top], OW.steel, .2 * s);
  for (let i = 1; i <= 9; i++) { const q = i / 10, q0 = (i - 1) / 10; line([L(q), Yq(q)], [R(q), Yq(q)], OW.steel, .08 * s); line([L(q0), Yq(q0)], [R(q), Yq(q)], OW.steelL, .05 * s); line([R(q0), Yq(q0)], [L(q), Yq(q)], OW.steelL, .05 * s); }
  // crown block + cable + travelling block + kelly
  rect(x - .9 * s, top, 1.8 * s, .45 * s, OW.steel, .04); const dq = o.drill ?? (.5 + .5 * Math.sin(lt * .4)); const tb = top - 1.5 * s - (top - fh - 4.2 * s) * clamp(dq);
  line([x - .25 * s, top], [x - .25 * s, tb + .5 * s], '#22222A', .04 * s); line([x + .25 * s, top], [x + .25 * s, tb + .5 * s], '#22222A', .04 * s);
  rect(x - .45 * s, tb, .9 * s, .7 * s, '#C9973E', .04); line([x, tb], [x, tb - .5 * s], '#22222A', .06 * s);
  const kb = fh + .3 * s; rect(x - .16 * s, kb, .32 * s, tb - .5 * s - kb, '#6A6A74', .03);
  const sp = (o.spin ?? 1) * lt * 6; for (let j = 0; j < 8; j++) { const yy = kb + fr(j / 8 + sp * .05) * (tb - .5 * s - kb); line([x - .16 * s, yy], [x + .16 * s, yy + .12 * s], 'rgba(255,255,255,.35)', .04 * s); }
  // rotary table
  ell(x, kb + .05, 1.0 * s, .22 * s, '#2A2A30', .04); for (let j = 0; j < 4; j++) { const a = sp + j * 1.57; line([x + Math.cos(a) * .9 * s, kb + .05 + Math.sin(a) * .18 * s], [x, kb + .05], 'rgba(200,200,210,.5)', .05 * s); }
  // lights at night
  if (o.lights) for (const q of [.15, .45, .75]) { const ly = Yq(q); glow(L(q), ly, .8 * s, OW.lamp, .35); circ(L(q), ly, .12 * s, '#FFE6A8', .02); glow(R(q), ly, .8 * s, OW.lamp, .35); circ(R(q), ly, .12 * s, '#FFE6A8', .02); }
  if (o.blow) blowPlume(x, kb, top + 3 * s, lt, o.blow, s);
  return { fh: kb, top, x }; }
// mud + gas blowout: dark mud column, grey gas billows, falling clots
function blowPlume(x, y0, y1, lt, k, s = 1) { if (k <= 0) return; const hh = (y1 - y0) * clamp(k * 1.4), r = mulberry(21);
  for (let j = 0; j < 34; j++) { const q = fr(lt * 1.3 + j / 34), yy = y0 + q * hh * 1.05, w = (.5 + q * 2.6) * s; ell(x + Math.sin(j * 2.1 + lt * 3) * .9 * s * q, yy, w, w * .75, `rgba(${OW.gas},${.62 * (1 - q * .8) * k})`, 0); }
  g.save(); g.lineCap = 'round'; for (let j = 0; j < 11; j++) { const a = (j - 5) * .07; g.strokeStyle = `rgba(${j % 2 ? '40,30,22' : '62,48,34'},${.95 * k})`; g.lineWidth = (.32 + .14 * Math.sin(lt * 20 + j)) * cam.s * s; g.beginPath(); g.moveTo(X(x + (j - 5) * .05 * s), Y(y0)); g.lineTo(X(x + Math.sin(a) * hh + Math.sin(lt * 9 + j) * .3), Y(y0 + hh * (.8 + .2 * Math.sin(lt * 5 + j)))); g.stroke(); } g.restore();
  for (let j = 0; j < 40; j++) { const q = fr(lt * .9 + r()), dx = (r() - .5) * 14 * s, px = x + dx * q, py = y0 + hh * (1 - q * q) - q * 3 * s; if (py > 0) ell(px, py, .14 * s, .2 * s, `rgba(58,44,32,${.9 * k})`, 0); } }
// steam boiler with chimney + engine shed (left/right of rig)
function boiler(x, lt, o = {}) { const s = o.s || 1; shadow(x, 0, 2.6 * s, .25); rect(x - 2.2 * s, .4 * s, 4.4 * s, 1.8 * s, '#4A4A52', .05); ell(x - 2.2 * s, 1.3 * s, .35 * s, .9 * s, '#5A5A64', .04);
  for (const dx of [-1.2, 0, 1.2]) line([x + dx * s, .4 * s], [x + dx * s, 2.2 * s], 'rgba(0,0,0,.25)', .05 * s); rect(x + 1.2 * s, 2.2 * s, .5 * s, 3.2 * s, '#2E2E36', .04);
  rect(x - 1.8 * s, 0, .3 * s, .4 * s, '#2E2E36', 0); rect(x + 1.5 * s, 0, .3 * s, .4 * s, '#2E2E36', 0); if (o.fire !== false) { glow(x - 1.4 * s, .9 * s, 1.2 * s, 'rgba(255,120,40,A)', .5); rect(x - 1.7 * s, .6 * s, .6 * s, .5 * s, '#FF9A3A', .03); }
  for (let j = 0; j < 6; j++) { const q = fr(lt * (o.rate || .5) + j / 6); ell(x + 1.45 * s + Math.sin(q * 5 + j) * .4 * s + q * 2 * s, 5.4 * s + q * 4 * s, (.3 + q * 1.1) * s, (.3 + q * .9) * s, `rgba(${o.night ? '150,150,160' : '235,235,235'},${.6 * (1 - q)})`, 0); } }
function engineShed(x, w, h, o = {}) { shadow(x + w / 2, 0, w * .6, .22); rect(x, 0, w, h, o.col || '#8A8A90', .05); for (let i = 1; i < w / .4; i++) line([x + i * .4, 0], [x + i * .4, h], 'rgba(0,0,0,.12)', .03); shape([[x - .3, h], [x + w + .3, h], [x + w / 2, h + 1]], '#6A6A70', .04);
  if (o.lit) { rect(x + w * .35, h * .3, w * .3, h * .35, '#FFD27A', .03); glow(x + w / 2, h * .45, 2, OW.lamp, .35); } }
// pipe rack, single pipe, mud pit, oil pit
function pipes(x, y, n = 5, len = 5) { for (let i = 0; i < n; i++) { const yy = y + .22 + (i % 3) * .26, xx = x + (i % 2) * .1; rect(xx, yy - .12, len, .24, '#5A5A64', .02); circ(xx + len, yy, .12, '#2A2A30', .02); } rect(x + .4, y, .2, .9, OW.woodD, .02); rect(x + len - .6, y, .2, .9, OW.woodD, .02); }
function pit(x, w, lvl, col = OW.mud, lt = 0) { ell(x, 0, w, .45, '#6A5038', .04); ell(x, .02, w * .9, .36 * clamp(lvl + .2), col, 0); if (col === OW.oil) { ell(x - w * .3, .08, w * .25, .06, OW.oilH, 0); for (let j = 0; j < 3; j++) rings(x + (j - 1) * w * .3, .05, fr(lt * .8 + j / 3), .6, '160,150,140'); } }
// wellhead (valves) at x, side outlet to the right; o.turn rotates the wheel; returns outlet point
function wellhead(x, lt, o = {}) { const s = o.s || 1; rect(x - .35 * s, 0, .7 * s, 2.2 * s, '#B8BCC4', .05); for (const yy of [.5, 1.2, 1.9]) rect(x - .55 * s, yy * s, 1.1 * s, .22 * s, '#8A8E96', .04);
  rect(x + .35 * s, 1.15 * s, 3.2 * s, .4 * s, '#9A9EA6', .04); rect(x + 3.4 * s, 1.05 * s, .25 * s, .6 * s, '#7A7E86', .03);
  valveWheel(x, 2.55 * s, .55 * s, o.turn || 0); return [x + 3.65 * s, 1.35 * s]; }
function valveWheel(x, y, r, a, col = '#C0342A') { g.save(); g.strokeStyle = OL; g.lineWidth = Math.max(1, .05 * cam.s); g.beginPath(); g.arc(X(x), Y(y), r * cam.s, 0, 6.3); g.lineWidth = .16 * cam.s * r / .55; g.strokeStyle = col; g.stroke();
  for (let j = 0; j < 4; j++) { const aa = a + j * Math.PI / 2; line([x, y], [x + Math.cos(aa) * r, y + Math.sin(aa) * r], col, .08 * r / .55); } g.restore(); circ(x, y, .1 * r / .55, '#7A2018', .02); }
// oil jet: from outlet p going dir, k strength (0..1.5); black glossy arc + spray + splash at ground y gy
function oilJet(p, dir, lt, k = 1, gy = 0, o = {}) { if (k <= 0) return; const v = (o.v || 3.2) * k, pts = []; const tmax = (v * .5 + Math.sqrt(v * v * .25 + 2 * 9.8 * (p[1] - gy + .01))) / 9.8;
  for (let i = 0; i <= 18; i++) { const t = i / 18 * tmax; pts.push([p[0] + dir * v * t * 1.2, p[1] + v * .5 * t - 4.9 * t * t]); }
  g.save(); g.lineCap = 'round'; for (const [col, w] of [[OW.oil, .34], ['rgba(70,60,52,.9)', .16]]) { g.strokeStyle = col; g.lineWidth = w * cam.s * Math.min(1.3, k); g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(X(q[0] + Math.sin(lt * 30 + i) * .02), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1]))); g.stroke(); } g.restore();
  const e = pts[pts.length - 1]; for (let j = 0; j < 4; j++) { const q = fr(lt * 2.4 + j / 4); for (let m = 0; m < 5; m++) { const a = .4 + m * .55; ell(e[0] + Math.cos(a) * q * 1.4 * k, gy + Math.sin(a) * q * 1.2 * k - q * q * .8, .1, .1, `rgba(14,12,10,${1 - q})`, 0); } }
  const r = mulberry(5); for (let j = 0; j < 14; j++) { const q = fr(lt * 1.3 + r()), px = p[0] + dir * (r() * 2 + q * 3) * k, py = p[1] + .3 + q * 2.5 * k - q * q * 3 * k; ell(px, py, .07, .07, `rgba(20,18,16,${.8 * (1 - q)})`, 0); } return e; }
// borehole cross-section card: ground at y 0, depth scale dk world units per 100 m; o.depth (m) of the bit, o.stuck/o.snap/o.lost/o.cave/o.oil flags 0..1
const BORE = { dk: .62 };
function boreCut(lt, o = {}) { g.fillStyle = '#1A1612'; g.fillRect(0, 0, W, H); sky(lt, o.mode || 'day'); const dk = o.dk || BORE.dk, depth = o.depth ?? 1382, by = -depth / 100 * dk;
  const lay = [['#C9A27A', 0], ['#B08A62', -1.4], ['#9A7656', -3.2], ['#7E6450', -5.1], ['#6A5446', -6.8], ['#5A4A40', -8.2], ['#3E3836', -9.1]]; shape([[-60, 0], [60, 0], [60, -80], [-60, -80]], lay[0][0], 0);
  for (let i = 1; i < lay.length; i++) { const yy = lay[i][1] * dk / .62; const pts = [[-60, yy]]; for (let x = -60; x <= 60; x += 2) pts.push([x, yy + .25 * Math.sin(x * .3 + i)]); pts.push([60, -80], [-60, -80]); shape(pts, lay[i][0], 0); }
  const r = mulberry(8); for (let i = 0; i < 120; i++) { const x = -20 + r() * 40, y = -r() * 10; ell(x, y, .08 + r() * .1, .05, 'rgba(0,0,0,.12)', 0); }
  rect(-.35, by, .7, -by, '#1E1A16', .03); // hole
  const pd = by + (o.lost ? 0 : .1), pipeTop = 0; if (!o.noPipe) rect(-.1, pd + .3, .2, pipeTop - pd - .3 + .6, o.stuck ? `rgb(${170 + 80 * Math.abs(Math.sin(lt * 9))},70,60)` : '#8A8A94', .02);
  const bitY = o.lost ? pd + .3 - clamp(o.lost) * 2 : pd + .3; shape([[-.25, bitY], [.25, bitY], [.12, bitY - .35], [-.12, bitY - .35]], '#C9973E', .02); circ(0, bitY - .38, .1, '#C9973E', .02);
  if (o.cave) { const q = clamp(o.cave); for (let j = 0; j < 6; j++) { const yy = by * .6 + j * .3 - q * j * .2, xx = (j % 2 ? .3 : -.3) * (1 - q); shape([[xx - .2, yy], [xx + .2, yy + .05], [xx + .15, yy - .2], [xx - .15, yy - .25]], '#7E6450', .02); } }
  if (o.oil) { const q = clamp(o.oil); ell(0, by - .6, 3.2 * q + .2, .6 * q + .1, 'rgba(14,12,10,.9)', 0); rect(-.3, by, .6, -by * q, 'rgba(14,12,10,.92)', 0); }
  return by; }
function eiffel(x, y, h, col = 'rgba(40,40,60,.75)') { const w = h * .36; shape([[x - w / 2, y], [x - w * .12, y + h * .45], [x - w * .04, y + h * .95], [x, y + h], [x + w * .04, y + h * .95], [x + w * .12, y + h * .45], [x + w / 2, y], [x + w * .28, y], [x, y + h * .25], [x - w * .28, y]], col, .02);
  line([x - w * .2, y + h * .3], [x + w * .2, y + h * .3], col, .04 * h / 3); line([x - w * .1, y + h * .6], [x + w * .1, y + h * .6], col, .03 * h / 3); }
// camp: bunkhouses (wood), barasti huts (palm frond), canvas tents, water tank
function bunk(x, w, h, o = {}) { shadow(x + w / 2, 0, w * .55, .2); rect(x, .2, w, h, o.col || '#B89870', .05); for (let i = 1; i < h / .35; i++) line([x, .2 + i * .35], [x + w, .2 + i * .35], 'rgba(60,40,20,.18)', .03);
  shape([[x - .3, h + .2], [x + w + .3, h + .2], [x + w + .1, h + .7], [x - .1, h + .7]], '#6A5A4A', .04); for (let i = 0; i < Math.floor(w / 1.6); i++) { const wx = x + .6 + i * 1.6; rect(wx, h * .45, .7, .7, o.lit ? '#FFD27A' : '#3A4450', .03); if (o.lit) glow(wx + .35, h * .45 + .35, 1.1, OW.lamp, .3); }
  rect(x + w - 1, .2, .7, 1.6, '#5E3E26', .03); for (let i = 0; i < Math.ceil(w / .9); i++) rect(x + i * .9, 0, .12, .2, '#5E3E26', 0); }
function barasti(x, w = 3.4, h = 2.4) { shadow(x + w / 2, 0, w * .55, .2); rect(x, 0, w, h, '#B89A62', .05); for (let i = 0; i < w / .18; i++) line([x + i * .18, 0], [x + i * .18, h], 'rgba(90,70,40,.35)', .03); shape([[x - .2, h], [x + w + .2, h], [x + w / 2, h + .9]], '#9A7A48', .04); rect(x + w * .4, 0, w * .25, h * .6, '#3A2A1A', .03); }
function waterTank(x, lt, s = 1) { for (const dx of [-.9, .9]) line([x + dx * s, 0], [x + dx * .7 * s, 3.4 * s], OW.steel, .12 * s); line([x - .8 * s, 1.6 * s], [x + .8 * s, 1.6 * s], OW.steel, .08 * s); rect(x - 1.3 * s, 3.4 * s, 2.6 * s, 1.8 * s, '#9AA0A8', .05); shape([[x - 1.4 * s, 5.2 * s], [x + 1.4 * s, 5.2 * s], [x, 5.8 * s]], '#7A8088', .04); }
function camp(lt, o = {}) { const n = o.night; layer(o.p ?? .28, () => { bunk(-22, 7, 2.6, { lit: n }); barasti(-13); barasti(-8.6, 3); tentB(-3.6, 0, 1, OW.canvas, { dark: n }); tentB(.6, 0, 1.1, OW.canvas, { dark: n }); waterTank(6, lt); bunk(9, 6, 2.4, { lit: n, col: '#C0A07A' }); tentB(17.5, 0, 1, OW.canvas, { dark: n }); barasti(20.5, 3); }); }
// a worker crew member in thobe + ghutra; abuNasser (grey beard, older); salem (your friend, green); driller (American, overalls + hat)
const WK = ['#E8E0CC', '#C8BEA8', '#D8DCE0', '#BFC8B8', '#E0D2B8', '#B8B0A0'];
function wk(x, y, lt, i = 0, o = {}) { const c = WK[i % WK.length]; return npc(x, y, lt, { h: 3.25 - (i % 3) * .08, head: 'arab', tb: false, band: '#2A2A2A', robe: c, armC: c, pants: C.skin, beard: i % 2 ? '#2A2220' : '#4A3A30', seed: 1.1 + i * 1.37, ...o }); }
function abuNasser(x, y, lt, o = {}) { return npc(x, y, lt, { h: 3.3, head: 'arab', tb: false, band: '#2A2A2A', robe: '#B8A888', armC: '#B8A888', pants: C.skin, beard: '#D8D4CC', seed: 3.3, ...o }); }
function salem(x, y, lt, o = {}) { const r = npc(x, y, lt, { h: 3.25, head: 'arab', tb: false, band: '#2A2A2A', robe: '#9DB58A', armC: '#9DB58A', pants: C.skin, beard: '#2A2220', seed: 2.2, ...o }); return r; }
function driller(x, y, lt, o = {}) { return jworker(x, y, lt, { h: 3.25, robe: '#3E5A8A', armC: '#3E5A8A', hat: 'cap', ...o }); }
function mudSplat(r, u, k = 1) { if (k <= 0) return; const rr = mulberry(14); for (let j = 0; j < 9; j++) ell(r.hc[0] + (rr() - .5) * .9 * u, r.hc[1] - .7 * u - rr() * 1.2 * u, .045 * u, .035 * u, `rgba(58,44,32,${.85 * k})`, 0); }
// big screen-space cards: telegram, depth gauge, barrels counter
function telegram(lt, k, o = {}) { if (k <= 0) return; UI.push(() => { const kk = back(clamp(k)); g.save(); g.translate(W * (o.x ?? .5), H * (o.y ?? .45)); g.rotate(-.04); g.scale(kk, kk); const w = 880 * K, h = 460 * K;
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-w / 2 + 14 * K, -h / 2 + 16 * K, w, h); g.fillStyle = '#F2E8C8'; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = '#C9A04A'; g.fillRect(-w / 2, -h / 2, w, 70 * K);
  g.font = `700 ${40 * K}px monospace`; g.fillStyle = '#2A1E14'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('TELEGRAM  —  SAN FRANCISCO 1938', -w / 2 + 30 * K, -h / 2 + 36 * K);
  const typed = 'CONGRATULATIONS'.slice(0, Math.floor(clamp(k * 1.2) * 15)); g.font = `700 ${78 * K}px monospace`; g.textAlign = 'center'; g.fillText(typed, 0, -30 * K);
  if (o.ar && o.ar > 0) { g.font = `800 ${120 * K}px Taj, sans-serif`; g.direction = 'rtl'; g.fillStyle = '#B0302A'; g.globalAlpha = clamp(o.ar); g.fillText('«مبروك»', 0, 120 * K); } g.restore(); }); }
function barrel(x, y, s = 1, col = '#2E4A6A') { shape([[x - .45 * s, y], [x + .45 * s, y], [x + .5 * s, y + .6 * s], [x + .45 * s, y + 1.2 * s], [x - .45 * s, y + 1.2 * s], [x - .5 * s, y + .6 * s]], col, .04); for (const yy of [.25, .95]) line([x - .48 * s, y + yy * s], [x + .48 * s, y + yy * s], 'rgba(0,0,0,.35)', .05 * s); ell(x, y + 1.2 * s, .45 * s, .1 * s, mixc(col, '#FFFFFF', .2), .03); }
function barrelRows(x, y, n, k, s = .8) { const m = Math.floor(n * clamp(k)); for (let i = 0; i < m; i++) { const row = Math.floor(i / 10), c = i % 10; barrel(x + c * 1.0 * s - 4.5 * s + (row % 2) * .5 * s, y + row * 1.05 * s, s, i % 3 ? '#2E4A6A' : '#6A3A2A'); } }
// pipeline on low supports
function pipeline(x0, x1, y = .5, col = '#8A8E96') { for (let x = x0; x <= x1; x += 2.5) { line([x - .2, 0], [x, y], OW.woodD, .1); line([x + .2, 0], [x, y], OW.woodD, .1); } rect(x0, y, x1 - x0, .36, col, .04); line([x0, y + .28], [x1, y + .28], 'rgba(255,255,255,.35)', .05); }
// tanker ship (1939) at x on the water line y
function tanker(x, y, lt, o = {}) { const s = o.s || 1, b = bobY(lt) * s * .5; const P2 = (u, v) => [x + u * s, y + b + v * s];
  shape([P2(-9, 0), P2(9.5, 0), P2(10.5, 2.2), P2(-10, 2.2)], '#2A2A30', .05); rect(x - 10 * s, y + b + 1.7 * s, 20.5 * s, .5 * s, '#8A2A22', 0); rect(x - 9 * s, y + b - .02, 18.5 * s, .4 * s, '#6A1E18', 0);
  rect(x + 4 * s, y + b + 2.2 * s, 4 * s, 1.6 * s, '#E8E4DA', .04); rect(x + 5 * s, y + b + 3.8 * s, 2.2 * s, 1 * s, '#E8E4DA', .04); rect(x + 6.6 * s, y + b + 3.8 * s, .7 * s, 1.8 * s, '#2A2A30', .03); rect(x - 7 * s, y + b + 2.2 * s, 2.4 * s, 1.1 * s, '#E8E4DA', .04);
  for (let i = 0; i < 5; i++) circ(x + 4.6 * s + i * .7 * s, y + b + 3 * s, .14 * s, '#3A4A5A', .02); smoke(x + 6.95 * s, y + b + 5.6 * s, lt, 1.2 * s, 5); line(P2(-1, 2.2), P2(-1, 6), '#2A2A30', .08 * s); }
// hands turning a big valve wheel (no face ever): sleeves white, bisht edge brown-gold
function handsOnWheel(cx, cy, R, a, lt) { valveWheel(cx, cy, R, a, '#B03A2E'); for (const side of [-1, 1]) { const ang = side < 0 ? Math.PI - .55 + a * .12 : .55 + a * .12, hx = cx + Math.cos(ang) * R, hy = cy + Math.sin(ang) * R;
  const ex = hx + side * 1.5, ey = hy - 2.6, sx = ex + side * .6, sy = ey - 3; limb([[sx, sy], [ex, ey], [hx, hy - .2]], '#F4F1E8', .7); line([sx + side * .35, sy], [ex + side * .35, ey], '#7A4A22', .22); line([sx + side * .45, sy], [ex + side * .45, ey], '#E8C25A', .07);
  ell(hx, hy, .42, .34, C.skin, .04); for (let f = 0; f < 4; f++) ell(hx - side * .05 - .24 + f * .16, hy + .3, .08, .16, C.skin, .02); } }
function oilFountain(x, y, h, lt, k = 1) { if (k <= 0) return; const r = mulberry(33); for (let j = 0; j < 46; j++) { const q = fr(lt * 1.1 + r()), side = r() - .5, v = h * (.75 + r() * .35) * k;
  const px = x + side * 5 * q * k, py = y + v * (2 * q - q * q * 1.6); if (py < y - .2) continue; const w = .16 + r() * .2; ell(px, py, w, w * 1.3, `rgba(14,12,10,${.95 - q * .3})`, 0); }
  g.save(); g.strokeStyle = 'rgba(14,12,10,.95)'; g.lineCap = 'round'; g.lineWidth = .45 * cam.s * k; g.beginPath(); g.moveTo(X(x), Y(y)); g.lineTo(X(x + Math.sin(lt * 7) * .15), Y(y + h * .78 * k)); g.stroke(); g.restore();
  for (let j = 0; j < 6; j++) { const q = fr(lt * .5 + j / 6); ell(x + (j - 3) * .5 * q, y + h * .75 * k + q * 1.2, (.6 + q * 1.4) * k, (.4 + q) * k, `rgba(30,26,22,${.45 * (1 - q)})`, 0); } }
// a big plaque «بئر الخير»
function plaque(x, y, s, k = 1) { if (k <= 0) return; rect(x - 2.4 * s, y, 4.8 * s, 2 * s, '#2E4A3A', .06); rect(x - 2.2 * s, y + .2 * s, 4.4 * s, 1.6 * s, '#3E6A4E', .03); UI.push(() => { g.save(); g.globalAlpha = clamp(k); g.font = `800 ${Math.round(.8 * s * cam.s)}px Taj, sans-serif`; g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#F2D06A'; g.fillText('بئر الخير', X(x), Y(y + 1.05 * s)); g.restore(); }); }
// tent interior (canvas walls, pole, lamp)
function tentIn(lt, o = {}) { g.fillStyle = '#2A2018'; g.fillRect(0, 0, W, H); shape([[-40, 0], [40, 0], [40, 6], [0, 9.5], [-40, 6]], o.night ? '#7A6A52' : OW.canvas, 0); for (let i = -10; i <= 10; i++) line([i * 2.2, 0], [i * .6, 9.4], 'rgba(60,45,30,.18)', .06);
  line([0, 0], [0, 9.5], OW.woodD, .22); shape([[-40, -60], [-40, 0], [40, 0], [40, -60]], '#5A4632', 0); rect(-40, -.1, 80, .1, '#3E3022', 0); if (o.night) darkness(o.lx ?? 1.5, o.ly ?? 1.4, o.lr ?? 9, .6); }
