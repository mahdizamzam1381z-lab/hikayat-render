
// ================= hadama-long world: Kuwait, the rain of 1 Ramadan 1353 / Dec 1934 («سنة الهدامة») — code-drawn only =================
const HD = { mud: '#B98C5C', mudD: '#8E6A44', mudL: '#CFA676', wet: '#8A6644', wall: '#C9A273', wallD: '#A88458', floor: '#7E6246',
  pole: '#4A3222', mat: '#C8A060', water: '84,104,122', gyps: '#E4D6B8', gypsD: '#C8B48E', conc: '#B9B6AE', concD: '#8F8C86', night: '#0B1020' };
const fl = (lt, at, up = .06, dn = .5) => lt < at ? 0 : lt < at + up ? (lt - at) / up : Math.max(0, Math.exp(-(lt - at - up) / dn * 2.2));
const bump = (x, c, w) => Math.max(0, 1 - ((x - c) / w) ** 2);
// ---------- sky + weather ----------
function rainSky(lt, o = {}) { const m = o.mode || 'night';
  if (m === 'night') skyGrad('#05070F', '#0E1528', '#1E2A44'); else if (m === 'dawn') skyGrad('#1A2238', '#4A5470', '#8A8A98'); else if (m === 'clear') skyGrad('#6AA8D8', '#B6D6EA', '#EDE2C8'); else skyGrad('#4C5664', '#7C8592', '#A9A79E');
  const cc = m === 'night' ? ['rgba(22,28,44,.96)', 'rgba(32,38,58,.96)'] : m === 'clear' ? ['rgba(255,255,255,.85)', 'rgba(240,244,250,.85)'] : ['rgba(62,68,82,.95)', 'rgba(84,90,104,.95)'];
  layer(.12, () => { for (let i = 0; i < 8; i++) cloud(-30 + i * 8 + Math.sin(lt * .3 + i) * .5 + lt * (o.drift ?? .35), 9.4 + (i % 3) * 1.6, 3 + (i % 2), cc[i % 2]); });
  if (m === 'clear' && o.sun !== false) sunSrc(o.sunX ?? .78, o.sunY ?? .14, .55); }
function rainFx(lt, k = 1, o = {}) { if (k <= 0) return; const r = mulberry(o.seed || 77), n = Math.round(260 * k), wind = o.wind ?? .2, sp = H * (o.sp || 2.4);
  g.save(); g.strokeStyle = `rgba(${o.col || '205,218,238'},${(o.a ?? .42) * Math.min(1, k + .3)})`; g.lineWidth = (o.lw || 2.4) * K; g.lineCap = 'round'; g.beginPath();
  for (let i = 0; i < n; i++) { const x0 = r() * W * 1.3 - W * .25, y0 = r() * H * 2, L = (28 + r() * 46) * K * (o.len || 1), v = .8 + r() * .5; const y = ((y0 + lt * sp * v) % (H + L * 2)) - L; const x = x0 + y * wind; g.moveTo(x, y); g.lineTo(x + L * wind, y + L); }
  g.stroke(); g.restore(); }
function flash(lt, ats, a = .6) { let k = 0; for (const at of ats) { const q = lt - at; if (q < 0 || q > .8) continue; k = Math.max(k, (q < .05 ? q / .05 : Math.exp(-(q - .05) * 6)) * (q > .09 && q < .15 ? .35 : 1)); }
  if (k > 0) { g.fillStyle = `rgba(226,232,255,${a * k})`; g.fillRect(0, 0, W, H); } return k; }
