
// ================= HAJJ CARAVAN (Syrian route, before 1908 → today) — world, caravan-long 16:9 (30 Nov 2026) =================
const DS = { sand: '#E3BC7E', sandD: '#C99E62', sandL: '#F1D49C', dune1: '#D9AE70', dune2: '#C89A5E', duneN1: '#3E3A5A', duneN2: '#2E2C48',
  camel: '#C8925A', camelD: '#A8743E', camelL: '#DDAE76', blanket: '#B0302A', blanket2: '#2E5E8A', stone: '#CDAE7E', stoneD: '#A88A5C', parch: '#EADBB8', parchD: '#C9B68C', rail: '#5A5550', iron: '#2A2A30' };
let ROAD = 0;   // scene-level world scroll (caravan walking left→right is drawn by scrolling the ground the other way)
// ---------- desert background: sky (day/dusk/night/dawn/noon), two parallax dune bands, sand floor ----------
function desert(lt, o = {}) { const m = o.mode || 'day', n = m === 'night';
  if (m === 'dawn' || m === 'noon') seaSky(lt, m, o.skyO || {}); else sky(lt, m, o.skyO || {});
  const scroll = o.scroll || 0;
  for (const [p, hh, col, sd] of [[.25, 2.6, n ? DS.duneN2 : (m === 'dusk' || m === 'dawn' ? '#B88060' : DS.dune2), 1], [.55, 1.7, n ? DS.duneN1 : (m === 'dusk' || m === 'dawn' ? '#C8946A' : DS.dune1), 4]]) {
    layer(p, () => { const pts = [[-90, -40]]; for (let i = 0; i <= 90; i++) { const x = -90 + i * 2; const u = x * .18 + scroll * p * .18 + sd; pts.push([x, (o.y0 ?? 0) + hh * (.55 + .3 * Math.sin(u) + .15 * Math.sin(u * 2.3 + 1))]); } pts.push([90, -40]); shape(pts, col, 0); });
  }
  if (o.far) o.far();
  const gc = n ? '#4A4664' : (m === 'dusk' || m === 'dawn' ? '#D2A070' : DS.sand); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], gc, 0);
  rect(-90, -.22, 180, .22, n ? '#3C3856' : DS.sandD, 0);
  const r = mulberry(7); for (let i = 0; i < 34; i++) { const x0 = -40 + r() * 80, y = -.5 - r() * 8; const x = ((x0 - scroll * (1 + y * -.05)) % 80 + 120) % 80 - 40; line([x, y], [x + .8 + r(), y], n ? 'rgba(20,20,40,.3)' : 'rgba(150,100,50,.3)', .05); }
  if (o.ruts) for (let k = 0; k < 6; k++) { const y = -.6 - k * .55; line([-60, y], [60, y - .05], n ? 'rgba(20,20,40,.35)' : 'rgba(140,95,50,.45)', .09); }
  if (o.heat) heat(lt, .4, o.heat); }
