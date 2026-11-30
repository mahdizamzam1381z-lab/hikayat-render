const fr = (x) => x - Math.floor(x);

// ================= RAWDA NILOMETER (Cairo, 861) — world =================
let T = 0;
let UI = [];
OL = 'rgba(34,26,26,.62)';
// ===== OWNER TWEAK 24 Nov 2026 («یه کوچولو، خیلی خیلی کم، شارپ محیط بیشتر بشه، رنگ‌ها») =====
// Environment only: outlines a touch crisper (OL alpha .62 → .70) and colours a touch richer (saturation ×1.06, contrast ×1.04 around mid-grey).
// Characters (host + every person() figure) keep the exact Aflaj look: person() switches ENV_ON off and OL back to OL_HOST.
// Implemented as a cached colour transform on fillStyle / strokeStyle / gradient stops (a canvas `filter` per draw op was tested: 25–180× slower → rejected).
const OL_HOST = 'rgba(34,26,26,.62)', OL_ENV = 'rgba(34,26,26,.70)', ENV_SAT = 1.06, ENV_CON = 1.04;
let ENV_ON = false; const RICH = new Map();
function richC(c) {
  let r, gg, b, a = 1, m;
  if ((m = /^#([0-9a-f]{6})$/i.exec(c))) { const n = parseInt(m[1], 16); r = n >> 16; gg = (n >> 8) & 255; b = n & 255; }
  else if ((m = /^#([0-9a-f]{3})$/i.exec(c))) { r = parseInt(m[1][0] + m[1][0], 16); gg = parseInt(m[1][1] + m[1][1], 16); b = parseInt(m[1][2] + m[1][2], 16); }
  else if ((m = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/i.exec(c))) { r = +m[1]; gg = +m[2]; b = +m[3]; a = m[4] === undefined ? 1 : +m[4]; }
  else return c;
  const L = .2126 * r + .7152 * gg + .0722 * b;
  const f = (v) => Math.round(Math.max(0, Math.min(255, ((L + (v - L) * ENV_SAT) - 128) * ENV_CON + 128)));
  return `rgba(${f(r)},${f(gg)},${f(b)},${a})`;
}
function rich(c) { if (!ENV_ON || typeof c !== 'string') return c; let o = RICH.get(c); if (o === undefined) { o = richC(c); RICH.set(c, o); } return o; }
{ const P2 = CanvasRenderingContext2D.prototype;
  for (const k of ['fillStyle', 'strokeStyle']) { const D = Object.getOwnPropertyDescriptor(P2, k); Object.defineProperty(g, k, { configurable: true, get() { return D.get.call(this); }, set(v) { D.set.call(this, rich(v)); } }); }
  const acs = CanvasGradient.prototype.addColorStop; CanvasGradient.prototype.addColorStop = function (o, c) { return acs.call(this, o, rich(c)); }; }
OL = OL_ENV;
const HH = 3.4, HU = HH / 1.8;
function vis() { return { x0: cam.x - W / 2 / cam.s - 1, x1: cam.x + W / 2 / cam.s + 1, y0: cam.y - H / 2 / cam.s - 1, y1: cam.y + H / 2 / cam.s + 1 }; }
const HOST = (o) => ({ head: 'arab', robe: '#F4F1E8', pants: C.skin, band: '#C8433A', ...o });
function shadow(x, y, rx, a = .28) { g.save(); g.translate(X(x), Y(y)); g.scale(1, .28); const gr = g.createRadialGradient(0, 0, 0, 0, 0, Math.max(1, rx * cam.s)); gr.addColorStop(0, `rgba(40,25,15,${a})`); gr.addColorStop(1, 'rgba(40,25,15,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx * cam.s, 0, 6.3); g.fill(); g.restore(); }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), Math.max(1, r * cam.s)); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function texture() { g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .16; g.drawImage(TEX, 0, 0); g.restore(); g.globalAlpha = .07; g.drawImage(TEX, 0, 0); g.globalAlpha = 1; }
function vignette(a = .55) { const gr = g.createRadialGradient(W / 2, H * .5, H * .25, W / 2, H * .5, H * .78); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function cloud(x, y, s, col) { for (const [dx, dy, r] of [[-.9, 0, .6], [0, .25, .85], [.9, 0, .6], [.3, -.15, .6]]) ell(x + dx * s, y + dy * s, r * s, r * .8 * s, col, 0); }
function withCam(c, fn) { const o = cam; cam = c; fn(); cam = o; }
// parallax layer: p<1 = far (moves less, drawn smaller), p>1 = foreground
function layer(p, fn, oy = 0) { withCam({ x: cam.x * p, y: cam.y * p + oy, s: cam.s * (.55 + .45 * p) }, fn); }
function star(x, y, r, col) { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .42 : r; pts.push([x + Math.cos(a) * rr, y - Math.sin(a) * rr]); } shape(pts, col, 0); }
function sparks(x, y, q, s = 1, n = 14, sd = 5) { if (q <= 0 || q >= 1) return; const r = mulberry(sd); g.save(); g.globalCompositeOperation = 'lighter'; for (let j = 0; j < n; j++) { const a = r() * Math.PI - .1, v = (1.2 + r() * 2.2) * s; const px = x + Math.cos(a) * v * q, py = y + Math.sin(a) * v * q - 2.5 * q * q * s; line([px, py], [px - Math.cos(a) * .18 * s, py - Math.sin(a) * .18 * s + .1 * q], `rgba(255,${190 + (j % 3) * 20},80,${1 - q})`, .05 * s); } g.restore(); }
function puff(x, y, q, s = 1, col = '170,150,120') { if (q <= 0 || q >= 1) return; for (let j = 0; j < 6; j++) { const a = j * 1.05; ell(x + Math.cos(a) * q * .9 * s, y + .15 * s + Math.abs(Math.sin(a)) * q * .5 * s, (.25 + q * .35) * s, (.18 + q * .25) * s, `rgba(${col},${.55 * (1 - q)})`, 0); } }
function splash(x, y, q, s = 1, n = 12) { if (q <= 0 || q >= 1) return; const r = mulberry(11); for (let j = 0; j < n; j++) { const a = .3 + r() * (Math.PI - .6), v = (1 + r() * 1.6) * s; const px = x + Math.cos(a) * v * q * 1.2, py = y + Math.sin(a) * v * q * 2 - 4 * q * q * s; circ(px, py, (.05 + r() * .06) * s * (1 - q * .5), `rgba(150,215,245,${1 - q * .7})`, 0); } }
function rings(x, y, q, s = 1, col = '255,240,190') { if (q <= 0 || q >= 1) return; for (let j = 0; j < 3; j++) { const qq = q * 1.6 - j * .25; if (qq <= 0 || qq >= 1) continue; g.beginPath(); g.arc(X(x), Y(y), (.3 + qq * 1.6) * s * cam.s, 0, 6.3); g.strokeStyle = `rgba(${col},${(1 - qq) * .9})`; g.lineWidth = .09 * s * cam.s * (1 - qq * .5); g.stroke(); } }
function arcs(x, y, q, s = 1, dir = 1, col = '255,255,255') { if (q <= 0 || q >= 1) return; for (let j = 0; j < 3; j++) { const qq = (q * 1.8 - j * .3); if (qq <= 0 || qq >= 1) continue; g.beginPath(); g.arc(X(x), Y(y), (.25 + qq * 1.1) * s * cam.s, dir > 0 ? -.7 : Math.PI - .7, dir > 0 ? .7 : Math.PI + .7); g.strokeStyle = `rgba(${col},${(1 - qq)})`; g.lineWidth = .08 * s * cam.s; g.lineCap = 'round'; g.stroke(); } }
function motes(lt, x0, x1, y0, y1, n = 18, col = '255,230,170') { const r = mulberry(3); for (let j = 0; j < n; j++) { const bx = x0 + r() * (x1 - x0), by = y0 + r() * (y1 - y0), sp = .2 + r() * .3; circ(bx + Math.sin(lt * sp * 2 + j) * .4, by + fr(lt * sp + r()) * .8, .035 + r() * .03, `rgba(${col},${.25 + .3 * Math.abs(Math.sin(lt + j))})`, 0); } }
function bird(x, y, lt, s = 1, col = '#2A2A33') { const k = Math.sin(lt * 14) * .35; g.beginPath(); g.moveTo(X(x - .35 * s), Y(y + k * s)); g.quadraticCurveTo(X(x - .15 * s), Y(y + .12 * s), X(x), Y(y)); g.quadraticCurveTo(X(x + .15 * s), Y(y + .12 * s), X(x + .35 * s), Y(y + k * s)); g.strokeStyle = col; g.lineWidth = Math.max(2 * K, .07 * s * cam.s); g.lineCap = 'round'; g.stroke(); }
function flock(lt, x0, y0, dx, n = 4, s = .8, sd = 0) { for (let j = 0; j < n; j++) bird(x0 + lt * dx + j * .9 + Math.sin(j * 3 + sd) * .4, y0 + Math.sin(lt * 1.3 + j) * .2 + (j % 2) * .5, lt + j * .3, s); }
function pigeon(x, y, lt, o = {}) { const fly = o.fly ?? 0; const f = o.f || 1; if (fly > 0) { const px = x + f * fly * 3, py = y + fly * 2.6 + Math.sin(fly * 9) * .1; ell(px, py, .22, .12, '#8D93A3', 0); circ(px + f * .2, py + .08, .09, '#7A8090', 0); const k = Math.sin(lt * 30) * .3; shape([[px - .1, py + .05], [px + .05, py + .05], [px - .2, py + .3 + k]], '#A7ADBB', 0); return; }
  ell(x, y + .15, .24, .14, '#8D93A3', .02); circ(x + f * .2, y + .3 + Math.sin(lt * 6 + x) * .02, .1, '#7A8090', .02); circ(x + f * .24, y + .32, .02, '#111', 0); shape([[x + f * .29, y + .3], [x + f * .36, y + .28], [x + f * .29, y + .26]], '#E0A040', 0); }
function palm(x, y, h, lt, sd = 0, lean = .05) { const sw = Math.sin(lt * 1.3 + sd) * .12; const tx = x + h * lean, ty = y + h; g.beginPath(); g.moveTo(X(x - .14), Y(y)); g.quadraticCurveTo(X(x + h * lean * .3), Y(y + h * .5), X(tx - .08), Y(ty)); g.lineTo(X(tx + .08), Y(ty)); g.quadraticCurveTo(X(x + h * lean * .3 + .2), Y(y + h * .5), X(x + .14), Y(y)); g.closePath(); g.fillStyle = '#8A6236'; g.fill();
  for (let i = 0; i < 8; i++) { const a = -Math.PI * .08 + i * Math.PI * 1.16 / 7 + sw * (i % 2 ? 1 : .6); const ex = tx + Math.cos(a) * 1.5 * h / 4, ey = ty + Math.sin(a) * .7 * h / 4 - .3 + sw * .3; g.beginPath(); g.moveTo(X(tx), Y(ty)); g.quadraticCurveTo(X((tx + ex) / 2), Y(ty + .55 * h / 4), X(ex), Y(ey)); g.strokeStyle = i % 2 ? '#3E8A4A' : '#4FA058'; g.lineWidth = .24 * cam.s * h / 4; g.lineCap = 'round'; g.stroke(); }
  for (let i = 0; i < 3; i++) circ(tx - .15 + i * .15, ty - .15, .1, '#C0782E', 0); }
function flag(x, y, h, lt, col = '#C8433A', s = 1) { line([x, y], [x, y + h], '#5A4030', .07 * s); const pts = []; for (let i = 0; i <= 8; i++) { const q = i / 8; pts.push([x + q * 1.3 * s, y + h - .05 + Math.sin(lt * 6 - q * 5) * .14 * q * s]); } for (let i = 8; i >= 0; i--) { const q = i / 8; pts.push([x + q * 1.3 * s, y + h - .75 * s + Math.sin(lt * 6 - q * 5) * .14 * q * s]); } shape(pts, col, .03); circ(x, y + h + .05, .08 * s, '#E8B83A', .02); }
function lantern(x, y, lt, s = 1, sd = 0) { const sw = Math.sin(lt * 2 + sd) * .08; const lx = x + sw, ly = y; line([x, y + .9 * s], [lx, ly + .35 * s], '#3A2A20', .03); g.save(); g.globalCompositeOperation = 'lighter'; glow(lx, ly, 1.6 * s, 'rgba(255,190,90,A)', .32 + .06 * Math.sin(lt * 13 + sd)); g.restore();
  shape([[lx - .22 * s, ly + .3 * s], [lx + .22 * s, ly + .3 * s], [lx + .3 * s, ly - .1 * s], [lx, ly - .45 * s], [lx - .3 * s, ly - .1 * s]], '#F7C35A', .03); line([lx - .3 * s, ly - .1 * s], [lx + .3 * s, ly - .1 * s], '#A8702A', .03); }
function flame(x, y, lt, s = 1) { const k = 1 + Math.sin(lt * 23) * .12 + Math.sin(lt * 37) * .08; g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y + .1 * s, 1.2 * s, 'rgba(255,170,70,A)', .35); g.restore(); shape([[x - .1 * s, y], [x + .1 * s, y], [x + .02 * s + Math.sin(lt * 9) * .04 * s, y + .42 * s * k]], '#FFB23A', 0); shape([[x - .05 * s, y], [x + .05 * s, y], [x + Math.sin(lt * 9) * .03 * s, y + .22 * s * k]], '#FFF1B0', 0); }
function smoke(x, y, lt, s = 1, n = 5) { for (let j = 0; j < n; j++) { const q = fr((lt * .35) + j / n); ell(x + Math.sin(q * 6 + j) * .3 * s, y + q * 2.2 * s, (.12 + q * .35) * s, (.1 + q * .28) * s, `rgba(200,195,190,${.28 * (1 - q)})`, 0); } }
function ball(x, y, r = .2) { circ(x, y, r, '#D9A441', .03); circ(x - r * .3, y + r * .3, r * .32, 'rgba(255,245,200,.8)', 0); }
function bowlAt(x, y, w, tilt = 0, fill = 0) { g.save(); g.translate(X(x), Y(y)); g.rotate(tilt); g.translate(-X(x), -Y(y)); const pts = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; pts.push([x - Math.cos(a) * w / 2, y - Math.sin(a) * w * .38]); } shape(pts, '#C98B3A', .035);
  if (fill > 0) { const fy = y - w * .38 + w * .38 * fill; const fw = Math.sqrt(Math.max(0, 1 - Math.pow((y - fy) / (w * .38), 2))) * w / 2; ell(x, fy, fw, .04 * w, 'rgba(90,180,225,.9)', 0); }
  line([x - w / 2, y], [x + w / 2, y], '#F0C060', .06); g.restore(); }
// ---------- characters ----------
function host(x, y, lt, o = {}) { const u = (o.h || HH) / HH; if (o.walk && o.walkPh !== undefined) { const ph = o.walkPh; o = { ...o, hop: (o.hop || 0) + .05 * Math.abs(Math.cos(ph)), lean: (o.lean || 0) + .03 + .02 * Math.sin(ph * 2) }; }
  shadow(x + .05, y + .02, .95 * u, .4); return person(x, y, HOST({ t: lt, f: o.f || 1, h: o.h || HH, ...o })); }
const ROBES = ['#B0503E', '#3E6FB0', '#C9973E', '#5D8A4A', '#8A6AA8', '#4A7A8A', '#A86A4A', '#6A5A8A'];
function turban(hc, u, col = '#F1EAD8', big = 1) { ell(hc[0], hc[1] + .2 * u, .34 * u * big, .2 * u * big, col, .035); line([hc[0] - .28 * u * big, hc[1] + .16 * u], [hc[0] + .25 * u * big, hc[1] + .3 * u], mixc(col, '#000000', .15), .03); circ(hc[0], hc[1] + .36 * u * big, .07 * u, mixc(col, '#000000', .2), .02); }
function npc(x, y, lt, o = {}) { const h = o.h || 3.1; shadow(x, y, .6 * h / 3, .25); const r = person(x, y, { h, f: o.f || 1, t: lt, head: 'cn', robe: o.robe || ROBES[1], armC: o.robe || ROBES[1], pants: '#3B3F55', hair: o.hair || '#2A2020', beard: o.beard, alive: true, seed: o.seed, ...o });
  if (o.tb !== false && !o.hat) turban(r.hc, h / 1.8, o.tbc || '#F1EAD8', o.tbBig || 1); return r; }
function emir(x, y, lt, o = {}) { const h = 3.3; shadow(x, y, .7, .25); const r = person(x, y, { h, f: o.f || -1, t: lt, head: 'cn', robe: '#6B2E5E', armC: '#6B2E5E', pants: '#3B2F45', hair: '#2A2020', beard: '#5A4A44', alive: true, belt: '#E8B83A', coat: '#8E3A66', ...o }); turban(r.hc, h / 1.8, '#F6F0E0', 1.25); circ(r.hc[0], r.hc[1] + .32 * h / 1.8, .06 * h / 1.8, '#3AA0D9', .02); return r; }
// automaton figures (brass men)
function automaton(x, y, s, arms, lt, o = {}) { const u = s; const brass = o.col || '#D4A04A';
  rect(x - .22 * u, y, .44 * u, .55 * u, mixc(brass, '#000000', .1), .03); shape([[x - .26 * u, y + .55 * u], [x + .26 * u, y + .55 * u], [x + .2 * u, y + 1.05 * u], [x - .2 * u, y + 1.05 * u]], brass, .03);
  circ(x, y + 1.25 * u, .2 * u, '#E8C07A', .03); shape([[x - .22 * u, y + 1.33 * u], [x + .22 * u, y + 1.33 * u], [x, y + 1.6 * u]], o.hat || '#B0402E', .02); circ(x + .07 * u, y + 1.28 * u, .03 * u, '#1A1414', 0); circ(x - .07 * u, y + 1.28 * u, .03 * u, '#1A1414', 0); line([x - .06 * u, y + 1.17 * u], [x + .06 * u, y + 1.17 * u], '#6A2A20', .02);
  const sh = [[x + .24 * u, y + 1.0 * u], [x - .24 * u, y + 1.0 * u]]; const hands = [];
  for (let k = 0; k < 2; k++) { const a = arms[k]; const sgn = k ? -1 : 1; const el = [sh[k][0] + sgn * Math.sin(a) * .3 * u, sh[k][1] - Math.cos(a) * .3 * u]; const hd = [el[0] + sgn * Math.sin(a * 1.1) * .28 * u, el[1] - Math.cos(a * 1.1) * .28 * u]; limb([sh[k], el, hd], brass, .1 * u); circ(hd[0], hd[1], .06 * u, '#E8C07A', .02); hands.push(hd); }
  return hands; }
function cymbal(x, y, s, k = 0) { ell(x, y, .32 * s, .08 * s, '#F2C94A', .025); circ(x, y + .02 * s, .05 * s, '#C9973E', 0); if (k > 0) arcs(x, y, k, s * .8, 1, '255,230,120'); }
function drum(x, y, s) { rect(x - .3 * s, y - .35 * s, .6 * s, .45 * s, '#B04A32', .03); ell(x, y + .1 * s, .3 * s, .09 * s, '#F1E2C0', .03); for (let i = 0; i < 4; i++) line([x - .3 * s + i * .2 * s, y - .35 * s], [x - .2 * s + i * .2 * s, y + .1 * s], '#F0C060', .02); }
function skyGrad(top, mid, bot) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, top); gr.addColorStop(.55, mid); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function stars(lt, n = 60) { const r = mulberry(9); for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H * .5, a = .4 + .6 * Math.abs(Math.sin(lt * (1 + r() * 2) + i)); g.fillStyle = `rgba(255,250,220,${a})`; g.fillRect(x, y, 3 * K, 3 * K); } }
function moon(sx, sy, r) { g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(sx, sy, 0, sx, sy, r * 4); gr.addColorStop(0, 'rgba(255,250,210,.35)'); gr.addColorStop(1, 'rgba(255,250,210,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); g.fillStyle = '#FFF6D0'; g.beginPath(); g.arc(sx, sy, r, 0, 6.3); g.fill(); g.fillStyle = 'rgba(0,0,0,0)'; }
function numPill(txt, wx, wy, k, lead) { if (k <= 0) return; const sx = X(wx), sy = Y(wy); const ld = lead ? lead.map(p => [X(p[0]), Y(p[1])]) : null;
  UI.push(() => { const kk = back(clamp(k)); g.save(); g.font = `800 ${64 * K}px Taj, sans-serif`; const tw = g.measureText(txt).width; const pw = tw + 70 * K, ph = 96 * K;
    if (ld) { g.globalAlpha = clamp(k * 2); g.strokeStyle = '#F2A33A'; g.lineWidth = 5 * K; g.lineCap = 'round'; for (const p of ld) { g.beginPath(); g.moveTo(sx, sy); g.lineTo(p[0], p[1]); g.stroke(); g.fillStyle = '#F2A33A'; g.beginPath(); g.arc(p[0], p[1], 9 * K, 0, 6.3); g.fill(); } g.globalAlpha = 1; }
    g.translate(sx, sy); g.scale(kk, kk); g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.roundRect(-pw / 2 + 6 * K, -ph / 2 + 9 * K, pw, ph, ph / 2); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-pw / 2, -ph / 2, pw, ph, ph / 2); g.fill(); g.fillStyle = '#F2A33A'; g.beginPath(); g.roundRect(-pw / 2, ph / 2 - 12 * K, pw, 12 * K, [0, 0, ph / 2, ph / 2]); g.fill();
    g.fillStyle = '#1E2230'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'ltr'; g.fillText(txt, 0, 4 * K); g.restore(); }); }
function markPill(ok, sx, sy, k) { if (k <= 0) return; UI.push(() => { const kk = back(clamp(k / .6)); const R = 78 * K; g.save(); g.translate(sx * W, sy * H); g.scale(kk, kk);
  g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.arc(7 * K, 11 * K, R, 0, 6.3); g.fill(); g.fillStyle = ok ? '#2DB45A' : '#E2463A'; g.beginPath(); g.arc(0, 0, R, 0, 6.3); g.fill();
  g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.arc(-R * .2, -R * .25, R * .62, 0, 6.3); g.fill();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 17 * K; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  if (ok) { g.moveTo(-R * .42, 0); g.lineTo(-R * .1, R * .32); g.lineTo(R * .45, -R * .32); } else { g.moveTo(-R * .35, -R * .35); g.lineTo(R * .35, R * .35); g.moveTo(R * .35, -R * .35); g.lineTo(-R * .35, R * .35); }
  g.stroke(); g.restore(); }); }
function sunSrc(sx, sy, a = .55, col = 'rgba(255,214,140,A)') { g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(sx * W, sy * H, 0, sx * W, sy * H, H * .55); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); g.fillStyle = '#FFF4CC'; g.beginPath(); g.arc(sx * W, sy * H, 46 * K, 0, 6.3); g.fill(); }
// god-rays from an in-scene source (screen-space), only where the action needs it
function rays(sx, sy, ang, spread, a, lt) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const b = ang + (i - 2) * spread / 4 + Math.sin(lt * .5 + i) * .02; const L = H * 1.2; g.beginPath(); g.moveTo(sx * W, sy * H); g.lineTo(sx * W + Math.cos(b - .03) * L, sy * H + Math.sin(b - .03) * L); g.lineTo(sx * W + Math.cos(b + .03) * L, sy * H + Math.sin(b + .03) * L); g.closePath(); g.fillStyle = `rgba(255,236,180,${a * (.6 + .4 * Math.sin(lt * .7 + i * 2))})`; g.fill(); } g.restore(); }

