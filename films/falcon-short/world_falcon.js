
// ================= FALCONRY (Arabian desert) — world (24 Nov 2026) =================
const FA = { sand: '#E8B472', sandD: '#D29858', sandL: '#F4CD8E', dune1: '#E2A562', dune2: '#D99550', duneS: '#C07C40', duneL: '#F2C383',
  tent: '#2E2622', tentD: '#1E1814', sadu1: '#B0302A', sadu2: '#F0E2C0', rug: '#8E2E2A', acacia: '#6E8A3E', acaciaD: '#4E6A2E', bark: '#6A4A30',
  fb: '#8A5A36', fbD: '#5E3A22', fbL: '#B98454', fch: '#F1E3C4', fst: '#7A4A2A', fy: '#F2C230', fyD: '#C99418', beak: '#4A5466', beakD: '#22262E',
  hood: '#9A5A2E', hoodD: '#6E3A1A', hoodL: '#C98A4E', mang: '#7A4426', mangD: '#55301A', mangL: '#A8683A', jess1: '#C8433A', jess2: '#F4EEDC', jess3: '#2F6FA8' };
// sky with a continuous time of day: ph 0 = noon, .25 dusk, .5 night, .75 dawn, 1 noon
function skyPh(lt, ph, o = {}) { ph = fr(ph);
  const S = [[0, ['#5AACE2', '#B8E0F2', '#F8E8C6']], [.22, ['#3E5A9A', '#D98A62', '#F6B070']], [.33, ['#141A3E', '#3A3060', '#7A4A5A']], [.5, ['#070C22', '#16234A', '#2E3C66']], [.67, ['#1E2A5A', '#7A6A8A', '#E8A070']], [.8, ['#6AA8DA', '#F2C9A0', '#FBE2B8']], [1, ['#5AACE2', '#B8E0F2', '#F8E8C6']]];
  let i = 0; while (i < S.length - 2 && ph > S[i + 1][0]) i++; const k = ss((ph - S[i][0]) / (S[i + 1][0] - S[i][0]));
  skyGrad(mixc(S[i][1][0], S[i + 1][1][0], k), mixc(S[i][1][1], S[i + 1][1][1], k), mixc(S[i][1][2], S[i + 1][1][2], k));
  const night = clamp(1 - Math.abs(ph - .5) / .2); if (night > 0) { g.globalAlpha = night; stars(lt, 120); g.globalAlpha = 1; }
  const sa = ph * Math.PI * 2; const sx = .5 + Math.sin(sa) * .42, sy = .1 + (1 - Math.cos(sa)) * .55; if (sy < .62) sunSrc(sx, sy, .5 * clamp(1 - night * 2), ph > .15 && ph < .85 ? 'rgba(255,150,90,A)' : 'rgba(255,214,140,A)');
  if (night > .3) moon(W * (.5 - Math.sin(sa) * .35), H * (.12 + (1 + Math.cos(sa)) * .2), 30 * K);
  return { night, dusk: clamp(1 - Math.abs(ph - .25) / .1) + clamp(1 - Math.abs(ph - .75) / .1) }; }
// screen-space dune ridges (parallax from camera x), sun-lit face + shaded face, fill to bottom
function dunes(lt, o = {}) { const hz = Math.min(H * .95, Math.max(H * .22, Y(o.y0 ?? 0))), big = o.big ?? 1, nt = o.night || 0;
  const L = [[.05, .2, FA.dune2, FA.duneS, 2.1], [.14, .13, FA.dune1, FA.duneS, 5.3], [.26, .07, FA.duneL, FA.dune2, 8.7]];
  for (const [p, hh, col, sh, sd] of L) { const off = cam.x * cam.s * p; const pts = [];
    for (let i = 0; i <= 80; i++) { const xs = -60 + i * (W + 120) / 80; const u = (xs + off) / (W * .6); const h = .55 + .3 * Math.sin(u * 1.3 + sd) + .15 * Math.sin(u * 2.9 + sd * 2); pts.push([xs, hz - H * hh * big * h]); }
    const c1 = nt ? mixc(col, '#2A2A4A', nt * .75) : col, c2 = nt ? mixc(sh, '#1A1A34', nt * .75) : sh;
    g.beginPath(); g.moveTo(-60, H + 10); for (const q of pts) g.lineTo(q[0], q[1]); g.lineTo(W + 60, H + 10); g.closePath(); g.fillStyle = c1; g.fill();
    // shaded lee faces: right of each crest
    g.fillStyle = c2; g.globalAlpha = .55; for (let i = 2; i < pts.length - 2; i++) { const a = pts[i]; if (a[1] < pts[i - 1][1] && a[1] <= pts[i + 1][1]) { g.beginPath(); g.moveTo(a[0], a[1]); for (let j = i + 1; j < Math.min(pts.length, i + 9); j++) g.lineTo(pts[j][0], pts[j][1] + (j - i) * 2 * K); g.lineTo(pts[Math.min(pts.length - 1, i + 8)][0], hz + 4); g.lineTo(a[0] + 10 * K, hz + 4); g.closePath(); g.fill(); } } g.globalAlpha = 1;
    g.strokeStyle = nt ? 'rgba(20,20,40,.3)' : 'rgba(150,80,30,.3)'; g.lineWidth = 3 * K; g.beginPath(); pts.forEach((q, ii) => ii ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); }
}
function sandGround(o = {}) { const nt = o.night || 0; const c = (a) => nt ? mixc(a, '#2A2846', nt * .7) : a;
  shape([[-120, -80], [-120, 0], [120, 0], [120, -80]], c(FA.sand), 0); rect(-120, -.22, 240, .22, c(FA.sandD), 0);
  const r = mulberry(17); for (let i = 0; i < 60; i++) { const x = -60 + r() * 120, y = -.4 - r() * 12; g.beginPath(); for (let k = 0; k <= 6; k++) { const xx = x + k * .35; const yy = y + Math.sin(k * 1.4) * .06; k ? g.lineTo(X(xx), Y(yy)) : g.moveTo(X(xx), Y(yy)); } g.strokeStyle = nt ? 'rgba(20,20,40,.25)' : 'rgba(170,100,40,.3)'; g.lineWidth = .05 * cam.s; g.stroke(); }
  for (let i = 0; i < 18; i++) { const x = -50 + r() * 100, y = -.3 - r() * 8; ell(x, y, .12 + r() * .1, .06, nt ? 'rgba(30,30,50,.4)' : 'rgba(140,90,50,.45)', 0); } }