function walkPh(lt, sp = 1) { return lt * 5.2 * sp; }
// ---------- camel (side view). y = ground, f = facing, s = scale, o.walk (0/1), o.ph phase, o.kneel 0..1, o.load ('bags'|'water'|'saddle'|'litter'), returns {seat, head} ----------
function camel(x, y, lt, o = {}) { const s = o.s || 1, f = o.f || 1, ph = o.ph ?? (o.walk ? walkPh(lt, o.sp || 1) : 0), kn = o.kneel || 0, col = o.col || DS.camel, cd = mixc(col, '#000000', .18);
  const bob = o.walk ? Math.abs(Math.sin(ph)) * .06 * s : 0, by = y + (2.15 - 1.25 * kn) * s + bob;
  shadow(x, y + .02, 1.9 * s, .3);
  const P2 = (dx, dy) => [x + f * dx * s, by + dy * s];
  // legs (back pair darker, then front pair)
  const leg = (hx, sgn, c, k) => { const sw = o.walk ? Math.sin(ph + k) * .42 : 0; const hip = P2(hx, -.25); const foot = [x + f * (hx + sw * .5) * s, y + .05]; const knee = [lerp(hip[0], foot[0], .5) + f * .12 * s, lerp(hip[1], foot[1], .5) + (o.walk ? Math.max(0, Math.cos(ph + k)) * .12 * s : 0)];
    if (kn > .5) { limb([hip, [hip[0] + f * sgn * .5 * s, y + .25 * s], [hip[0] + f * (sgn * .5 - .6) * s, y + .1 * s]], c, .2 * s); return; }
    limb([hip, knee, foot], c, .2 * s); ell(foot[0] + f * .06 * s, y + .06, .16 * s, .07 * s, mixc(c, '#000000', .2), 0); };
  leg(-.8, 1, cd, Math.PI); leg(.75, 1, cd, 0);
  // body + hump + tail
  ell(...P2(0, .05), 1.25 * s, .62 * s, col, .045); shape([P2(-.85, .35), P2(-.45, .95), P2(.05, 1.12), P2(.5, .82), P2(.75, .4)], col, .045);
  line(P2(-1.18, .2), P2(-1.32, -.35 + Math.sin(lt * 3) * .05), cd, .09 * s);
  leg(-.65, 1, col, Math.PI + .5); leg(.9, 1, col, .5);
  // neck + head (curved), bobbing with the walk
  const nb = o.walk ? Math.sin(ph * 2) * .06 : 0, hx = 1.95, hy = 1.05 + nb + (o.headUp || 0);
  limb([P2(1.0, .2), P2(1.5, .35), P2(1.72, .78 + nb * .5), P2(hx - .1, hy - .05)], col, .34 * s);
  ell(...P2(hx + .12, hy), .36 * s, .2 * s, col, .04); ell(...P2(hx + .42, hy - .06), .12 * s, .1 * s, col, .03);
  circ(...P2(hx + .14, hy + .07), .045 * s, '#1A1414', 0); ell(...P2(hx - .1, hy + .2), .06 * s, .1 * s, cd, .02);
  // load / saddle
  const ld = o.load ?? 'saddle'; const seat = P2(.0, 1.18);
  if (ld === 'bags' || ld === 'water') { for (const dx of [-.35, .35]) { if (ld === 'water') { ell(...P2(dx, .55), .3 * s, .4 * s, '#8A5A32', .04); ell(...P2(dx - .05, .95), .1 * s, .08 * s, '#6A4222', .03); } else { rect(...P2(dx - .3, .25), .6 * s, .75 * s, dx < 0 ? '#9A7A50' : '#B8955E', .04); line(P2(dx - .3, .62), P2(dx + .3, .62), 'rgba(60,40,20,.5)', .04); } } }
  if (ld === 'saddle' || ld === 'rider') { shape([P2(-.55, .75), P2(.55, .7), P2(.62, 1.05), P2(.3, 1.22), P2(-.35, 1.2), P2(-.62, 1.0)], o.blanket || DS.blanket, .04); for (let i = 0; i < 5; i++) circ(...P2(-.5 + i * .25, .74), .04 * s, '#F0C060', 0);
    line(P2(-.4, 1.2), P2(-.5, 1.55), '#6A4422', .07 * s); line(P2(.35, 1.2), P2(.45, 1.55), '#6A4422', .07 * s); }
  if (ld === 'litter') { rect(...P2(-.7, 1.05), 1.4 * s, 1.0 * s, '#7A3A5A', .04); shape([P2(-.8, 2.05), P2(.8, 2.05), P2(0, 2.6)], '#5A2A4A', .04); rect(...P2(-.35, 1.3), .7 * s, .45 * s, '#2A1A24', .03); }
  if (o.bell) { line(P2(1.45, .3), P2(1.45, .0), '#6A4422', .03); circ(...P2(1.45, -.08), .09 * s, '#D9A441', .02); }
  return { seat, head: P2(hx + .2, hy), back: P2(-1.25, .1), neck: P2(1.5, .35), by }; }
// host (or any person fn) sitting on a camel: legs hidden by a blanket strap drawn after him
function rideHost(cam1, lt, o = {}) { const h = o.h || 2.9, u = h / 1.8; const st = cam1.seat;
  const r = person(st[0], st[1] - .56 * u / 1.89 * 1.89 * (h / HH), { head: 'arab', robe: '#F4F1E8', pants: C.skin, band: '#C8433A', t: lt, h, crouch: .6, f: o.f || 1, alive: true, ...o });
  return r; }
function rideNpc(cam1, lt, o = {}) { const h = o.h || 2.7, u = h / 1.8; const st = cam1.seat; return npc(st[0], st[1] - .3 * u, lt, { h, crouch: .6, ...o }); }
// a string of camels walking right (f=1), tied nose to tail; riders by index. o.scroll moves them past the camera
function camelLine(lt, x0, n, o = {}) { const gap = o.gap ?? 4.6, s = o.s || 1, f = o.f || 1, out = [];
  for (let i = 0; i < n; i++) { const x = x0 - f * i * gap; const c = camel(x, o.y || 0, lt, { s, f, walk: o.walk ?? 1, ph: walkPh(lt, o.sp || 1) + i * 1.7, load: o.loads ? o.loads[i % o.loads.length] : (i % 3 === 1 ? 'bags' : 'rider'), blanket: [DS.blanket, DS.blanket2, '#3E7A4A'][i % 3], bell: i === 0 && o.bell });
    if (i > 0) ropeP(sag2(out[i - 1].back, c.head, .25 * s), '#8A6A3A', .03 * s); out.push(c);
    const ld = o.loads ? o.loads[i % o.loads.length] : (i % 3 === 1 ? 'bags' : 'rider'); if (ld === 'rider' && !(o.skip || []).includes(i)) rideNpc(c, lt + i, { h: 2.5 * s, robe: ROBES[(i * 3 + 1) % ROBES.length], armC: ROBES[(i * 3 + 1) % ROBES.length], f, seed: i * 1.3, expr: o.night ? 'sleep' : 'calm', tbc: i % 2 ? '#F1EAD8' : '#E8D8B8' }); }
  return out; }