// ================= AFLAJ OF OMAN — world (23 Nov 2026) =================
let FG = null;
const AF = { sand: '#E6BE80', sandD: '#CFA265', sandL: '#F2D49C', rock: '#A9774C', rockD: '#875A36', rockL: '#C08A58',
  earth: '#9A6B42', earthD: '#7A5030', earthDD: '#5A3A22', aq: '#3C88B0', water: '#4FB3D9', waterD: '#2F8DB8',
  mud: '#B08A5C', mudD: '#8E6A42', stone: '#C9A57A', stoneD: '#A07E58', green: '#4E9A4A', greenD: '#357A38' };
const ease2 = (q) => q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
// ---------- sky ----------
function sky(lt, mode = 'day', o = {}) {
  if (mode === 'night') { skyGrad('#070C22', '#16234A', '#2E3C66'); stars(lt, 140); if (o.moon !== false) moon(W * (o.mx ?? .2), H * (o.my ?? .12), 34 * K); return; }
  if (mode === 'dusk') { skyGrad('#2E3060', '#B8665A', '#F0A866'); sunSrc(o.sunX ?? .82, o.sunY ?? .44, .5, 'rgba(255,140,80,A)'); stars(lt, 25); return; }
  if (mode === 'storm') { skyGrad('#3E4656', '#727888', '#C9B08E'); layer(.12, () => { for (let i = 0; i < 6; i++) cloud(-22 + i * 8 + Math.sin(lt * .4 + i) * .6 + lt * .5, 10 + (i % 2) * 2.4, 2.6, i % 2 ? 'rgba(70,76,92,.95)' : 'rgba(96,100,116,.95)'); }); return; }
  skyGrad('#5AACE2', '#B8E0F2', '#F8E8C6'); if (o.sun !== false) sunSrc(o.sunX ?? .8, o.sunY ?? .09, o.heat ? .7 : .5);
  layer(.1, () => { for (let i = 0; i < 3; i++) cloud(-20 + ((i * 14 + lt * .5) % 44), 11 + (i % 2) * 3, 1.3, 'rgba(255,255,255,.8)'); });
}
// Hajar-style jagged range on the horizon (screen-space heights, parallax by camera x) — fills down to the screen bottom (no gaps)
function ridgeH(u, sd) { return .34 * Math.sin(u * 1.7 + sd) + .24 * Math.sin(u * 3.9 + 2 + sd * 1.3) + .15 * Math.abs(Math.sin(u * 8.3 + sd)) + .07 * Math.sin(u * 17.1 + sd * 2) + .04 * Math.sin(u * 31 + sd); }
function mountains(lt, o = {}) { const hz = Math.min(H * .93, Math.max(H * .25, Y(o.y0 ?? 0))), big = o.big ?? 1; const n = o.night;
  for (const [p, hh, col, sd] of [[.06, .26, n ? '#262A48' : '#B08360', 1.0], [.16, .15, n ? '#30355A' : '#C79868', 4.0]]) {
    const off = cam.x * cam.s * p; const pts = []; for (let i = 0; i <= 90; i++) { const xs = -60 + i * (W + 120) / 90; const u = (xs + off) / (W * .45); const h = (ridgeH(u, sd) + .9) / 1.8; pts.push([xs, hz - H * hh * big * (.25 + .75 * h)]); }
    g.beginPath(); g.moveTo(-60, H + 10); for (const q of pts) g.lineTo(q[0], q[1]); g.lineTo(W + 60, H + 10); g.closePath(); g.fillStyle = col; g.fill();
    if (!n) { g.strokeStyle = 'rgba(110,70,40,.28)'; g.lineWidth = 3 * K; for (let k = 1; k <= 3; k++) { g.beginPath(); pts.forEach((q, ii) => { const y = q[1] + (hz - q[1]) * k * .22 + Math.sin(ii * .9 + k) * 4 * K; ii ? g.lineTo(q[0], y) : g.moveTo(q[0], y); }); g.stroke(); }
      g.fillStyle = 'rgba(90,55,30,.18)'; for (let ii = 2; ii < pts.length - 2; ii += 3) { const a = pts[ii]; if (a[1] < pts[ii - 1][1] && a[1] < pts[ii + 1][1]) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(a[0] + 40 * K, hz); g.lineTo(a[0] + 8 * K, hz); g.closePath(); g.fill(); } } } }
}
function ground(o = {}) { const col = o.night ? '#5A5470' : (o.green ? '#B8A06A' : AF.sand); shape([[-90, -60], [-90, 0], [90, 0], [90, -60]], col, 0);
  rect(-90, -.25, 180, .25, o.night ? '#4A4560' : (o.green ? '#A08A58' : AF.sandD), 0);
  const r = mulberry(7); for (let i = 0; i < 40; i++) { const x = -40 + r() * 80, y = -.5 - r() * 9; line([x, y], [x + .9 + r(), y], o.night ? 'rgba(30,30,50,.3)' : 'rgba(160,110,60,.35)', .05); } }