// windblown sand streaks near the ground
function sandBlow(lt, y = .2, a = .25, n = 7) { for (let j = 0; j < n; j++) { const q = fr(lt * .7 + j / n); const x = -14 + q * 28 + Math.sin(j * 3) * 3; line([x, y + (j % 3) * .25], [x + 1.4, y + (j % 3) * .25 + .05], `rgba(255,236,200,${a * Math.sin(Math.PI * q)})`, .05); } }
function acacia(x, y, h, lt, sd = 0) { const sw = Math.sin(lt * 1.1 + sd) * .05; shadow(x, y, h * .55, .25);
  limb([[x, y], [x + .1, y + h * .35], [x - .25, y + h * .62]], FA.bark, .22); limb([[x + .1, y + h * .35], [x + .6, y + h * .7]], FA.bark, .16);
  for (const [dx, dy, rx] of [[-.9, .72, 1.5], [.8, .8, 1.6], [0, .9, 1.9], [-.2, .76, 1.2]]) ell(x + dx * h * .35 + sw, y + dy * h, rx * h * .35, .26 * h * .35, dx === 0 ? FA.acacia : FA.acaciaD, .04); }
// black goat-hair tent (bayt al-sha'r) with sadu band and an open front
function tent(x, y, s, lt, o = {}) { const nt = o.night || 0; shadow(x, y, 6 * s, .3); const tc = nt ? mixc(FA.tent, '#000000', .3) : FA.tent;
  const wv = Math.sin(lt * 3.1) * .05 * s + (o.flap ? Math.sin(lt * 9) * .18 * s * o.flap : 0);
  shape([[x - 6 * s, y], [x - 5.6 * s, y + 2.2 * s], [x - 3 * s, y + 2.9 * s], [x - 1.5 * s, y + 2.5 * s], [x, y + 3.1 * s], [x + 1.5 * s, y + 2.5 * s], [x + 3 * s, y + 2.9 * s], [x + 5.6 * s, y + 2.2 * s + wv], [x + 6 * s, y]], tc, .05);
  for (let i = 0; i < 9; i++) line([x - 5.4 * s + i * 1.35 * s, y + .1], [x - 5.2 * s + i * 1.35 * s, y + 2.3 * s], 'rgba(255,255,255,.06)', .05);
  rect(x - 4.6 * s, y, 4.8 * s, 1.75 * s, nt ? '#3A1E14' : '#4A2A1C', .03); rect(x - 4.6 * s, y, 4.8 * s, .3 * s, FA.rug, 0); for (let i = 0; i < 8; i++) rect(x - 4.5 * s + i * .6 * s, y + .08 * s, .3 * s, .14 * s, FA.sadu2, 0);
  for (const px of [-4.6, -2.2, .2]) line([x + px * s, y], [x + px * s, y + 2.5 * s], '#5A3A22', .1 * s);
  rect(x + .5 * s, y + 1.25 * s, 5.4 * s, .34 * s, FA.sadu1, .03); for (let i = 0; i < 12; i++) shape([[x + .6 * s + i * .45 * s, y + 1.3 * s], [x + .82 * s + i * .45 * s, y + 1.55 * s], [x + 1.04 * s + i * .45 * s, y + 1.3 * s]], FA.sadu2, 0);
}
function dallah(x, y, s = 1) { shape([[x - .2 * s, y], [x + .2 * s, y], [x + .14 * s, y + .35 * s], [x + .08 * s, y + .55 * s], [x - .08 * s, y + .55 * s], [x - .14 * s, y + .35 * s]], '#D9A441', .03); shape([[x + .14 * s, y + .3 * s], [x + .42 * s, y + .55 * s], [x + .36 * s, y + .58 * s], [x + .1 * s, y + .4 * s]], '#C9973E', .02); circ(x, y + .62 * s, .06 * s, '#C9973E', .02); }
function campfire(x, y, lt, k = 1) { for (const a of [-.4, .4, 0]) { g.save(); g.translate(X(x), Y(y + .08)); g.rotate(a); rect(-.0 - .5, -.06, 1.0, .12, '#4A2E1A', 0); g.restore(); }
  for (const dx of [-.7, -.35, .35, .7]) ell(x + dx, y + .05, .16, .1, '#8A8078', .02);
  if (k > 0) { g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y + .5, 4.2 * (1 + .06 * Math.sin(lt * 13) + .04 * Math.sin(lt * 29)), 'rgba(255,150,60,A)', .5 * k); g.restore(); flame(x - .15, y + .1, lt, 1.4 * k); flame(x + .15, y + .1, lt + .3, 1.1 * k); flame(x, y + .1, lt + .7, 1.8 * k); smoke(x, y + 1.0, lt, .8, 4); } }