// far caravan silhouette on a ridge (screen-scale small), q = progress
function farCaravan(lt, x0, y0, n, s = .3, col = 'rgba(90,60,40,.75)') { for (let i = 0; i < n; i++) { const x = x0 - i * 1.6 * s * 3 + lt * .6; const b = Math.abs(Math.sin(lt * 5 + i)) * .03; ell(x, y0 + 1.9 * s + b, 1.1 * s, .5 * s, col, 0); ell(x - .3 * s, y0 + 2.4 * s + b, .5 * s, .35 * s, col, 0); line([x + .9 * s, y0 + 2 * s], [x + 1.5 * s, y0 + 2.7 * s + b], col, .25 * s); for (const dx of [-.7, -.4, .5, .8]) line([x + dx * s, y0 + 1.6 * s], [x + dx * s + Math.sin(lt * 5 + i + dx) * .15 * s, y0], col, .12 * s); circ(x - .1 * s, y0 + 3 * s + b, .25 * s, col, 0); } }
// ---------- horse + rider (bedouin rider on the hill) ----------
function horseRider(x, y, lt, o = {}) { const s = o.s || 1, f = o.f || 1, col = o.col || '#5A3A2A', ph = o.run ? lt * 13 : lt * 1.2; const by = y + 1.7 * s + (o.run ? Math.abs(Math.sin(ph)) * .15 * s : 0);
  const P2 = (dx, dy) => [x + f * dx * s, by + dy * s]; shadow(x, y + .02, 1.4 * s, .3);
  for (const [hx, k, c] of [[-.75, 0, mixc(col, '#000000', .2)], [.65, Math.PI, mixc(col, '#000000', .2)], [-.6, 1.2, col], [.8, 4, col]]) { const sw = o.run ? Math.sin(ph + k) * .55 : Math.sin(ph + k) * .05; limb([P2(hx, -.2), [x + f * (hx + sw * .4) * s, y + .55 * s], [x + f * (hx + sw * .6) * s, y + .05]], c, .16 * s); }
  ell(...P2(0, 0), 1.05 * s, .48 * s, col, .045); limb([P2(.8, .2), P2(1.2, .85), P2(1.35, 1.0)], col, .32 * s); ell(...P2(1.5, .9), .36 * s, .17 * s, col, .04, f * .5);
  shape([P2(.95, .7), P2(1.15, 1.2), P2(.8, .55)], '#1A1210', 0); limb([P2(-1.0, .2), P2(-1.35, -.4 + Math.sin(lt * 4) * .08)], '#1A1210', .12 * s);
  const r = person(P2(-.05, 0)[0], P2(0, 0)[1] - .2 * s, { h: 2.6 * s, f, t: lt, head: 'cn', robe: o.robe || '#5A4A3A', armC: o.robe || '#5A4A3A', pants: '#3A3028', crouch: .6, alive: true, beard: '#2A2020', seed: o.seed ?? x, expr: o.expr || 'calm', arms: o.arms || [[1.1, .3], [.9, .4]], look: o.look });
  turban(r.hc, 2.6 * s / 1.8, o.tbc || '#E8DCC4', 1.05); shape([[r.hc[0] - f * .2 * s, r.hc[1] + .1 * s], [r.hc[0] - f * .55 * s, r.hc[1] - .7 * s], [r.hc[0] - f * .15 * s, r.hc[1] - .4 * s]], o.tbc || '#E8DCC4', .03);
  if (o.spear) line([r.hf[0], r.hf[1] - .8 * s], [r.hf[0] + f * .3 * s, r.hf[1] + 2.6 * s], '#4A3020', .07 * s); if (o.flagC) flag(r.hf[0], r.hf[1] - .4 * s, 2.8 * s, lt, o.flagC, .8 * s);
  return r; }
// ---------- people kit ----------
function soldier(x, y, lt, o = {}) { const r = npc(x, y, lt, { h: 3.1, robe: '#3E4A6A', armC: '#3E4A6A', pants: '#2A2E3E', tb: false, hat: 'fez', belt: '#C9A440', ...o }); const u = 3.1 / 1.8; shape([[r.hc[0] - .22 * u, r.hc[1] + .2 * u], [r.hc[0] + .22 * u, r.hc[1] + .2 * u], [r.hc[0] + .18 * u, r.hc[1] + .5 * u], [r.hc[0] - .18 * u, r.hc[1] + .5 * u]], '#B0282A', .03); line([r.hc[0], r.hc[1] + .5 * u], [r.hc[0] - .15 * u, r.hc[1] + .3 * u], '#1A1414', .03);
  if (o.gun !== false) line([r.hb[0], r.hb[1] - .3], [r.hb[0] + .2, r.hb[1] + 2.2], '#4A3020', .1); return r; }
function sheikh(x, y, lt, o = {}) { const r = npc(x, y, lt, { h: 3.25, robe: '#7A5A3A', armC: '#7A5A3A', beard: '#3A2E28', tb: false, coat: '#3A2A1E', ...o }); const u = 3.25 / 1.8;
  g.beginPath(); g.arc(X(r.hc[0]), Y(r.hc[1] + .12 * u), .31 * u * cam.s, Math.PI + .05, -.05); g.closePath(); g.fillStyle = '#E8DCC4'; g.fill(); g.strokeStyle = OL; g.lineWidth = 2 * K; g.stroke(); rect(r.hc[0] - .3 * u, r.hc[1] + .14 * u, .6 * u, .07 * u, '#1A1414', .02); return r; }