function heat(lt, y = .4, a = .18) { for (let j = 0; j < 4; j++) { const q = fr(lt * .6 + j / 4); line([-14 + j * 7 + Math.sin(lt * 3 + j) * .5, y + q * 1.5], [-10 + j * 7 + Math.sin(lt * 3 + j + 1) * .5, y + q * 1.5], `rgba(255,255,255,${a * Math.sin(Math.PI * q)})`, .08); } }
function mudHouse(x0, x1, h, o = {}) { shadow((x0 + x1) / 2, 0, (x1 - x0) * .6, .25); rect(x0, 0, x1 - x0, h, o.col || '#B98C5C', .05); rect(x0 - .15, h, x1 - x0 + .3, .28, '#9A7046', .04);
  for (let i = 0; i < 3; i++) rect(x0 + .1 + i * (x1 - x0 - .3) / 2.2, h + .28, .35, .3, '#9A7046', .03); rect(x0 + (x1 - x0) * .35, 0, .8, 1.5, '#4A3424', .03); rect(x1 - 1.0, h * .6, .5, .5, o.lit ? '#F7C35A' : '#4A3424', .03); }
function village(lt, x, s = 1, o = {}) { layer(o.p ?? .6, () => { mudHouse(x - 3 * s, x - .4 * s, 2.2 * s, o); mudHouse(x, x + 3.2 * s, 2.8 * s, o); mudHouse(x + 3.6 * s, x + 5.6 * s, 1.8 * s, o); }); }
// palm: wilt 0 (green) .. 1 (dry, drooping, brown)
function palmW(x, y, h, lt, sd = 0, wilt = 0, lean = .05) { const sw = Math.sin(lt * 1.3 + sd) * .1 * (1 - wilt * .7); const tx = x + h * lean, ty = y + h;
  g.beginPath(); g.moveTo(X(x - .16), Y(y)); g.quadraticCurveTo(X(x + h * lean * .3), Y(y + h * .5), X(tx - .09), Y(ty)); g.lineTo(X(tx + .09), Y(ty)); g.quadraticCurveTo(X(x + h * lean * .3 + .2), Y(y + h * .5), X(x + .16), Y(y)); g.closePath(); g.fillStyle = '#8A6236'; g.fill();
  for (let i = 1; i < 6; i++) line([x - .14 + h * lean * i / 6, y + h * i / 6], [x + .14 + h * lean * i / 6, y + h * i / 6 - .1], 'rgba(70,45,20,.5)', .04);
  for (let i = 0; i < 9; i++) { const a = -Math.PI * .08 + i * Math.PI * 1.16 / 8 + sw * (i % 2 ? 1 : .6) - wilt * (Math.cos(-Math.PI * .08 + i * Math.PI * 1.16 / 8) > 0 ? .55 : -.55) * (i === 4 ? 0 : 1);
    const L = h / 4 * (1.5 - wilt * .2); const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * .5 - .3 - wilt * .9;
    g.beginPath(); g.moveTo(X(tx), Y(ty)); g.quadraticCurveTo(X((tx + ex) / 2), Y(ty + (.55 - wilt * .5) * h / 4), X(ex), Y(ey));
    g.strokeStyle = mixc(i % 2 ? '#3E8A4A' : '#4FA058', i % 2 ? '#9A7A3E' : '#B8944E', wilt); g.lineWidth = .24 * cam.s * h / 4; g.lineCap = 'round'; g.stroke(); }
  if (wilt < .5) for (let i = 0; i < 3; i++) circ(tx - .15 + i * .15, ty - .15, .1, '#C0782E', 0); }