// perch (wakr): broad flat top on a stake pushed into the sand
function wakr(x, y, s = 1) { shadow(x, y, .5 * s, .3); line([x, y - .05], [x, y + 1.0 * s], '#6A4A2E', .12 * s); ell(x, y + 1.0 * s, .32 * s, .1 * s, '#8A6A44', .03); rect(x - .32 * s, y + .92 * s, .64 * s, .08 * s, '#C8433A', .02); return [x, y + 1.06 * s]; }
// sabbouq: braided cord drawn as a 3-colour twisted line
function sabbouq(pts, w = .05) { g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.strokeStyle = OL; g.lineWidth = (w + .03) * cam.s; g.stroke(); g.strokeStyle = FA.jess2; g.lineWidth = w * cam.s; g.stroke();
  g.setLineDash([.07 * cam.s, .07 * cam.s]); g.strokeStyle = FA.jess1; g.stroke(); g.lineDashOffset = .07 * cam.s; g.strokeStyle = FA.jess3; g.lineWidth = w * .5 * cam.s; g.stroke(); g.setLineDash([]); g.lineDashOffset = 0; }
function sag(a, b, d, n = 14) { const pts = []; for (let i = 0; i <= n; i++) { const q = i / n; pts.push([lerp(a[0], b[0], q), lerp(a[1], b[1], q) - Math.sin(Math.PI * q) * d]); } return pts; }
// cuff (mangala) over the forearm: hand point + forearm direction angle (a = a1+a2 of the arm, f facing)
function mangala(hf, a, f, u = HU, o = {}) { const L = .22 * u; const dx = -f * Math.sin(a), dy = Math.cos(a); const p0 = [hf[0] + dx * .07 * u, hf[1] + dy * .07 * u], p1 = [hf[0] + dx * L, hf[1] + dy * L];
  // cloth cuff (textile, sadu-like stripes) on the forearm
  if (o.cuff !== false) { limb([p0, p1], '#2E4A7A', .17 * u); for (const [q, col] of [[.2, '#C8433A'], [.5, '#F2E6C8'], [.8, '#C8433A']]) { const c = [lerp(p0[0], p1[0], q), lerp(p0[1], p1[1], q)]; line([c[0] - dy * .085 * u * f * 0 - .0, c[1] - .085 * u], [c[0], c[1] + .085 * u], col, .045 * u); } }
  // leather glove (qaffaz) over the hand
  if (o.glove !== false) { circ(hf[0], hf[1], .09 * u, '#8A5A34', .03); circ(hf[0] - dx * .06 * u, hf[1] - dy * .06 * u + .03 * u, .045 * u, '#8A5A34', .02); line([hf[0] + dx * .02 * u - .06 * u, hf[1] + dy * .02 * u], [hf[0] + dx * .02 * u + .06 * u, hf[1] + dy * .02 * u], '#5E3A22', .02 * u); } }
// leather hood (burqa') — drawn on the head: hc head centre, r head radius, f facing, k 0..1 (slides on from above)
function hoodOn(hc, r, f, k = 1, lt = 0) { if (k <= 0) return; const oy = (1 - k) * r * 2.2;
  g.save(); g.globalAlpha = clamp(k * 3);
  const c = [hc[0] - f * .06 * r, hc[1] + .12 * r + oy];
  shape([[c[0] - f * 1.05 * r, c[1] - .1 * r], [c[0] - f * 1.1 * r, c[1] + .6 * r], [c[0] - f * .3 * r, c[1] + 1.12 * r], [c[0] + f * .6 * r, c[1] + .9 * r], [c[0] + f * 1.08 * r, c[1] + .25 * r], [c[0] + f * 1.02 * r, c[1] - .35 * r], [c[0] + f * .55 * r, c[1] - .55 * r], [c[0] - f * .2 * r, c[1] - .6 * r]], FA.hood, .04);
  shape([[c[0] + f * .2 * r, c[1] - .1 * r], [c[0] + f * 1.0 * r, c[1] + .05 * r], [c[0] + f * 1.0 * r, c[1] - .32 * r], [c[0] + f * .4 * r, c[1] - .48 * r]], FA.hoodD, 0);
  line([c[0] - f * .9 * r, c[1] + .25 * r], [c[0] + f * .85 * r, c[1] + .5 * r], FA.hoodL, .07 * r); line([c[0] - f * .2 * r, c[1] + 1.0 * r], [c[0] - f * .15 * r, c[1] - .5 * r], FA.hoodL, .05 * r);
  // topknot (plume of braided leather)
  const tk = [c[0] - f * .2 * r, c[1] + 1.1 * r]; line(tk, [tk[0] + Math.sin(lt * 3) * .05 * r, tk[1] + .45 * r], FA.hoodD, .12 * r); circ(tk[0] + Math.sin(lt * 3) * .05 * r, tk[1] + .5 * r, .16 * r, FA.jess1, .02);
  g.restore(); }
