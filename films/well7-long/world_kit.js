
// ================= GULF PEARLING «غيص لؤلؤ» — world (30 Nov 2026) =================
// Everything above this line = world_base (Aflaj base + owner tweak block + sun/rays), untouched.
const PL = { sea: '#2E8FB0', seaD: '#1C6A8C', seaL: '#5FB8CF', foam: '#F2FAFF', wood: '#9A6436', woodD: '#6E4424', woodL: '#B98250', lime: '#ECE4CE',
  sand: '#E8CF9A', sandD: '#CDB07A', coral: '#E2D2B0', coralD: '#C4AE88', coralL: '#F1E6CC', sail: '#F3ECDA', sailD: '#D8CCB0', rope: '#C8A070',
  bed: '#C9B184', bedD: '#A88E62', deep: '#0C3E5A', mid: '#1F7896', shell: '#8C8476', shellD: '#5E574C', nacre: '#F4EFE6', pearl: '#FBF8F0',
  red: '#B8342C', gold: '#E8B83A', iron: '#3E3A38', oil: '#141210' };
const DK = 2.1;                                 // dhow deck height above the water line (y 0)
const WY = -2.5, SURF = 14;     // WY: feet of a man treading water (head above the surface); SURF: water surface height in cutaway shots
const bobY = (lt, k = 1) => (Math.sin(lt * 1.3) * .07 + Math.sin(lt * .7 + 1) * .04) * k;
function rot(px, py, a, fn) { g.save(); g.translate(X(px), Y(py)); g.rotate(a); g.translate(-X(px), -Y(py)); fn(); g.restore(); }
function sag2(a, b, d, n = 14) { const pts = []; for (let i = 0; i <= n; i++) { const q = i / n; pts.push([lerp(a[0], b[0], q), lerp(a[1], b[1], q) - Math.sin(Math.PI * q) * d]); } return pts; }
function ropeP(pts, col = PL.rope, w = .06) { g.lineCap = 'round'; g.lineJoin = 'round'; for (const [c, ww] of [['#5A3E22', w + .035], [col, w]]) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.strokeStyle = c; g.lineWidth = Math.max(1.5 * K, ww * cam.s); g.stroke(); } }
// rope with a travelling wave (tug signal): q = 0..1 position of the bump along the rope
function ropeWave(a, b, q, amp = .25, n = 24, sag = 0) { const pts = []; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  for (let i = 0; i <= n; i++) { const s = i / n; const w = q > 0 && q < 1.2 ? Math.exp(-Math.pow((s - q) / .06, 2)) * amp : 0; pts.push([a[0] + dx * s + nx * w, a[1] + dy * s + ny * w - Math.sin(Math.PI * s) * sag]); } ropeP(pts); }
// ---------- skies ----------
function seaSky(lt, mode = 'day', o = {}) {
  if (mode === 'dawn') { skyGrad('#33406E', '#C9877A', '#F7C68C'); sunSrc(o.sunX ?? .78, o.sunY ?? .47, .5, 'rgba(255,170,110,A)'); stars(lt, 30); return; }
  if (mode === 'grey') { skyGrad('#6F7C8C', '#A9B3BD', '#D6D2C6'); layer(.1, () => { for (let i = 0; i < 4; i++) cloud(-24 + ((i * 13 + lt * .7) % 50), 10 + (i % 2) * 2.5, 2.0, 'rgba(120,128,142,.85)'); }); return; }
  if (mode === 'noon') { skyGrad('#3E9AD8', '#A8D8F0', '#F6EAC8'); sunSrc(o.sunX ?? .5, o.sunY ?? .07, .75); return; }
  sky(lt, mode, o);
}
// ---------- sea (side view: water line y = 0) ----------
const waveY = (x, lt, a = 1) => (Math.sin(x * 1.1 - lt * 1.9) * .11 + Math.sin(x * 2.7 + lt * 1.3) * .05) * a;
function seaBack(lt, o = {}) { const hz = Y(o.hz ?? 0); const nt = o.night || 0;
  const gr = g.createLinearGradient(0, hz, 0, H); gr.addColorStop(0, nt ? '#22305A' : (o.dusk ? '#C08A6A' : PL.seaL)); gr.addColorStop(.25, nt ? '#16224A' : PL.sea); gr.addColorStop(1, nt ? '#0A1230' : PL.seaD); g.fillStyle = gr; g.fillRect(0, Math.max(0, hz - 2), W, H);
  if (o.coast) layer(.3, () => { const z = o.hz ?? 0, cs = o.coastS ?? 1; shape([[-40 * cs, z], [-40 * cs, z + .9 * cs], [-20 * cs, z + 1.3 * cs], [-10 * cs, z + .7 * cs], [-4 * cs, z]], nt ? '#2A2A40' : '#C9B48A', 0); for (let i = 0; i < 6; i++) rect((-30 + i * 3.2) * cs, z + .8 * cs, 1.6 * cs, (.8 + (i % 3) * .3) * cs, nt ? '#3A3550' : '#E4D6B8', 0); });
  if (o.far) layer(.35, () => { for (const [x, s] of o.far) dhowFar(x, o.hz ?? 0, s, lt); });
  const r = mulberry(13); for (let i = 0; i < 26; i++) { const x = -30 + r() * 60, y = (o.hz ?? 0) - .3 - r() * 9; const q = fr(lt * .15 + r()); line([x + q * 2, y], [x + q * 2 + .8 + r(), y], `rgba(255,255,255,${(nt ? .08 : .22) * Math.sin(Math.PI * q)})`, .05); }
}
function seaFront(lt, o = {}) { const v = vis(); const a = o.a ?? .62, nt = o.night || 0; const pts = []; for (let x = v.x0 - 1; x <= v.x1 + 1; x += .5) pts.push([x, waveY(x, lt, o.wav ?? 1)]);
  g.beginPath(); g.moveTo(X(v.x0 - 1), Y(-80)); for (const p of pts) g.lineTo(X(p[0]), Y(p[1])); g.lineTo(X(v.x1 + 1), Y(-80)); g.closePath();
  const gr = g.createLinearGradient(0, Y(0), 0, Y(-8)); gr.addColorStop(0, nt ? `rgba(30,50,90,${a})` : `rgba(60,160,190,${a})`); gr.addColorStop(1, nt ? `rgba(8,16,40,${Math.min(1, a + .25)})` : `rgba(18,90,120,${Math.min(1, a + .25)})`); g.fillStyle = gr; g.fill();
  g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.strokeStyle = nt ? 'rgba(200,210,255,.35)' : 'rgba(245,252,255,.85)'; g.lineWidth = Math.max(2 * K, .06 * cam.s); g.stroke(); }