function bolt(sx, lt, at) { const q = lt - at; if (q < 0 || q > .25) return; const r = mulberry(Math.floor(at * 10) + 3); g.save(); g.strokeStyle = `rgba(240,244,255,${1 - q * 4})`; g.lineWidth = 5 * K; g.beginPath(); let x = sx * W, y = 0; g.moveTo(x, y); while (y < H * .45) { x += (r() - .5) * 60 * K; y += (20 + r() * 40) * K; g.lineTo(x, y); } g.stroke(); g.restore(); }
function nightTint(a = .35) { g.fillStyle = `rgba(8,12,30,${a})`; g.fillRect(0, 0, W, H); }
// falling drops (world space) from a ceiling point, ending with a small splash
function drip(x, y0, y1, lt, ph = 0, rate = 1.4) { const q = fr(lt * rate + ph), y = y0 - (y0 - y1) * q * q; ell(x, y, .06, .1, 'rgba(170,200,230,.9)', .015); if (q > .9) rings(x, y1 + .02, (q - .9) * 10, .25, '170,200,230'); }
function stream(x, y0, y1, lt, w = .12, col = 'rgba(150,180,210,.85)') { g.save(); g.strokeStyle = col; g.lineWidth = w * cam.s; g.lineCap = 'round'; g.beginPath(); g.moveTo(X(x), Y(y0)); for (let i = 1; i <= 8; i++) { const yy = y0 + (y1 - y0) * i / 8; g.lineTo(X(x + Math.sin(lt * 20 + i) * .02), Y(yy)); } g.stroke(); g.restore(); }
// spout arc (merzam): from (x,y) out by dir, falls to ground y=gy
function spout(x, y, dir, lt, gy = 0, k = 1) { if (k <= 0) return; const pts = []; const v = 1.6 * k; for (let i = 0; i <= 14; i++) { const t = i / 14 * Math.sqrt(2 * (y - gy) / 9.8 + .02); pts.push([x + dir * v * t * 1.1, y - 4.9 * t * t]); }
  g.save(); g.strokeStyle = 'rgba(160,188,214,.88)'; g.lineWidth = .16 * cam.s * k; g.lineCap = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0] + Math.sin(lt * 25 + i) * .015), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.stroke(); g.restore();
  const e = pts[pts.length - 1]; for (let j = 0; j < 3; j++) splash(e[0], gy, fr(lt * 2.2 + j / 3), .35 * k, 6); }
// flood water surface at level lvl (drawn OVER characters' legs)
function floodW(lt, lvl, o = {}) { if (lvl <= -9) return; const v = vis(); const pts = []; for (let x = v.x0 - 1; x <= v.x1 + 1; x += .4) pts.push([x, lvl + .07 * Math.sin(x * 1.3 + lt * 3) + .04 * Math.sin(x * 3.3 - lt * 4.5)]);
  g.beginPath(); g.moveTo(X(v.x0 - 1), Y(-60)); for (const p of pts) g.lineTo(X(p[0]), Y(p[1])); g.lineTo(X(v.x1 + 1), Y(-60)); g.closePath(); g.fillStyle = `rgba(${o.col || HD.water},${o.a ?? .8})`; g.fill();
  g.strokeStyle = 'rgba(220,232,245,.55)'; g.lineWidth = 3 * K; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.stroke();
  const r = mulberry(5); g.strokeStyle = 'rgba(220,232,245,.5)'; g.lineWidth = 2 * K; for (let j = 0; j < (o.rings ?? 26); j++) { const x = v.x0 + r() * (v.x1 - v.x0), dy = -r() * 2.5, q = fr(lt * 1.6 + r()); g.beginPath(); g.ellipse(X(x), Y(lvl + dy * .25 - .05), q * .45 * cam.s, q * .08 * cam.s, 0, 0, 6.3); g.globalAlpha = 1 - q; g.stroke(); } g.globalAlpha = 1;
  if (o.flow) { const r2 = mulberry(9); for (let j = 0; j < 14; j++) { const x = v.x0 + fr(r2() + lt * o.flow * .05) * (v.x1 - v.x0), y = lvl - .3 - r2() * 3; line([x, y], [x + 1.2, y], 'rgba(230,238,248,.35)', .05); } }
  if (o.debris) for (let j = 0; j < o.debris; j++) { const x = v.x0 + fr(j * .37 + lt * .04 * (o.flow || 1)) * (v.x1 - v.x0), y = lvl - .05 + Math.sin(lt * 2 + j) * .05; rot(x, y, Math.sin(lt + j) * .2, () => { rect(x - .5, y - .08, 1, .16, j % 2 ? HD.pole : '#8A6A3A', .03); }); } }