// ---------- the falcon (saker/peregrine type) — expressive cartoon rig ----------
// falcon(x, y, lt, o): (x, y) = where the feet grip. o.s scale (1 ≈ 1.05 tall perched), o.f facing, o.mode 'perch'|'fly'|'front',
//  o.wing 0 folded..1 spread (perch), o.flap amplitude 0..1, o.fq flap freq, o.lean body tilt (rad, + = forward/down), o.hood 0..1,
//  o.mood 'wild'|'scared'|'calm'|'alert'|'sleepy'|'proud', o.look [x,y], o.beak 0..1, o.crest 0..1, o.fluff 0..1, o.bob, o.jess, o.bell,
//  o.legs 'perch'|'grab'|'tuck'|'trail', o.tail fan 0..1, o.blink
const FMOOD = { wild: { br: .35, ey: 1.0, ps: .55, lid: 0 }, scared: { br: -.35, ey: 1.15, ps: .45, lid: 0 }, calm: { br: .05, ey: .95, ps: .8, lid: .3 }, alert: { br: .15, ey: 1.0, ps: .7, lid: 0 }, sleepy: { br: 0, ey: .9, ps: .8, lid: .65 }, proud: { br: .1, ey: 1.0, ps: .75, lid: .15 } };
function fMood(m) { return typeof m === 'object' ? m : (FMOOD[m] || FMOOD.alert); }
function fMoodK(lt, keys) { let cur = { ...fMood(keys[0][1]) }; for (let i = 1; i < keys.length; i++) { const [t, n] = keys[i]; if (lt < t) break; const k = ss((lt - t) / .2), nx = fMood(n); for (const kk in cur) cur[kk] = lerp(cur[kk], nx[kk], k); } return cur; }
function fHead(hc, r, f, lt, o) { const M = fMood(o.mood || 'alert'), sd = o.seed || 1.3;
  // crown + nape
  circ(hc[0], hc[1], r, FA.fb, .045);
  if (o.crest) for (let i = 0; i < 3; i++) shape([[hc[0] - f * (.2 + i * .3) * r, hc[1] + .8 * r], [hc[0] - f * (.5 + i * .3) * r, hc[1] + (1.0 + o.crest * .5) * r], [hc[0] - f * (.6 + i * .3) * r, hc[1] + .6 * r]], FA.fbD, 0);
  // pale cheek + throat
  shape([[hc[0] + f * .1 * r, hc[1] - .1 * r], [hc[0] + f * .85 * r, hc[1] - .25 * r], [hc[0] + f * .6 * r, hc[1] - .9 * r], [hc[0] - f * .2 * r, hc[1] - .95 * r], [hc[0] - f * .45 * r, hc[1] - .55 * r]], FA.fch, 0);
  // dark malar stripe ("moustache") under the eye
  shape([[hc[0] + f * .2 * r, hc[1] - .05 * r], [hc[0] + f * .42 * r, hc[1] - .1 * r], [hc[0] + f * .32 * r, hc[1] - .7 * r], [hc[0] + f * .12 * r, hc[1] - .68 * r]], FA.fbD, 0);
  // beak: yellow cere + hooked grey bill (opens for a screech)
  const bx = hc[0] + f * .82 * r, by = hc[1] - .12 * r, op = (o.beak || 0) * .35 * r;
  shape([[bx - f * .15 * r, by + .2 * r], [bx + f * .12 * r, by + .18 * r], [bx + f * .12 * r, by - .02 * r], [bx - f * .15 * r, by - .02 * r]], FA.fy, .03);
  shape([[bx + f * .05 * r, by + .2 * r], [bx + f * .45 * r, by + .05 * r], [bx + f * .5 * r, by - .22 * r - op * .3], [bx + f * .36 * r, by - .3 * r - op * .3], [bx + f * .32 * r, by - .08 * r], [bx + f * .05 * r, by - .05 * r]], FA.beak, .03);
  circ(bx + f * .43 * r, by - .24 * r - op * .3, .06 * r, FA.beakD, 0);
  if (op > .01) { shape([[bx + f * .05 * r, by - .06 * r], [bx + f * .32 * r, by - .1 * r - op], [bx + f * .08 * r, by - .2 * r - op]], FA.beak, .025); shape([[bx + f * .07 * r, by - .07 * r], [bx + f * .28 * r, by - .1 * r - op * .7], [bx + f * .1 * r, by - .16 * r - op * .7]], '#C9574A', 0); }
  if (o.hood > .98) return;
  // eye: big dark iris, yellow ring, highlight, brow ridge sets the mood, blinks (nictitating) + saccades
  const ex = hc[0] + f * .3 * r, ey = hc[1] + .16 * r, er = .26 * r * M.ey;
  const P = 2.3 + (sd % 1.1), q = (lt + sd * 1.7) % P; let bl = q < .12 ? Math.sin(Math.PI * q / .12) : 0; if (o.blinkAt !== undefined) { const d = lt - o.blinkAt; if (d > 0 && d < .16) bl = Math.max(bl, Math.sin(Math.PI * d / .16)); } if (o.blink === false) bl = 0;
  const base = o.look || [f * .5, 0], sk = Math.floor((lt + sd) / .6), sfr = (lt + sd) / .6 - sk, e2 = ss(sfr * .6 / .06), sa = o.sacc ?? 1;
  const gx = clamp(base[0] + lerp(hsh2(sk - 1, 1, sd), hsh2(sk, 1, sd), e2) * .5 * sa, -1, 1), gy = clamp(base[1] + lerp(hsh2(sk - 1, 2, sd), hsh2(sk, 2, sd), e2) * .4 * sa, -1, 1);
  circ(ex, ey, er * 1.07, '#E8C060', .02);
  g.save(); g.beginPath(); g.arc(X(ex), Y(ey), er * cam.s, 0, 6.3); g.clip();
  circ(ex, ey, er, '#2A1810', 0); circ(ex + gx * .06 * r, ey + gy * .06 * r, er * M.ps, '#0A0604', 0); circ(ex - .08 * r + gx * .04 * r, ey + .09 * r, er * .3, '#FFFFFF', 0); circ(ex + .07 * r, ey - .07 * r, er * .12, 'rgba(255,255,255,.7)', 0);
  const c = clamp(Math.max(M.lid, bl)); if (c > .01) { ell(ex, ey + 2 * er - 2 * er * c, er * 1.4, er, FA.fb, 0); }
  g.restore();
  // brow ridge: br>0 = fierce (slants down to the beak), <0 = scared (raised, slants up)
  const br = M.br; shape([[ex - f * er * 1.3, ey + er * (1.05 - br * .4)], [ex + f * er * 1.35, ey + er * (1.0 - br * 1.3) + .02 * r], [ex + f * er * 1.3, ey + er * (1.4 - br * 1.3)], [ex - f * er * 1.2, ey + er * (1.45 - br * .4)]], FA.fbD, 0); }