function official(x, y, lt, o = {}) { return npc(x, y, lt, { h: 3.2, robe: '#2E3A5A', armC: '#2E3A5A', coat: '#1E2840', beard: '#4A3A30', tbc: '#F6F0E0', tbBig: 1.2, ...o }); }
function purse(x, y, s = 1, k = 1) { shape([[x - .35 * s, y], [x + .35 * s, y], [x + .45 * s, y + .5 * s], [x + .15 * s, y + .75 * s], [x - .15 * s, y + .75 * s], [x - .45 * s, y + .5 * s]], '#8A2A2A', .04); line([x - .2 * s, y + .72 * s], [x + .2 * s, y + .72 * s], '#E8B83A', .06 * s); if (k > 0) for (let i = 0; i < 3; i++) coin(x - .2 * s + i * .2 * s, y + .82 * s + Math.sin(i * 2) * .05, .9 * s, i); }
function sheep(x, y, lt, s = 1, f = 1) { shadow(x, y, .7 * s, .2); for (const dx of [-.35, .3]) line([x + dx * s, y + .45 * s], [x + dx * s, y], '#3A2A24', .1 * s); for (let i = 0; i < 5; i++) circ(x + (-.45 + i * .22) * s, y + (.75 + Math.sin(i * 2) * .08) * s, .3 * s, '#F2EDE2', .03); ell(x + f * .7 * s, y + .8 * s, .22 * s, .16 * s, '#3A2A24', .03); }
// ---------- fort + birka (pool) ----------
function fort(x, y, s = 1, o = {}) { shadow(x, y, 5 * s, .3); const c = o.ruin ? '#B89A70' : DS.stone, cd = DS.stoneD;
  rect(x - 4 * s, y, 8 * s, 4.2 * s, c, .05); for (let i = 1; i < 6; i++) line([x - 4 * s, y + i * .7 * s], [x + 4 * s, y + i * .7 * s], 'rgba(110,80,50,.25)', .04);
  for (const tx of [-4.4, 3.2]) { rect(x + tx * s, y, 1.2 * s, 5.2 * s, cd, .05); for (let i = 0; i < 3; i++) rect(x + (tx + .05 + i * .4) * s, y + 5.2 * s, .28 * s, .35 * s, cd, .03); }
  for (let i = 0; i < 9; i++) if (!(o.ruin && i % 3 === 1)) rect(x + (-3 + i * .7) * s, y + 4.2 * s, .38 * s, .35 * s, c, .03);
  shape([[x - .7 * s, y], [x + .7 * s, y], [x + .7 * s, y + 1.6 * s], [x, y + 2.1 * s], [x - .7 * s, y + 1.6 * s]], '#4A3424', .04); if (!o.ruin) { rect(x - .65 * s, y, 1.3 * s, 1.55 * s, '#6A4A2A', .03); circ(x + .4 * s, y + .8 * s, .06 * s, '#2A1A10', 0); }
  for (const wx of [-2.5, 2.2]) rect(x + wx * s, y + 2.8 * s, .3 * s, .6 * s, '#2A1A10', .02);
  if (o.ruin) { shape([[x + 1.5 * s, y + 4.2 * s], [x + 2.6 * s, y + 3.2 * s], [x + 3.2 * s, y + 4.2 * s]], DS.sand, 0); }
  if (o.flag) flag(x + 3.8 * s, y + 5.55 * s, 1.6 * s, o.lt || 0, '#B0282A', .8 * s); }
function birka(x, y, w, fill = 1, lt = 0, o = {}) { ell(x, y, w, .5, DS.stoneD, .05); ell(x, y + .02, w * .92, .4, fill > 0 ? mixc('#6A5A40', '#4FA8C8', clamp(fill)) : '#8A7656', 0);
  if (fill > .05) for (let j = 0; j < 4; j++) { const q = fr(lt * .3 + j / 4); line([x - w * .6 + q * w * 1.2, y + .05], [x - w * .6 + q * w * 1.2 + .5, y + .05], 'rgba(255,255,255,.5)', .04); } if (o.cracks) for (let i = 0; i < 6; i++) line([x - w * .5 + i * w * .2, y - .1], [x - w * .45 + i * w * .2, y + .15], 'rgba(90,60,30,.5)', .03); }
// ---------- tents, fence, quarantine ----------
function tentB(x, y, s = 1, col = '#E8DCC0', o = {}) { shadow(x, y, 1.8 * s, .25); shape([[x - 1.8 * s, y], [x + 1.8 * s, y], [x + .2 * s, y + 2.2 * s], [x - .2 * s, y + 2.2 * s]], col, .05); shape([[x - .4 * s, y], [x + .4 * s, y], [x, y + 1.3 * s]], o.dark ? '#2A2030' : mixc(col, '#000000', .45), .03); line([x, y + 2.2 * s], [x, y + 2.6 * s], '#6A4422', .06 * s); }
function fence(x0, x1, y = 0, h = 1.6) { for (let x = x0; x <= x1 + .01; x += 1.1) line([x, y], [x, y + h], '#7A5A3A', .09); for (const yy of [.5, 1.2]) line([x0, y + yy * h / 1.6], [x1, y + yy * h / 1.6 + .02], '#8A6A4A', .06); }
function germs(lt, n = 18, a = .7, box = [-12, 12, .5, 9]) { const r = mulberry(13); for (let i = 0; i < n; i++) { const x = box[0] + r() * (box[1] - box[0]) + Math.sin(lt * .8 + i) * .6, y = box[2] + r() * (box[3] - box[2]) + Math.cos(lt * .6 + i * 2) * .5, rr = .18 + r() * .14;
  circ(x, y, rr, `rgba(120,190,80,${a * .8})`, 0); for (let k = 0; k < 6; k++) { const an = k * 1.05 + lt; line([x + Math.cos(an) * rr, y + Math.sin(an) * rr], [x + Math.cos(an) * rr * 1.6, y + Math.sin(an) * rr * 1.6], `rgba(90,150,60,${a})`, .03); } } }
