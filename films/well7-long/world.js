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