function fWingPts(sx, sy, f, span, up, tw = 0) { // side-view wing from shoulder: up −1 (down) .. +1 (up); tw = sweep back
  const L = span, u2 = up; const P2 = [[sx, sy]];
  const wr = [sx - f * (.22 + tw) * L, sy + u2 * .6 * L + .04 * L], tip = [sx - f * (.62 + tw * 1.5) * L, sy + u2 * 1.05 * L];
  P2.push([sx - f * .08 * L, sy + u2 * .3 * L + .05 * L], wr, [lerp(wr[0], tip[0], .6), lerp(wr[1], tip[1], .6) + .03 * L], tip);
  // primaries as separated fingers, then scalloped secondaries back to the body
  for (let i = 1; i <= 5; i++) { const q = i / 5; const base = [lerp(tip[0], sx - f * .45 * L, q), lerp(tip[1], sy + u2 * .35 * L - .02 * L, q)];
    P2.push([base[0] + f * .03 * L, base[1] - .07 * L * (1 - q * .5)], [base[0] - f * .02 * L, base[1] - .02 * L]); }
  for (let i = 1; i <= 3; i++) { const q = i / 3; P2.push([lerp(sx - f * .45 * L, sx - f * .05 * L, q) + f * .02 * L, lerp(sy + u2 * .35 * L - .02 * L, sy - .06 * L, q) - .05 * L], [lerp(sx - f * .45 * L, sx - f * .05 * L, q), lerp(sy + u2 * .35 * L, sy - .06 * L, q)]); }
  return P2; }
function fWing(sx, sy, f, span, up, col, colD, tw = 0) { const P2 = fWingPts(sx, sy, f, span, up, tw); shape(P2, col, .045);
  const wr = P2[2], tip = P2[4]; const L = span;
  // lighter covert band near the leading edge + dark primary tips + feather lines
  shape([P2[0], P2[1], wr, [lerp(wr[0], tip[0], .3), lerp(wr[1], tip[1], .3) - .1 * L * Math.sign(up || 1)], [lerp(P2[0][0], wr[0], .6), lerp(P2[0][1], wr[1], .6) - .12 * L * Math.sign(up || 1)]], FA.fbL, 0);
  for (let i = 1; i <= 5; i++) { const q = i / 5; const base = [lerp(tip[0], sx - f * .45 * L, q), lerp(tip[1], sy + up * .35 * L - .02 * L, q)]; line([lerp(wr[0], tip[0], .5 + q * .1), lerp(wr[1], tip[1], .5 + q * .1)], base, colD, .03 * L); } }
