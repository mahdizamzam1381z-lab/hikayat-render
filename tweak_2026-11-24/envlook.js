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