function drumSteam(x, y, lt, s = 1) { rect(x - .8 * s, y, 1.6 * s, 1.8 * s, '#6A6A72', .05); for (const yy of [.4, 1.4]) line([x - .8 * s, y + yy * s], [x + .8 * s, y + yy * s], '#4A4A52', .05); flame(x - .2 * s, y - .1, lt, .8 * s); flame(x + .3 * s, y - .1, lt + 1, .7 * s); smoke(x, y + 1.9 * s, lt, 1.2 * s, 6); }
// ---------- railway, train, car, plane ----------
function rails(y = 0, scroll = 0) { rect(-90, y - .25, 180, .25, '#9A8A70', 0); for (let i = -40; i < 40; i++) { const x = i * 1.1 - (scroll % 1.1); rect(x, y - .2, .5, .16, '#6A4A30', 0); } line([-90, y - .02], [90, y - .02], DS.rail, .09); }
function loco(x, y, lt, o = {}) { const s = o.s || 1, f = o.f || -1; const P2 = (dx, dy) => [x + f * dx * s, y + dy * s];
  rect(Math.min(P2(-1.6, 0)[0], P2(3.2, 0)[0]), y + .6 * s, 4.8 * s, 1.6 * s, DS.iron, .05); rect(Math.min(P2(-1.8, 0)[0], P2(-.2, 0)[0]), y + .6 * s, 1.6 * s, 2.6 * s, '#3A3A44', .05);
  rect(Math.min(P2(-1.6, 0)[0], P2(-.4, 0)[0]), y + 2.2 * s, 1.2 * s, .7 * s, '#F2C860', .03); shape([P2(-2.0, 3.2), P2(0, 3.2), P2(-.1, 3.45), P2(-1.9, 3.45)], '#1A1A20', .04);
  ell(...P2(1.6, 1.4), 1.6 * s, .8 * s, '#2E2E36', .05); rect(Math.min(P2(2.6, 0)[0], P2(3.1, 0)[0]), y + 2.1 * s, .5 * s, 1.1 * s, '#1A1A20', .04); ell(...P2(2.85, 3.2), .38 * s, .12 * s, '#1A1A20', .03);
  rect(Math.min(P2(.9, 0)[0], P2(1.3, 0)[0]), y + 2.1 * s, .4 * s, .5 * s, '#C9A440', .03); shape([P2(3.2, .6), P2(3.9, .1), P2(3.2, .1)], '#B0282A', .04);
  for (const wx of [-1.0, .5, 1.6, 2.7]) { const r = wx < 0 ? .6 : .45; circ(...P2(wx, r), r * s, '#B0282A', .05); const a = lt * (o.sp ?? 6); line(P2(wx + Math.cos(a) * r * .8, r + Math.sin(a) * r * .8), P2(wx - Math.cos(a) * r * .8, r - Math.sin(a) * r * .8), '#3A1A1A', .05); }
  line(P2(-1.0, .6 + Math.sin(lt * (o.sp ?? 6)) * .3), P2(1.6, .45 + Math.sin(lt * (o.sp ?? 6)) * .3), '#8A8A92', .1 * s);
  if (o.smoke !== false) for (let j = 0; j < 9; j++) { const q = fr(lt * .55 + j / 9); ell(P2(2.85, 0)[0] - f * q * 5 * s, y + (3.4 + q * 2.6) * s, (.3 + q * 1.1) * s, (.25 + q * .8) * s, `rgba(60,55,58,${.55 * (1 - q)})`, 0); }
  return P2(-2.1, .6); }
function wagon(x, y, lt, o = {}) { const s = o.s || 1; rect(x - 2.4 * s, y + .6 * s, 4.8 * s, 2.2 * s, o.col || '#5A6E4A', .05); rect(x - 2.6 * s, y + 2.8 * s, 5.2 * s, .3 * s, '#3A3A3A', .04); for (let i = 0; i < 4; i++) rect(x + (-2 + i * 1.1) * s, y + 1.7 * s, .7 * s, .7 * s, o.lit ? '#F7C35A' : '#E8DDC0', .03);
  for (const wx of [-1.6, 1.6]) circ(x + wx * s, y + .4 * s, .4 * s, '#2A2A30', .04); if (o.people) for (let i = 0; i < 4; i++) circ(x + (-1.65 + i * 1.1) * s, y + 1.95 * s + Math.sin(lt * 3 + i) * .03, .18 * s, i % 2 ? '#F1EAD8' : '#E8D8B8', .02); }