function falcon(x, y, lt, o = {}) { const s = (o.s || 1) * 1.2, f = o.f || 1, mode = o.mode || 'perch';
  const _pe = ENV_ON, _pol = OL; ENV_ON = false; OL = OL_HOST;
  const fq = o.fq || 13, flap = o.flap || 0; const wph = Math.sin(lt * fq + (o.seed || 0));
  let out = {};
  if (mode === 'front') { // flying straight at the camera: symmetric spread wings with primaries, fierce face, talons forward
    const up = (o.wing ?? .5) + wph * flap * .55;
    // tail fan below the body
    shape([[x - .1 * s, y - .25 * s], [x - .32 * s, y - .62 * s], [x, y - .7 * s], [x + .32 * s, y - .62 * s], [x + .1 * s, y - .25 * s]], FA.fb, .04);
    for (const sg of [-1, 1]) { const sh = [x + sg * .16 * s, y + .12 * s], wr = [x + sg * .85 * s, y + (.2 + up * .55) * s], tip = [x + sg * 1.7 * s, y + (.1 + up * 1.0) * s];
      const pts = [sh, wr, [tip[0] - sg * .1 * s, tip[1] + .06 * s], tip];
      for (let i = 0; i < 4; i++) pts.push([tip[0] - sg * (.12 + i * .17) * s, tip[1] - (.16 + i * .06) * s + up * .02 * s]);
      pts.push([x + sg * .7 * s, y + (-.12 + up * .35) * s], [x + sg * .3 * s, y - .16 * s]);
      shape(pts, FA.fb, .04); shape([[wr[0], wr[1] - .02 * s], [x + sg * .3 * s, y + .02 * s], [x + sg * .3 * s, y - .12 * s], [x + sg * .75 * s, y + (-.06 + up * .35) * s]], FA.fbL, 0);
      for (let i = 0; i < 4; i++) line([tip[0] - sg * (.05 + i * .17) * s, tip[1] - (.02 + i * .05) * s], [tip[0] - sg * (.14 + i * .17) * s, tip[1] - (.18 + i * .06) * s], FA.fbD, .03 * s); }
    ell(x, y + .04 * s, .23 * s, .36 * s, FA.fch, .04); ell(x, y + .3 * s, .2 * s, .12 * s, FA.fb, 0);
    for (let i = 0; i < 7; i++) { const px = x + ((i % 3) - 1) * .08 * s + (Math.floor(i / 3) % 2) * .04 * s, py = y + .08 * s - Math.floor(i / 3) * .11 * s; shape([[px, py + .03 * s], [px + .018 * s, py - .01 * s], [px, py - .035 * s], [px - .018 * s, py - .01 * s]], FA.fst, 0); }
    if (o.legs === 'grab') for (const sg of [-1, 1]) { const a = [x + sg * .09 * s, y - .25 * s], b = [x + sg * .17 * s, y - .42 * s]; limb([a, b], FA.fy, .08 * s); for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(X(b[0]), Y(b[1])); g.quadraticCurveTo(X(b[0] + k * .08 * s), Y(b[1] - .08 * s), X(b[0] + k * .1 * s + sg * .02 * s), Y(b[1] - .02 * s)); g.strokeStyle = FA.beakD; g.lineWidth = Math.max(1.5 * K, .035 * s * cam.s); g.lineCap = 'round'; g.stroke(); } }
    const hc = [x, y + .52 * s], r = .23 * s; circ(hc[0], hc[1], r, FA.fb, .04);
    ell(hc[0], hc[1] - .1 * s, .16 * s, .11 * s, FA.fch, 0);
    for (const sg of [-1, 1]) { shape([[hc[0] + sg * .08 * s, hc[1] - .0 * s], [hc[0] + sg * .15 * s, hc[1] - .02 * s], [hc[0] + sg * .13 * s, hc[1] - .2 * s], [hc[0] + sg * .07 * s, hc[1] - .18 * s]], FA.fbD, 0);
      circ(hc[0] + sg * .095 * s, hc[1] + .05 * s, .072 * s, FA.fy, .02); circ(hc[0] + sg * .095 * s, hc[1] + .05 * s, .058 * s, '#1A0E08', 0); circ(hc[0] + sg * .075 * s, hc[1] + .07 * s, .018 * s, '#FFFFFF', 0);
      shape([[hc[0] + sg * .03 * s, hc[1] + .1 * s], [hc[0] + sg * .17 * s, hc[1] + .145 * s], [hc[0] + sg * .17 * s, hc[1] + .115 * s], [hc[0] + sg * .04 * s, hc[1] + .085 * s]], FA.fbD, 0); }
    const bo = (o.beak || 0) * .06 * s; shape([[hc[0] - .045 * s, hc[1] - .01 * s], [hc[0] + .045 * s, hc[1] - .01 * s], [hc[0], hc[1] - .13 * s]], FA.beak, .02); if (bo > .005) shape([[hc[0] - .03 * s, hc[1] - .06 * s], [hc[0] + .03 * s, hc[1] - .06 * s], [hc[0], hc[1] - .1 * s - bo]], '#C9574A', 0);
    ENV_ON = _pe; OL = _pol; return { hc };
  }
  if (mode === 'fly') { // side view, body horizontal-ish
    const ang = o.lean ?? 0; const R = (dx, dy) => { const c = Math.cos(ang), sn = Math.sin(ang); const rx = dx * c + dy * sn, ry = -dx * sn + dy * c; return [x + f * rx * s, y + ry * s]; };
    const up = (o.wing ?? 0) + wph * (flap || .8), tw = o.sweep || 0;
    const sh = R(.05, .12);
    fWing(sh[0] + f * .05 * s, sh[1] + .03 * s, f, .95 * s, -up * .85 + .1, FA.fbD, '#3E2614', tw); // far wing (opposite phase look)
    // tail
    const tf = o.tail ?? .3; shape([R(-.3, .08), R(-.75, .12 + tf * .15), R(-.82, .02), R(-.75, -.1 - tf * .15), R(-.3, -.04)], FA.fb, .04); for (let i = 1; i < 4; i++) line(R(-.35 - i * .12, .1 + tf * .04 * i), R(-.35 - i * .12, -.06 - tf * .04 * i), 'rgba(40,20,10,.45)', .03 * s);
    // body
    shape([R(.42, .12), R(.3, .25), R(0, .26), R(-.35, .1), R(-.32, -.06), R(0, -.14), R(.3, -.08)], FA.fb, .045); shape([R(.38, .02), R(.3, -.08), R(0, -.14), R(-.25, -.06), R(.05, .02)], FA.fch, 0);
    for (let i = 0; i < 4; i++) { const p = R(.25 - i * .13, -.06 + (i % 2) * .03); ell(p[0], p[1], .03 * s, .02 * s, FA.fst, 0); }
    // legs
    if (o.legs === 'grab') { const a = R(.15, -.1), b = R(.42, -.3); limb([a, b], FA.fy, .07 * s); for (let k = -1; k <= 1; k++) line(b, [b[0] + f * .1 * s, b[1] + k * .06 * s - .03 * s], FA.beakD, .035 * s); }
    else { const a = R(-.05, -.1), b = R(-.28, -.18); limb([a, b], FA.fy, .06 * s); }
    if (o.jess) { const a = R(-.15, -.14); sabbouq([a, [a[0] - f * .15 * s, a[1] - .2 * s]], .035 * s); }
    const hc = R(.5, .2); fHead(hc, .17 * s, f, lt, { ...o, hood: o.hood || 0 }); if (o.hood) hoodOn(hc, .17 * s, f, o.hood, lt);
    fWing(sh[0], sh[1], f, 1.05 * s, up, FA.fb, FA.fbD, tw);
    out = { hc, feet: R(.3, -.25) }; ENV_ON = _pe; OL = _pol; return out;
  }
  // ---- perched / bating ----
  const ang = (o.lean || 0); const fl = o.fluff || 0;
  const R = (dx, dy) => { const c = Math.cos(ang), sn = Math.sin(ang); const yy = dy - .22; const rx = dx * c + yy * sn, ry = -dx * sn + yy * c; return [x + f * rx * s, y + (ry + .22) * s]; };
  const hb = o.bob ? Math.sin(lt * 18) * .03 * o.bob : 0;
  const wing = clamp(o.wing || 0), up = (.55 + .45 * wing) * (.75 + wph * flap * .35), wspan = .35 + .65 * wing;
  // legs + talons gripping (under the body)
  if (o.legs !== 'trail') { for (const sg of [-1, 1]) { if (o.legs === 'tuck' && sg > 0) continue; const top = R(.0 + sg * .05, .26), ft = [x + f * sg * .07 * s, y + .04 * s]; limb([top, ft], FA.fy, .075 * s);
      for (let k = 0; k < 3; k++) { const tx = ft[0] + f * (k - .6) * .07 * s; g.beginPath(); g.moveTo(X(tx), Y(ft[1])); g.quadraticCurveTo(X(tx + f * .05 * s), Y(ft[1] - .02 * s), X(tx + f * .04 * s), Y(ft[1] - .1 * s)); g.strokeStyle = FA.beakD; g.lineWidth = Math.max(1.5 * K, .04 * s * cam.s); g.lineCap = 'round'; g.stroke(); } } }
  if (o.jess) { for (const sg of [-1, 1]) { const a = [x + f * sg * .07 * s, y + .12 * s]; sabbouq([a, [a[0] - f * .03 * s, a[1] - .2 * s]], .03 * s); } if (o.bell) { circ(x - f * .1 * s, y + .1 * s, .045 * s, '#E8B83A', .02); } }
  // far wing when open
  const sh = R(-.02, .78);
  if (wing > .05) fWing(sh[0] + f * .04 * s, sh[1], f, .95 * s * wspan, up * .9, FA.fbD, '#3E2614', .15 - wing * .1);
  // tail (fans when bating)
  const tf = o.tail ?? wing; shape([R(-.1, .32), R(-.2 - tf * .2, -.18), R(-.08, -.24), R(.04 + tf * .1, -.2), R(.06, .28)], FA.fb, .04); for (let i = 1; i < 4; i++) line(R(-.14, .3 - i * .13), R(.05, .3 - i * .13 + .02), 'rgba(40,20,10,.45)', .03 * s);
  // body
  const bw = 1 + fl * .18;
  shape([R(.12 * bw, .82), R(.24 * bw, .62), R(.2 * bw, .36), R(.06, .22), R(-.14 * bw, .3), R(-.2 * bw, .58), R(-.08, .86)], FA.fb, .045);
  shape([R(.12 * bw, .8), R(.24 * bw, .62), R(.2 * bw, .36), R(.06, .24), R(-.03, .32), R(-.02, .6), R(.04, .78)], FA.fch, 0);
  for (let i = 0; i < 8; i++) { const p = R(.08 + (i % 2) * .08, .7 - Math.floor(i / 2) * .1); ell(p[0], p[1], .02 * s, .03 * s, FA.fst, 0); }
  if (fl > .1) for (let i = 0; i < 6; i++) { const p = R(-.15 + i * .06, .32 + Math.sin(i * 2) * .04); line(p, [p[0] + f * .02 * s, p[1] - .06 * s * fl], 'rgba(255,240,220,.6)', .02 * s); }
  // folded wing (or near wing open)
  if (wing <= .05) { shape([R(-.04, .84), R(.1, .64), R(.06, .36), R(-.12, .02), R(-.22, -.08), R(-.2, .3), R(-.18, .62)], FA.fb, .04); for (let i = 0; i < 4; i++) line(R(-.02 - i * .03, .55 - i * .1), R(-.18 + i * .02, .1 - i * .05), 'rgba(40,20,10,.35)', .025 * s); shape([R(-.12, .02), R(-.22, -.08), R(-.2, .2), R(-.08, .3)], FA.fbD, 0); }
  // head
  const hc0 = R(.07, 1.0); const hc = [hc0[0] + f * (o.hx || 0) * s, hc0[1] + (o.hy || 0) * s + hb * s];
  fHead(hc, .17 * s * (1 + fl * .05), f, lt, o); if (o.hood) hoodOn(hc, .17 * s, f, o.hood, lt);
  if (wing > .05) fWing(sh[0], sh[1], f, 1.0 * s * wspan, up, FA.fb, FA.fbD, .15 - wing * .1);
  out = { hc, sh, body: R(.05, .55) }; ENV_ON = _pe; OL = _pol; return out; }