function grove(lt, x0, x1, y, h, wilt, p = 1, sd = 0) { const fn = () => { for (let x = x0, i = 0; x <= x1; x += 2.6, i++) palmW(x + Math.sin(i * 5 + sd) * .6, y, h * (.85 + (i % 3) * .1), lt, i + sd, wilt); }; if (p === 1) fn(); else layer(p, fn); }
// ---------- props ----------
function bucket(x, y, tilt = 0, o = {}) { g.save(); g.translate(X(x), Y(y)); g.rotate(tilt); g.translate(-X(x), -Y(y));
  shape([[x - .32, y + .3], [x + .32, y + .3], [x + .24, y - .3], [x - .24, y - .3]], '#7A4E2A', .04); ell(x, y + .3, .32, .08, o.sand ? AF.sandD : (o.water ? AF.water : '#3A2414'), .03);
  line([x - .3, y + .1], [x + .3, y + .1], '#5A3A1E', .04); g.beginPath(); g.arc(X(x), Y(y + .3), .32 * cam.s, Math.PI, 0); g.strokeStyle = '#3A2A1A'; g.lineWidth = .04 * cam.s; g.stroke(); g.restore(); }
function wellTop(x, lt, o = {}) { shadow(x, 0, 2.2, .3); rect(x - 1.6, 0, 3.2, 1.0, AF.stone, .05); for (let i = 0; i < 4; i++) line([x - 1.6 + i * .9, 0], [x - 1.4 + i * .9, 1.0], 'rgba(110,80,50,.35)', .04); line([x - 1.6, .5], [x + 1.6, .5], 'rgba(110,80,50,.35)', .04);
  ell(x, 1.0, 1.6, .32, '#3A2A1E', .05); ell(x, 1.0, 1.2, .2, '#1A120C', 0);
  if (o.frame !== false) { line([x - 1.3, 1.0], [x - 1.0, 4.4], AF.mudD, .16); line([x + 1.3, 1.0], [x + 1.0, 4.4], AF.mudD, .16); line([x - 1.25, 4.4], [x + 1.25, 4.4], '#6A4422', .16);
    const sp = o.spin || 0; circ(x, 4.2, .32, '#8A5A30', .04); line([x + Math.cos(sp) * .3, 4.2 + Math.sin(sp) * .3], [x - Math.cos(sp) * .3, 4.2 - Math.sin(sp) * .3], '#5A3A1E', .05); } }