function rippleAt(x, lt, q, s = 1) { if (q <= 0 || q >= 1) return; for (let j = 0; j < 2; j++) { const qq = q * 1.4 - j * .3; if (qq <= 0 || qq >= 1) continue; ell(x, .02, (.4 + qq * 1.8) * s, (.08 + qq * .2) * s, 0, 0); g.strokeStyle = `rgba(255,255,255,${(1 - qq) * .8})`; g.lineWidth = Math.max(2 * K, .05 * cam.s); g.stroke(); } }
// ---------- the pearling dhow (side view). f = bow direction. returns deck height incl. bob ----------
function dhow(x, y, lt, o = {}) { const f = o.f || 1, s = o.s || 1, b = o.bob === false ? 0 : bobY(lt + (o.ph || 0)) * s; const yy = y + b;
  const P2 = (u, v) => [x + f * u * s, yy + v * s]; const nt = o.night || 0; const wc = (c) => nt ? mixc(c, '#141A34', nt * .55) : c;
  shadow(x, yy - .1, 11 * s, .15);
  // hull
  const hull = [P2(-11.2, 3.5), P2(-10.6, -.5), P2(-7.5, -1.5), P2(6, -1.5), P2(9.6, -.5), P2(11.8, 3.2), P2(8, 2.7), P2(-8, 2.7)];
  shape(hull, wc(PL.wood), .06);
  shape([P2(-10.62, -.4), P2(-7.5, -1.5), P2(6, -1.5), P2(9.62, -.4), P2(9.2, .2), P2(-10.5, .25)], wc(PL.lime), .04);
  for (const v of [.9, 1.6, 2.2]) line(P2(-10.4 + v * .1, v), P2(10.4 - (2.7 - v) * .4, v), wc('rgba(70,40,20,.45)'), .035 * s);
  rect(...P2(-11.2, 2.7), 23 * s * f, .22 * s, wc(PL.woodD), .03);
  // stern platform + bow post
  shape([P2(-11.2, 3.5), P2(-8.2, 3.5), P2(-8, 2.7), P2(-11.2, 2.7)], wc(PL.woodL), .04);
  line(P2(11.6, 3.0), P2(12.6, 4.6), wc(PL.woodD), .22 * s);
  // mast + yard + sail
  if (o.mast !== false) { const m0 = P2(3.6, DK), m1 = P2(3.4, 15.5); g.beginPath(); g.moveTo(X(m0[0] - .18 * s), Y(m0[1])); g.lineTo(X(m1[0] - .08 * s), Y(m1[1])); g.lineTo(X(m1[0] + .08 * s), Y(m1[1])); g.lineTo(X(m0[0] + .18 * s), Y(m0[1])); g.closePath(); g.fillStyle = wc(PL.woodD); g.fill();
    for (const e of [P2(12.4, 4.4), P2(-11, 3.5), P2(-6, 2.7)]) line(P2(3.4, 15.2), e, wc('rgba(70,50,30,.6)'), .035 * s);
    const sw = Math.sin(lt * .9) * .1; const y0 = P2(-5, 7.5 + sw), y1 = P2(11, 16 - sw);
    if (o.sail === 'up') { const bel = Math.sin(lt * 2.1) * .3; shape([y0, y1, P2(10.4 + bel, 3.6), P2(-3, 3.3)], wc(PL.sail), .05); line(P2(3.4, 15), P2(3.6, 3.4), wc('rgba(150,130,100,.3)'), .05 * s); line(P2(5, 13.6), P2(5.4 + bel * .6, 3.5), wc('rgba(150,130,100,.3)'), .05 * s); }
    line(y0, y1, wc(PL.woodD), .14 * s);
    if (o.sail !== 'up') { const pts = []; for (let i = 0; i <= 10; i++) { const q = i / 10; pts.push([lerp(y0[0], y1[0], q), lerp(y0[1], y1[1], q) - .25 * s - Math.sin(q * 9) * .05 * s]); } ropeP(pts, wc(PL.sailD), .28 * s); }
    if (o.flag) flag(...P2(3.4, 15.5), 1.4 * s, lt, o.flag, s); }
  // oars out (pearling dhows rest them over the side; divers' ropes hang from them)
  const oars = [];
  if (o.oars) for (let i = 0; i < (o.nOar || 4); i++) { const u = -6 + i * 3.6, a = P2(u, 2.6), e = P2(u + 1.6, -.6 + (o.row ? Math.sin(lt * 2.4 + i) * .5 : 0)); line(a, e, wc(PL.woodL), .12 * s); oars.push([lerp(a[0], e[0], .55), lerp(a[1], e[1], .55)]); }
  return { deck: yy + DK * s, oars, P: P2, b };
}
// bulwark strip in front of the deck figures' feet
function dhowRail(x, y, lt, o = {}) { const f = o.f || 1, s = o.s || 1, b = o.bob === false ? 0 : bobY(lt + (o.ph || 0)) * s; const nt = o.night || 0;
  const P2 = (u, v) => [x + f * u * s, y + b + v * s]; shape([P2(-8.2, 2.1), P2(9.2, 2.1), P2(9.5, 2.75), P2(-8.2, 2.75)], nt ? mixc(PL.wood, '#141A34', .5) : PL.wood, .05);
  for (let u = -7; u < 9; u += 2.2) line(P2(u, 2.15), P2(u, 2.7), 'rgba(70,40,20,.4)', .03 * s); }
function dhowFar(x, y, s, lt, o = {}) { const b = bobY(lt + x, .5) * s; const P2 = (u, v) => [x + u * s, y + b + v * s];
  shape([P2(-3, 1), P2(-2.6, -.3), P2(2.4, -.3), P2(3.3, .9)], o.col || '#6A4A30', 0); line(P2(.2, 1), P2(.2, 4.6), o.col || '#5A3A22', .08 * s);
  if (o.sail) shape([P2(-1.8, 2.2), P2(2.6, 5), P2(2.2, 1.2)], '#F0E8D8', 0); else line(P2(-1.8, 2.4), P2(2.6, 4.9), '#5A3A22', .06 * s); }
// ---------- underwater ----------
function underBg(lt, o = {}) { const dep = o.dep ?? .5;   // 0 near surface … 1 deep/dark
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, mixc('#5CC6D8', '#2A8AA8', dep)); gr.addColorStop(.5, mixc('#2A9AB4', '#155E7E', dep)); gr.addColorStop(1, mixc('#16708E', '#082E46', dep)); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  if (o.surf !== undefined && Y(o.surf) > -40) { const sy = Y(o.surf); g.fillStyle = 'rgba(220,245,255,.55)'; g.fillRect(0, 0, W, sy); const v = vis(); g.beginPath(); for (let x = v.x0; x <= v.x1; x += .4) { const yy = o.surf + waveY(x, lt) * 1.4; x === v.x0 ? g.moveTo(X(x), Y(yy)) : g.lineTo(X(x), Y(yy)); } g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 5 * K; g.stroke();
    if (o.hullX !== undefined) { const hx = o.hullX; shape([[hx - 10.6, o.surf - .4], [hx - 7.5, o.surf - 1.5], [hx + 6, o.surf - 1.5], [hx + 9.6, o.surf - .4]], 'rgba(40,40,46,.75)', 0); } }
  rays(o.rx ?? .55, -.08, Math.PI / 2 + .12, .9, .09 * (1 - dep * .6), lt);
  // caustic shimmer lines high in the water
  for (let j = 0; j < 7; j++) { const yy = (j * 151 % 600) * K, ph = lt * .8 + j; g.strokeStyle = `rgba(220,250,255,${.06 * (1 - dep)})`; g.lineWidth = 3 * K; g.beginPath(); for (let i = 0; i <= 12; i++) { const xx = i * W / 12; g.lineTo(xx, yy + Math.sin(i * 1.7 + ph) * 18 * K); } g.stroke(); }
  if (o.bed !== false) seabed(lt, o);
  motes(lt, cam.x - 8, cam.x + 8, (o.bedY ?? 0) + .5, (o.bedY ?? 0) + 14, 26, '230,250,255');
  if (o.fish) for (const [x, y, s, f, sp] of o.fish) fish(x + lt * (sp ?? .8) * f, y + Math.sin(lt * 1.3 + x) * .15, s, f, lt);
}
function seabed(lt, o = {}) { const y0 = o.bedY ?? 0; const v = vis(); const pts = [[v.x0 - 2, y0 - 60]]; for (let x = v.x0 - 2; x <= v.x1 + 2; x += .6) pts.push([x, y0 + Math.sin(x * .45) * .25 + Math.sin(x * 1.3) * .08]); pts.push([v.x1 + 2, y0 - 60]);
  shape(pts, PL.bed, 0); rect(v.x0 - 2, y0 - 60, v.x1 - v.x0 + 4, 59.6, PL.bedD, 0);
  const r = mulberry(21); for (let i = 0; i < 40; i++) { const x = -40 + r() * 80, y = y0 - .2 - r() * 3; line([x, y], [x + .6 + r(), y + .05], 'rgba(120,95,60,.35)', .05); }
  for (let i = 0; i < 9; i++) { const x = -30 + i * 7.3 + Math.sin(i * 7) * 2; ell(x, y0 + .15, .6 + (i % 3) * .3, .35, '#8A8070', .04); }
  for (let i = 0; i < 14; i++) { const x = -32 + i * 4.7 + Math.sin(i * 3.1) * 1.4; seagrass(x, y0, lt, .9 + (i % 4) * .25, i); }
  if (o.beds !== false) for (const [x, n] of (o.beds || [[-6, 7], [1.5, 9], [8, 6], [-14, 6], [15, 7]])) oysterBed(x, y0, n, lt, o.taken || 0); }