// houbara bustard: sandy, long neck with black stripe, runs / flies
function houbara(x, y, lt, o = {}) { const s = o.s || 1, f = o.f || 1; const _pe = ENV_ON, _pol = OL; ENV_ON = false; OL = OL_HOST;
  const run = o.run || 0, fly = o.fly || 0; const ph = lt * 16; const by = y + (run ? Math.abs(Math.sin(ph)) * .06 * s : 0) + fly * 1.0 * s;
  if (!fly) for (const sg of [0, 1]) { const sw = run ? Math.sin(ph + sg * Math.PI) * .2 : (sg - .5) * .1; limb([[x + f * .0 * s, by + .45 * s], [x + f * (sw + .02) * s, y + .02 * s]], '#C9B07A', .05 * s); }
  shape([[x + f * .35 * s, by + .75 * s], [x + f * .3 * s, by + .45 * s], [x - f * .1 * s, by + .4 * s], [x - f * .5 * s, by + .62 * s], [x - f * .45 * s, by + .82 * s], [x + f * .05 * s, by + .92 * s]], '#D8BC86', .04);
  for (let i = 0; i < 6; i++) ell(x - f * (.3 - i * .1) * s, by + (.78 - (i % 2) * .06) * s, .03 * s, .02 * s, '#7A5A34', 0);
  shape([[x + f * .2 * s, by + .9 * s], [x + f * .38 * s, by + 1.4 * s], [x + f * .5 * s, by + 1.38 * s], [x + f * .38 * s, by + .78 * s]], '#E8DCC0', .035); line([x + f * .3 * s, by + .85 * s], [x + f * .43 * s, by + 1.3 * s], '#1E1A18', .05 * s);
  circ(x + f * .46 * s, by + 1.45 * s, .1 * s, '#D8BC86', .03); circ(x + f * .5 * s, by + 1.48 * s, .025 * s, '#111', 0); shape([[x + f * .54 * s, by + 1.46 * s], [x + f * .66 * s, by + 1.43 * s], [x + f * .54 * s, by + 1.41 * s]], '#7A6A5A', 0);
  line([x + f * .42 * s, by + 1.53 * s], [x + f * .3 * s, by + 1.64 * s], '#2A2420', .03 * s);
  if (fly) { const k = Math.sin(lt * 11) * .8; shape([[x - f * .05 * s, by + .8 * s], [x - f * .5 * s, by + (.8 + k * .7) * s], [x - f * .8 * s, by + (.75 + k * .9) * s], [x - f * .3 * s, by + .7 * s]], '#E8DCC0', .035); }
  ENV_ON = _pe; OL = _pol; }
// lure (talwah): two wings tied together on a cord end
function talwah(x, y, rot, s = 1) { g.save(); g.translate(X(x), Y(y)); g.rotate(rot); g.translate(-X(x), -Y(y));
  for (const sg of [-1, 1]) { shape([[x, y], [x + sg * .25 * s, y + .3 * s], [x + sg * .55 * s, y + .22 * s], [x + sg * .62 * s, y + .05 * s], [x + sg * .3 * s, y - .06 * s]], '#B89A6A', .035); for (let i = 1; i < 4; i++) line([x + sg * .1 * i * s, y + .02 * s], [x + sg * (.15 + .12 * i) * s, y + .26 * s], 'rgba(60,40,20,.5)', .02 * s); }
  circ(x, y, .07 * s, '#5A3A1E', .02); g.restore(); }
// a seated or standing falconer friend in a black agal
const FALCONER = (o) => ({ head: 'arab', robe: '#F4F1E8', pants: C.skin, band: '#1A1414', ...o });