function rope(a, b, col = '#C8A070') { line(a, b, '#6A4A2A', .085); line(a, b, col, .05); }
function pick(p, ang, s = 1) { const e = [p[0] + Math.cos(ang) * 1.3 * s, p[1] + Math.sin(ang) * 1.3 * s]; line(p, e, '#7A4E28', .1 * s); const n = [-Math.sin(ang), Math.cos(ang)];
  shape([[e[0] + n[0] * .55 * s, e[1] + n[1] * .55 * s], [e[0] + Math.cos(ang) * .12, e[1] + Math.sin(ang) * .12], [e[0] - n[0] * .5 * s - Math.cos(ang) * .25, e[1] - n[1] * .5 * s - Math.sin(ang) * .25], [e[0] - Math.cos(ang) * .08, e[1] - Math.sin(ang) * .08]], '#6E7078', .03); return e; }
function shovel(p, ang, s = 1) { const e = [p[0] + Math.cos(ang) * 1.5 * s, p[1] + Math.sin(ang) * 1.5 * s]; line(p, e, '#7A4E28', .09 * s); g.save(); g.translate(X(e[0]), Y(e[1])); g.rotate(-ang + Math.PI / 2); g.beginPath(); g.ellipse(0, .2 * s * cam.s, .2 * s * cam.s, .32 * s * cam.s, 0, 0, 6.3); g.fillStyle = '#7C7E86'; g.fill(); g.strokeStyle = OL; g.lineWidth = 2 * K; g.stroke(); g.restore(); return e; }
function qirba(x, y, rot = 0, full = 1) { g.save(); g.translate(X(x), Y(y)); g.rotate(rot); g.translate(-X(x), -Y(y)); ell(x, y, .55, .32 + .1 * full, '#8A5A32', .04); ell(x - .55, y + .1, .14, .1, '#6A4222', .03); line([x - .3, y + .3], [x + .4, y + .25], 'rgba(60,35,15,.5)', .04); g.restore(); }
function basketD(x, y, s = 1, dirt = 1) { if (dirt > 0) ell(x, y + .32 * s, .45 * s, .2 * s * dirt + .02, AF.earthD, 0); shape([[x - .55 * s, y + .35 * s], [x + .55 * s, y + .35 * s], [x + .4 * s, y - .25 * s], [x - .4 * s, y - .25 * s]], '#B08048', .035); for (let k = 0; k < 3; k++) line([x - .5 * s, y + .2 * s - k * .17 * s], [x + .5 * s, y + .2 * s - k * .17 * s], '#7A5A2A', .025); }
function cup(x, y, s = 1) { shape([[x - .16 * s, y + .3 * s], [x + .16 * s, y + .3 * s], [x + .12 * s, y], [x - .12 * s, y]], '#C98B5A', .03); ell(x, y + .3 * s, .16 * s, .04 * s, '#4A2A1A', 0); }
function hole(x, w, wet = 0, o = {}) { ell(x + w * .9, .1, w * .55, .3, AF.sandD, .04); ell(x + w * .9, .35, w * .35, .2, AF.sandD, 0); ell(x, 0, w, .32, '#3A2414', .04); ell(x, -.04, w * .8, .22, wet > 0 ? mixc('#2A1A10', '#2A4A5A', wet) : '#1E120A', 0); }
function spoil(x, y, s = 1) { shape([[x - 1.1 * s, y], [x - .5 * s, y + .5 * s], [x + .2 * s, y + .62 * s], [x + 1.1 * s, y]], AF.sandD, .04); }
function kid(x, y, lt, o = {}) { const h = o.h || 2.2; shadow(x, y, .45, .22); return person(x, y, { h, f: o.f || 1, t: lt, head: 'cn', robe: o.robe || '#E8E2D2', armC: o.robe || '#E8E2D2', pants: C.skin, hair: '#1E1616', alive: true, seed: o.seed, ...o }); }
function villager(x, y, lt, o = {}) { const r = npc(x, y, lt, { h: 3.2, beard: '#3A2E28', tbc: o.tbc || '#E8D8B8', ...o }); return r; }
function raider(x, y, lt, o = {}) { shadow(x, y, .6, .25); return person(x, y, { h: 3.2, f: o.f || 1, t: lt, head: 'thief', robe: '#3A3348', armC: '#3A3348', pants: '#2A2636', alive: true, ...o }); }
function sweatDrop(p, lt, k = 1) { const q = fr(lt * 1.3); ell(p[0] + .25, p[1] + .1 - q * .5, .06 * k, .1 * k, `rgba(140,210,245,${1 - q})`, 0); }
// ---------- darkness with in-scene light (lamp/torch) — screen-space, draw AFTER the lit things ----------
function darkness(lx, ly, r, a = .9, col = '6,6,14') { const fk = 1 + .045 * Math.sin(T * 11.3) + .03 * Math.sin(T * 23.7 + 1); const sx = X(lx), sy = Y(ly), rr = r * cam.s * fk; const gr = g.createRadialGradient(sx, sy, rr * .15, sx, sy, rr); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(.55, `rgba(${col},${a * .45})`); gr.addColorStop(1, `rgba(${col},${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function oilLamp(x, y, lt, k = 1) { ell(x, y, .32, .12, '#8A5A30', .03); shape([[x - .32, y], [x + .32, y], [x + .2, y - .2], [x - .2, y - .2]], '#9A6A3A', .03); line([x + .3, y + .02], [x + .48, y + .1], '#9A6A3A', .06); if (k > .02) { g.save(); g.globalCompositeOperation = 'lighter'; glow(x + .48, y + .25, 2.4 * k * (1 + .06 * Math.sin(lt * 13) + .04 * Math.sin(lt * 29)), 'rgba(255,170,70,A)', .45 * k * (1 + .08 * Math.sin(lt * 17))); g.restore(); flame(x + .48, y + .12, lt, .7 * k); } }
function torch(x, y, lt, s = 1) { line([x, y], [x + .1, y + 1.1 * s], '#6A4422', .1 * s); g.save(); g.globalCompositeOperation = 'lighter'; glow(x + .1, y + 1.3 * s, 3.2 * s * (1 + .07 * Math.sin(lt * 12) + .05 * Math.sin(lt * 27)), 'rgba(255,150,60,A)', .5 + .06 * Math.sin(lt * 19)); g.restore(); flame(x + .1, y + 1.1 * s, lt, 1.2 * s); }
// ---------- cross-section (cutaway) set: surface y=0, earth below, aquifer band, mother well, sloping tunnel, shafts ----------
const SEC = { mw: -10, end: 16, y0: -6.6, y1: -.6, wt: -5.6 };
const tunY = (x) => lerp(SEC.y0, SEC.y1, clamp((x - SEC.mw) / (SEC.end - SEC.mw)));
function section(lt, o = {}) {
  sky(lt, o.mode || 'day', { sunX: .85, sunY: .08 });
  mountains(lt, { y0: 0, big: .8 });
  // mountain foot rising on the left
  shape([[-60, -40], [-60, 9], [-30, 8], [-18, 4], [-13, 1.2], [-11, 0], [60, 0], [60, -40]], AF.earth, 0);
  shape([[-60, 9], [-30, 8], [-18, 4], [-13, 1.2], [-11, 0], [-11, .25], [-13, 1.45], [-18, 4.25], [-30, 8.25], [-60, 9.25]], AF.rockL, 0);
  rect(-11, -.3, 71, .3, AF.sandD, 0);
  for (let k = 0; k < 6; k++) { const y = -2 - k * 2.3; g.beginPath(); for (let i = 0; i <= 30; i++) { const x = -60 + i * 4; const yy = y + Math.sin(i * 1.3 + k) * .25 + (x < -11 ? (-11 - x) * .2 : 0); i ? g.lineTo(X(x), Y(yy)) : g.moveTo(X(x), Y(yy)); } g.strokeStyle = 'rgba(70,40,20,.25)'; g.lineWidth = .08 * cam.s; g.stroke(); }
  const r = mulberry(3); for (let i = 0; i < 70; i++) circ(-40 + r() * 80, -1 - r() * 20, .08 + r() * .14, 'rgba(70,40,20,.22)', 0);
  // aquifer (water-bearing layer) under the mountain foot, thinning toward the plain
  const aq = []; for (let i = 0; i <= 24; i++) { const x = -60 + i * 3.5; aq.push([x, SEC.wt + (x < SEC.mw ? (SEC.mw - x) * .12 : -(x - SEC.mw) * .08) + Math.sin(i + lt * .5) * .08]); }
  const aqB = aq.map(p => [p[0], p[1] - 3.2]).reverse(); shape([...aq, ...aqB], `rgba(60,136,176,${o.aqA ?? .55})`, 0);
  for (let j = 0; j < 14; j++) { const q = fr(lt * .25 + j / 14); circ(-40 + j * 4.3 + q * 2, SEC.wt - 1.2 - (j % 3) * .6, .1, 'rgba(200,235,255,.5)', 0); }
  // trial shafts
  for (const tx of (o.trials || [])) { rect(tx - .35, -6.5, .7, 6.5, '#3A2414', 0); spoil(tx + 1.2, 0, .7); }
  // mother well
  if (o.mother !== false) { const d = o.mdig ?? 1; const bot = lerp(0, SEC.y0 - .6, d); rect(SEC.mw - .55, bot, 1.1, -bot, '#2A1A10', .04); line([SEC.mw - .55, 0], [SEC.mw - .55, bot], AF.stoneD, .12); line([SEC.mw + .55, 0], [SEC.mw + .55, bot], AF.stoneD, .12);
    const wl = o.mwl ?? (d > .95 ? SEC.y0 + .9 : bot); if (wl > bot + .05) rect(SEC.mw - .5, bot, 1.0, wl - bot, AF.water, 0); ell(SEC.mw, .05, .9, .2, AF.stone, .04); }
  // tunnel (grows from the mother well toward the plain)
  const tg = o.tun ?? 0; if (tg > 0) { const xe = lerp(SEC.mw, SEC.end, tg); const pts = []; for (let i = 0; i <= 30; i++) { const x = SEC.mw + (xe - SEC.mw) * i / 30; pts.push([x, tunY(x) + .75]); } for (let i = 30; i >= 0; i--) { const x = SEC.mw + (xe - SEC.mw) * i / 30; pts.push([x, tunY(x) - .05]); } shape(pts, '#24160C', 0);
    const wf = o.wf ?? 0; if (wf > 0) { const xw = lerp(SEC.mw, xe, wf); const wp = []; for (let i = 0; i <= 30; i++) { const x = SEC.mw + (xw - SEC.mw) * i / 30; wp.push([x, tunY(x) + .22 + Math.sin(lt * 5 + x) * .03]); } for (let i = 30; i >= 0; i--) { const x = SEC.mw + (xw - SEC.mw) * i / 30; wp.push([x, tunY(x) - .05]); } shape(wp, AF.water, 0);
      for (let j = 0; j < 8; j++) { const q = fr(lt * .9 + j / 8); const x = lerp(SEC.mw, xw, q); line([x, tunY(x) + .12], [x + .5, tunY(x + .5) + .12], 'rgba(255,255,255,.7)', .05); }
      if (wf < 1) splash(xw, tunY(xw) + .1, fr(lt * 2), .35, 6); }
    if (o.digger) { const hx = xe - .7; o.digger(hx, tunY(hx)); } }
  // access shafts (thuqab) — n of them open, each with its ring of spoil
  const xs = []; for (let x = SEC.mw + 3.2; x < SEC.end - 1; x += 3.2) xs.push(x);
  const ns = o.shafts ?? 0; xs.forEach((x, i) => { const k = clamp(ns * xs.length - i); if (k <= 0) return; const ty = tunY(x) + .7; const top = lerp(ty, 0, ease2(k)); rect(x - .3, ty - .1, .6, top - ty + .1, '#2A1A10', 0); if (k > .95) { spoil(x - .9, 0, .55); spoil(x + .9, 0, .55); ell(x, .05, .5, .12, '#1A100A', .03); if (o.air) { for (let j = 0; j < 3; j++) { const q = fr(lt * .8 + j / 3 + i * .3); ell(x + Math.sin(q * 6 + i) * .15, lerp(ty, 1.5, q), .12, .12, `rgba(230,240,255,${.35 * Math.sin(Math.PI * q)})`, 0); } } } });
  return xs;
}
// ---------- tunnel interior (close, dark, lit by an oil lamp / a shaft beam) ----------
function tunnelIn(lt, o = {}) { const sl = o.slope ?? .06; const fy = (x) => -x * sl;
  g.fillStyle = '#1A110A'; g.fillRect(0, 0, W, H);
  shape([[-40, fy(-40) + 4.6], [40, fy(40) + 4.6], [40, 30], [-40, 30]], '#3A2716', 0);   // ceiling rock
  shape([[-40, fy(-40) - .1], [40, fy(40) - .1], [40, -30], [-40, -30]], '#3A2716', 0);   // floor rock
  shape([[-40, fy(-40)], [40, fy(40)], [40, fy(40) + 4.5], [-40, fy(-40) + 4.5]], '#5A3E26', 0);   // back wall
  const r = mulberry(12); for (let i = 0; i < 60; i++) { const x = -20 + r() * 40, y = fy(x) + .3 + r() * 3.9; ell(x, y, .2 + r() * .4, .12 + r() * .2, `rgba(${r() < .5 ? '40,25,12' : '120,90,60'},.35)`, 0); }
  for (let i = 0; i < 9; i++) { const x = -16 + i * 4; line([x, fy(x) + .2], [x + 1.5, fy(x) + 4.3], 'rgba(30,18,8,.35)', .05); }   // pick marks
  // water gutter along the floor
  if (o.water) { shape([[-40, fy(-40) + .28], [40, fy(40) + .28], [40, fy(40) - .05], [-40, fy(-40) - .05]], AF.waterD, 0); for (let j = 0; j < 10; j++) { const q = fr(lt * .7 + j / 10); const x = -14 + q * 28; line([x, fy(x) + .18], [x + .7, fy(x + .7) + .18], 'rgba(220,245,255,.7)', .05); } }
  // palm-trunk props (roof supports)
  for (const p of (o.props || [])) { const x = p[0], k = p[1] ?? 1; if (k <= 0) continue; const y0 = fy(x), top = y0 + 4.5; rect(x - .22, y0, .44, (top - y0) * k, '#8A6236', .04); for (let i = 1; i < 5; i++) line([x - .22, y0 + i * .8 * k], [x + .22, y0 + i * .8 * k - .1], 'rgba(60,35,15,.5)', .04); if (k > .95) rect(x - 1.1, top - .35, 2.2, .35, '#8E8478', .04); }
  // shaft opening in the ceiling with a daylight beam
  if (o.shaft !== undefined) { const x = o.shaft, top = fy(x) + 4.5; rect(x - .5, top, 1.0, 8, '#120A06', 0); const k = o.beam ?? 1; if (k > 0) { g.save(); g.globalCompositeOperation = 'lighter'; shape([[x - .5, top], [x + .5, top], [x + 1.6, fy(x + 1.6)], [x - 1.2, fy(x - 1.2)]], `rgba(255,236,180,${.22 * k})`, 0); glow(x, top, 2.5, 'rgba(255,240,200,A)', .35 * k); g.restore(); motes(lt, x - 1, x + 1, fy(x), top, 10, '255,240,200'); } }
  return fy;
}
// ---------- farm / oasis with the open falaj channel (sāqiya) ----------
function channel(lt, x0, x1, y, flow = 1, o = {}) { // flow: 0..1 water front from x0 to x1
  rect(x0, y - .45, x1 - x0, .55, AF.stoneD, .04); rect(x0, y - .3, x1 - x0, .3, '#5E4A34', 0);
  if (flow > 0) { const xe = lerp(x0, x1, flow); rect(x0, y - .3, xe - x0, .26, AF.water, 0); for (let j = 0; j < 12; j++) { const q = fr(lt * .6 + j / 12); const x = lerp(x0, xe, q); line([x, y - .14], [x + .6, y - .14], 'rgba(255,255,255,.75)', .04); } if (flow < 1) splash(xe, y - .1, fr(lt * 2.4), .45, 7); }
  for (const sx of (o.gates || [])) { rect(sx - .12, y - .45, .24, 1.0, '#7A5A3A', .03); } }
function sluice(x, y, open, s = 1) { rect(x - .55 * s, y, .2 * s, 1.1 * s, AF.stoneD, .03); rect(x + .35 * s, y, .2 * s, 1.1 * s, AF.stoneD, .03); rect(x - .38 * s, y + open * .8 * s, .76 * s, .7 * s, '#8A6236', .03); line([x - .3 * s, y + .35 * s + open * .8 * s], [x + .3 * s, y + .35 * s + open * .8 * s], 'rgba(50,30,15,.5)', .03); }
function farm(lt, o = {}) { const mode = o.mode || 'day'; sky(lt, mode, { sunX: o.sunX, sunY: o.sunY, moon: o.moon }); mountains(lt, { night: mode === 'night', big: .7 });
  if (o.village !== false) village(lt, o.vx ?? 6, 1, { p: .6, lit: mode === 'night' });
  grove(lt, -30, 30, 0, 7.5, o.wilt ?? 0, .7, 3);
  ground({ night: mode === 'night', green: (o.wilt ?? 0) < .5 });
  if (o.beds !== false) for (let i = 0; i < 6; i++) { const x = -18 + i * 6.5; shape([[x, -.05], [x + 5, -.05], [x + 4.6, -.6], [x + .4, -.6]], mode === 'night' ? '#3E4A3E' : mixc('#6A8A3A', '#B89A5A', o.wilt ?? 0), 0); for (let k = 0; k < 6; k++) line([x + .5 + k * .75, -.1], [x + .7 + k * .75, .3 + (1 - (o.wilt ?? 0)) * .3], mode === 'night' ? '#4A6A4A' : '#5DA64A', .06); }
  if (o.palms !== false) for (const [x, h, sd] of (o.palmsAt || [[-9, 8, 1], [8.5, 8.6, 2]])) palmW(x, 0, h, lt, sd, o.wilt ?? 0);
}
// round mud watchtower (burj) with crenellations and a guard platform
function towerB(x, y, s, lt, o = {}) { shadow(x, y, 2.2 * s, .3); shape([[x - 1.6 * s, y], [x + 1.6 * s, y], [x + 1.25 * s, y + 7 * s], [x - 1.25 * s, y + 7 * s]], o.night ? '#7A6A6A' : '#C39A68', .05);
  for (let i = 0; i < 5; i++) line([x - 1.5 * s + i * .1 * s, y + 1.3 * s * i + .6], [x + 1.5 * s - i * .1 * s, y + 1.3 * s * i + .6], 'rgba(110,70,40,.25)', .04);
  rect(x - 1.45 * s, y + 7 * s, 2.9 * s, .5 * s, o.night ? '#6A5A5A' : '#B08A5A', .04); for (let i = 0; i < 4; i++) shape([[x - 1.45 * s + i * .8 * s, y + 7.5 * s], [x - 1.0 * s + i * .8 * s, y + 7.5 * s], [x - 1.22 * s + i * .8 * s, y + 8.1 * s]], o.night ? '#6A5A5A' : '#B08A5A', .03);
  rect(x - .25 * s, y + 4 * s, .5 * s, .8 * s, '#2A1A10', .03); rect(x - .3 * s, y, .9 * s, 1.6 * s, '#4A3424', .03); }
// pole sundial (shadow stick + marker stones)
function sundial(x, y, lt, L, o = {}) { const stones = o.stones || [-2.2, -1.1, 0, 1.1, 2.2]; for (const sx of stones) { ell(x + sx, y + .05, .28, .12, '#9A8A7A', .03); }
  line([x, y], [x, y + 2.4], '#6A4422', .12); const ex = x + L; if (!o.night) { shape([[x, y + .02], [ex, y - .02], [ex + .1, y - .2], [x, y - .25]], 'rgba(40,28,15,.7)', 0); circ(ex, y - .1, .12, 'rgba(40,28,15,.7)', 0); } return ex; }
// wadi bed (dry or in flood) between x0..x1
function wadiBed(lt, x0, x1, o = {}) { const d = o.depth ?? 1.6; const p = [[x0 - 1, 0], [x0, -d * .6], [x0 + 1, -d], [x1 - 1, -d], [x1, -d * .6], [x1 + 1, 0]];
  shape([[x0 - 1, 0.02], ...p.slice(1, 5), [x1 + 1, .02]], '#B48C5E', 0); shape([[x0 - 1, 0], [x0, -d * .6], [x0 + 1, -d], [x1 - 1, -d], [x1, -d * .6], [x1 + 1, 0], [x1 + 1, -d - .5], [x0 - 1, -d - .5]], null, 0);
  line([x0 - 1, 0], [x0, -d * .6], OL, .05); line([x0, -d * .6], [x0 + 1, -d], OL, .05); line([x1 - 1, -d], [x1, -d * .6], OL, .05); line([x1, -d * .6], [x1 + 1, 0], OL, .05); line([x0 + 1, -d], [x1 - 1, -d], 'rgba(90,60,30,.6)', .06);
  for (let i = 0; i < 10; i++) circ(x0 + 1.2 + i * (x1 - x0 - 2.4) / 9, -d + .12, .16 + (i % 3) * .06, '#9A8A70', .02);
  const fl = o.flood ?? 0; if (fl > 0) { const lv = -d + fl * (d + .15); const fx = lerp(x1 + 1, x0 - 1, clamp(fl * 1.6)); const fp = []; for (let i = 0; i <= 30; i++) { const x = fx + i * (x1 + 1 - fx) / 30; fp.push([x, lv + Math.sin(lt * 7 + x * 1.3) * .14 + (i === 0 ? -.2 : 0)]); }
    shape([...fp, [x1 + 1, -d - .05], [fx, -d - .05]], '#A27A4C', .04); for (let k = 0; k < 3; k++) { g.beginPath(); for (let i = 0; i <= 20; i++) { const x = fx + .3 + i * (x1 - fx) / 20; const y = lv - .35 - k * .5 + Math.sin(lt * 9 + x * 2 + k) * .08; i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)); } g.strokeStyle = 'rgba(70,45,25,.45)'; g.lineWidth = .07 * cam.s; g.stroke(); } for (let j = 0; j < 14; j++) { const q = fr(lt * 1.8 + j / 14); const x = lerp(x1, fx, q); ell(x, lv + .08, .45, .12, 'rgba(255,245,230,.9)', 0); } ell(fx + .2, lv + .1, .6, .35, 'rgba(255,245,230,.95)', 0); if (fl < .9) splash(fx + .2, lv, fr(lt * 2.5), 1.2, 12); } }

function pathPt(path, q) { const segs = []; let tot = 0; for (let i = 1; i < path.length; i++) { const l = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); segs.push(l); tot += l; } let s = q * tot; for (let i = 0; i < segs.length; i++) { if (s <= segs[i]) { const k = s / segs[i]; return [lerp(path[i][0], path[i + 1][0], k), lerp(path[i][1], path[i + 1][1], k), Math.atan2(path[i + 1][1] - path[i][1], path[i + 1][0] - path[i][0])]; } s -= segs[i]; } const p = path[path.length - 1]; return [p[0], p[1], 0]; }