function seagrass(x, y, lt, h, sd) { for (let k = 0; k < 3; k++) { const sw = Math.sin(lt * 1.4 + sd + k) * .35; const pts = [[x + k * .12, y]]; for (let j = 1; j <= 5; j++) pts.push([x + k * .12 + sw * (j / 5) * (j / 5), y + h * j / 5]); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.strokeStyle = k % 2 ? '#4E8A5A' : '#3E7A4A'; g.lineWidth = Math.max(2 * K, .08 * cam.s); g.lineCap = 'round'; g.stroke(); } }
// oyster: closed / open (o.open 0..1), o.pearl draws a pearl inside; rough lip ridges
function oyster(x, y, s = 1, a = 0, o = {}) { rot(x, y, a, () => { const op = o.open || 0;
  ell(x, y, .42 * s, .2 * s, PL.shellD, .035); for (let k = 0; k < 3; k++) ell(x - .05 * s, y + .02 * s, (.36 - k * .1) * s, (.15 - k * .04) * s, 0, 0), g.strokeStyle = 'rgba(40,36,30,.45)', g.lineWidth = Math.max(1.2 * K, .02 * cam.s * s), g.stroke();
  if (op > 0) { ell(x, y + .02 * s, .36 * s, .14 * s, PL.nacre, .02); if (o.pearl) { const pr = .09 * s * (o.big || 1); circ(x + .05 * s, y + .05 * s, pr, PL.pearl, .02); circ(x + .02 * s, y + .08 * s, pr * .35, '#FFFFFF', 0); }
    rot(x - .4 * s, y + .02 * s, -op * 1.1, () => { ell(x, y + .05 * s, .42 * s, .19 * s, PL.shell, .035); for (let k = 0; k < 3; k++) { ell(x + .05 * s, y + .06 * s, (.33 - k * .1) * s, (.13 - k * .04) * s, 0, 0); g.strokeStyle = 'rgba(40,36,30,.4)'; g.lineWidth = Math.max(1.2 * K, .02 * cam.s * s); g.stroke(); } }); }
  else ell(x, y + .05 * s, .4 * s, .17 * s, PL.shell, .035); }); }
function oysterBed(x, y, n, lt, taken = 0) { const r = mulberry(31 + Math.round(x * 7)); for (let i = 0; i < n; i++) { if (i < taken) continue; oyster(x + (r() - .5) * 2.6, y + .15 + r() * .35, .8 + r() * .4, (r() - .5) * .7); } }
function bubbles(x, y, lt, n = 8, sd = 1, s = 1, rise = 1.6) { const r = mulberry(sd); for (let j = 0; j < n; j++) { const q = fr(lt * (.5 + r() * .5) * rise / 1.6 + r()); const bx = x + Math.sin(q * 9 + j) * .25 * s + (r() - .5) * .4 * s, by = y + q * 4 * s; const br = (.05 + r() * .09) * s; circ(bx, by, br, 'rgba(230,250,255,.35)', 0); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = Math.max(1.4 * K, .02 * cam.s); g.beginPath(); g.arc(X(bx), Y(by), br * cam.s, 0, 6.3); g.stroke(); } }
function burst(x, y, q, n = 10, sd = 4, s = 1) { if (q <= 0 || q >= 1) return; const r = mulberry(sd); for (let j = 0; j < n; j++) { const bx = x + (r() - .5) * 1.2 * s + Math.sin(q * 8 + j) * .15, by = y + q * (2 + r() * 3) * s; circ(bx, by, (.06 + r() * .12) * s, `rgba(235,250,255,${.6 * (1 - q)})`, 0); } }
function fish(x, y, s, f, lt, col = '#E8C25A') { const w = Math.sin(lt * 9 + x) * .12; ell(x, y, .45 * s, .2 * s, col, .03); shape([[x - f * .4 * s, y], [x - f * .75 * s, y + (.22 + w) * s], [x - f * .75 * s, y - (.22 - w) * s]], mixc(col, '#000000', .15), .03); circ(x + f * .26 * s, y + .05 * s, .045 * s, '#1A1A1A', 0); }
function jelly(x, y, s, lt, o = {}) { const p = Math.sin(lt * 3 + x) * .5 + .5; const rw = .55 * s * (1 + p * .12), rh = .45 * s * (1 - p * .15);
  g.save(); g.globalAlpha = o.a ?? .8; for (let k = 0; k < 6; k++) { const pts = []; for (let j = 0; j <= 8; j++) pts.push([x - rw * .8 + k * rw * .32 + Math.sin(lt * 2.4 + j * .8 + k) * .12 * s * j / 8, y - j * .22 * s * (1.2 + p * .2)]); g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1]))); g.strokeStyle = 'rgba(230,180,230,.7)'; g.lineWidth = Math.max(1.5 * K, .04 * cam.s * s); g.stroke(); }
  g.beginPath(); g.ellipse(X(x), Y(y), rw * cam.s, rh * cam.s, 0, Math.PI, 0); g.closePath(); g.fillStyle = 'rgba(240,200,245,.55)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = Math.max(1.5 * K, .04 * cam.s); g.stroke();
  ell(x, y + rh * .35, rw * .45, rh * .3, 'rgba(255,170,220,.5)', 0); g.restore(); }
function shark(x, y, s, f, lt, o = {}) { const w = Math.sin(lt * (o.small ? 7 : 4) + x) * .25; const col = o.col || (o.small ? 'rgba(70,84,96,.85)' : 'rgba(46,58,70,.88)');
  const P2 = (u, v) => [x + f * u * s, y + v * s];
  shape([P2(2.4, 0), P2(1.6, .45), P2(0, .55), P2(-1.6, .3), P2(-2.4, .05 + w * .3), P2(-3.2, .8 + w), P2(-3.0, 0 + w * .5), P2(-3.3, -.6 + w), P2(-2.4, -.08 + w * .3), P2(-1.2, -.35), P2(.4, -.42), P2(1.6, -.3)], col, 0);
  shape([P2(.2, .5), P2(-.5, 1.4), P2(-.9, .45)], col, 0); shape([P2(.6, -.35), P2(.1, -.9), P2(-.3, -.35)], col, 0); circ(...P2(1.7, .12), .06 * s, 'rgba(230,240,240,.7)', 0); }