// ---------- buildings ----------
function mudHome(x, w, h, o = {}) { const col = o.col || (o.wet ? HD.wet : HD.mud), cd = mixc(col, '#000000', .18); shadow(x + w / 2, 0, w * .55, .22);
  rect(x, 0, w, h, col, .05); if (o.wet) { const gr = g.createLinearGradient(0, Y(h), 0, Y(h * .4)); gr.addColorStop(0, 'rgba(40,28,18,.35)'); gr.addColorStop(1, 'rgba(40,28,18,0)'); g.fillStyle = gr; g.fillRect(X(x), Y(h), w * cam.s, h * .6 * cam.s); }
  for (let i = 0; i < Math.floor(w / .9); i++) circ(x + .45 + i * .9, h - .32, .1, HD.pole, .02);   // chandal pole ends
  rect(x - .12, h, w + .24, .38, cd, .04); if (o.door) { const dx = x + w * (o.dx ?? .5) - .6; rect(dx, 0, 1.2, 2.2, '#5E3C22', .04); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) circ(dx + .25 + i * .35, .4 + j * .45, .04, '#C8A040', 0); if (o.open) shape([[dx, 0], [dx + 1.2 * o.open, -.15], [dx + 1.2 * o.open, 2.35], [dx, 2.2]], '#4A2E18', .04); }
  if (o.win) { const wx = x + w * (o.wx ?? .25); rect(wx - .3, h * .55, .6, .7, o.lit ? '#F2B84A' : '#2A2018', .03); if (o.lit) glow(wx, h * .55 + .35, 1.4, 'rgba(255,190,90,A)', .35); for (let i = 1; i < 3; i++) line([wx - .3 + i * .2, h * .55], [wx - .3 + i * .2, h * .55 + .7], '#3A2A1A', .04); }
  if (o.merz !== undefined) { const mx = o.merz < 0 ? x : x + w, d = o.merz < 0 ? -1 : 1; shape([[mx, h - .15], [mx + d * .9, h - .05], [mx + d * .9, h - .25], [mx, h - .35]], '#6A4A2E', .03); if (o.flow) spout(mx + d * .9, h - .15, d, o.lt || 0, o.gy || 0, o.flow); }
  if (o.crack) { const c = clamp(o.crack); g.save(); g.strokeStyle = '#3A2414'; g.lineWidth = 4 * K; g.beginPath(); const cx = x + w * .62; g.moveTo(X(cx), Y(h)); const segs = [[.2, -.5], [-.15, -.6], [.25, -.5], [-.1, -.6]]; let px = cx, py = h; for (let i = 0; i < segs.length * c; i++) { px += segs[i % 4][0]; py += segs[i % 4][1]; g.lineTo(X(px), Y(py)); } g.stroke(); g.restore(); } }
function ruinHome(x, w, h, o = {}) { const col = o.col || HD.wet; shadow(x + w / 2, 0, w * .6, .25);
  shape([[x, 0], [x, h * .8], [x + .5, h * .62], [x + .9, h * .7], [x + 1.2, h * .35], [x + 1.4, 0]], col, .05); shape([[x + w - 1.3, 0], [x + w - 1.1, h * .5], [x + w - .6, h * .42], [x + w - .3, h * .66], [x + w, h * .55], [x + w, 0]], col, .05);
  ell(x + w / 2, .2, w * .48, h * .24, mixc(col, '#000000', .1), .05); for (let i = 0; i < 5; i++) { const px = x + w * (.2 + i * .15); line([px, .3 + (i % 2) * .3], [px + (i % 2 ? .9 : -.7), 1.1 + (i % 3) * .3], HD.pole, .1); }
  for (let i = 0; i < 6; i++) ell(x + w * (.15 + i * .14), .35 + (i % 3) * .15, .3, .18, mixc(col, '#000000', .05 * (i % 3)), .03); if (o.puddle) ell(x + w / 2, -.25, w * .6, .22, `rgba(${HD.water},.7)`, 0); }