function train(x, y, lt, o = {}) { const f = o.f || -1, s = o.s || 1; const hk = loco(x, y, lt, o); for (let i = 0; i < (o.n ?? 3); i++) wagon(hk[0] - f * (2.6 + i * 5.1) * s, y, lt, { s, people: true, col: i === 1 ? '#6A4A3A' : '#5A6E4A' }); }
function oldCar(x, y, lt, o = {}) { const s = o.s || 1, f = o.f || 1; const P2 = (dx, dy) => [x + f * dx * s, y + dy * s]; const b = o.drive ? Math.abs(Math.sin(lt * 9)) * .05 * s : 0, col = o.col || '#2E3A4A', cd = mixc(col, '#000000', .3);
  shadow(x, y, 2.2 * s, .3);
  for (const wx of [-1.4, 1.5]) shape([P2(wx - .75, .55), P2(wx - .55, 1.0), P2(wx + .55, 1.0), P2(wx + .75, .55)], cd, .04);   // mudguards
  shape([P2(-1.9, .75 + b), P2(.4, .75 + b), P2(.4, 1.45 + b), P2(-1.9, 1.45 + b)], col, .05);                                     // open body
  shape([P2(.4, .8 + b), P2(2.1, .8 + b), P2(2.1, 1.25 + b), P2(.4, 1.35 + b)], col, .05); rect(...P2(2.05, .8 + b), .18 * s, .55 * s, '#C9A440', .03);   // bonnet + radiator
  for (let i = 0; i < 4; i++) line(P2(.7 + i * .3, .9 + b), P2(.7 + i * .3, 1.25 + b), cd, .03);
  line(P2(-1.6, 1.45 + b), P2(-1.6, 2.5 + b), '#3A3A3A', .06 * s); line(P2(.35, 1.45 + b), P2(.35, 2.5 + b), '#3A3A3A', .06 * s); shape([P2(-1.8, 2.45 + b), P2(.5, 2.45 + b), P2(.45, 2.65 + b), P2(-1.75, 2.65 + b)], '#2A2420', .04);   // canopy
  line(P2(.45, 1.45 + b), P2(.65, 1.95 + b), '#BFD8E2', .06 * s); circ(...P2(2.15, 1.35 + b), .13 * s, '#F2E6A0', .03);
  for (const wx of [-1.4, 1.5]) { circ(...P2(wx, .5), .48 * s, '#1A1A1E', .05); circ(...P2(wx, .5), .34 * s, '#E8DCC0', .02); const a = lt * (o.drive ? 14 : 0); for (let k = 0; k < 6; k++) { const an = a + k * Math.PI / 3; line(P2(wx, .5), P2(wx + Math.cos(an) * .32, .5 + Math.sin(an) * .32), '#5A5A62', .03); } circ(...P2(wx, .5), .08 * s, '#5A5A62', 0); }
  if (o.drive) puff(...P2(-2.4, .3), fr(lt * 2), .8 * s, '200,170,120');
  if (o.driver !== false) { const hp = P2(-.2, 1.95 + b); circ(hp[0], hp[1], .26 * s, C.skin, .03); g.beginPath(); g.arc(X(hp[0]), Y(hp[1] + .05 * s), .28 * s * cam.s, Math.PI, 0); g.fillStyle = '#FFFFFF'; g.fill(); rect(hp[0] - .28 * s, hp[1] + .05 * s, .56 * s, .06 * s, '#C8433A', 0); rect(hp[0] - .3 * s, hp[1] - .6 * s, .6 * s, .4 * s, '#F4F1E8', .02); }
  return P2(-.1, 1.6 + b); }
// smooth hill (ridge for riders), top at height h
function hill(x0, x1, h, col = '#C99A62') { const pts = []; for (let i = 0; i <= 30; i++) { const q = i / 30; pts.push([lerp(x0, x1, q), h * Math.pow(Math.sin(Math.PI * q), .6)]); } pts.push([x1, -.3], [x0, -.3]); shape(pts, col, 0); const top = pts.slice(0, 31); g.beginPath(); top.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.strokeStyle = 'rgba(120,80,40,.5)'; g.lineWidth = 3 * K; g.stroke(); }
function plane(x, y, lt, s = 1, f = 1) { const P2 = (dx, dy) => [x + f * dx * s, y + dy * s]; ell(x, y, 3 * s, .45 * s, '#F4F6FA', .05); shape([P2(2.6, .25), P2(3.2, 0), P2(2.6, -.3)], '#F4F6FA', .04);
  shape([P2(-.4, 0), P2(.6, 0), P2(-.8, -1.8), P2(-1.3, -1.8)], '#D8DEE8', .04); shape([P2(-2.4, .2), P2(-2.9, 1.3), P2(-3.2, 1.3), P2(-3.0, .1)], '#3A7A5A', .04); for (let i = 0; i < 7; i++) circ(...P2(-1.6 + i * .5, .1), .08 * s, '#4A6A8A', 0); line(P2(-3, -.05), P2(3, -.05), '#3A7A5A', .06 * s); }