function finTop(x, lt, s = 1, f = 1) { shape([[x - .5 * s * f, .02], [x + .1 * s * f, 1.0 * s], [x + .4 * s * f, .02]], '#3A4A58', .03); line([x - .9 * s * f, .03], [x + .9 * s * f, .03], 'rgba(255,255,255,.7)', .05); }
function current(lt, x0, x1, y0, y1, a = .5, dir = 1, n = 14) { const r = mulberry(17); for (let j = 0; j < n; j++) { const y = y0 + r() * (y1 - y0), q = fr(lt * (.6 + r() * .5) + r()); const x = dir > 0 ? lerp(x0, x1, q) : lerp(x1, x0, q); line([x, y], [x - dir * (1.4 + r() * 1.5), y + Math.sin(q * 6 + j) * .05], `rgba(225,248,255,${a * Math.sin(Math.PI * q)})`, .05); } }
// ---------- diver gear ----------
// fatam nose clip on the face. hc = head centre from person(); E,lt,o so it follows the head tilt
const HSD = 1.71;   // host rig seed (helpers.js: (3.4*13.7 + '1'.charCodeAt(0)*.37) % 7) → overlay follows the same idle head sway
function headTilt(E, lt, o, sd = HSD) { return (E.tl || 0) + (o.tilt || 0) + ((o.alive ?? true) ? Math.sin(lt * 1.6 + sd) * .025 : 0) + (o.nod ? Math.sin(lt * 9) * .06 * o.nod : 0); }
function onHead(r, u, f, tl, fn) { const nk = [r.hc[0], r.hc[1] - .29 * u]; g.save(); g.translate(X(nk[0]), Y(nk[1])); g.rotate(tl * f); g.translate(-X(nk[0]), -Y(nk[1])); fn(); g.restore(); }
function fatam(hc, u, f, k = 1) { if (k <= 0) return; const nx = hc[0] + f * (.27 + (1 - k) * .5) * u, ny = hc[1] - .08 * u + (1 - k) * .3 * u;   // V-shaped bone/shell pincer on the nose tip
  shape([[nx - f * .045 * u, ny + .075 * u], [nx - f * .01 * u, ny + .08 * u], [nx + f * .005 * u, ny - .045 * u], [nx - f * .02 * u, ny - .05 * u]], '#EDE3C8', .025);
  shape([[nx + f * .045 * u, ny + .075 * u], [nx + f * .01 * u, ny + .08 * u], [nx - f * .005 * u, ny - .045 * u], [nx + f * .02 * u, ny - .05 * u]], '#E2D4B0', .025);
  circ(nx, ny + .085 * u, .022 * u, '#9A7A52', .012); }
function earPlug(hc, u, f, k = 1) { if (k <= 0) return; circ(hc[0] - f * .05 * u, hc[1] - .02 * u, .045 * u * k, '#F4EEDF', .02); }
function deyeen(x, y, s = 1, n = 0, o = {}) { // rope-net basket hanging on the chest, n oysters inside
  const pts = [[x - .32 * s, y + .15 * s], [x + .32 * s, y + .15 * s], [x + .24 * s, y - .42 * s], [x - .24 * s, y - .42 * s]];
  for (let i = 0; i < Math.min(n, 6); i++) oyster(x + ((i % 3) - 1) * .17 * s, y - .25 * s + Math.floor(i / 3) * .18 * s, .38 * s, i * .7);
  pth(pts); g.strokeStyle = '#7A5A30'; g.lineWidth = Math.max(1.5 * K, .045 * cam.s * s); g.stroke(); for (let k = 1; k < 5; k++) { line([x - .32 * s + k * .128 * s, y + .15 * s], [x - .24 * s + k * .096 * s, y - .42 * s], 'rgba(170,130,80,.9)', .025 * s); }
  for (let k = 1; k < 4; k++) line([x - .3 * s + k * .02 * s, y + .15 * s - k * .14 * s], [x + .3 * s - k * .02 * s, y + .15 * s - k * .14 * s], 'rgba(170,130,80,.9)', .025 * s);
  ell(x, y + .15 * s, .33 * s, .06 * s, 0, .04); if (o.neck) ropeP([[x - .28 * s, y + .15 * s], o.neck, [x + .28 * s, y + .15 * s]], PL.rope, .035 * s); }
function stoneW(x, y, s = 1, o = {}) { shape([[x - .32 * s, y], [x + .32 * s, y], [x + .4 * s, y + .3 * s], [x + .18 * s, y + .58 * s], [x - .2 * s, y + .56 * s], [x - .4 * s, y + .28 * s]], o.lead ? '#6A6E76' : '#8A847A', .045);
  line([x - .2 * s, y + .3 * s], [x + .1 * s, y + .4 * s], 'rgba(40,36,30,.35)', .03 * s); circ(x, y + .58 * s, .07 * s, '#3A342C', .02); return [x, y + .6 * s]; }
// stone + zabeel rope with its foot loop; top = where the rope goes up to
function zabeel(stone, top, lt, o = {}) { const s = o.s || 1; const st = stoneW(stone[0], stone[1], s, o); const loopC = [st[0] + .05 * s, st[1] + .35 * s];
  ropeP([st, [loopC[0], loopC[1] - .2 * s]], PL.rope, .05); g.beginPath(); g.ellipse(X(loopC[0]), Y(loopC[1]), .22 * s * cam.s, .16 * s * cam.s, 0, 0, 6.3); g.strokeStyle = '#5A3E22'; g.lineWidth = .085 * s * cam.s; g.stroke(); g.strokeStyle = PL.rope; g.lineWidth = .05 * s * cam.s; g.stroke();
  if (top) ropeP(sag2([loopC[0], loopC[1] + .16 * s], top, o.sag || 0), PL.rope, .05); return loopC; }
function khabat(p, u, k = 1) { if (k <= 0) return; circ(p[0] + .03 * u, p[1] - .02 * u, .05 * u * k, '#7A4A2A', .02); circ(p[0] - .03 * u, p[1] - .04 * u, .045 * u * k, '#8A5A32', .02); }
// ---------- people ----------
const DIVER = { kit: C.skin, shorts: '#141418', armC: C.skin, pants: C.skin, robe: C.skin, band: C.skin, belt: '#141418', hoops: null };   // band = skin: no agal while diving (and no chest patch on the kit body)
// host as the diver: o.clip, o.plug, o.basket (n oysters), o.guards, o.yida (rope end point), o.thin (ribs), o.suit (black long-sleeve diving shirt)
function hostD(x, y, lt, o = {}) { const u = (o.h || HH) / 1.8; const kit = o.suit ? { kit: '#1C1C22', shorts: '#141418', armC: '#1C1C22', pants: C.skin, robe: '#1C1C22', band: '#CFC6B4', belt: '#141418' } : (o.dressed ? {} : DIVER);
  const r = host(x, y, lt, { seed: HSD, ...kit, ...o });
  const f = o.f || 1, E = typeof o.expr === 'object' && o.expr ? o.expr : emoOf(o.expr), tl = headTilt(E, lt, o);
  if (o.thin && !o.suit) { for (let k = 0; k < 3; k++) line([x + f * (-.1 - k * .02) * u, y + (1.22 - k * .1) * u + (o.hop || 0) * u], [x + f * (.12 - k * .02) * u, y + (1.2 - k * .1) * u + (o.hop || 0) * u], 'rgba(120,70,40,.55)', .02 * u); }
  onHead(r, u, f, tl, () => { if (o.clip) fatam(r.hc, u, f, o.clip === true ? 1 : o.clip); if (o.plug) earPlug(r.hc, u, f, o.plug === true ? 1 : o.plug); });
  const neck = [r.hc[0] - f * .02 * u, r.hc[1] - .38 * u];
  if (o.basket !== undefined && o.basket !== false) deyeen(x + f * .12 * u + (o.lean || 0) * 1.0 * u * f, y + (o.hop || 0) * u + (1.0 - (o.crouch || 0) * .42) * u, .55 * u, o.basket === true ? 0 : o.basket, { neck });
  if (o.guards) { khabat(r.hf, u, o.guards === true ? 1 : o.guards); khabat(r.hb, u, o.guards === true ? 1 : o.guards); }
  const waist = [x + (o.lean || 0) * .5 * u * f, y + .9 * u + (o.hop || 0) * u - (o.crouch || 0) * .4 * u];
  if (o.yida) ropeP(sag2(waist, o.yida, o.yidaSag ?? .2), '#D8B888', .05);
  return { ...r, waist, neck }; }