function fareej(lt, o = {}) { const wet = o.wet ?? true, lit = o.lit ?? true;
  layer(.55, () => { shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], mixc(o.ground || (wet ? '#6A5038' : '#BFA47E'), '#10142A', o.night ? .4 : .1), 0); for (let i = 0; i < 9; i++) mudHome(-30 + i * 6.6, 6, 3.4 + (i % 3) * .8, { wet, win: true, lit: lit && i % 2 === 0, wx: .3, merz: 1, flow: o.flow ? .7 : 0, lt, col: mixc(wet ? HD.wet : HD.mud, '#1A2238', o.night ? .45 : .1) }); });
  shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], o.ground || (wet ? '#6A5038' : '#BFA47E'), 0); rect(-90, -.18, 180, .18, '#4E3A28', 0); }
function mosque(x, s, lt, o = {}) { const c = HD.gyps, cd = HD.gypsD; shadow(x, 0, 7 * s, .25); rect(x - 6 * s, 0, 12 * s, 4.6 * s, c, .05); rect(x - 6.2 * s, 4.6 * s, 12.4 * s, .3 * s, cd, .04);
  for (let i = 0; i < 4; i++) { const ax = x - 4.2 * s + i * 2.8 * s; shape([[ax - .8 * s, 0], [ax - .8 * s, 2.2 * s], [ax, 3.1 * s], [ax + .8 * s, 2.2 * s], [ax + .8 * s, 0]], o.lit ? '#E8A848' : '#5A4632', .04); if (o.lit) glow(ax, 1.4 * s, 2.2 * s, 'rgba(255,190,90,A)', .3); }
  rect(x + 6 * s, 0, 1.8 * s, 9 * s, c, .05); rect(x + 5.85 * s, 9 * s, 2.1 * s, .35 * s, cd, .04); for (let i = 0; i < 3; i++) rect(x + 6.05 * s + i * .62 * s, 9.35 * s, .4 * s, .45 * s, c, .03); rect(x + 6.55 * s, 6.5 * s, .7 * s, 1.1 * s, '#3A2A1E', .03);
  if (o.lamp) { glow(x + 6.9 * s, 7 * s, 2 * s, 'rgba(255,200,110,A)', .5); } }
function mosqueIn(lt, o = {}) { g.fillStyle = '#C8B490'; g.fillRect(0, 0, W, H); rect(-40, 0, 80, 14, HD.gyps, 0);
  for (let i = -5; i <= 5; i++) { const ax = i * 3.6; shape([[ax - 1.3, 0], [ax - 1.3, 3.8], [ax, 5.4], [ax + 1.3, 3.8], [ax + 1.3, 0]], '#B49A72', .04); rect(ax + 1.3, 0, .5, 6.4, '#D8C8A4', .04); }
  rect(-40, 8.6, 80, .5, HD.pole, .04); for (let i = -14; i < 14; i++) circ(i * 1.5, 8.85, .14, '#3A2618', .02);
  shape([[-40, -60], [-40, 0], [40, 0], [40, -60]], '#6E3A2E', 0); for (let i = -10; i < 10; i++) rect(i * 4, -.1, 3.6, .12, '#8A4A38', 0);
  for (const lx of (o.lamps || [-9, 0, 9])) lantern(lx, 6.4, lt, 1, lx); if (o.cold !== false) g.fillStyle = 'rgba(40,60,100,.12)', g.fillRect(0, 0, W, H); }