// ---------- town: Damascus-style skyline (domes + minarets), a house door ----------
function skyline(lt, x, s = 1, o = {}) { layer(o.p ?? .7, () => { const col = o.col || '#D9C4A0', cd = mixc(col, '#000000', .12);
  for (let i = 0; i < 9; i++) { const bx = x + (-12 + i * 3) * s, bh = (2.4 + (i * 7 % 5) * .5) * s; rect(bx, 0, 2.8 * s, bh, i % 2 ? col : cd, .04); rect(bx + .5 * s, bh * .5, .5 * s, .6 * s, '#5A4030', .02); }
  for (const [dx, r] of [[-6, 1.6], [4, 1.3]]) { rect(x + (dx - r) * s, 0, 2 * r * s, 3.6 * s, col, .04); g.beginPath(); g.arc(X(x + dx * s), Y(3.6 * s), r * s * cam.s, Math.PI, 0); g.closePath(); g.fillStyle = '#9AB0A0'; g.fill(); g.strokeStyle = OL; g.lineWidth = 2 * K; g.stroke(); }
  for (const dx of [-9, 0, 8]) { rect(x + (dx - .35) * s, 0, .7 * s, 8 * s, col, .04); rect(x + (dx - .5) * s, 6.2 * s, 1 * s, .35 * s, cd, .03); shape([[x + (dx - .35) * s, 8 * s], [x + (dx + .35) * s, 8 * s], [x + dx * s, 9.2 * s]], '#9AB0A0', .03); } }); }
function houseDoor(x, y, s = 1, open = 0, o = {}) { rect(x - 6 * s, y, 12 * s, 6 * s, o.col || '#D2B488', .05); rect(x - 6.2 * s, y + 6 * s, 12.4 * s, .35 * s, '#A8885A', .04);
  shape([[x - 1.1 * s, y], [x + 1.1 * s, y], [x + 1.1 * s, y + 2.8 * s], [x, y + 3.5 * s], [x - 1.1 * s, y + 2.8 * s]], '#2A1A10', .05);
  const w = 2.2 * s * (1 - open * .8); rect(x - 1.1 * s, y, w, 2.8 * s, '#7A4A28', .04); for (let i = 0; i < 3; i++) circ(x - 1.1 * s + w * .5, y + (.6 + i * .8) * s, .07 * s, '#C9A440', 0);
  rect(x + 3 * s, y + 3 * s, .9 * s, 1 * s, '#4A3424', .03); rect(x - 4 * s, y + 3 * s, .9 * s, 1 * s, '#4A3424', .03); if (o.plant) palmW(x + 7 * s, y, 7 * s, o.lt || 0, 2, 0); }
// ---------- screen-space cards: map, text pills, clock ----------
const GEO = { 'دمشق': [33.5, 36.3], 'المزيريب': [32.7, 36.0], 'عمان': [31.95, 35.9], 'معان': [30.2, 35.7], 'العقبة': [29.5, 35.0], 'تبوك': [28.4, 36.6], 'العلا': [26.6, 37.9], 'المدينة': [24.5, 39.6], 'مكة': [21.4, 39.8], 'جدة': [21.5, 39.2], 'الطور': [28.2, 33.6], 'كمران': [15.35, 42.6] };
function mapXY(lat, lon, m) { return [m.cx + (lon - m.lon0) * m.k, m.cy - (lat - m.lat0) * m.k]; }
function mapCard(lt, o = {}) { const m = { k: (o.k || 52) * K, lat0: o.lat0 ?? 27, lon0: o.lon0 ?? 37.5, cx: W * (o.cx ?? .5), cy: H * (o.cy ?? .48) };
  g.fillStyle = DS.parch; g.fillRect(0, 0, W, H); const P3 = (a) => mapXY(a[0], a[1], m);
  const poly = (pts, fill) => { g.beginPath(); pts.forEach((p, i) => { const q = P3(p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = 'rgba(90,70,40,.6)'; g.lineWidth = 3 * K; g.stroke(); };
  const sea = '#8CB8C8';
  poly([[29.95, 32.55], [27.2, 33.8], [24, 35.6], [20, 37.3], [16, 39.2], [12.6, 43.3], [12.7, 43.6], [15.3, 42.7], [17, 42.3], [19, 41], [21.5, 39.15], [24, 38.1], [26, 36.5], [28, 35.2], [29.55, 35.0], [28.5, 34.6], [27.75, 34.3], [28.5, 33.4], [29.9, 32.7]], sea);
  poly([[38, 28], [36.5, 36.1], [34.6, 35.9], [33, 35.1], [32, 34.75], [31.3, 34.2], [31.1, 32.2], [31, 28]], sea);
  g.strokeStyle = 'rgba(120,90,50,.18)'; g.lineWidth = 2 * K; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(0, H * i / 8); g.lineTo(W, H * i / 8 + 30 * K); g.stroke(); }
  const route = o.route || ['دمشق', 'المزيريب', 'عمان', 'معان', 'تبوك', 'العلا', 'المدينة', 'مكة'], rq = o.rq ?? 1;
  if (rq > 0) { const pts = route.map(nm => P3(GEO[nm])); let tot = 0; const L = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(l); tot += l; }
    let left = tot * clamp(rq); g.strokeStyle = o.rc || '#B0302A'; g.lineWidth = 9 * K; g.setLineDash([18 * K, 12 * K]); g.lineCap = 'round'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length && left > 0; i++) { const k = Math.min(1, left / L[i - 1]); g.lineTo(lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)); left -= L[i - 1]; } g.stroke(); g.setLineDash([]); }
  for (const nm of (o.names || ['دمشق', 'المدينة', 'مكة'])) { const p = P3(GEO[nm]); g.fillStyle = '#2A1E14'; g.beginPath(); g.arc(p[0], p[1], 13 * K, 0, 6.3); g.fill(); g.fillStyle = '#F2C94A'; g.beginPath(); g.arc(p[0], p[1], 7 * K, 0, 6.3); g.fill();
    g.save(); g.font = `800 ${46 * K}px Taj, sans-serif`; g.direction = 'rtl'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineWidth = 8 * K; g.strokeStyle = 'rgba(234,219,184,.95)'; g.strokeText(nm, p[0] + 24 * K, p[1]); g.fillStyle = '#2A1E14'; g.fillText(nm, p[0] + 24 * K, p[1]); g.restore(); }
  if (o.extra) o.extra(P3, m); return P3; }