// swimming / crawling host: whole figure rotated around its hips (a = radians, - = head forward for f=1)
function hostRot(x, y, a, lt, o = {}) { let r; const u = (o.h || HH) / 1.8; rot(x, y + .9 * u, a, () => { r = hostD(x, y, lt, o); }); return r; }
function turbanT(hc, u, col = '#E8D8B8') { turban(hc, u, col, 1.05); }
function sib(x, y, lt, o = {}) { const r = npc(x, y, lt, { h: 3.3, robe: '#3E6E82', armC: C.skin, kit: C.skin, shorts: '#3E6E82', pants: C.skin, beard: '#3A2E28', seed: 3.3, ...o }); turbanT(r.hc, 3.3 / 1.8, '#E8D8B8'); return r; }
function nakh(x, y, lt, o = {}) { shadow(x, y, .8, .28); return person(x, y, { h: 3.35, f: o.f || 1, t: lt, head: 'arab', robe: '#EDE5D4', pants: C.skin, band: '#1A1414', beardC: '#8E8780', coat: o.coat || '#5A3A26', alive: true, seed: 5.2, ...o }); }
function tawash(x, y, lt, o = {}) { const r = npc(x, y, lt, { h: 3.3, robe: '#F0E8D8', armC: '#2E4A6A', coat: '#2E4A6A', beard: '#6A5A50', belt: '#E8B83A', seed: 2.7, ...o }); turban(r.hc, 3.3 / 1.8, '#FFFFFF', 1.2); return r; }
function boy(x, y, lt, o = {}) { const r = kid(x, y, lt, { h: o.h || 2.3, robe: o.robe || '#E6D7B8', armC: C.skin, kit: C.skin, shorts: o.robe || '#C9B48A', seed: o.seed ?? 6.1, ...o }); return r; }
function crew(x, y, lt, i = 0, o = {}) { const cols = ['#B0503E', '#5D8A4A', '#C9973E', '#8A6AA8', '#A86A4A', '#6A5A8A']; const c = cols[i % cols.length];
  const r = npc(x, y, lt, { h: 3.2 - (i % 3) * .08, robe: c, armC: C.skin, kit: C.skin, shorts: c, pants: C.skin, beard: i % 2 ? '#2A2220' : '#4A3A30', seed: 1.1 + i * 1.37, ...o }); turbanT(r.hc, (3.2 - (i % 3) * .08) / 1.8, ['#E8D8B8', '#FFFFFF', '#D8C8A8'][i % 3]); return r; }
function nahham(x, y, lt, o = {}) { const r = npc(x, y, lt, { h: 3.25, robe: '#7A5A9A', armC: '#7A5A9A', beard: '#8E8780', seed: 4.4, ...o }); turban(r.hc, 3.25 / 1.8, '#F1EAD8', 1.1); return r; }
function wife(x, y, lt, o = {}) { shadow(x, y, .6, .25); const h = o.h || 3.0, u = h / 1.8, f = o.f || 1, cr = o.crouch || 0;
  const hy = y + (1.78 - .42 * cr) * u + (o.hop || 0) * u;   // black shayla behind the head and down over the shoulders (drawn first: the face stays clear)
  ell(x + f * .0 * u, hy + .02 * u, .37 * u, .38 * u, '#16121C', 0); shape([[x - f * .36 * u, hy], [x + f * .3 * u, hy - .2 * u], [x + f * .26 * u, hy - .75 * u], [x - f * .42 * u, hy - .8 * u]], '#16121C', 0);
  return person(x, y, { h, f, t: lt, head: 'cn', robe: '#24202A', armC: '#24202A', pants: '#24202A', hair: '#16121C', alive: true, seed: 7.3, ...o }); }
function child(x, y, lt, i = 0, o = {}) { const girl = i % 2 === 1; return kid(x, y, lt, { h: o.h || (2.0 - (i % 3) * .15), robe: girl ? '#B0503E' : '#E8E2D2', armC: girl ? '#B0503E' : '#E8E2D2', long: girl, hair: '#1E1616', seed: 2 + i * 1.9, ...o }); }
function doctor(x, y, lt, o = {}) { shadow(x, y, .6, .25); return person(x, y, { h: 3.2, f: o.f || -1, t: lt, head: 'cr', robe: '#F2F2EE', armC: '#F2F2EE', pants: '#2E3446', hair: '#6A4A30', glasses: true, alive: true, seed: 8.1, ...o }); }
function jworker(x, y, lt, o = {}) { shadow(x, y, .6, .25); return person(x, y, { h: 3.0, f: o.f || 1, t: lt, head: 'cr', robe: '#3E5A8A', armC: '#3E5A8A', pants: '#2E3446', hair: '#1E1B1B', hat: 'straw', alive: true, seed: 9.2 + (o.i || 0), ...o }); }
function visitor2(x, y, lt, o = {}) { shadow(x, y, .55, .22); return person(x, y, { h: 3.1, t: lt, head: 'cr', robe: o.robe || '#5E8A9A', armC: o.robe || '#5E8A9A', pants: '#2E3446', hair: '#2A2020', alive: true, ...o }); }
// ---------- coast town ----------
function coralHouse(x, w, h, o = {}) { shadow(x + w / 2, 0, w * .6, .22); rect(x, 0, w, h, o.col || PL.coral, .05);
  for (let i = 0; i < 3; i++) line([x + .2, h * (.3 + i * .25)], [x + w - .2, h * (.3 + i * .25)], 'rgba(150,120,80,.25)', .04);
  rect(x - .12, h, w + .24, .3, PL.coralD, .04); for (let i = 0; i < Math.floor(w / .9); i++) rect(x + .1 + i * .9, h + .3, .5, .3, PL.coralD, .03);
  if (o.door) { rect(x + w * .5 - .55, 0, 1.1, 2.1, '#7A4A28', .04); line([x + w * .5, .05], [x + w * .5, 2.0], 'rgba(40,20,10,.5)', .04); }
  for (let i = 0; i < (o.win ?? 2); i++) rect(x + w * (.18 + i * .5) - .3, h * .6, .6, .8, '#5A3A22', .03);
  if (o.tower) { const tx = x + w * .7; rect(tx - .8, h, 1.6, 2.6, PL.coral, .05); for (let i = 0; i < 3; i++) rect(tx - .6 + i * .45, h + 1.0, .3, 1.3, '#6A4A30', .02); rect(tx - .95, h + 2.6, 1.9, .25, PL.coralD, .03); }
  if (o.flag) flag(x + w * .3, h + .3, 2.2, o.lt || 0, o.flag, .9); }