function blockHome(x, w, h, o = {}) { shadow(x + w / 2, 0, w * .55, .22); rect(x, 0, w, h, HD.conc, .05); for (let j = 1; j < h / .5; j++) line([x, j * .5], [x + w, j * .5], 'rgba(90,90,90,.25)', .02); rect(x - .1, h, w + .2, .3, HD.concD, .04);
  rect(x + w * .25 - .45, h * .45, .9, 1, '#5A7A9A', .04); line([x + w * .25, h * .45], [x + w * .25, h * .45 + 1], '#EEE', .05); if (o.door) rect(x + w * .65 - .5, 0, 1, 2.1, '#3A5A7A', .04);
  shape([[x + w, h - .12], [x + w + 1, h - .02], [x + w + 1, h - .2], [x + w, h - .3]], '#A8B0B8', .03); if (o.flow) spout(x + w + 1, h - .12, 1, o.lt || 0, 0, o.flow); }
function tarpRoof(x, w, h, lt) { shape([[x - .2, h + .3], [x + w + .2, h + .3], [x + w + .3, h - .3 + Math.sin(lt * 3) * .05], [x - .3, h - .3]], '#4A6A5A', .04); }
// ---------- props ----------
function letterP(x, y, s, q, o = {}) { rot(x, y, o.a || 0, () => { rect(x - 1.1 * s, y - .8 * s, 2.2 * s, 1.6 * s, '#EDE2C6', .03); for (let i = 0; i < 6; i++) { const k = clamp(q * 6 - i); if (k > 0) line([x + .9 * s, y + .55 * s - i * .24 * s], [x + .9 * s - 1.8 * s * k, y + .55 * s - i * .24 * s], 'rgba(40,40,70,.75)', .035 * s); } }); }
function pen(x, y, a) { rot(x, y, a, () => { line([x, y], [x + .9, y + .5], '#3A2A1A', .07); }); }
function jar(x, y, s, lvl, lt) { rect(x - .5 * s, y, 1 * s, 2 * s, 'rgba(220,235,245,.35)', .04); rect(x - .5 * s, y, 1 * s, 2 * s * clamp(lvl), `rgba(${HD.water},.8)`, 0); if (lvl > 1) { stream(x + .55 * s, y + 2 * s, y, lt, .08); } for (let i = 1; i < 4; i++) line([x - .5 * s, y + i * .5 * s], [x - .25 * s, y + i * .5 * s], '#EEE', .03); }
function pearlTray(x, y, n, lt, o = {}) { rect(x - 1.2, y, 2.4, .25, '#7A2E2A', .03); for (let i = 0; i < n; i++) circ(x - 1 + (i % 6) * .4, y + .4 + Math.floor(i / 6) * .3, .13, o.fake ? '#F4F0F8' : '#F2ECDC', .02); }
function sheep2(x, y, lt, s = 1, f = 1) { ell(x, y + .55 * s, .7 * s, .45 * s, '#EEE8DA', .04); ell(x + f * .7 * s, y + .75 * s, .25 * s, .2 * s, '#3A3030', .03); line([x - .4 * s, y + .2 * s], [x - .4 * s, y - .1 * s], '#3A3030', .06); line([x + .4 * s, y + .2 * s], [x + .4 * s, y - .1 * s], '#3A3030', .06); }
function hen(x, y, lt) { ell(x, y + .3, .3, .25, '#C8643A', .03); circ(x + .25, y + .55, .14, '#C8643A', .02); shape([[x + .37, y + .58], [x + .52, y + .55], [x + .37, y + .5]], '#E8B83A', 0); }
// sitting figure: draws the person clipped above the floor line + a lap mound (no 'standing' read)
function sitter(fn, x, col, o = {}) { g.save(); g.beginPath(); g.rect(0, 0, W, Y(o.cut ?? .55)); g.clip(); const r = fn(); g.restore(); ell(x, .32, .85 * (o.s || 1), .4 * (o.s || 1), col, .045); ell(x + .45 * (o.s || 1), .12, .28, .14, C.skin, .03); return r; }
function hostSit(x, lt, o = {}) { return sitter(() => host(x, -1.05, lt, { arms: 'low', ...o }), x, '#E8E2D6', o); }
function npcSit(x, lt, o = {}) { const robe = o.robe || ROBES[(o.seed || 0) % ROBES.length]; return sitter(() => npc(x, -1.0, lt, { robe, armC: robe, arms: 'low', ...o }), x, robe, o); }
function wifeSit(x, lt, o = {}) { return sitter(() => wife(x, -.9, lt, { arms: 'low', ...o }), x, '#24202A', o); }
// host carrying his little sister on the hip
function hostCarry(x, y, lt, o = {}) { const f = o.f || 1; const r = host(x, y, lt, { arms: 'carry', ...o }); child(x + f * .55, y + 1.45, lt, 1, { h: 1.55, f, arms: o.sisArms || 'cross', expr: o.sisExpr || 'worried', look: o.sisLook || [f, .2] }); return r; }
function sister(x, y, lt, o = {}) { return child(x, y, lt, 1, { h: 2.0, ...o }); }
// Kuwait map (simple parchment)
function kwMap(lt, o = {}) { const m = { k: (o.k || 520) * K, lat0: o.lat0 ?? 29.6, lon0: o.lon0 ?? 48.0, cx: W * (o.cx ?? .5), cy: H * (o.cy ?? .5) }; g.fillStyle = '#E8D9B4'; g.fillRect(0, 0, W, H); const P3 = (a) => mapXY(a[0], a[1], m);
  const sea = [[30.05, 48.7], [29.9, 48.3], [29.62, 48.15], [29.5, 47.95], [29.42, 47.72], [29.36, 47.6], [29.33, 47.8], [29.37, 47.97], [29.3, 48.1], [29.0, 48.17], [28.7, 48.38], [28.3, 48.6], [27.0, 50], [30.2, 50.5]];
  g.beginPath(); sea.forEach((p, i) => { const q = P3(p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = '#8CB8C8'; g.fill(); g.strokeStyle = 'rgba(90,70,40,.6)'; g.lineWidth = 3 * K; g.stroke();
  const a = P3([30.5, 47.8]), b = P3([29.98, 48.55]); g.strokeStyle = '#8CB8C8'; g.lineWidth = 12 * K; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2 + 30 * K, (a[1] + b[1]) / 2, b[0], b[1]); g.stroke();
  g.strokeStyle = 'rgba(120,90,50,.15)'; g.lineWidth = 2 * K; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(0, H * i / 8); g.lineTo(W, H * i / 8 + 30 * K); g.stroke(); }
  const PL2 = { 'الكويت': [29.37, 47.98], 'الجهرا': [29.34, 47.66], 'البصرة': [30.5, 47.81] };
  for (const nm of (o.names || ['الكويت'])) { const p = P3(PL2[nm]); g.fillStyle = '#2A1E14'; g.beginPath(); g.arc(p[0], p[1], 14 * K, 0, 6.3); g.fill(); g.fillStyle = '#F2C94A'; g.beginPath(); g.arc(p[0], p[1], 8 * K, 0, 6.3); g.fill();
    g.save(); g.font = `800 ${52 * K}px Taj, sans-serif`; g.direction = 'rtl'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineWidth = 9 * K; g.strokeStyle = 'rgba(234,219,184,.95)'; g.strokeText(nm, p[0] + 26 * K, p[1]); g.fillStyle = '#2A1E14'; g.fillText(nm, p[0] + 26 * K, p[1]); g.restore(); }
  if (o.extra) o.extra(P3); return P3; }
// big time card (chapter opens: NabeehTV-style clock spine)
function timeCard(txt, k, o = {}) { if (k <= 0) return; UI.push(() => { const kk = back(clamp(k)); g.save(); g.translate(W * (o.x ?? .5), H * (o.y ?? .2)); g.scale(kk, kk); g.font = `800 ${(o.fs || 92) * K}px Taj, sans-serif`; g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16 * K; g.strokeStyle = 'rgba(0,0,0,.85)'; g.strokeText(txt, 0, 0); g.fillStyle = o.col || '#FFD43A'; g.fillText(txt, 0, 0); g.restore(); }); }