function mapDot(p, k, col = '#B0302A', r = 16) { if (k <= 0) return; const kk = back(clamp(k)); g.fillStyle = col; g.beginPath(); g.arc(p[0], p[1], r * K * kk, 0, 6.3); g.fill(); g.strokeStyle = '#FFF'; g.lineWidth = 4 * K; g.stroke(); }
function mapArrow(a, b, q, col = '#3A7A3A') { if (q <= 0) return; const e = [lerp(a[0], b[0], clamp(q)), lerp(a[1], b[1], clamp(q))]; g.strokeStyle = col; g.lineWidth = 10 * K; g.lineCap = 'round'; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + e[0]) / 2, Math.min(a[1], e[1]) - 80 * K, e[0], e[1]); g.stroke(); if (q > .95) { const an = Math.atan2(b[1] - a[1], b[0] - a[0]); g.fillStyle = col; g.beginPath(); g.moveTo(b[0] + Math.cos(an) * 22 * K, b[1] + Math.sin(an) * 22 * K); g.lineTo(b[0] + Math.cos(an + 2.4) * 30 * K, b[1] + Math.sin(an + 2.4) * 30 * K); g.lineTo(b[0] + Math.cos(an - 2.4) * 30 * K, b[1] + Math.sin(an - 2.4) * 30 * K); g.fill(); } }
// Arabic/number text pill in screen fractions (rtl), white with an orange foot like numPill
function tPill(txt, sx, sy, k, o = {}) { if (k <= 0) return; UI.push(() => { const kk = back(clamp(k)); g.save(); g.font = `800 ${(o.fs || 64) * K}px Taj, sans-serif`; g.direction = o.ltr ? 'ltr' : 'rtl'; const tw = g.measureText(txt).width; const pw = tw + 70 * K, ph = (o.fs || 64) * 1.5 * K;
  g.translate(sx * W, sy * H); g.scale(kk, kk); g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.roundRect(-pw / 2 + 6 * K, -ph / 2 + 9 * K, pw, ph, ph / 2); g.fill();
  g.fillStyle = o.bg || '#FFFFFF'; g.beginPath(); g.roundRect(-pw / 2, -ph / 2, pw, ph, ph / 2); g.fill(); g.fillStyle = o.foot || '#F2A33A'; g.beginPath(); g.roundRect(-pw / 2, ph / 2 - 12 * K, pw, 12 * K, [0, 0, ph / 2, ph / 2]); g.fill();
  g.fillStyle = o.fg || '#1E2230'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, 4 * K); if (o.strike) { g.strokeStyle = '#E2463A'; g.lineWidth = 9 * K; g.beginPath(); g.moveTo(-pw / 2 + 20 * K, 0); g.lineTo(pw / 2 - 20 * K, 0); g.stroke(); } g.restore(); }); }
function clockDial(sx, sy, r, hour, k = 1) { if (k <= 0) return; UI.push(() => { const kk = back(clamp(k)); g.save(); g.translate(sx * W, sy * H); g.scale(kk, kk); const R = r * K;
  g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.arc(6 * K, 9 * K, R, 0, 6.3); g.fill(); g.fillStyle = '#FFFDF6'; g.beginPath(); g.arc(0, 0, R, 0, 6.3); g.fill(); g.strokeStyle = '#2A1E14'; g.lineWidth = 7 * K; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = 5 * K; g.beginPath(); g.moveTo(Math.sin(a) * R * .8, -Math.cos(a) * R * .8); g.lineTo(Math.sin(a) * R * .9, -Math.cos(a) * R * .9); g.stroke(); }
  const ah = hour / 12 * 2 * Math.PI, am = (hour % 1) * 2 * Math.PI; g.lineCap = 'round'; g.lineWidth = 11 * K; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(ah) * R * .5, -Math.cos(ah) * R * .5); g.stroke(); g.lineWidth = 7 * K; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(am) * R * .75, -Math.cos(am) * R * .75); g.stroke(); g.restore(); }); }
// screen-anchored world point helper: world coords of screen fraction
const SW = (fx, fy) => [cam.x + (W * fx - W / 2) / cam.s, cam.y - (H * fy - H / 2) / cam.s];