function town(lt, o = {}) { const mode = o.mode || 'day'; seaSky(lt, mode); const nt = mode === 'night';
  // sea on the right of the beach (shore at x = o.shore)
  const sh = o.shore ?? 6; seaBack(lt, { night: nt, far: o.far });
  layer(.6, () => { for (let i = 0; i < 7; i++) coralHouse(-34 + i * 4.4, 3.6, 2.6 + (i % 3) * .7, { tower: i % 3 === 1, flag: o.flags ? ['#C8433A', '#FFFFFF', '#3E8A4A', '#C8433A'][i % 4] : null, lt, col: mixc(PL.coral, '#000000', .06 * (i % 2)) }); });
  shape([[-90, -60], [-90, 0], [sh, 0], [sh + 6, -3], [sh + 6, -60]], PL.sand, 0); rect(-90, -.25, 90 + sh, .25, PL.sandD, 0);
  if (o.houses !== false) { coralHouse(-16, 5.5, 4.2, { door: true, tower: true, flag: o.flags ? '#C8433A' : null, lt }); coralHouse(-9.6, 4.2, 3.4, { door: true, flag: o.flags ? '#FFFFFF' : null, lt }); }
  if (o.palms) { palm(-19.5, 0, 5.5, lt, 1); palm(-4.6, 0, 4.6, lt, 2); }
  if (o.beached) layer(.72, () => { for (const [bx, a] of [[sh + 5, -.05], [sh + 16, .04]]) rot(bx, 0, a, () => dhow(bx, -.3, lt, { f: -1, s: .5, bob: false, sail: 'furled' })); });
  return sh; }
function townFront(lt, o = {}) { const sh = o.shore ?? 6; const v = vis(); g.save(); g.beginPath(); g.rect(X(sh), 0, W, H); g.clip(); seaFront(lt, { a: .7 }); g.restore(); }
// ---------- interiors ----------
function roomBg(lt, o = {}) { const wall = o.wall || PL.coralL; g.fillStyle = mixc(wall, '#000000', .05); g.fillRect(0, 0, W, H);
  rect(-40, 0, 80, 14, wall, 0); for (let i = 0; i < 7; i++) line([-40, 1.6 + i * 1.7], [40, 1.6 + i * 1.7 + Math.sin(i) * .05], 'rgba(150,120,80,.18)', .05);
  for (const nx of (o.niches || [-5, 0, 5])) { shape([[nx - .7, 4.2], [nx + .7, 4.2], [nx + .7, 5.8], [nx, 6.4], [nx - .7, 5.8]], mixc(wall, '#000000', .2), .04); }
  rect(-40, 9.5, 80, .45, PL.woodD, .04); for (let i = -12; i < 12; i++) rect(i * 2.2, 9.6, .3, .3, PL.wood, 0);
  shape([[-40, -60], [-40, 0], [40, 0], [40, -60]], o.floor || '#B8956A', 0);
  if (o.rug !== false) { rect(-5, -.15, 10, .3, o.rug || '#9A2E2A', .03); for (let i = 0; i < 10; i++) rect(-4.8 + i * 1, -.1, .5, .2, '#E8B83A', 0); }
  if (o.lamp !== undefined) { oilLamp(o.lamp[0], o.lamp[1], lt, 1); } }
function courtyard(lt, o = {}) { seaSky(lt, o.mode || 'grey'); rect(-40, 0, 80, 5.5, PL.coral, 0); rect(-40, 5.5, 80, .3, PL.coralD, .04);
  // areesh (palm-frond) shade on the left
  for (let i = 0; i < 14; i++) line([-12 + i * .4, 0], [-12 + i * .4, 4.8], '#9A7A48', .14); rect(-12.3, 4.7, 6, .35, '#7A5A30', .03);
  rect(4, 0, 2.2, 3.4, '#6A4426', .05); line([5.1, .1], [5.1, 3.3], 'rgba(40,20,10,.5)', .04);
  shape([[-60, -60], [-60, 0], [60, 0], [60, -60]], PL.sand, 0); rect(-60, -.2, 120, .2, PL.sandD, 0);
  if (o.jar !== false) { ell(-4.5, .6, .55, .65, '#B86A3A', .04); ell(-4.5, 1.2, .25, .1, '#7A3A1A', 0); } }
function chest(x, y, s = 1, lid = 0, o = {}) { shadow(x, y, 1.2 * s, .3); rect(x - 1 * s, y, 2 * s, 1.1 * s, '#7A4424', .05); for (const yy of [.25, .8]) rect(x - 1 * s, y + yy * s, 2 * s, .1 * s, '#C89A3A', .02);
  for (let i = 0; i < 6; i++) circ(x - .85 * s + i * .34 * s, y + .55 * s, .045 * s, '#E8C25A', .01);
  rect(x - .14 * s, y + .78 * s, .28 * s, .26 * s, '#D8B040', .02); circ(x, y + .9 * s, .04 * s, '#3A2A14', 0);
  rot(x - 1 * s, y + 1.1 * s, -lid * 1.4, () => { shape([[x - 1 * s, y + 1.1 * s], [x + 1 * s, y + 1.1 * s], [x + .95 * s, y + 1.5 * s], [x - .95 * s, y + 1.5 * s]], '#8A5230', .05); rect(x - 1 * s, y + 1.2 * s, 2 * s, .08 * s, '#C89A3A', .02); });
  if (o.lock) { const k = o.lock; rect(x - .12 * s, y + .62 * s - k * .1 * s, .24 * s, .22 * s, '#5A5A60', .02); } }
function ledger(x, y, s = 1, lines = 0, o = {}) { rot(x, y, o.a || 0, () => { shape([[x - .7 * s, y], [x + .7 * s, y], [x + .72 * s, y + .9 * s], [x - .72 * s, y + .9 * s]], '#F2E8D0', .03); line([x, y], [x, y + .9 * s], 'rgba(120,90,60,.6)', .025);
  const r = mulberry(5); for (let i = 0; i < Math.min(8, lines); i++) { const L = clamp(lines - i); const xx = (i % 2 ? .1 : -.62) * s, yy = (.78 - Math.floor(i / 2) * .18) * s; const pts = []; for (let k = 0; k <= 8; k++) pts.push([x + xx + k * .065 * s * L, y + yy + Math.sin(k * 2.3 + i) * .025 * s]); g.beginPath(); pts.forEach((p, j) => j ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.strokeStyle = i % 3 === 2 ? '#B8342C' : '#2A2018'; g.lineWidth = Math.max(1.2 * K, .02 * cam.s * s); g.stroke(); } }); }
function coin(x, y, s = 1, a = 0) { ell(x, y, .14 * s, .14 * s * (1 - Math.abs(Math.sin(a)) * .8), '#E8C25A', .025); ell(x, y, .08 * s, .08 * s * (1 - Math.abs(Math.sin(a)) * .8), '#D09A2A', 0); }
function coinPile(x, y, n, s = 1) { for (let i = 0; i < n; i++) { const row = Math.floor(i / 5), c = i % 5; ell(x + (c - 2) * .17 * s + (row % 2) * .08 * s, y + row * .07 * s, .14 * s, .06 * s, i % 2 ? '#E8C25A' : '#D8AE44', .02); } }
function sack(x, y, s = 1, full = 1) { shape([[x - .55 * s, y], [x + .55 * s, y], [x + .45 * s * (.6 + full * .4), y + 1.0 * s * (.4 + full * .6)], [x, y + 1.2 * s * (.4 + full * .6)], [x - .45 * s * (.6 + full * .4), y + 1.0 * s * (.4 + full * .6)]], '#D8C49A', .04); line([x - .3 * s, y + .9 * s * (.4 + full * .6)], [x + .3 * s, y + .9 * s * (.4 + full * .6)], '#8A6A3A', .04); }
function potE(x, y, s = 1, fill = 0, steam = 0, lt = 0) { ell(x, y + .1 * s, .7 * s, .2 * s, '#3A3430', .03); shape([[x - .7 * s, y + .1 * s], [x + .7 * s, y + .1 * s], [x + .6 * s, y + .75 * s], [x - .6 * s, y + .75 * s]], '#4A4440', .04); ell(x, y + .75 * s, .6 * s, .16 * s, fill ? '#F2ECDA' : '#1E1A18', .03); if (steam) smoke(x, y + .9 * s, lt, .6 * s, 3); }
function plate(x, y, s = 1, o = {}) { ell(x, y, 1.1 * s, .3 * s, '#C9A57A', .04); if (o.rice !== false) ell(x, y + .12 * s, .85 * s, .32 * s, '#F4EEDC', .03); if (o.fish) { ell(x + .1 * s, y + .38 * s, .45 * s, .14 * s, '#C8803A', .03); shape([[x - .35 * s, y + .38 * s], [x - .6 * s, y + .52 * s], [x - .6 * s, y + .24 * s]], '#B0702E', .02); } if (o.dates) for (let i = 0; i < o.dates; i++) date(x + .55 * s + i * .14 * s, y + .2 * s, .7 * s); }
function date(x, y, s = 1) { ell(x, y, .07 * s, .12 * s, '#5A2A18', .02); ell(x - .02 * s, y + .04 * s, .02 * s, .04 * s, 'rgba(255,200,160,.5)', 0); }
function dallah2(x, y, s = 1, tilt = 0) { rot(x, y, tilt, () => { shape([[x - .2 * s, y], [x + .2 * s, y], [x + .14 * s, y + .35 * s], [x + .08 * s, y + .55 * s], [x - .08 * s, y + .55 * s], [x - .14 * s, y + .35 * s]], '#D9A441', .03); shape([[x + .14 * s, y + .3 * s], [x + .42 * s, y + .55 * s], [x + .36 * s, y + .58 * s], [x + .1 * s, y + .4 * s]], '#C9973E', .02); circ(x, y + .62 * s, .06 * s, '#C9973E', .02); }); }
function finjan(x, y, s = 1, fill = 0) { shape([[x - .1 * s, y + .14 * s], [x + .1 * s, y + .14 * s], [x + .07 * s, y], [x - .07 * s, y]], '#F4F0E8', .02); if (fill) ell(x, y + .13 * s, .09 * s, .025 * s, '#B07A3A', 0); }
function pearl(x, y, r, lt, o = {}) { if (o.glow !== false) { g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y, r * 7, 'rgba(255,250,230,A)', (o.glow ?? .45) * (1 + .15 * Math.sin(lt * 7))); g.restore(); } circ(x, y, r, PL.pearl, .02);
  const gr = g.createRadialGradient(X(x - r * .3), Y(y + r * .3), 0, X(x), Y(y), r * cam.s); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.6, 'rgba(240,232,220,.4)'); gr.addColorStop(1, 'rgba(200,190,200,.3)'); g.fillStyle = gr; g.beginPath(); g.arc(X(x), Y(y), r * cam.s, 0, 6.3); g.fill();
  if (o.spark) { const k = .5 + .5 * Math.sin(lt * 9); star(x + r * .6, y + r * .7, r * .7 * k, 'rgba(255,255,255,.95)'); } }
function redCloth(x, y, s = 1, wrap = 0) { const w = lerp(.9, .32, wrap) * s, h = lerp(.6, .34, wrap) * s; shape([[x - w, y], [x + w, y], [x + w * .9, y + h], [x - w * .9, y + h]], PL.red, .03); if (wrap > .5) line([x - .1 * s, y + h], [x + .05 * s, y + h + .2 * s], '#8A2420', .04); }
function mifalaqa(p, a, s = 1) { // curved pearl knife from hand point p
  const e = [p[0] + Math.cos(a) * .55 * s, p[1] + Math.sin(a) * .55 * s]; line(p, [p[0] + Math.cos(a) * .2 * s, p[1] + Math.sin(a) * .2 * s], '#6A4424', .09 * s);
  g.beginPath(); g.moveTo(X(p[0] + Math.cos(a) * .2 * s), Y(p[1] + Math.sin(a) * .2 * s)); g.quadraticCurveTo(X(e[0] + Math.cos(a + 1.5) * .15 * s), Y(e[1] + Math.sin(a + 1.5) * .15 * s), X(e[0]), Y(e[1])); g.strokeStyle = '#B8BCC4'; g.lineWidth = .07 * s * cam.s; g.lineCap = 'round'; g.stroke(); return e; }
function scaleB(x, y, s = 1, tip = 0, lt = 0, o = {}) { line([x, y], [x, y + 2.2 * s], '#6A4424', .1 * s); const a = tip * .25 + Math.sin(lt * 2) * .02; const l = [x - Math.cos(a) * 1.2 * s, y + 2.2 * s - Math.sin(a) * 1.2 * s], r = [x + Math.cos(a) * 1.2 * s, y + 2.2 * s + Math.sin(a) * 1.2 * s];
  line(l, r, '#C89A3A', .07 * s); circ(x, y + 2.25 * s, .08 * s, '#C89A3A', .02);
  for (const [p, k] of [[l, 0], [r, 1]]) { line(p, [p[0] - .3 * s, p[1] - .8 * s], 'rgba(60,40,20,.7)', .02 * s); line(p, [p[0] + .3 * s, p[1] - .8 * s], 'rgba(60,40,20,.7)', .02 * s); ell(p[0], p[1] - .82 * s, .4 * s, .08 * s, '#D8AE44', .03); if (o.L && !k) o.L(p[0], p[1] - .78 * s); if (o.R && k) o.R(p[0], p[1] - .78 * s); } }
function newspaper(x, y, s = 1, a = 0) { rot(x, y, a, () => { rect(x - .9 * s, y - .6 * s, 1.8 * s, 1.2 * s, '#EDE6D2', .03); rect(x - .8 * s, y + .3 * s, 1.6 * s, .2 * s, '#3A3430', 0); for (let i = 0; i < 6; i++) line([x - .8 * s, y + .1 * s - i * .12 * s], [x + (i % 2 ? .7 : .2) * s, y + .1 * s - i * .12 * s], 'rgba(60,50,40,.6)', .025 * s); rect(x + .3 * s, y - .5 * s, .5 * s, .5 * s, '#9A9080', .02); }); }
function cannon(x, y, s = 1, f = 1, rec = 0) { const xr = x - f * rec * .4 * s; shape([[xr - f * .2 * s, y + .3 * s], [xr + f * 1.9 * s, y + .55 * s], [xr + f * 1.9 * s, y + .85 * s], [xr - f * .2 * s, y + 1.0 * s]], PL.iron, .04); circ(x - f * .1 * s, y + .3 * s, .32 * s, '#6A4424', .03); circ(x + f * .9 * s, y + .3 * s, .32 * s, '#6A4424', .03); return [xr + f * 1.95 * s, y + .7 * s]; }
function smokeBall(x, y, q, s = 1) { if (q <= 0 || q >= 1.6) return; for (let j = 0; j < 7; j++) { const a = j * .9; ell(x + Math.cos(a) * q * .9 * s + q * 1.2 * s, y + Math.sin(a) * q * .6 * s + q * .8 * s, (.4 + q * .7) * s, (.35 + q * .6) * s, `rgba(235,232,225,${.8 * Math.max(0, 1 - q / 1.6)})`, 0); } }
function derrick(x, y, s = 1, grow = 1, o = {}) { const h = 9 * s * grow; if (grow <= 0) return; const P2 = (u, v) => [x + u * s, y + v * h / 9 / s * s];
  line([x - 2 * s, y], [x - .4 * s, y + h], PL.iron, .14 * s); line([x + 2 * s, y], [x + .4 * s, y + h], PL.iron, .14 * s); for (let i = 1; i < 6; i++) { const q = i / 6; const a = [lerp(x - 2 * s, x - .4 * s, q), y + h * q], b = [lerp(x + 2 * s, x + .4 * s, q), y + h * q]; line(a, b, PL.iron, .07 * s); if (i < 5) { const q2 = (i + 1) / 6; line(a, [lerp(x + 2 * s, x + .4 * s, q2), y + h * q2], PL.iron, .05 * s); } }
  if (o.gush) { const k = o.gush; for (let j = 0; j < 8; j++) { const qq = fr(o.lt * .9 + j / 8); ell(x + Math.sin(j * 3 + qq * 4) * .5 * s * qq, y + h + qq * 4 * s * k, (.25 + qq * .6) * s, (.25 + qq * .5) * s, `rgba(20,18,16,${.85 * (1 - qq)})`, 0); } } }
function raft(x, y, s = 1, lt = 0, lift = 0) { const b = Math.sin(lt * 1.1 + x) * .05; for (let i = 0; i < 6; i++) line([x - 3 * s + i * 1.2 * s, y + b], [x - 3 * s + i * 1.2 * s + .2 * s, y + b + .25 * s], '#8A6A3A', .12 * s); line([x - 3.2 * s, y + b + .2 * s], [x + 3.4 * s, y + b + .2 * s], '#8A6A3A', .14 * s);
  for (let i = 0; i < 4; i++) { const bx = x - 2.2 * s + i * 1.5 * s, by = y + b - 1.4 * s + (i === 1 ? lift * 1.6 * s : 0); line([bx, y + b], [bx, by + .5 * s], 'rgba(60,40,20,.6)', .03 * s); rect(bx - .35 * s, by - .2 * s, .7 * s, .7 * s, '#C9A86A', .03); line([bx - .35 * s, by + .15 * s], [bx + .35 * s, by + .15 * s], '#8A6A3A', .02 * s); } }
function tally(x, y, n, s = 1, k = 1) { for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), j = i % 5; const q = clamp(k * n - i); if (q <= 0) continue; const bx = x + grp * .9 * s + j * .15 * s; if (j === 4) line([bx - .62 * s, y + .1 * s], [lerp(bx - .62 * s, bx + .05 * s, q), y + lerp(.1, .5, q) * s], '#3A2414', .05 * s); else line([bx, y], [bx, y + .6 * s * q], '#3A2414', .05 * s); } }
function thought(sx, sy, r, k, fn) { if (k <= 0) return; UI.push(() => { const kk = back(clamp(k)); g.save(); g.translate(sx * W, sy * H); g.scale(kk, kk); g.fillStyle = 'rgba(255,255,255,.92)'; g.strokeStyle = 'rgba(34,26,26,.6)'; g.lineWidth = 5 * K;
  g.beginPath(); g.ellipse(0, 0, r * K, r * .72 * K, 0, 0, 6.3); g.fill(); g.stroke(); for (const [dx, dy, rr] of [[-r * .55, r * .78, 26], [-r * .8, r * 1.05, 15]]) { g.beginPath(); g.arc(dx * K, dy * K, rr * K, 0, 6.3); g.fill(); g.stroke(); }
  g.beginPath(); g.ellipse(0, 0, r * .9 * K, r * .62 * K, 0, 0, 6.3); g.clip(); fn(); g.restore(); }); }
function heritageHouse(x, y, s = 1, lt = 0) { shadow(x, y, 6 * s, .25); rect(x - 5 * s, y, 10 * s, 7 * s, PL.coral, .05); rect(x - 5.2 * s, y + 7 * s, 10.4 * s, .35 * s, PL.coralD, .04);
  for (let i = 0; i < 4; i++) { const wx = x - 3.8 * s + i * 2.4 * s; rect(wx - .6 * s, y + 3.8 * s, 1.2 * s, 2 * s, '#2E6A8A', .04); for (let k = 1; k < 4; k++) line([wx - .6 * s, y + 3.8 * s + k * .5 * s], [wx + .6 * s, y + 3.8 * s + k * .5 * s], '#1E4A62', .03 * s); }
  rect(x - .9 * s, y, 1.8 * s, 3 * s, '#6A4426', .05); for (let i = 0; i < 6; i++) circ(x - .6 * s + (i % 2) * 1.2 * s, y + .6 * s + Math.floor(i / 2) * .8 * s, .06 * s, '#D8B040', .01); }
function sandBlow(lt, y = .2, a = .25, n = 7) { for (let j = 0; j < n; j++) { const q = fr(lt * .7 + j / n); const x = -14 + q * 28 + Math.sin(j * 3) * 3; line([x, y + (j % 3) * .25], [x + 1.4, y + (j % 3) * .25 + .05], `rgba(255,236,200,${a * Math.sin(Math.PI * q)})`, .05); } }
function oysterPile(x, y, n, s = 1) { const r = mulberry(41); let i = 0; for (let row = 0; i < n; row++) { const w = Math.max(1, 7 - row); for (let c = 0; c < w && i < n; c++, i++) oyster(x + (c - (w - 1) / 2) * .62 * s + (r() - .5) * .15 * s, y + .14 * s + row * .26 * s, .8 * s, (r() - .5) * .8); } }
function earRings(hc, u, f, q, lt) { if (q <= 0) return; for (let j = 0; j < 3; j++) { const qq = fr(lt * 1.8 + j / 3); g.beginPath(); g.arc(X(hc[0] - f * .05 * u), Y(hc[1]), (.07 + qq * .26) * u * cam.s, 0, 6.3); g.strokeStyle = `rgba(255,120,90,${q * .7 * (1 - qq)})`; g.lineWidth = Math.max(2 * K, .03 * u * cam.s); g.stroke(); } }
function timerRing(sx, sy, R, q, col, lt) { UI.push(() => { g.save(); g.translate(sx * W, sy * H); g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.arc(6 * K, 9 * K, R * K, 0, 6.3); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, R * K, 0, 6.3); g.fill();
  g.fillStyle = col; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R * .86 * K, -Math.PI / 2, -Math.PI / 2 + 6.283 * clamp(q)); g.closePath(); g.fill(); g.strokeStyle = '#1E2230'; g.lineWidth = 6 * K; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); const a = -Math.PI / 2 + 6.283 * clamp(q); g.lineTo(Math.cos(a) * R * .8 * K, Math.sin(a) * R * .8 * K); g.stroke(); g.restore(); }); }
