// Our own flat 2D cartoon cast (riflemen, officer, townsfolk, kid, parent) + 2D effects, drawn on a canvas.
// Construction v2 (characters.md, our own cast): superellipse heads (pointed crown 1.75 / full jaw 2.3, chin taper,
// seeded side bulge + tilt), bean torsos, single-stroke limbs with ink-dot hands, a thick-thin plum outline weighted
// away from the light, soft painted crescents, deadpan lidded eyes, no blush, no catchlights.
// Design space 600 x 1000 units (soles at y = 975); the canvas transform scales it.
export const INK = "#241726";
export const SKIN = "#ffe2c2";
const WHITE = "#ffffff";
const MOUTH = "#5a1e28";
const TONGUE = "#e86e78";
type C3 = [number, number, number];
const SH_SKIN: C3 = [0.96, 0.86, 0.84]; // measured shadow/lit ratio on skin heads
const SH_CLOTH: C3 = [0.64, 0.66, 0.74]; // torsos: lit side -> far side ~0.65
const SH_FELT: C3 = [0.62, 0.62, 0.7];

export type Build = "adult" | "stout" | "kid";
export type Outfit = {
  jacket: string; pants: string; boots: string; hat?: string | null; belt?: string | null; buttons?: string; rifle?: boolean;
  sash?: string; sword?: boolean; moustache?: string; skin?: string; head?: number; cap?: string; hair?: string; dress?: string;
  build?: Build;
  /** our cast (The Cake): torso style, inner shirt colour, hair style, party-hat colour */
  style?: "cardigan" | "blazer"; inner?: string; hairStyle?: "ponytail" | "bob" | "short" | "curly" | "bun" | "bald"; party?: string;
  /** cast library v2: beard colour, round glasses */
  beard?: string; glasses?: boolean;
  /** brand pack v2 (2026-12-24, owner's own pfp character): stubble = short beard shadow (colour; drawn as a ~17 % tint over the
   *  jaw + upper lip, no ink ring); curls = number of curl bumps (default 11); curlHi = small light swirl strokes inside the curls
   *  so dark (black / dark-brown) curly hair still reads as curls at small sizes */
  stubble?: string; curls?: number; curlHi?: boolean;
  /** v3: hairline = curly-hair cap cut as a fraction of the head height from the crown (default 0.36; smaller = higher hairline,
   *  forehead shows); browUp = brow height above the eye line in u (default 20) */
  hairline?: number; browUp?: number; browW?: number;
  /** history pack (2026-12-04, Squire-style Shorts): helmet crest colour, cape, shield (round hoplon / Roman scutum), spear,
   *  muscle cuirass + leather strips (armor), emblem colour on the shield */
  crest?: string; cape?: string; shield?: "round" | "scutum"; shieldCol?: string; emblem?: string; spear?: boolean; armor?: boolean;
  /** WWI pack (2026-12-05, h04_lawrence): puttee wraps on the shins, red staff collar tabs, red-cross armband (left arm),
   *  cap band colour for hat "kepi" / "peaked" (hat colour itself = `cap`). Hats: "brodie" (steel helmet), "kepi", "peaked". */
  puttees?: string; tabs?: string; armband?: boolean; capBand?: string;
  /** WWII pack (2026-12-06, h05_pilecki): vertical stripes over the jacket (camp uniform, stripe colour), a chest number patch
   *  (white tab with a red triangle and the number, e.g. "4859") */
  stripes?: string; patch?: string;
};
type P2 = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const mul = (c: string, m: C3) => {
  const n = parseInt(c.slice(1), 16);
  const ch = (v: number, k: number) => Math.min(255, Math.round(v * k)).toString(16).padStart(2, "0");
  return `#${ch((n >> 16) & 255, m[0])}${ch((n >> 8) & 255, m[1])}${ch(n & 255, m[2])}`;
};
export const shade = (c: string, k: number) => mul(c, [k, k, k]);
export const mix = (a: string, b: string, t: number) => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
};
/** deterministic per-character random in [0, 1) */
const rnd = (seed: number, k: number) => { const x = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const rotPts = (pts: P2[], a: number, cx: number, cy: number): P2[] =>
  pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]);
const rotAbout = (q: P2, a: number, c: P2): P2 => rotPts([q], a, c[0], c[1])[0];
const lerp2 = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** smooth curve from a through (near) k to b, as a polyline */
const curve = (a: P2, k: P2, b: P2, n = 10): P2[] => {
  const c: P2 = [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], out: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, s = 1 - t;
    out.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]);
  }
  return out;
};

export const RIFLEMAN: Outfit = { jacket: "#357650", pants: "#3d4440", boots: INK, hat: "shako", belt: "#f1efe6", buttons: "#d9dde0", rifle: true };
export const OFFICER: Outfit = { ...RIFLEMAN, hat: "shako_tall", buttons: "#e8c45a", sash: "#c0353a", sword: true, moustache: "#4a3020", rifle: false, belt: null, build: "stout" };
export const KID: Outfit = { jacket: "#f08a2c", pants: "#3b5b9a", boots: "#f4f1ea", hat: "cap", cap: "#e2453c", build: "kid" };
export const PARENT: Outfit = { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a" };
export const SKINS = [SKIN, "#f5c9a0", "#ecd0b6", "#c99067"];

export const soldier = (v = 0, extra: Partial<Outfit> = {}): Outfit => {
  const o: Outfit = { ...RIFLEMAN, skin: SKINS[v % 4] };
  if (v % 4 === 1) o.moustache = "#4a3426";
  if (v % 4 === 3) o.moustache = "#2a201a";
  return { ...o, ...extra };
};

export const townsfolk = (v = 0): Outfit => {
  const coats = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#2f5f6a", "#7b5ac9"];
  const o: Outfit = { jacket: coats[v % 6], pants: "#3b3f52", boots: "#4a3426", skin: SKINS[v % 4] };
  return v % 2 ? { ...o, hat: "bonnet", dress: ["#d9a441", "#c25a7a", "#5a8fc2"][v % 3] } : { ...o, hat: "tophat" };
};

export class Pen {
  g: CanvasRenderingContext2D;
  ol = 12;
  /** [angle, cx, cy] rotation about (cx, cy), optional post-translation [.., dx, dy] */
  rot: number[] | null = null;
  constructor(g: CanvasRenderingContext2D) { this.g = g; }
  P(x: number, y: number): P2 {
    if (!this.rot) return [x, y];
    const r = this.rot, a = r[0], cx = r[1], cy = r[2], dx = r.length > 3 ? r[3] : 0, dy = r.length > 4 ? r[4] : 0, c = Math.cos(a), s = Math.sin(a);
    return [cx + (x - cx) * c - (y - cy) * s + dx, cy + (x - cx) * s + (y - cy) * c + dy];
  }
  path(pts: P2[], close: boolean) {
    const g = this.g;
    g.beginPath();
    pts.forEach((p, i) => { const [x, y] = this.P(p[0], p[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    if (close) g.closePath();
  }
  /** filled shape with an ink outline; fill=null draws the outline only */
  poly(pts: P2[], fill: string | null, ol?: number) {
    const g = this.g, w = ol ?? this.ol;
    this.path(pts, true);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (w) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
  }
  ell(cx: number, cy: number, rx: number, ry: number, fill: string | null, ol?: number, a0 = 0, a1 = 360, rot = 0) {
    this.poly(ellPts(cx, cy, rx, ry, a0, a1, rot), fill, ol);
  }
  /** thick round-capped limb with an ink rim (effects, rope) */
  line(pts: P2[], fill: string, w: number, ink = true) {
    const g = this.g;
    g.lineCap = "round"; g.lineJoin = "round";
    if (ink) { this.path(pts, false); g.strokeStyle = INK; g.lineWidth = w + 2 * this.ol * 0.9; g.stroke(); }
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
  }
  stroke(pts: P2[], w: number, fill = INK) {
    const g = this.g;
    g.lineCap = "round"; g.lineJoin = "round";
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
  }
  arc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, w: number, fill = INK) {
    const pts: P2[] = [];
    for (let i = 0; i <= 24; i++) pts.push([cx + rx * Math.cos(rad(a0 + ((a1 - a0) * i) / 24)), cy + ry * Math.sin(rad(a0 + ((a1 - a0) * i) / 24))]);
    this.stroke(pts, w, fill);
  }
  dot(cx: number, cy: number, r: number, fill = INK) {
    const [x, y] = this.P(cx, cy);
    this.g.beginPath(); this.g.arc(x, y, r, 0, Math.PI * 2); this.g.fillStyle = fill; this.g.fill();
  }
  /** draw with a closed shape as clip */
  clip(pts: P2[], fn: () => void) { const g = this.g; g.save(); this.path(pts, true); g.clip(); fn(); g.restore(); }
  /** flat fill + soft crescent on the side away from the light (light = canvas angle the light comes FROM).
   *  Radial ramp centred `shift` R toward the light: flat out to ~0.6 R on the far side, full shadow by ~0.8 R. */
  shadedFill(pts: P2[], base: string, shadow: string, light: number, R: number, shift = 0.45, r0 = 1.05, r1 = 1.25) {
    const g = this.g, n = pts.length;
    let cx = 0, cy = 0;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; }
    const [gx, gy] = this.P(cx + Math.cos(light) * shift * R, cy + Math.sin(light) * shift * R);
    const gr = g.createRadialGradient(gx, gy, 0, gx, gy, r1 * R);
    gr.addColorStop(0, base); gr.addColorStop(r0 / r1, base); gr.addColorStop(1, shadow);
    this.path(pts, true); g.fillStyle = gr; g.fill();
  }
  /** broad gradient across a shape along the light: lit edge = base, far edge = shadow (torsos, coats) */
  gradFill(pts: P2[], base: string, shadow: string, light: number, flat = 0.22) {
    const g = this.g, dx = Math.cos(light), dy = Math.sin(light), n = pts.length;
    let cx = 0, cy = 0, lo = Infinity, hi = -Infinity;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; const d = x * dx + y * dy; lo = Math.min(lo, d); hi = Math.max(hi, d); }
    const dc = cx * dx + cy * dy;
    const [ax, ay] = this.P(cx + dx * (hi - dc), cy + dy * (hi - dc)), [bx, by] = this.P(cx + dx * (lo - dc), cy + dy * (lo - dc));
    const gr = g.createLinearGradient(ax, ay, bx, by);
    gr.addColorStop(0, base); gr.addColorStop(flat, base); gr.addColorStop(1, shadow);
    this.path(pts, true); g.fillStyle = gr; g.fill();
  }
  /** thick-thin ink ring: w(θ) = w0 (1 + k cos(θ − thick)), θ from the contour centroid (canvas angles) */
  inkRing(pts: P2[], w0: number, thick: number, k = 0.45, col = INK) {
    const n = pts.length;
    let cx = 0, cy = 0;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; }
    const out: P2[] = [], inn: P2[] = [];
    pts.forEach((q, i) => {
      const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
      let nx = b[1] - a[1], ny = a[0] - b[0]; // outward normal for clockwise-on-screen contours
      const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
      const h = 0.5 * w0 * (1 + k * Math.cos(Math.atan2(q[1] - cy, q[0] - cx) - thick));
      out.push([q[0] + nx * h, q[1] + ny * h]); inn.push([q[0] - nx * h, q[1] - ny * h]);
    });
    const g = this.g;
    const trace = (r: P2[]) => { r.forEach(([x0, y0], i) => { const [x, y] = this.P(x0, y0); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); };
    g.beginPath(); trace(out); trace(inn.reverse());
    g.fillStyle = col; g.fill("evenodd");
  }
  /** flat strap with a thin ink rim (cross belts, sash, rifle, handles) */
  band(pts: P2[], fill: string, w: number, rim: number, cap: CanvasLineCap = "butt") {
    const g = this.g; g.lineCap = cap; g.lineJoin = "round";
    this.path(pts, false); g.strokeStyle = INK; g.lineWidth = w + 2 * rim; g.stroke();
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
    g.lineCap = "round";
  }
}

const ellPts = (cx: number, cy: number, rx: number, ry: number, a0 = 0, a1 = 360, rot = 0, n = 48): P2[] => {
  const r = rad(rot), pts: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + ((a1 - a0) * i) / n), x = rx * Math.cos(a), y = ry * Math.sin(a);
    pts.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]);
  }
  return pts;
};

const rrect = (x0: number, y0: number, x1: number, y1: number, r: number, n = 8): P2[] => {
  const pts: P2[] = [];
  for (const [cx, cy, a] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]])
    for (let i = 0; i <= n; i++) pts.push([cx + r * Math.cos(rad(a + (90 * i) / n)), cy + r * Math.sin(rad(a + (90 * i) / n))]);
  return pts;
};
/** WWII pack: camp-uniform stripes + number patch, drawn inside a torso clip (centre tcx, half-width a, chin..bottom) */
const campStripes = (p: Pen, o: Outfit, tcx: number, a: number, y0: number, y1: number, u: number, facing: number) => {
  if (o.stripes) for (let x = tcx - 1.4 * a, k = 0; x < tcx + 1.4 * a; x += 11 * u, k++) if (k % 2) p.poly([[x, y0 - 40 * u], [x + 5.5 * u, y0 - 40 * u], [x + 5.5 * u, y1 + 20 * u], [x, y1 + 20 * u]], o.stripes, 0);
  if (o.patch) {
    const px = tcx - (0.36 - 0.08 * facing) * a, py = y0 + 0.24 * (y1 - y0), w = 0.86 * a, h = 0.3 * (y1 - y0); // h05 QA: the number overflowed a 0.66a tab
    p.poly([[px - w / 2, py], [px + w / 2, py], [px + w / 2, py + h], [px - w / 2, py + h]], "#f4f1e6", 1.4 * u);
    p.poly([[px - w / 2 + 3 * u, py + 3 * u], [px - w / 2 + 3 * u + 0.36 * h, py + 3 * u], [px - w / 2 + 3 * u + 0.18 * h, py + 0.42 * h]], "#c8202a", 0.8 * u);
    const g = (p as unknown as { g: CanvasRenderingContext2D }).g, [qx, qy] = p.P(px + 0.1 * w, py + 0.62 * h);
    g.save(); g.fillStyle = "#1e1a22"; g.font = `900 ${Math.min(0.46 * h, 0.27 * w).toFixed(1)}px Montserrat, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(o.patch, qx, qy); g.restore();
  }
};


/** tapered stroke, thick end at a: brows, moustache halves */
const taper = (p: Pen, a: P2, b: P2, wa: number, wb: number, col = INK) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  p.poly([[a[0] + nx * wa / 2, a[1] + ny * wa / 2], [b[0] + nx * wb / 2, b[1] + ny * wb / 2],
    [b[0] - nx * wb / 2, b[1] - ny * wb / 2], [a[0] - nx * wa / 2, a[1] - ny * wa / 2]], col, 0);
  p.dot(a[0], a[1], wa / 2, col); p.dot(b[0], b[1], wb / 2, col);
};

// ---------------- contours ----------------
export type Blob = { a: number; b: number; nTop: number; nBot: number; egg: number; asym: number; rot: number; noise: number; seed: number };

/** superellipse "bean": separate crown / jaw exponents, egg taper (neg = narrower chin), one-side bulge, soft noise.
 *  Points run right -> down -> left -> up (clockwise on screen). */
export const blobPts = (cx: number, cy: number, B: Blob, n = 72): P2[] => {
  const ph = [rnd(B.seed, 11), rnd(B.seed, 12), rnd(B.seed, 13)].map((v) => v * Math.PI * 2);
  const pts: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? B.nTop : B.nBot);
    let X = Math.sign(c) * Math.abs(c) ** e;
    const Y = Math.sign(s) * Math.abs(s) ** e;
    X *= (1 + B.egg * Y) * (1 + B.asym * Math.sign(X));
    const r = 1 + B.noise * (Math.cos(2 * t + ph[0]) + 0.7 * Math.cos(3 * t + ph[1]) + 0.5 * Math.cos(4 * t + ph[2]));
    const x = B.a * X * r, y = B.b * Y * r;
    pts.push([cx + x * Math.cos(B.rot) - y * Math.sin(B.rot), cy + x * Math.sin(B.rot) + y * Math.cos(B.rot)]);
  }
  return pts;
};

/** measured head: H/W 0.94, slightly pointed crown (1.75), fuller jaw (2.3), chin taper -0.12, 8 % bulge to the facing side */
export const headBlob = (seed: number, a = 118, facing = 0): Blob => ({
  a, b: a * (0.94 + 0.08 * (rnd(seed, 1) - 0.5)),
  nTop: 1.75 + 0.3 * (rnd(seed, 2) - 0.5), nBot: 2.3 + 0.3 * (rnd(seed, 3) - 0.5),
  egg: -0.12 + 0.06 * (rnd(seed, 4) - 0.5),
  asym: (0.06 + 0.04 * rnd(seed, 5)) * (facing || (rnd(seed, 6) < 0.5 ? -1 : 1)),
  rot: rad(8 * (rnd(seed, 7) - 0.5)), noise: 0.008, seed,
});

/** thickest outline direction: away from the light, pulled toward the ground (64 deg measured for upper-left light) */
export const thickAngle = (light: number) => Math.atan2(-Math.sin(light) + 0.8, -Math.cos(light));
const DEF_LIGHT = rad(-120);

// ---------------- faces ----------------
export type Expr = "neutral" | "stern" | "grin" | "laugh" | "whistle" | "nervous" | "shock" | "relief" | "relief_open" | "dazed"
  | "pained" | "smile" | "smile_closed" | "lick" | "frozen" | "sad" | "hopeful" | "smug" | "worried"
  | "soft" | "suspicious" | "hurt" | "crushed" | "cold" | "tired" | "polite" | "thoughtful" | "confident" | "panic" | "warm";
type EyeK = "dot" | "small" | "lid" | "slit" | "happy" | "dash" | "squeeze" | "shock" | "shockHalf" | "spiral";
type MouthK = "dash" | "frown" | "smirk" | "smile" | "smileWide" | "grin" | "laugh" | "o" | "O" | "wave" | "teeth" | "lick";
/** eyes [back, front], brows [inner, outer] offsets in u (+ = down), mouth kind */
const FACE: Record<Expr, { eye: [EyeK, EyeK]; brow: [number, number]; mouth: MouthK }> = {
  neutral: { eye: ["lid", "lid"], brow: [0, -1], mouth: "dash" },
  stern: { eye: ["lid", "lid"], brow: [3, -2], mouth: "frown" },
  grin: { eye: ["happy", "happy"], brow: [-3, -3], mouth: "grin" },
  laugh: { eye: ["squeeze", "squeeze"], brow: [-4, -4], mouth: "laugh" },
  whistle: { eye: ["dash", "dash"], brow: [-2, -4], mouth: "o" },
  nervous: { eye: ["small", "small"], brow: [-3, 2], mouth: "wave" },
  shock: { eye: ["shock", "shock"], brow: [-7, -6], mouth: "O" },
  relief: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "smileWide" },
  relief_open: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "grin" },
  dazed: { eye: ["spiral", "spiral"], brow: [-3, 2], mouth: "wave" },
  pained: { eye: ["squeeze", "lid"], brow: [-3, 2], mouth: "teeth" },
  smile: { eye: ["dot", "dot"], brow: [0, -1], mouth: "smirk" },
  smile_closed: { eye: ["happy", "happy"], brow: [0, -1], mouth: "smile" },
  lick: { eye: ["dot", "dot"], brow: [0, -1], mouth: "lick" },
  frozen: { eye: ["dot", "dot"], brow: [-2, -3], mouth: "dash" },
  sad: { eye: ["lid", "lid"], brow: [-5, 3], mouth: "frown" },
  hopeful: { eye: ["dot", "dot"], brow: [-4, 0], mouth: "smile" },
  smug: { eye: ["lid", "lid"], brow: [2, -4], mouth: "smirk" },
  worried: { eye: ["small", "small"], brow: [-5, 2], mouth: "wave" },
  // v2 acting set (story-film emotions; Nora's resting face is "soft", never the lidded "neutral")
  soft: { eye: ["dot", "dot"], brow: [-1, -2], mouth: "smile" },
  suspicious: { eye: ["slit", "lid"], brow: [4, -2], mouth: "dash" },
  hurt: { eye: ["small", "small"], brow: [-6, 3], mouth: "wave" },
  crushed: { eye: ["lid", "lid"], brow: [-7, 4], mouth: "frown" },
  cold: { eye: ["slit", "slit"], brow: [2, 0], mouth: "dash" },
  tired: { eye: ["slit", "slit"], brow: [-4, 3], mouth: "frown" },
  polite: { eye: ["dot", "dot"], brow: [-1, -1], mouth: "smirk" },
  thoughtful: { eye: ["dot", "dot"], brow: [-3, -1], mouth: "dash" },
  confident: { eye: ["dot", "dot"], brow: [1, -3], mouth: "smileWide" },
  panic: { eye: ["shock", "shock"], brow: [-7, -2], mouth: "teeth" },
  warm: { eye: ["happy", "happy"], brow: [-2, -1], mouth: "smileWide" },
};
const halfLid = (k: EyeK): EyeK => (k === "dot" || k === "small" ? "lid" : k === "lid" ? "slit" : k === "shock" ? "shockHalf" : k);
const eyeKind = (k: EyeK, lid: number): EyeK =>
  lid >= 1 && k !== "happy" && k !== "squeeze" && k !== "spiral" ? "dash" : lid > 0 ? halfLid(k) : k;
const lidOf = (b: boolean | number | undefined) => (b === true ? 1 : Number(b) || 0);

const eye = (p: Pen, kind: EyeK, x: number, ey: number, u: number, side: number, look: number, skin: string) => {
  const lx = x + look * 3 * u, lw = 3.8 * u;
  switch (kind) {
    case "dot": p.ell(lx, ey, 3.8 * u, 5.5 * u, INK, 0); break;
    case "small": p.ell(lx, ey, 3 * u, 4.4 * u, INK, 0); break;
    case "lid": p.ell(lx, ey - u, 7 * u, 6 * u, INK, 0, 0, 180); p.stroke([[x - 9 * u, ey - u], [x + 9 * u, ey - u]], lw); break;
    case "slit": p.ell(lx, ey, 7 * u, 2.6 * u, INK, 0, 0, 180); p.stroke([[x - 9 * u, ey], [x + 9 * u, ey]], lw); break;
    case "happy": p.arc(x, ey + 3 * u, 8 * u, 6 * u, 200, 340, lw); break;
    case "dash": p.stroke([[x - 8.5 * u, ey], [x + 8.5 * u, ey]], lw); break;
    case "squeeze": p.stroke([[x + 6 * u * side, ey - 5 * u], [x - 6 * u * side, ey], [x + 6 * u * side, ey + 5 * u]], lw); break;
    case "shock": case "shockHalf":
      p.ell(x, ey, 11 * u, 11 * u, WHITE, 2.6 * u); p.dot(lx - side * 1.5 * u, ey + 1.5 * u, 3 * u);
      if (kind === "shockHalf") { p.ell(x, ey, 11 * u, 11 * u, skin, 0, 180, 360); p.stroke([[x - 11 * u, ey], [x + 11 * u, ey]], 2.6 * u); }
      break;
    default: {
      const s: P2[] = [];
      for (let t = 1; t < 15; t++) s.push([x + Math.cos(t * 0.9) * t * 0.55 * u, ey + Math.sin(t * 0.9) * t * 0.55 * u]);
      p.stroke(s, 2.4 * u);
    }
  }
};

/** open "D" mouth with a white teeth band (+ tongue) */
const dmouth = (p: Pen, mx: number, y: number, rx: number, ry: number, u: number, tongue = false) => {
  p.ell(mx, y, rx, ry, MOUTH, 0, 0, 180);
  p.clip([[mx - rx, y], [mx + rx, y], [mx + rx, y + 3 * u], [mx - rx, y + 3 * u]], () => p.ell(mx, y, rx, ry, WHITE, 0, 0, 180));
  if (tongue) p.ell(mx + 2 * u, y + 0.62 * ry, 0.4 * rx, 0.28 * ry, TONGUE, 0);
  p.ell(mx, y, rx, ry, null, 3 * u, 0, 180);
};

const mouth = (p: Pen, kind: MouthK, mx: number, my: number, u: number, k = 1) => {
  const mw = 4 * u;
  switch (kind) {
    case "dash": p.stroke([[mx - 5.5 * u * k, my], [mx + 5.5 * u * k, my - 0.8 * u]], mw); break;
    case "frown": p.arc(mx, my + 3 * u, 6.5 * u * k, 3.5 * u, 200, 340, mw); break;
    case "smirk": p.arc(mx + u, my - 3 * u, 7 * u * k, 4 * u, 10, 150, mw); break;
    case "smile": p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw); break;
    case "smileWide": p.arc(mx, my - 4 * u, 11 * u * k, 6 * u, 15, 165, mw); break;
    case "grin": dmouth(p, mx, my - u, 12 * u * k, 8 * u, u); break;
    case "laugh": dmouth(p, mx, my, 16 * u * k, 11 * u, u, true); break;
    case "o": p.ell(mx + 4 * u, my, 3.5 * u, 4 * u, MOUTH, 2.8 * u); break;
    case "O": p.ell(mx, my + 2 * u, 9 * u * k, 11 * u, MOUTH, 3.2 * u); break;
    case "wave": { const s: P2[] = []; for (let i = 0; i <= 12; i++) s.push([mx - 9 * u * k + i * 1.5 * u * k, my + 1.5 * u * Math.sin(i * 1.3)]); p.stroke(s, 3 * u); break; }
    case "teeth":
      p.poly([[mx - 12 * u * k, my - 4 * u], [mx + 12 * u * k, my - 4 * u], [mx + 11 * u * k, my + 4 * u], [mx - 11 * u * k, my + 4 * u]], WHITE, 3 * u);
      for (const j of [-1, 0, 1]) p.stroke([[mx + j * 6 * u * k, my - 4 * u], [mx + j * 6 * u * k, my + 4 * u]], 1.5 * u);
      break;
    case "lick": p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw); p.ell(mx + 6 * u * k, my + 3 * u, 3.6 * u, 4.6 * u, TONGUE, 2.4 * u); break;
  }
};

/** face v2 (front / 3-4). u = 1 % of the head path width W. Eyes 26u apart on the centre line, brows 20u up, mouth 20u
 *  down, everything slid toward the facing side. No blush, no catchlights. */
const faceFront = (p: Pen, cx: number, cy: number, W: number, expr: Expr, facing: number, look: number, lid: number, brim: boolean,
  skin: string, moustache?: string, stout = false, talk = 0, browUp = 20, browW = 1) => {
  const u = W / 100, F = FACE[expr], fx = cx + 7 * u * facing;
  const ex = (F.eye[0] === "shock" ? 12 : 13) * u, ey = cy;
  for (const side of [-1, 1]) {
    const x = fx + side * ex;
    const kind = eyeKind(F.eye[(facing ? side === facing : side > 0) ? 1 : 0], lid);
    eye(p, kind, x, ey, u, side, look, skin);
    const [dI, dO] = F.brow, by = ey - (brim ? 17 : browUp) * u;
    if (kind === "shock" || kind === "shockHalf") p.arc(x, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
    else taper(p, [x - side * 8.5 * u, by + dI * u], [x + side * 8.5 * u, by + dO * u], 5 * u * browW, 2.5 * u * browW);
  }
  const mx = cx + 8 * u * facing, my = cy + 20 * u;
  if (talk > 0.06) { // loudness lip sync: open oval, a sliver of teeth on the wider shapes
    const rx = (6.5 + 4 * talk) * u, ry = (2.5 + 9.5 * talk) * u;
    p.ell(mx, my + 1.5 * u, rx, ry, MOUTH, 0);
    if (talk > 0.35) p.clip(ellPts(mx, my + 1.5 * u, rx, ry), () => p.ell(mx, my + 1.5 * u - ry, rx, 3.2 * u, WHITE, 0));
    p.ell(mx, my + 1.5 * u, rx, ry, null, 3.2 * u);
  } else mouth(p, F.mouth, mx, my, u);
  if (moustache) for (const s of [-1, 1])
    taper(p, [mx + s * 1.5 * u, cy + 12.5 * u], [mx + s * (stout ? 19 : 15) * u, cy + (stout ? 10.5 : 15) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
  if (expr === "nervous") p.ell(cx + 40 * u * (facing || 1), cy - 22 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
};

/** profile face (facing screen-right): one eye, brow, nose tick, mouth near the front edge; no skin bump nose, no ear */
const faceSide = (p: Pen, hx: number, hy: number, W: number, expr: Expr, lid: number, brim: boolean, skin: string, moustache?: string, stout = false) => {
  const u = W / 100, F = FACE[expr], ex = hx + 27 * u, ey = hy;
  const kind = eyeKind(F.eye[1], lid);
  eye(p, kind, ex, ey, u, 1, 0.6, skin);
  const by = ey - (brim ? 17 : 20) * u, [dI, dO] = F.brow;
  if (kind === "shock" || kind === "shockHalf") p.arc(ex, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
  else taper(p, [ex + 8 * u, by + dI * u], [ex - 7 * u, by - u + dO * u], 5 * u, 2.5 * u);
  p.stroke([[hx + 44 * u, hy + 4 * u], [hx + 47.5 * u, hy + 9 * u], [hx + 43 * u, hy + 10 * u]], 3 * u);
  mouth(p, F.mouth, hx + 33 * u, hy + 21 * u, u, 0.62);
  if (moustache) taper(p, [hx + 41 * u, hy + 13.5 * u], [hx + 25 * u, hy + (stout ? 11.5 : 16) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
  if (expr === "nervous") p.ell(hx - 30 * u, hy - 24 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
};

// ---------------- hats ----------------
const BONNET = "#e9cf8f", BONNET_BRIM = "#d6b46a";
const HELM_G = "#d9a648", HELM_R = "#c49a52";
/** parts of a hat that sit behind the head (bonnet) */
const hatBehind = (p: Pen, o: Outfit, H: Blob, cx: number, hc: number, light: number, thick: number, ow: number, side: boolean, facing = 0) => {
  if (o.hat === "helm_roman" && !side) { // flared neck guard peeking out on both sides under the dome
    const ng = ellPts(cx, hc + 0.02 * H.b, H.a * 1.22, H.b * 0.62, 0, 360, 0, 40);
    p.shadedFill(ng, HELM_R, mul(HELM_R, SH_FELT), light, H.a * 1.2); p.inkRing(ng, ow * 0.8, thick);
  }
  if (o.hat === "hair" && o.hairStyle === "bob") {
    const bb = blobPts(cx - (side ? 10 : 0) * (H.a / 50), hc + 0.1 * H.b, { ...H, a: H.a * 1.13, b: H.b * 1.02, nBot: 3.2, asym: 0, egg: 0.05, seed: H.seed + 4 });
    p.shadedFill(bb, o.hair!, mul(o.hair!, SH_FELT), light, H.a * 1.13);
    p.inkRing(bb, ow * 0.85, thick);
    return;
  }
  if (o.hat === "hair" && o.hairStyle === "curly") { // a bumpy cloud of curls a little bigger than the skull
    const n = o.curls ?? 11, hi = o.curlHi ? "rgba(255,246,232,0.24)" : null;
    for (let i = 0; i < n; i++) {
      const t = Math.PI * (1.02 + (0.96 * i) / (n - 1)), r = (n > 11 ? 0.24 * 11 / n + 0.03 : 0.24) * H.a;
      const x = cx + Math.cos(t) * H.a * 0.98 - (side ? 8 * H.a / 50 : 0), y = hc - 0.1 * H.b + Math.sin(t) * H.b * 0.98;
      const pts = ellPts(x, y, r, r * 0.92, 0, 360, 0, 24);
      p.shadedFill(pts, o.hair!, mul(o.hair!, SH_FELT), light, r * 2, 0.35); p.inkRing(pts, ow * 0.7, thick);
      if (hi) p.arc(x, y, r * 0.52, r * 0.46, 190 + 40 * (i % 3), 300 + 40 * (i % 3), Math.max(2, r * 0.16), hi);
    }
    return;
  }
  if (o.hat === "hair" && o.hairStyle === "bun") { // top-knot bun behind the crown
    const bx = cx + (side ? -0.35 * H.a : 0.1 * H.a * -(facing || 0)), by = hc - 1.08 * H.b;
    const pts = ellPts(bx, by, 0.36 * H.a, 0.3 * H.b, 0, 360, 0, 32);
    p.shadedFill(pts, o.hair!, mul(o.hair!, SH_FELT), light, 0.7 * H.a, 0.35); p.inkRing(pts, ow * 0.8, thick);
    return;
  }
  if (o.hat === "hair" && o.hairStyle === "ponytail") {
    const s = side ? -1 : -(facing || 1), px = cx + s * 1.02 * H.a, py = hc - 0.32 * H.b;
    const tail = ellPts(px + s * 0.16 * H.a, py + 0.42 * H.b, 0.3 * H.a, 0.62 * H.b, 0, 360, s * 24, 40);
    p.shadedFill(tail, o.hair!, mul(o.hair!, SH_FELT), light, H.a * 0.6, 0.35);
    p.inkRing(tail, ow * 0.8, thick);
    p.ell(px - s * 0.02 * H.a, py - 0.02 * H.b, 0.11 * H.a, 0.13 * H.b, "#c9473f", ow * 0.5); // hair tie
    return;
  }
  if (o.hat !== "bonnet") return;
  const bb = blobPts(cx - (side ? 12 : 0) * (H.a / 50), hc - 0.07 * 2 * H.b, { ...H, a: H.a * 1.17, b: H.b * 1.13, asym: 0, egg: 0.04, seed: H.seed + 3 });
  p.shadedFill(bb, BONNET, mul(BONNET, SH_CLOTH), light, H.a * 1.17);
  p.inkRing(bb, ow * 0.85, thick);
};

const hatOn = (p: Pen, o: Outfit, hp: P2[], H: Blob, cx: number, hc: number, light: number, seed: number, facing: number, side: boolean) => {
  const W = 2 * H.a, HH = 2 * H.b, u = W / 100, crown = hc - H.b, ow = 0.85 * 5 * u;
  const a = H.rot + rad(4 * (rnd(seed, 20) - 0.5)); // tilt with the head, +-2 deg extra
  const R = (pts: P2[]) => rotPts(pts, a, cx, hc);
  const sag = (yb: number, wb: number): P2[] => {
    const base: P2[] = [];
    for (let i = 0; i <= 12; i++) { const t = i / 12; base.push([cx + wb * (2 * t - 1), yb + 3 * u * (1 - (2 * t - 1) ** 2)]); }
    return base;
  };
  if (o.hat === "helm_greek" || o.hat === "helm_roman") {
    const roman = o.hat === "helm_roman", metal = roman ? HELM_R : HELM_G, dark = mul(metal, [0.55, 0.5, 0.48]);
    const cut = crown + (roman ? 0.4 : 0.37) * HH;
    const dome = hp.filter(([, y]) => y < cut).map(([x, y]) => [cx + (x - cx) * 1.08, hc + (y - hc) * 1.08 - 1.5 * u] as P2);
    if (dome.length > 3) {
      // brow edge: a slight downward V over the nose (Thracian peak) / straight rim (Montefortino)
      const l = dome[dome.length - 1], r0 = dome[0];
      const browY = cut + 2 * u, fx = cx + (side ? 30 : 6 * facing) * u;
      const rim: P2[] = roman ? [] : [[fx, browY + 7 * u]];
      const shape = R([...dome, ...rim]);
      void l; void r0;
      p.shadedFill(shape, metal, dark, light, H.a * 1.1, 0.4);
      p.clip(shape, () => { // polished highlight + brow band
        const [gx, gy] = R([[cx - 0.35 * H.a, crown + 0.12 * HH]])[0];
        p.ell(gx, gy, 0.22 * H.a, 0.1 * HH, "rgba(255,248,214,0.55)", 0, 0, 360, -25);
        p.band(R([[cx - 1.3 * H.a, cut - 0.02 * HH], [fx, cut + (roman ? 0 : 0.05) * HH], [cx + 1.3 * H.a, cut - 0.02 * HH]]), dark, 0.05 * HH, 0);
      });
      p.poly(shape, null, ow);
      // cheek guards hugging the face edge
      for (const sg of side ? [-1] : [-1, 1]) {
        const ex = side ? cx - 0.1 * H.a : cx + sg * 0.98 * H.a, ix = side ? cx + 0.32 * H.a : cx + sg * 0.66 * H.a;
        const cg = R([[ex, cut - 2 * u], [ix, cut + 1 * u], [ix + (side ? -3 : -sg * 3) * u, hc + 0.52 * H.b], [ex + (side ? -4 : sg * 2) * u, hc + 0.66 * H.b]]);
        p.shadedFill(cg, metal, dark, light, 0.3 * H.a, 0.3); p.poly(cg, null, ow * 0.75);
        const [rx, ry] = R([[(ex + ix) / 2, hc + 0.2 * H.b]])[0]; p.dot(rx, ry, 2.2 * u, dark);
      }
      if (roman) { const [kx, ky] = R([[cx, crown - 4 * u]])[0]; p.ell(kx, ky, 6 * u, 6 * u, metal, ow * 0.6); }
    }
    if (o.crest) { // horsehair crest: a fan front-on, a sweeping arc in profile
      const top = crown - (roman ? 0.18 : 0.42) * HH;
      const crest = side
        ? R([[cx + 26 * u, crown + 4 * u], [cx + 34 * u, top + 0.12 * HH], [cx + 6 * u, top], [cx - 30 * u, top + 0.06 * HH], [cx - 52 * u, crown + 0.2 * HH], [cx - 34 * u, crown + 0.06 * HH], [cx, crown - 2 * u]])
        : R([[cx - 9 * u, crown + 3 * u], [cx - 14 * u, top + 0.16 * HH], [cx - 6 * u, top], [cx + 6 * u, top], [cx + 14 * u, top + 0.16 * HH], [cx + 9 * u, crown + 3 * u]]);
      p.shadedFill(crest, o.crest, shade(o.crest, 0.62), light, 0.25 * W, 0.35);
      p.clip(crest, () => { for (let i = -3; i <= 3; i++) p.stroke(R([[cx + i * 4 * u, crown], [cx + i * 5 * u + (side ? -10 * u : 0), top + 6 * u]]), 1.6 * u, shade(o.crest!, 0.75)); });
      p.poly(crest, null, ow * 0.8);
      if (!side) { const [hx, hy] = R([[cx, crown + 2 * u]])[0]; p.ell(hx, hy, 12 * u, 5 * u, shade(metal, 0.8), ow * 0.6); }
    }
  } else if (o.hat === "shako" || o.hat === "shako_tall") {
    const tall = o.hat === "shako_tall", yb = crown + 0.25 * HH, ht = (tall ? 0.66 : 0.56) * HH, wb = 46 * u, wt = 52 * u;
    const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
    p.shadedFill(body, "#3a3d47", "#24262d", light, wt, 0.4);
    if (tall) p.clip(body, () => p.band(R([[cx - wt - 5 * u, yb - ht + 0.07 * HH], [cx + wt + 5 * u, yb - ht + 0.07 * HH]]), "#e8c45a", 0.06 * HH, 1.5 * u));
    p.poly(body, null, ow);
    const deg = (a * 180) / Math.PI;
    if (side) {
      p.poly(R([[cx + 36 * u, yb - 1 * u], [cx + 60 * u, yb + 8 * u], [cx + 34 * u, yb + 6 * u]]), "#16171b", 2.5 * u);
      const [tx, ty] = R([[cx + 24 * u, yb - ht - 6 * u]])[0];
      p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
    } else {
      const [px, py] = R([[cx + 3 * u * facing, yb + 3 * u]])[0];
      p.ell(px, py, 34 * u, 0.045 * HH, "#16171b", 2.5 * u, 0, 180, deg); // peak
      const [bx, by] = R([[cx, yb - 0.45 * ht]])[0];
      p.ell(bx, by, 7 * u, 6 * u, tall ? "#e8c45a" : "#c9ccd2", 2 * u, 0, 360, deg); // badge plate
      p.arc(bx, by, 3.5 * u, 2.8 * u, 200, 500, 1.6 * u);
      const [tx, ty] = R([[cx, yb - ht - 6 * u]])[0];
      p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u); // green tuft
    }
  } else if (o.hat === "brodie") { // WWI British steel helmet: shallow dome + wide flat brim
    const c = o.cap ?? "#6f6c48", dk = mul(c, [0.58, 0.58, 0.62]), yb = crown + 0.3 * HH, deg = (a * 180) / Math.PI;
    const [bx, by] = R([[cx + (side ? 4 * u : 0), yb]])[0];
    p.ell(bx, by, 1.36 * H.a, 0.1 * HH, dk, ow, 0, 360, deg);
    const dome = R(ellPts(cx + (side ? 4 * u : 0), yb + 1 * u, 0.8 * H.a, 0.4 * HH, 180, 360, 0, 28));
    p.shadedFill(dome, c, dk, light, H.a, 0.4); p.poly(dome, null, ow);
    p.clip(dome, () => { const [gx, gy] = R([[cx - 0.3 * H.a, crown + 0.06 * HH]])[0]; p.ell(gx, gy, 0.2 * H.a, 0.07 * HH, "rgba(255,250,220,0.35)", 0, 0, 360, -20); });
    p.ell(bx, by, 1.36 * H.a, 0.1 * HH, c, ow, 0, 180, deg); // front lip of the brim
    if (!side) p.stroke([[cx - 0.62 * H.a, yb + 0.06 * HH], [cx - 0.5 * H.a, hc + 0.75 * H.b]], 1.4 * u, "#5a3e26"); // chin strap
  } else if (o.hat === "kepi" || o.hat === "peaked") { // French kepi (tall, top tilted forward) / British peaked service cap (flat wide top)
    const kepi = o.hat === "kepi", c = o.cap ?? (kepi ? "#20263e" : "#8a7a4a"), band = o.capBand ?? shade(c, 0.7), deg = (a * 180) / Math.PI;
    const yb = crown + 0.27 * HH, ht = (kepi ? 0.42 : 0.17) * HH, wb = (kepi ? 0.78 : 0.86) * H.a, wt = (kepi ? 0.7 : 0.86) * H.a;
    const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht + (kepi ? 3 * u : 0)], [cx + wt, yb - ht - (kepi ? 3 * u : 0)]]);
    p.shadedFill(body, kepi ? c : band, shade(kepi ? c : band, 0.65), light, wt, 0.4);
    if (kepi) p.clip(body, () => p.band(R([[cx - wb - 4 * u, yb - 0.07 * HH], [cx + wb + 4 * u, yb - 0.07 * HH]]), band, 0.11 * HH, 1 * u));
    p.poly(body, null, ow);
    if (!kepi) { const [tx, ty] = R([[cx, yb - ht]])[0]; p.ell(tx, ty, 1.18 * H.a, 0.12 * HH, c, ow, 0, 360, deg); p.clip(R(ellPts(cx, yb - ht, 1.18 * H.a, 0.12 * HH, 0, 360, 0, 32)), () => p.ell(tx - 0.3 * H.a, ty - 0.03 * HH, 0.4 * H.a, 0.04 * HH, "rgba(255,255,255,0.18)", 0)); }
    if (side) p.poly(R([[cx + 30 * u, yb - 1 * u], [cx + 58 * u, yb + 7 * u], [cx + 30 * u, yb + 6 * u]]), "#16171b", 2.5 * u);
    else { const [px, py] = R([[cx + 3 * u * facing, yb + 2 * u]])[0]; p.ell(px, py, 34 * u, 0.05 * HH, "#16171b", 2.5 * u, 0, 180, deg);
      const [bx, by] = R([[cx, yb - (kepi ? 0.24 : 0.08) * HH]])[0]; p.ell(bx, by, 5 * u, 4.5 * u, kepi ? "#e8e2c8" : "#d9b25a", 1.6 * u, 0, 360, deg); }
  } else if (o.hat === "hair" && o.hairStyle === "bald") { // grey side tufts only
    for (const s of side ? [-1] : [-1, 1]) {
      const [tx, ty] = R([[cx + s * 0.86 * H.a, hc - 0.08 * H.b]])[0];
      const pts = ellPts(tx, ty, 0.2 * H.a, 0.34 * H.b, 0, 360, -s * 12, 24);
      p.shadedFill(pts, o.hair!, mul(o.hair!, SH_FELT), light, 0.4 * H.a, 0.35); p.poly(pts, null, ow * 0.8);
    }
  } else if (o.hat === "flyhelm") { // h06: RAF leather flying helmet (snug dome, ear pieces) with goggles pushed up on the forehead
    const c = o.cap ?? "#7a4a26", dk = mul(c, [0.6, 0.55, 0.55]), deg = (a * 180) / Math.PI, yb = crown + 0.38 * HH;
    const dome = R(ellPts(cx + (side ? 3 * u : 0), yb + 2 * u, 1.04 * H.a, 0.42 * HH, 180, 360, 0, 30));
    p.shadedFill(dome, c, dk, light, H.a, 0.4); p.poly(dome, null, ow);
    for (const s2 of side ? [-1] : [-1, 1]) { const [ex, ey] = R([[cx + s2 * 0.9 * H.a, hc + 0.05 * H.b]])[0]; p.ell(ex, ey, 0.2 * H.a, 0.36 * H.b, c, ow, 0, 360, deg); p.ell(ex, ey, 0.09 * H.a, 0.16 * H.b, dk, 0); }
    const gy = crown + 0.3 * HH; p.band(R([[cx - 1.0 * H.a, gy], [cx + 1.0 * H.a, gy]]), "#3a2a20", 0.06 * HH, ow * 0.6);
    for (const s2 of side ? [1] : [-1, 1]) { const [gx, gy2] = R([[cx + s2 * 0.34 * H.a + (side ? 0.3 * H.a : 0), gy]])[0]; p.ell(gx, gy2, 0.27 * H.a, 0.12 * HH, "#b8c2c8", ow, 0, 360, deg); p.ell(gx - 0.06 * H.a, gy2 - 0.03 * HH, 0.12 * H.a, 0.05 * HH, "rgba(255,255,255,0.75)", 0, 0, 360, deg); }
  } else if (o.hat === "fedora") { // h06: spy's felt fedora (wide brim, pinched crown, dark band)
    const c = o.cap ?? "#4a4038", dk = mul(c, [0.6, 0.58, 0.58]), deg = (a * 180) / Math.PI, yb = crown + 0.26 * HH, ht = 0.42 * HH, wb = 0.78 * H.a, wt = 0.6 * H.a;
    const [bx, by] = R([[cx, yb + 1 * u]])[0];
    p.ell(bx, by, 1.45 * H.a, 0.11 * HH, dk, ow, 0, 360, deg);
    const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht + 2 * u], [cx - 0.15 * H.a, yb - ht - 3 * u], [cx, yb - ht + 4 * u], [cx + 0.15 * H.a, yb - ht - 3 * u], [cx + wt, yb - ht + 2 * u]]);
    p.shadedFill(body, c, dk, light, wt, 0.4);
    p.clip(body, () => p.band(R([[cx - wb - 4 * u, yb - 0.08 * HH], [cx + wb + 4 * u, yb - 0.08 * HH]]), "#1e1a1a", 0.1 * HH, 0.6 * u));
    p.poly(body, null, ow);
    p.ell(bx, by, 1.45 * H.a, 0.11 * HH, c, ow, 0, 180, deg);
  } else if (o.hat === "cap" || o.hat === "hair") {
    const cut = crown + (o.hat === "cap" ? 0.3 : o.hairStyle === "bob" ? 0.34 : o.hairStyle === "curly" ? (o.hairline ?? 0.36) : o.hairStyle === "bun" ? 0.38 : 0.42) * HH;
    const keep = (x: number, y: number) => y < cut || (side && o.hat === "hair" && x < cx - 6 * u && y < hc + 0.42 * H.b);
    // start the arc at the first kept point after a dropped one, so the kept run is contiguous and the cut closes it
    const n = hp.length, startIdx = Math.max(0, hp.findIndex(([x, y], i) => keep(x, y) && !keep(hp[(i + n - 1) % n][0], hp[(i + n - 1) % n][1])));
    const arc = [...hp.slice(startIdx), ...hp.slice(0, startIdx)].filter(([x, y]) => keep(x, y))
      .map(([x, y]) => [cx + (x - cx) * 1.03, hc + (y - hc) * 1.03] as P2);
    if (arc.length < 3) return;
    if (o.hat === "hair") { // scalloped lower edge
      const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0];
      const sc = o.hairline !== undefined ? 2.5 * u : 4 * u; // v3: shallower scallop with a raised hairline
      for (let i = 1; i < 6; i++) arc.push([x0 + ((x1 - x0) * i) / 6, y0 + ((y1 - y0) * i) / 6 + (i % 2 ? sc : 0)]);
    }
    const col = o.hat === "cap" ? o.cap! : o.hair!;
    p.shadedFill(arc, col, mul(col, SH_FELT), light, H.a, 0.35);
    if (o.hat === "hair" && o.hairStyle === "curly" && o.curlHi) p.clip(arc, () => { // curl swirls on the hair cap (dark hair)
      const hi = "rgba(255,246,232,0.2)", cw = 2.4 * u, cs: [number, number, number][] = [[-0.62, 0.12, 0], [-0.3, 0.05, 1], [0.02, 0.09, 2], [0.34, 0.04, 0], [0.64, 0.13, 1],
        [-0.46, 0.25, 2], [-0.14, 0.24, 0], [0.18, 0.25, 1], [0.5, 0.27, 2]];
      const ks = (o.hairline ?? 0.36) / 0.36; // swirls follow the hairline
      for (const [kx, ky, v] of cs) { const x = cx + kx * H.a, y = crown + ky * ks * HH; p.arc(x, y, 7 * u, 6 * u, 200 + 50 * v, 340 + 50 * v, cw, hi); }
    });
    p.poly(arc, null, ow);

    if (o.hat === "cap") {
      const deg = (a * 180) / Math.PI;
      if (side) p.poly(R([[cx + 40 * u, cut - 2 * u], [cx + 74 * u, cut + 4 * u], [cx + 40 * u, cut + 6 * u]]), shade(col, 0.8), ow);
      else {
        const s = facing || (rnd(seed, 21) < 0.5 ? -1 : 1), [px, py] = R([[cx + s * 4 * u, cut + 1.5 * u]])[0];
        p.ell(px, py, 32 * u, 0.06 * HH, shade(col, 0.8), ow, 0, 180, deg);
      }
    }
  } else if (o.hat === "tophat") {
    const yb = crown + 0.22 * HH, ht = 0.8 * HH, wb = 0.31 * W, wt = 0.33 * W, col = "#2e2a36";
    const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
    p.shadedFill(body, col, mul(col, SH_FELT), light, wt, 0.4);
    p.clip(body, () => p.band(R([[cx - wt - 4 * u, yb - 0.13 * HH], [cx + wt + 4 * u, yb - 0.13 * HH]]), shade(o.jacket, 0.9), 0.14 * HH, 0.8 * u));
    p.poly(body, null, ow);
    const [bx, by] = R([[cx, yb + 1 * u]])[0];
    p.ell(bx, by, 0.45 * W, 0.05 * HH, "#1d1b22", ow, 0, 360, (a * 180) / Math.PI);
  } else if (o.hat === "bonnet") {
    const [bx, by] = R([[cx + (side ? 6 * u : 0), crown + 0.16 * HH]])[0];
    p.arc(bx, by, 0.5 * W, 0.2 * HH, 200, 340, 7 * u, BONNET_BRIM);
    p.arc(bx, by, 0.5 * W + 3.5 * u, 0.2 * HH + 3.5 * u, 200, 340, 1.2 * u);
    const cy = hc + H.b * 0.98;
    p.stroke([[cx - 14 * u, cy - 4 * u], [cx, cy + 2 * u], [cx + 14 * u, cy - 4 * u]], 2 * u, BONNET_BRIM);
  }
  if (o.party) { // cone party hat, tilted with the head
    const yb = crown + 0.1 * HH, ap: P2 = [cx + (side ? 8 : 6 * facing) * u, crown - 0.62 * HH];
    const cone = R([[cx - 0.2 * W, yb], [cx + 0.2 * W, yb], ap]);
    p.shadedFill(cone, o.party, shade(o.party, 0.7), light, 0.2 * W, 0.4);
    p.clip(cone, () => { for (const k of [0.3, 0.6]) p.band(R([[cx - 0.3 * W, yb - k * 0.62 * HH * 1.0], [cx + 0.3 * W, yb - k * 0.62 * HH - 6 * u]]), "#fff4c9", 5 * u, 0); });
    p.poly(cone, null, ow * 0.8);
    const [tx, ty] = R([ap])[0];
    p.ell(tx, ty - 4 * u, 8 * u, 8 * u, "#fff4c9", ow * 0.6);
  }
};

// ---------------- bodies ----------------
export type Arms = [P2[], P2[]];
/** held prop; for the hammer the number is the strike 0 (raised) .. 1 (struck) */
export type Prop = null | "icecream" | "shako" | ["hammer", number];

const BUILD: Record<Build, { a: number; torso: number; legs: number; tw: number }> = {
  adult: { a: 118, torso: 1.1, legs: 1.4, tw: 0.8 },
  stout: { a: 118, torso: 1.15, legs: 1.32, tw: 0.92 },
  kid: { a: 112, torso: 0.85, legs: 1.0, tw: 0.72 },
};

/** custom arm: elbow e and hand h in head-heights from the shoulder (x outward), optional held prop */
export type Hold = "knife" | "phone" | "ladle" | "bowl" | "towel" | "glass" | "fork" | "mug" | "spoon" | "piping" | "cupcake" | "box" | "check" | "book" | "suitcase" | "sword"
  | "scissors" | "razor" | "papers" | "pen" | "candle" | "pad" | "stone" | "loaf" | "carrot" | "torch" | "clap";
export type ArmSpec = { e: P2; h: P2; front?: boolean; hold?: Hold; ang?: number };
export const drawHold = (p: Pen, kind: Hold, hx: number, hy: number, u: number, ang = 0) => {
  const Rh = (pts: P2[]) => rotPts(pts, rad(ang), hx, hy);
  if (kind === "knife") {
    p.poly(Rh([[hx - 5 * u, hy + 16 * u], [hx + 5 * u, hy + 16 * u], [hx + 5 * u, hy - 10 * u], [hx - 5 * u, hy - 10 * u]]), "#6b3f24", 2.2 * u);
    p.poly(Rh([[hx - 5.5 * u, hy - 10 * u], [hx + 6 * u, hy - 10 * u], [hx + 4 * u, hy - 62 * u], [hx - 4 * u, hy - 76 * u]]), "#dfe4ea", 2.4 * u);
  } else if (kind === "fork") {
    p.band(Rh([[hx, hy + 10 * u], [hx, hy - 40 * u]]), "#cfd5dc", 3 * u, 1.2 * u, "round");
  } else if (kind === "phone") {
    p.poly(Rh(rrect(hx - 12 * u, hy - 30 * u, hx + 12 * u, hy + 8 * u, 4 * u)), "#2b2d38", 2.4 * u);
    p.poly(Rh(rrect(hx - 9 * u, hy - 26 * u, hx + 9 * u, hy + 3 * u, 2 * u)), "#8fc3f0", 0);
  } else if (kind === "ladle") {
    p.band(Rh([[hx, hy - 10 * u], [hx + 4 * u, hy + 46 * u]]), "#b9c0c8", 4 * u, 1.4 * u, "round");
    p.ell(...(Rh([[hx + 4 * u, hy + 52 * u]])[0]), 13 * u, 10 * u, "#b9c0c8", 2.4 * u, 0, 180, ang);
  } else if (kind === "bowl") {
    p.ell(hx, hy - 12 * u, 30 * u, 7 * u, "#c98b3a", 2.4 * u);
    p.ell(hx - 4 * u, hy - 14 * u, 16 * u, 4.5 * u, "#efc27a", 0); // cheese toast on the onion soup
    p.poly([...ellPts(hx, hy - 12 * u, 30 * u, 24 * u, 0, 180, 0, 24)], "#f2ead8", 2.6 * u);
    p.band([[hx - 22 * u, hy - 1 * u], [hx + 22 * u, hy - 1 * u]], "#3f6fb5", 3 * u, 0);
  } else if (kind === "towel") {
    p.poly(Rh(rrect(hx - 14 * u, hy - 4 * u, hx + 14 * u, hy + 44 * u, 4 * u)), "#e9eef5", 2.2 * u);
    for (const y of [12, 30]) p.band(Rh([[hx - 13 * u, hy + y * u], [hx + 13 * u, hy + y * u]]), "#d0473f", 3 * u, 0);
  } else if (kind === "glass") {
    p.poly(Rh([[hx - 10 * u, hy - 26 * u], [hx + 10 * u, hy - 26 * u], [hx + 8 * u, hy + 6 * u], [hx - 8 * u, hy + 6 * u]]), "#d8eef5", 2.2 * u);
    p.poly(Rh([[hx - 9 * u, hy - 12 * u], [hx + 9 * u, hy - 12 * u], [hx + 8 * u, hy + 5 * u], [hx - 8 * u, hy + 5 * u]]), "#f39a4a", 0);
  }
  else if (kind === "mug") {
    p.poly(Rh(rrect(hx - 13 * u, hy - 30 * u, hx + 13 * u, hy + 4 * u, 4 * u)), "#e8604c", 2.4 * u);
    p.arc(hx + 15 * u, hy - 14 * u, 7 * u, 8 * u, -80, 80, 3.2 * u);
    p.band(Rh([[hx - 6 * u, hy - 36 * u], [hx - 2 * u, hy - 52 * u]]), "rgba(255,255,255,0.7)", 3 * u, 0, "round");
  } else if (kind === "spoon") {
    p.band(Rh([[hx, hy + 8 * u], [hx, hy - 44 * u]]), "#a8743f", 4.5 * u, 1.4 * u, "round");
    p.ell(...(Rh([[hx, hy - 54 * u]])[0]), 9 * u, 12 * u, "#a8743f", 2.4 * u, 0, 360, ang);
  } else if (kind === "piping") {
    p.poly(Rh([[hx - 16 * u, hy - 26 * u], [hx + 16 * u, hy - 26 * u], [hx + 3 * u, hy + 26 * u], [hx - 3 * u, hy + 26 * u]]), "#f3f1ee", 2.4 * u);
    p.poly(Rh([[hx - 3 * u, hy + 26 * u], [hx + 3 * u, hy + 26 * u], [hx, hy + 36 * u]]), "#b9c0c8", 1.8 * u);
    p.band(Rh([[hx - 15 * u, hy - 20 * u], [hx + 15 * u, hy - 20 * u]]), "#ff8fb1", 5 * u, 0);
  } else if (kind === "cupcake") {
    p.poly(Rh([[hx - 11 * u, hy - 8 * u], [hx + 11 * u, hy - 8 * u], [hx + 8 * u, hy + 6 * u], [hx - 8 * u, hy + 6 * u]]), "#4fb3d9", 2.2 * u);
    p.ell(hx, hy - 14 * u, 13 * u, 10 * u, "#ff8fb1", 2.4 * u); p.ell(hx + 2 * u, hy - 25 * u, 3.5 * u, 3.5 * u, "#d8343f", 1.6 * u);
  } else if (kind === "stone") { // WWII pack: a heavy field stone carried in both hands
    p.poly(Rh(rrect(hx - 30 * u, hy - 40 * u, hx + 30 * u, hy + 4 * u, 16 * u)), "#9a9488", 2.6 * u); p.stroke(Rh([[hx - 12 * u, hy - 28 * u], [hx + 6 * u, hy - 20 * u]]), 1.6 * u, "#6a645a");
  } else if (kind === "carrot") { // h06 carrots pack: a big bright carrot held point-up, leafy top at the hand
    const c = Rh([[hx - 9 * u, hy - 2 * u], [hx + 9 * u, hy - 2 * u], [hx + 2 * u, hy - 62 * u], [hx - 1 * u, hy - 64 * u]]);
    p.poly(c, "#ff8a1e", 2.4 * u); for (const k of [0.25, 0.45, 0.65]) p.stroke(Rh([[hx - 7 * u * (1 - k), hy - 2 * u - 60 * u * k], [hx - 1 * u, hy - 4 * u - 60 * u * k]]), 1.4 * u, "#c85a0a");
    for (const d of [-9, 0, 9]) p.poly(Rh([[hx - 3 * u, hy + 2 * u], [hx + 3 * u, hy + 2 * u], [hx + d * u + 2 * u, hy + 20 * u], [hx + d * u - 2 * u, hy + 20 * u]]), "#3fae3a", 1.6 * u);
  } else if (kind === "torch") { // h06: a small electric hand torch with a warm lens
    p.poly(Rh(rrect(hx - 7 * u, hy - 30 * u, hx + 7 * u, hy + 6 * u, 3 * u)), "#c8342c", 2.2 * u);
    p.ell(hx, hy - 32 * u, 10 * u, 5 * u, "#fff3b0", 2 * u);
  } else if (kind === "loaf") { // WWII pack: a round loaf of bread
    p.ell(hx, hy - 12 * u, 26 * u, 15 * u, "#b8783e", 2.4 * u); p.stroke([[hx - 12 * u, hy - 18 * u], [hx + 10 * u, hy - 20 * u]], 1.6 * u, "#e6c08a");
  } else if (kind === "box") { // white bakery box with the mustard logo band
    p.poly(Rh(rrect(hx - 44 * u, hy - 54 * u, hx + 44 * u, hy + 6 * u, 3 * u)), "#fbf7f0", 2.6 * u);
    p.band(Rh([[hx - 43 * u, hy - 26 * u], [hx + 43 * u, hy - 26 * u]]), "#d9a12e", 9 * u, 0);
  } else if (kind === "check") { // a giant novelty cheque
    p.poly(Rh(rrect(hx - 70 * u, hy - 40 * u, hx + 70 * u, hy + 8 * u, 3 * u)), "#e9f6e6", 2.6 * u);
    p.band(Rh([[hx - 60 * u, hy - 26 * u], [hx + 10 * u, hy - 26 * u]]), "#7bc96f", 4 * u, 0);
    p.band(Rh([[hx + 22 * u, hy - 8 * u], [hx + 62 * u, hy - 8 * u]]), "#2f6f3a", 5 * u, 0);
    p.band(Rh([[hx - 60 * u, hy - 10 * u], [hx - 10 * u, hy - 10 * u]]), "#9ab89a", 2.5 * u, 0);
  } else if (kind === "book") {
    p.poly(Rh(rrect(hx - 22 * u, hy - 34 * u, hx + 22 * u, hy + 4 * u, 2 * u)), "#3f7fa6", 2.4 * u);
    p.band(Rh([[hx, hy - 33 * u], [hx, hy + 3 * u]]), "#f6efe0", 2.5 * u, 0);
  } else if (kind === "sword") { // short Greek blade, point up
    p.poly(Rh([[hx - 14 * u, hy - 8 * u], [hx + 14 * u, hy - 8 * u], [hx + 14 * u, hy - 3 * u], [hx - 14 * u, hy - 3 * u]]), "#b8862e", 2 * u);
    p.poly(Rh([[hx - 3.5 * u, hy + 12 * u], [hx + 3.5 * u, hy + 12 * u], [hx + 3.5 * u, hy - 8 * u], [hx - 3.5 * u, hy - 8 * u]]), "#6b3f24", 2 * u);
    p.poly(Rh([[hx - 6 * u, hy - 8 * u], [hx + 6 * u, hy - 8 * u], [hx + 7 * u, hy - 70 * u], [hx, hy - 84 * u], [hx - 7 * u, hy - 70 * u]]), "#e3e8ee", 2.2 * u);
    p.stroke(Rh([[hx, hy - 12 * u], [hx, hy - 74 * u]]), 1.4 * u, "#aab3bd");
  } else if (kind === "scissors") { // WWI pack: open barber scissors, blades up
    for (const s of [-1, 1]) {
      p.poly(Rh([[hx + s * 1.5 * u, hy - 4 * u], [hx + s * 2 * u + s * 9 * u, hy - 58 * u], [hx + s * 0.5 * u, hy - 8 * u]]), "#dfe4ea", 2 * u);
      p.ell(...(Rh([[hx - s * 7 * u, hy + 10 * u]])[0]), 7 * u, 6 * u, null, 3 * u);
    }
  } else if (kind === "razor") { // straight razor: dark handle + bright blade
    p.poly(Rh(rrect(hx - 4 * u, hy - 4 * u, hx + 4 * u, hy + 30 * u, 3 * u)), "#3a2a24", 2 * u);
    p.poly(Rh([[hx - 5 * u, hy - 4 * u], [hx + 6 * u, hy - 4 * u], [hx + 8 * u, hy - 40 * u], [hx - 5 * u, hy - 38 * u]]), "#e9eef3", 2 * u);
  } else if (kind === "papers") { // folded papers / pay book
    p.poly(Rh(rrect(hx - 26 * u, hy - 40 * u, hx + 26 * u, hy + 6 * u, 2 * u)), "#efe6cc", 2.4 * u);
    for (let i = 0; i < 4; i++) p.band(Rh([[hx - 18 * u, hy - 30 * u + i * 8 * u], [hx + (i % 2 ? 8 : 16) * u, hy - 30 * u + i * 8 * u]]), "#8a7a62", 2 * u, 0);
  } else if (kind === "pen") { // dip pen
    p.band(Rh([[hx, hy + 8 * u], [hx + 4 * u, hy - 46 * u]]), "#2a2430", 4 * u, 1.2 * u, "round");
    p.poly(Rh([[hx - 2 * u, hy + 8 * u], [hx + 2 * u, hy + 8 * u], [hx, hy + 18 * u]]), "#c9a24a", 1.4 * u);
  } else if (kind === "candle") {
    p.poly(Rh(rrect(hx - 6 * u, hy - 30 * u, hx + 6 * u, hy + 4 * u, 2 * u)), "#f4ecd6", 2 * u);
    p.ell(hx, hy - 38 * u, 4 * u, 8 * u, "#ffd75a", 1.4 * u);
  } else if (kind === "pad") { // shoulder pad / folded cloth
    p.poly(Rh(rrect(hx - 22 * u, hy - 14 * u, hx + 22 * u, hy + 6 * u, 8 * u)), "#c9b48a", 2.2 * u);
  } else if (kind === "clap") { // brand pack (2026-12-24, AnimCode pfp): small clapperboard gripped at its bottom edge, white slate with a bold "</>"
    const L = hx - 42 * u, Rr = hx + 42 * u, yb = hy + 2 * u, ys = hy - 40 * u, yt = hy - 51 * u, ow2 = 3.6 * u, dark = "#23263a", wh = "#fbf7f0";
    p.poly(Rh(rrect(L, ys, Rr, yb, 3 * u)), wh, ow2); // slate body
    const bar = Rh([[L, yt], [Rr, yt], [Rr, ys], [L, ys]]); // fixed striped bar on top of the slate
    p.poly(bar, dark, 0); p.clip(bar, () => { for (let i = -1; i < 8; i++) p.band(Rh([[L + (i * 14 + 8) * u, yt - 2 * u], [L + (i * 14) * u, ys + 2 * u]]), wh, 6 * u, 0); });
    p.poly(bar, null, ow2);
    const Rc = (pts: P2[]) => rotPts(rotPts(pts, rad(-10), L, yt), rad(ang), hx, hy); // clapper stick, hinged open on the left
    const stick: P2[] = [[L, yt - 11 * u], [Rr, yt - 11 * u], [Rr, yt - 1 * u], [L, yt - 1 * u]];
    p.poly(Rc(stick), dark, 0); p.clip(Rc(stick), () => { for (let i = -1; i < 8; i++) p.band(Rc([[L + (i * 14) * u, yt - 13 * u], [L + (i * 14 + 8) * u, yt + 1 * u]]), wh, 6 * u, 0); });
    p.poly(Rc(stick), null, ow2);
    p.ell(...(Rh([[L + 4 * u, yt - 1 * u]])[0]), 3.2 * u, 3.2 * u, "#c9ccd2", 1.6 * u); // hinge pin
    const gc = "#14213D", gw = 7.5 * u, gy = hy - 19 * u, gh = 14 * u; // "</>" glyph, round caps
    p.stroke(Rh([[hx - 15 * u, gy - gh], [hx - 31 * u, gy], [hx - 15 * u, gy + gh]]), gw, gc);
    p.stroke(Rh([[hx + 6 * u, gy - gh - 1 * u], [hx - 6 * u, gy + gh + 1 * u]]), gw, gc);
    p.stroke(Rh([[hx + 15 * u, gy - gh], [hx + 31 * u, gy], [hx + 15 * u, gy + gh]]), gw, gc);
  } else if (kind === "suitcase") {
    p.poly(Rh(rrect(hx - 34 * u, hy + 4 * u, hx + 34 * u, hy + 86 * u, 6 * u)), "#8a5a3a", 2.6 * u);
    p.poly(Rh(rrect(hx - 10 * u, hy - 6 * u, hx + 10 * u, hy + 6 * u, 3 * u)), null, 2.6 * u);
  }
  p.dot(hx, hy, 5.5 * u);
};

export type FrontOpts = {
  talk?: number; armL?: ArmSpec; armR?: ArmSpec; cross?: boolean;
  phase?: number; expr?: Expr; mode?: "march" | "stroll" | "stand" | "sit" | "fall"; look?: number; blink?: boolean | number; lift?: number;
  prop?: Prop; tilt?: number; headTilt?: number; wave?: number;
  /** canvas angle the key light comes FROM (painted crescent + thick outline side) */
  light?: number; facing?: -1 | 0 | 1; seed?: number;
};

const footStroke = (p: Pen, a: P2, b: P2, w: number, col: string) => {
  if (col !== INK) p.stroke([a, b], w + 3, INK);
  p.stroke([a, b], w, col);
};

export const bodyFront = (p: Pen, o: Outfit, opts: FrontOpts) => {
  const { phase = 0, expr = "neutral", mode = "march", look = 0, blink = false, lift = 60, prop = null, tilt = 0, headTilt = 0, wave,
    light = DEF_LIGHT, facing = 0, seed = 1 } = opts;
  const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
  const H = headBlob(seed, Bd.a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const tall = (1 + Bd.torso + Bd.legs) * HH, sole = 975;
  // body bob 5 % (march) / 3 % (stroll) of the height, lowest at contact (phase 0 and 0.5)
  const bob = mode === "march" ? 0.025 * tall * Math.cos(2 * two * phase) : mode === "stroll" ? 0.015 * tall * Math.cos(2 * two * phase) : 0;
  const torsoBot = mode === "sit" ? sole - 0.2 * HH : sole - Bd.legs * HH + bob;
  const chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hipY = torsoBot - 0.12 * HH;
  const thick = thickAngle(light), ow = 5 * u;
  const legCol = mix(o.pants, INK, 0.55), armCol = mix(o.jacket, INK, 0.5), footCol = o.boots;
  const legW = 5.8 * u, footW = 7.5 * u;
  // ---- legs + feet (not rotated) ----
  p.rot = null;
  if (mode === "sit") {
    for (const side of [-1, 1]) {
      const h: P2 = [300 + side * 15 * u, hipY], k: P2 = [300 + side * 36 * u, hipY + 0.2 * HH], f: P2 = [300 + side * 44 * u, sole - 8 * u];
      p.stroke(curve(h, k, f), legW, legCol);
      footStroke(p, [f[0] - side * 2 * u, f[1]], [f[0] + side * 12 * u, f[1] - 5 * u], footW, footCol);
    }
  } else if (mode === "fall") {
    const legs: [P2, P2, P2][] = [
      [[300 - 15 * u, hipY], [300 - 46 * u, hipY + 0.5 * HH], [300 - 70 * u, hipY + 0.72 * HH]],
      [[300 + 15 * u, hipY], [300 + 50 * u, hipY + 0.45 * HH], [300 + 76 * u, hipY + 0.22 * HH]],
    ];
    legs.forEach(([h, k, f], i) => {
      p.stroke(curve(h, k, f), legW, legCol);
      footStroke(p, f, [f[0] + (i ? 14 : -14) * u, f[1] + (i ? -6 : 4) * u], footW, footCol);
    });
  } else if (o.dress) {
    for (const side of [-1, 1]) {
      const fx = 300 + side * 12 * u, fy = sole - 4 * u;
      p.stroke([[fx, sole - 0.4 * HH], [fx + side * u, fy]], legW, legCol);
      footStroke(p, [fx - side * 3 * u, fy], [fx + side * 12 * u, fy + u], footW, footCol);
    }
  } else {
    const L = mode === "march" ? lift * 1.25 : mode === "stroll" ? lift * 0.55 : 0;
    for (const [side, ph] of [[-1, 0], [1, 0.5]] as const) {
      const up = Math.max(0, Math.sin(two * (phase + ph))) * L;
      const hx = 300 + side * 15 * u, fx = 300 + side * 22 * u, fy = sole - 4 * u - up;
      const k: P2 = [(hx + fx) / 2 + side * (1.5 * u + up * 0.16), (hipY + fy) / 2 - up * 0.08];
      p.stroke(curve([hx, hipY], k, [fx, fy]), legW, legCol);
      if (o.puttees) { // WWI puttee wraps from below the knee to the ankle, with diagonal wrap lines
        const a0 = lerp2(k, [fx, fy], 0.12), a1: P2 = [fx, fy - 4 * u];
        p.line([a0, a1], o.puttees, legW + 2.2 * u);
        for (let w = 1; w < 4; w++) { const m = lerp2(a0, a1, w / 4); p.stroke([[m[0] - 3.4 * u, m[1] + 1.5 * u], [m[0] + 3.4 * u, m[1] - 1.5 * u]], 1.2 * u, shade(o.puttees, 0.6)); }
      }
      footStroke(p, [fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u], footW, footCol);
    }
  }
  // ---- upper body: rotates about the hips (tilt + a small weight-shift sway on every step) ----
  const sway = mode === "march" ? 1.6 * Math.sin(two * phase) : mode === "stroll" ? 1.0 * Math.sin(two * phase) : 0;
  const A = tilt + sway;
  p.rot = A ? [rad(A), 300, hipY] : null;
  const dress = !!o.dress && mode !== "sit" && mode !== "fall";
  const T: Blob = { a: ((Bd.tw / 2) * W) / 1.06, b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.6, egg: o.build === "stout" ? 0.17 : 0.12,
    asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = 300 + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const sh = (side: number): P2 => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
  const hang = (side: number, fwd: number): [P2, P2, P2] => {
    const S = sh(side), ex = tcx + side * (1.12 * T.a + 4 * u);
    const hx = ex + side * 3 * u - side * 6 * u * Math.max(0, fwd) + side * 4 * u * Math.max(0, -fwd);
    return [S, [ex, S[1] + 0.48 * HH], [hx, chin + 1.04 * HH - Math.abs(fwd) * 9 * u]];
  };
  const sw = mode === "march" || mode === "stroll" ? Math.sin(two * phase) : 0;
  // rifle at the order: butt by the right hip, held by the hanging right hand, muzzle past the crown
  const R0: P2 = [300 + 47 * u, torsoBot + 0.12 * HH], R1: P2 = [300 + 64 * u, crown - 0.32 * HH];
  const rifle = !!o.rifle && (mode === "march" || mode === "stand" || mode === "stroll");
  type Arm = { pts: [P2, P2, P2]; front: boolean; hold?: Hold; ang?: number };
  const arms: Arm[] = [];
  if (mode === "sit") for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.1 * T.a + 6 * u), sh(side)[1] + 0.4 * HH], [tcx + side * (1.2 * T.a + 10 * u), torsoBot + 0.04 * HH]], front: false });
  else if (mode === "fall") for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.15 * T.a + 12 * u), sh(side)[1] - 0.25 * HH], [tcx + side * (1.3 * T.a + 24 * u), sh(side)[1] - 0.68 * HH]], front: false });
  else {
    arms.push({ pts: prop === "shako" ? hang(-1, 0) : hang(-1, -sw), front: false });
    if (rifle) {
      const G = lerp2(R0, R1, 0.1);
      arms.push({ pts: [sh(1), [tcx + 1.12 * T.a + 5 * u, sh(1)[1] + 0.45 * HH], G], front: false });
    } else if (wave !== undefined) {
      const S = sh(1);
      arms.push({ pts: [S, [tcx + 1.1 * T.a + 10 * u + 3 * u * wave, S[1] - 0.22 * HH], [tcx + 1.18 * T.a + 16 * u + 12 * u * wave, S[1] - 0.6 * HH]], front: false });
    } else if (prop === "icecream") {
      const S = sh(1);
      arms.push({ pts: [S, [tcx + 1.05 * T.a + 4 * u, S[1] + 0.45 * HH], [tcx + 0.5 * T.a, S[1] + 0.4 * HH]], front: true });
    } else if (Array.isArray(prop)) {
      const S = sh(1), k = clamp(prop[1], 0, 1);
      const E = lerp2([tcx + 1.1 * T.a + 10 * u, S[1] - 0.15 * HH], [tcx + 1.2 * T.a + 10 * u, S[1] + 0.3 * HH], k);
      const Hd = lerp2([tcx + 1.15 * T.a + 14 * u, S[1] - 0.55 * HH], [tcx + 1.45 * T.a + 22 * u, S[1] + 0.35 * HH], k);
      arms.push({ pts: [S, E, Hd], front: true });
    } else arms.push({ pts: hang(1, sw), front: false });
  }
  const custom = (side: number, A: ArmSpec): Arm => {
    const S = sh(side);
    return { pts: [S, [S[0] + side * A.e[0] * HH, S[1] + A.e[1] * HH], [S[0] + side * A.h[0] * HH, S[1] + A.h[1] * HH]], front: !!A.front, hold: A.hold, ang: A.ang };
  };
  if (opts.armL) arms[0] = custom(-1, opts.armL);
  if (opts.armR) arms[1] = custom(1, opts.armR);
  if (opts.cross) arms.length = 0;
  const drawArm = (a: Arm) => {
    p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol); p.dot(a.pts[2][0], a.pts[2][1], 5.5 * u);
    if (o.armband && a === arms[0]) { const m = lerp2(a.pts[0], a.pts[1], 0.6); p.ell(m[0], m[1], 7 * u, 6.5 * u, "#f4f1ea", 1.6 * u); p.stroke([[m[0] - 4 * u, m[1]], [m[0] + 4 * u, m[1]]], 2.2 * u, "#d0262c"); p.stroke([[m[0], m[1] - 4 * u], [m[0], m[1] + 4 * u]], 2.2 * u, "#d0262c"); }
    if (a.hold) drawHold(p, a.hold, a.pts[2][0], a.pts[2][1], u, a.ang ?? 0);
  };
  // behind the body: rifle, sword, arms
  if (rifle) {
    p.band([R0, R1], "#7a4b2a", 5 * u, 1.5 * u, "round");
    p.band([lerp2(R0, R1, 0.6), R1], "#8d949c", 2.4 * u, 1.2 * u, "round");
  }
  if (o.sword && mode !== "sit") {
    const s0: P2 = [tcx - 0.75 * T.a, torsoBot - 0.2 * HH];
    p.band([s0, [s0[0] - Math.sin(rad(25)) * 0.8 * HH, s0[1] + Math.cos(rad(25)) * 0.8 * HH]], "#c9ccd2", 3 * u, 1.2 * u, "round");
  }
  const hist = mode !== "sit" && mode !== "fall";
  if (o.cape && hist) { // cloak hanging from the shoulders behind everything
    const s0 = sh(-1), s1 = sh(1), fl = 0.06 * HH * Math.sin(two * phase + seed);
    for (const sg of [-1, 1]) { // two panels flaring out behind the torso, clear of the legs
      const S0 = sg < 0 ? s0 : s1;
      const cp: P2[] = [[S0[0] - sg * 10 * u, S0[1] - 6 * u], [S0[0] + sg * 6 * u, S0[1] - 2 * u], [tcx + sg * (1.42 * T.a) + sg * fl, sole - 0.2 * HH], [tcx + sg * 1.02 * T.a, sole - 0.16 * HH], [tcx + sg * 0.6 * T.a, torsoBot]];
      p.gradFill(cp, o.cape, mul(o.cape, SH_CLOTH), light); p.poly(cp, null, ow * 0.8);
    }
  }
  for (const a of arms) if (!a.front) drawArm(a);
  if (o.spear && hist) { // spear upright in the right hand, butt-spike near the ground, leaf blade above the crest
    const [hx] = arms[1].pts[2], top = crown - 0.95 * HH, bot = sole - 0.08 * HH;
    p.band([[hx, bot], [hx, top + 0.12 * HH]], "#8a5a34", 3.6 * u, 1.3 * u, "round");
    p.poly([[hx - 5 * u, top + 0.14 * HH], [hx + 5 * u, top + 0.14 * HH], [hx + 6 * u, top + 0.06 * HH], [hx, top - 0.06 * HH], [hx - 6 * u, top + 0.06 * HH]], "#e3e8ee", 2 * u);
    p.dot(hx, arms[1].pts[2][1], 5.5 * u);
  }
  // torso / dress: shaded fill -> clothing clipped to it -> thick-thin ink ring
  if (dress) {
    const D: Blob = { a: 0.5 * W * 0.98, b: 0.5 * ((sole - 0.35 * HH) - (chin - 0.2 * HH)), nTop: 2.0, nBot: 3.0, egg: 0.35, asym: 0.03 * facing, rot: 0, noise: 0.006, seed: seed + 9 };
    const dp = blobPts(300, sole - 0.35 * HH - D.b, D);
    p.gradFill(dp, o.dress!, mul(o.dress!, SH_CLOTH), light);
    p.inkRing(dp, ow, thick);
    const Sw: Blob = { a: 0.37 * W, b: 0.3 * HH, nTop: 2.2, nBot: 2.4, egg: 0.1, asym: 0, rot: 0, noise: 0.006, seed: seed + 8 };
    const sp = blobPts(300, chin + 0.12 * HH, Sw);
    p.gradFill(sp, o.jacket, mul(o.jacket, SH_CLOTH), light);
    p.inkRing(sp, ow * 0.9, thick);
  } else {
    p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
    p.clip(tp, () => {
      if (o.stripes || o.patch) campStripes(p, o, tcx, T.a, chin, torsoBot, u, facing);
      if (o.belt) {
        for (const s of [-1, 1]) p.band([[tcx - s * 0.75 * T.a, chin - 0.05 * HH], [tcx + s * 0.8 * T.a, torsoBot - 0.1 * HH]], o.belt!, 5.5 * u, 1.8 * u);
        const xc = tcx + 0.025 * T.a, yc = chin - 0.05 * HH + (torsoBot - 0.1 * HH - (chin - 0.05 * HH)) * (0.75 / 1.55);
        p.poly([[xc - 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc + 3.5 * u], [xc - 3.5 * u, yc + 3.5 * u]], "#d9dde0", 1.5 * u);
      }
      if (o.armor) { // muscle cuirass: pec arcs, ab line, belt band, shoulder flaps
        const ac = shade(o.jacket, 0.62);
        for (const sg of [-1, 1]) p.arc(tcx + sg * 0.36 * T.a, chin + 0.3 * HH, 0.34 * T.a, 0.12 * HH, sg < 0 ? 20 : 30, sg < 0 ? 150 : 160, 2.4 * u, ac);
        p.stroke([[tcx, chin + 0.26 * HH], [tcx, torsoBot - 0.24 * HH]], 2 * u, ac);
        p.dot(tcx, chin + 0.58 * HH, 3 * u, ac);
        p.band([[tcx - 1.3 * T.a, torsoBot - 0.16 * HH], [tcx + 1.3 * T.a, torsoBot - 0.16 * HH]], shade(o.jacket, 0.72), 0.07 * HH, 1.2 * u);
        for (const sg of [-1, 1]) p.ell(tcx + sg * 0.72 * T.a, chin + 0.06 * HH, 0.3 * T.a, 0.09 * HH, shade(o.jacket, 0.9), 1.6 * u, 0, 360, sg * 18);
      }
      if (o.sash) p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u);
      if (o.tabs) for (const s of [-1, 1]) p.poly(rrect(tcx + s * 0.34 * T.a - 5 * u, chin - 0.02 * HH, tcx + s * 0.34 * T.a + 5 * u, chin + 0.1 * HH, 1.5 * u), o.tabs, 1.4 * u);
      if (o.style) {
        const vy = chin + (o.style === "blazer" ? 0.5 : 0.56) * HH, vx = tcx + 2 * u * facing;
        p.poly([[tcx - 0.36 * T.a, chin - 0.12 * HH], [tcx + 0.36 * T.a, chin - 0.12 * HH], [vx, vy]], o.inner ?? "#f4efe4", 2.2 * u);
        if (o.style === "blazer") {
          for (const s of [-1, 1]) {
            p.poly([[tcx + s * 2 * u, chin + 0.02 * HH], [tcx + s * 0.34 * T.a, chin - 0.06 * HH], [tcx + s * 0.22 * T.a, chin + 0.16 * HH]], mix(o.inner ?? "#ffffff", "#ffffff", 0.25), 2 * u);
            p.stroke([[tcx + s * 0.42 * T.a, chin - 0.04 * HH], [vx + s * 3 * u, vy + 2 * u]], 3 * u, shade(o.jacket, 0.62));
          }
          p.dot(vx, vy + 0.18 * HH, 4 * u, INK); p.dot(vx, vy + 0.18 * HH, 3 * u, shade(o.jacket, 0.75));
        } else for (let i = 0; i < 3; i++) { const y = vy + (0.13 + i * 0.17) * HH; p.dot(vx, y, 3.6 * u, INK); p.dot(vx, y, 2.6 * u, o.buttons ?? "#f4e6c0"); }
      }
      if (!o.style && !o.armor) for (let i = 0; i < 4; i++) {
        const y = chin + 0.12 * HH + i * 0.2 * HH;
        if (o.sash && Math.abs(y - (torsoBot - 0.32 * HH)) < 0.08 * HH) continue;
        p.dot(tcx + 2 * u * facing, y, 2.2 * u + 0.8 * u, INK); p.dot(tcx + 2 * u * facing, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7));
      }
    });
    if (o.sash) { const s = facing || 1; p.poly([[tcx + s * 0.55 * T.a, torsoBot - 0.3 * HH], [tcx + s * 0.75 * T.a, torsoBot + 0.05 * HH], [tcx + s * 0.45 * T.a, torsoBot + 0.02 * HH]], o.sash, 1.6 * u); }
    p.inkRing(tp, ow, thick);
    if (o.armor && hist) { // leather strips (pteruges) hanging over the tunic below the cuirass
      for (let i = -3; i <= 3; i++) {
        const x = tcx + i * 0.27 * T.a, y = torsoBot - 0.06 * HH;
        p.poly([[x - 0.12 * T.a, y], [x + 0.12 * T.a, y], [x + 0.11 * T.a, y + 0.34 * HH], [x - 0.11 * T.a, y + 0.34 * HH]], i % 2 ? "#8a5a34" : "#a06a3c", 1.6 * u);
      }
    }
  }
  if (opts.cross) { // folded arms: two sleeve bands across the chest, hands tucked at the elbows
    const y0 = chin + 0.42 * HH;
    for (const s of [-1, 1]) p.stroke(curve(sh(s), [tcx + s * (1.08 * T.a + 2 * u), y0 + 0.02 * HH], [tcx + s * 0.8 * T.a, y0 + 0.14 * HH]), 5.2 * u, armCol);
    p.band([[tcx - 0.85 * T.a, y0 + 0.13 * HH], [tcx + 0.85 * T.a, y0 + 0.05 * HH]], mix(o.jacket, INK, 0.35), 0.11 * HH, 1.6 * u, "round");
    p.dot(tcx - 0.55 * T.a, y0 + 0.02 * HH, 5.5 * u); p.dot(tcx + 0.62 * T.a, y0 + 0.17 * HH, 5.5 * u);
  }
  // in front of the body: hands holding props
  for (const a of arms) if (a.front) {
    drawArm(a);
    const [hx, hy] = a.pts[2];
    if (prop === "icecream") {
      p.poly([[hx - 8 * u, hy - 12 * u], [hx + 8 * u, hy - 12 * u], [hx, hy + 7 * u]], "#e0a35a", 1.8 * u);
      p.ell(hx, hy - 19 * u, 11 * u, 10 * u, "#f7c6d9", 2.2 * u);
      p.dot(hx, hy, 5.5 * u);
    } else if (Array.isArray(prop)) {
      const ang = rad(-70 + 105 * clamp(prop[1], 0, 1));
      const Rh = (pts: P2[]) => rotPts(pts, ang, hx, hy);
      p.band(Rh([[hx, hy + 12 * u], [hx, hy - 44 * u]]), "#8a5a34", 5 * u, 1.5 * u, "round");
      p.poly(Rh([[hx - 12 * u, hy - 58 * u], [hx + 20 * u, hy - 58 * u], [hx + 20 * u, hy - 42 * u], [hx - 12 * u, hy - 42 * u]]), "#7d848c", 2.2 * u);
      p.dot(hx, hy, 5.5 * u);
    }
  }
  if (o.shield && hist) { // shield on the left forearm, in front of the body
    const [hx, hy] = arms[0].pts[2], sc = o.shieldCol ?? "#b8322e", em = o.emblem ?? "#f0d27a";
    const cxs = hx + 4 * u, cys = hy - 0.18 * HH;
    if (o.shield === "round") {
      const R0 = 0.62 * W, rp = ellPts(cxs, cys, R0, R0 * 0.98, 0, 360, 0, 56);
      p.shadedFill(rp, "#c98f3a", "#8a5a24", light, R0, 0.35); p.poly(rp, null, ow);
      const ip = ellPts(cxs, cys, R0 * 0.84, R0 * 0.82, 0, 360, 0, 56);
      p.shadedFill(ip, sc, mul(sc, SH_CLOTH), light, R0 * 0.8, 0.4); p.poly(ip, null, 2.2 * u);
      const st: P2[] = []; for (let i = 0; i < 16; i++) { const r = i % 2 ? 0.14 * R0 : 0.46 * R0, a = (i * Math.PI) / 8 - Math.PI / 2; st.push([cxs + r * Math.cos(a), cys + r * Math.sin(a)]); }
      p.poly(st, em, 2 * u);
    } else {
      const w = 0.56 * W, h = 1.25 * HH, sp = rrect(cxs - w, cys - h * 0.55, cxs + w, cys + h * 0.45, 0.2 * w);
      p.shadedFill(sp, sc, mul(sc, SH_CLOTH), light, w * 1.4, 0.35); p.poly(sp, null, ow);
      p.poly(rrect(cxs - w * 0.86, cys - h * 0.49, cxs + w * 0.86, cys + h * 0.39, 0.16 * w), null, 2 * u);
      p.ell(cxs, cys - 0.05 * h, 0.24 * w, 0.24 * w, "#d9b25a", 2.2 * u);
      for (const sg of [-1, 1]) p.stroke([[cxs + sg * 0.2 * w, cys - 0.05 * h], [cxs + sg * 0.62 * w, cys - 0.3 * h], [cxs + sg * 0.42 * w, cys - 0.18 * h], [cxs + sg * 0.7 * w, cys - 0.45 * h]], 3 * u, em);
    }
  }
  if (prop === "shako") { // carried by the left hand
    const [hx, hy] = arms[0].pts[2];
    p.poly([[hx - 14 * u, hy + 3 * u], [hx + 14 * u, hy + 3 * u], [hx + 16 * u, hy + 30 * u], [hx - 16 * u, hy + 30 * u]], "#3a3d47", 2.2 * u);
    p.ell(hx, hy + 31 * u, 3.5 * u, 3.5 * u, "#2b7a4b", 1.5 * u);
    p.dot(hx, hy, 5.5 * u);
  }
  // ---- head: rotates with the body, plus its own tilt about the chin ----
  const Ah = A + headTilt, [cpx, cpy] = rotAbout([300, chin], rad(A), [300, hipY]);
  p.rot = Ah ? [rad(Ah), 300, chin, cpx - 300, cpy - chin] : null;
  hatBehind(p, o, H, 300, hc, light, thick, ow, false, facing);
  const hp = blobPts(300, hc, H);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);
  hatOn(p, o, hp, H, 300, hc, light, seed, facing, false);
  const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
  if (o.beard) { const u2 = W / 100; p.clip(hp, () => p.ell(300 + 6 * u2 * facing, hc + 0.78 * H.b, 0.9 * H.a, 0.5 * H.b, o.beard!, 0)); p.inkRing(hp, ow, thick); }
  if (o.stubble) { // v3 short black stubble: ONE smooth translucent charcoal shape (no overlaps, so no darker/lighter patches): jaw line
    // from the sideburns down both cheeks to the chin, plus a rounded upper-lip band that joins it at the mouth corners; mouth on top
    const u2 = W / 100, n = parseInt(o.stubble.slice(1), 16), tc = `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},0.45)`, sx = 300 + 6 * u2 * facing;
    const K: P2[] = [[-47, 9], [-43, 18], [-35, 25], [-23, 28], [-16, 22.5], [-11, 15], [0, 13.5], [11, 15], [16, 22.5], [23, 28], [35, 25], [43, 18], [47, 9],
      [64, 8], [66, 70], [0, 76], [-66, 70], [-64, 8]];
    const sp: P2[] = [], m = K.length; // closed Catmull-Rom through K, in u around (sx, hc)
    for (let k = 0; k < m; k++) {
      const a0 = K[(k + m - 1) % m], a1 = K[k], a2 = K[(k + 1) % m], a3 = K[(k + 2) % m];
      for (let t = 0; t < 1; t += 1 / 12) {
        const t2 = t * t, t3 = t2 * t, q = (i: number) => 0.5 * (2 * a1[i] + (a2[i] - a0[i]) * t + (2 * a0[i] - 5 * a1[i] + 4 * a2[i] - a3[i]) * t2 + (3 * a1[i] - a0[i] - 3 * a2[i] + a3[i]) * t3);
        sp.push([sx + q(0) * u2, hc + q(1) * u2]);
      }
    }
    p.clip(hp, () => p.clip(sp, () => { // fine stubble grain: small deterministic charcoal dots on a jittered grid
      p.poly(sp, tc, 0);
      const dc = `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},0.3)`;
      for (let gy = 8; gy < 50; gy += 3.1) for (let gx = -50; gx < 50; gx += 3.1) {
        const k = Math.floor((gx + 60) * 37 + gy * 101), jx = (rnd(k, 1) - 0.5) * 2.4, jy = (rnd(k, 2) - 0.5) * 2.4;
        p.ell(sx + (gx + jx) * u2, hc + (gy + jy) * u2, 0.55 * u2, 0.55 * u2, dc, 0);
      }
    }));
    p.inkRing(hp, ow, thick);
  }
  faceFront(p, 300, hc, W, expr, facing, look, lid, brim, skin, o.moustache, o.build === "stout", opts.talk ?? 0, o.browUp ?? 20, o.browW ?? 1);
  if (o.glasses) { const u2 = W / 100, gx = 300 + 7 * u2 * facing; for (const s of [-1, 1]) p.ell(gx + s * 13 * u2, hc, 10.5 * u2, 9 * u2, null, 2.6 * u2); p.stroke([[gx - 2.5 * u2, hc - 2 * u2], [gx + 2.5 * u2, hc - 2 * u2]], 2.4 * u2); }
  p.rot = null;
};

export type SideOpts = {
  phase?: number; expr?: Expr; mode?: "march" | "stand" | "swing" | "push"; blink?: boolean | number; stomp?: number; pose?: number;
  /** step length as a multiple of 0.8 m (370 units): matches 1.6 m/s at 2 steps/s; scale by the view's foreshortening */
  stride?: number; light?: number; seed?: number; hold?: Hold;
  /** push mode: where the hands land at pose 1, in final canvas units (e.g. the swing kid's back) */
  hand?: [number, number];
};

/** two-bone leg, knee bending forward (+x) */
const ik = (hip: P2, ank: P2, l1: number, l2: number): P2 => {
  const dx = ank[0] - hip[0], dy = ank[1] - hip[1], d = clamp(Math.hypot(dx, dy), 1, l1 + l2 - 0.01);
  const A = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), k = Math.atan2(dy, dx) - A;
  return [hip[0] + l1 * Math.cos(k), hip[1] + l1 * Math.sin(k)];
};

/** hip height of the seated kid in `swing` mode (design units); swingKid seats the torso bottom on the plank */
const SWING_HIP = 733;

/** side view facing screen-right; march footfalls land at phase 0 (near foot) and 0.5 (far foot), like the front view.
 *  The stance foot is planted: it slides back at exactly the walking speed while the hip rises and falls over it. */
export const bodySide = (p: Pen, o: Outfit, opts: SideOpts) => {
  const { phase = 0, expr = "neutral", mode = "march", blink = false, stomp = 1, pose = 0, stride = 1, light = DEF_LIGHT, seed = 1 } = opts;
  const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
  const H: Blob = { ...headBlob(seed, Bd.a, 1), asym: 0.12, rot: rad(3 + 3 * (rnd(seed, 7) - 0.5)) };
  const W = 2 * H.a, HH = 2 * H.b, u = W / 100, sole = 975, ankY = sole - 4 * u;
  const thick = thickAngle(light), ow = 5 * u;
  const legLen = (Bd.legs + 0.12) * HH - 4 * u, l1 = legLen / 2, l2 = legLen / 2;
  const nearCol = mix(o.pants, INK, 0.55), farCol = mix(o.pants, INK, 0.75), footCol = o.boots;
  type LegS = { ank: P2; pitch: number; near: boolean };
  const legs: LegS[] = [];
  let hipY = ankY - legLen * 0.995, lean = 0, nearFwd = 0;
  if (mode === "march") {
    const S = 370 * stride, liftH = Math.max(22, 40 + 70 * (stomp - 1));
    const st = (ph: number) => {
      const c = (((phase + ph) % 1) + 1) % 1;
      if (c < 0.5) { const s = c / 0.5; return { x: S / 2 - S * s, h: 0, stance: true, s }; }
      const s = (c - 0.5) / 0.5; // swing: cycloid in world space, so the foot leaves and lands at zero ground speed
      return { x: -S / 2 + S * s - (S / Math.PI) * Math.sin(2 * Math.PI * s), h: liftH * Math.sin(Math.PI * s), stance: false, s };
    };
    const nL = st(0), fL = st(0.5), stance = nL.stance ? nL : fL;
    const Leff = legLen * (1 - 0.035 * Math.sin(Math.PI * stance.s));
    hipY = ankY - Math.sqrt(Math.max(1, Leff * Leff - stance.x * stance.x));
    for (const [L, near] of [[fL, false], [nL, true]] as const)
      legs.push({ ank: [300 + L.x, ankY - L.h], pitch: L.stance ? 0 : rad(35 * Math.sin(Math.PI * L.s) * (1 - 1.6 * L.s)), near });
    lean = 4 + 3 * Math.cos(2 * two * phase); // 7 deg at contact, 1 deg at passing
    nearFwd = nL.x / (S / 2);
  } else if (mode === "push") {
    hipY = ankY - 0.87 * legLen;
    legs.push({ ank: [300 - 0.5 * legLen, ankY], pitch: rad(-8), near: false }, { ank: [300 + 0.32 * legLen, ankY], pitch: 0, near: true });
    lean = 14 * pose;
  } else if (mode === "swing") {
    hipY = SWING_HIP;
    const a = rad(60 * pose);
    for (const [dx, near] of [[-6, false], [0, true]] as const) {
      const knee: P2 = [300 + l1 * 0.98 + dx * u, hipY + 6 * u];
      legs.push({ ank: [knee[0] + l2 * Math.sin(a), knee[1] + l2 * Math.cos(a)], pitch: -a * 0.5, near });
    }
  } else {
    legs.push({ ank: [300 - 4 * u, ankY], pitch: 0, near: false }, { ank: [300 + 4 * u, ankY], pitch: 0, near: true });
  }
  const torsoBot = hipY + 0.12 * HH, chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hip: P2 = [300, hipY];
  p.rot = null;
  for (const L of legs) {
    const knee = mode === "swing" ? ([300 + l1 * 0.98 + (L.near ? 0 : -6 * u), hipY + 6 * u] as P2) : ik(hip, L.ank, l1, l2);
    const hp0: P2 = [300 + (L.near ? 0 : -5 * u), hipY];
    p.stroke([hp0, knee, L.ank], 5.8 * u, L.near ? nearCol : farCol);
    const c = Math.cos(L.pitch), s = Math.sin(L.pitch);
    footStroke(p, [L.ank[0] - 3 * u * c, L.ank[1] - 3 * u * s], [L.ank[0] + 13 * u * c, L.ank[1] + 13 * u * s + 0.5 * u],
      7.5 * u, L.near ? footCol : footCol === INK ? INK : shade(footCol, 0.82));
  }
  // ---- upper body leans about the hip ----
  p.rot = lean ? [rad(lean), 300, hipY] : null;
  const T: Blob = { a: (o.build === "stout" ? 0.36 : 0.31) * W, b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.5, egg: 0.1, asym: 0.06,
    rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = 300 + 2 * u, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const armCol = mix(o.jacket, INK, 0.5), farArm = mix(o.jacket, INK, 0.68);
  const S: P2 = [tcx + 0.05 * T.a, chin + 0.14 * HH], aLen = 0.95 * HH;
  const swingArm = (ang: number): [P2, P2, P2] => {
    const e: P2 = [S[0] + Math.sin(ang) * aLen * 0.5, S[1] + Math.cos(ang) * aLen * 0.5], a2 = ang + rad(16) * Math.sign(ang || 1);
    return [S, e, [e[0] + Math.sin(a2) * aLen * 0.5, e[1] + Math.cos(a2) * aLen * 0.5]];
  };
  const rifle = !!o.rifle && (mode === "march" || mode === "stand");
  const B0: P2 = [tcx + 0.72 * T.a, chin + 0.58 * HH], B1: P2 = [tcx - 0.95 * T.a - 22 * u, crown - 0.4 * HH];
  let near: [P2, P2, P2], far: [P2, P2, P2] | null;
  if (mode === "swing") { near = [S, [S[0] + 12 * u, S[1] - 0.16 * HH], [300 + 6 * u, chin - 0.3 * HH]]; far = [S, [S[0] + 8 * u, S[1] - 0.18 * HH], [300 + 2 * u, chin - 0.36 * HH]]; }
  else if (mode === "push") {
    const reach = 0.55 * HH + 0.45 * HH * pose;
    let hN: P2 = [S[0] + reach, S[1] + 0.06 * HH];
    if (opts.hand) {
      // target is in final canvas units; the arm is drawn inside the lean rotation, so undo it
      const th = -rad(lean), dx = opts.hand[0] - 300, dy = opts.hand[1] - hipY;
      const tg: P2 = [300 + dx * Math.cos(th) - dy * Math.sin(th), hipY + dx * Math.sin(th) + dy * Math.cos(th)];
      hN = [hN[0] + (tg[0] - hN[0]) * pose, hN[1] + (tg[1] - hN[1]) * pose];
    }
    near = [S, [(S[0] + hN[0]) / 2, (S[1] + hN[1]) / 2 + 0.06 * HH], hN];
    far = [S, [(S[0] + hN[0]) / 2 - 4 * u, (S[1] + hN[1]) / 2 - 0.02 * HH], [hN[0] - 6 * u, hN[1] - 0.08 * HH]];
  } else if (rifle) { near = [S, [S[0] - 4 * u, S[1] + 0.42 * HH], B0]; far = mode === "march" ? swingArm(rad(30) * nearFwd) : swingArm(0); }
  else if (opts.hold === "phone") { near = [S, [S[0] + 6 * u, S[1] + 0.4 * HH], [S[0] + 40 * u, S[1] + 0.06 * HH]]; far = mode === "march" ? swingArm(rad(30) * nearFwd) : swingArm(rad(4)); }
  else { near = swingArm(rad(-30) * nearFwd); far = mode === "march" ? swingArm(rad(30) * nearFwd) : null; }
  if (far) { p.stroke(curve(far[0], far[1], far[2]), 5.2 * u, farArm); p.dot(far[2][0], far[2][1], 5.5 * u); }
  p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
  p.clip(tp, () => {
    if (o.stripes) campStripes(p, { ...o, patch: undefined }, tcx, T.a, chin, torsoBot, u, 1);
    if (o.belt) p.band([[tcx - 0.65 * T.a, chin - 0.05 * HH], [tcx + 0.75 * T.a, torsoBot - 0.1 * HH]], o.belt!, 5.5 * u, 1.8 * u);
    if (o.sash) p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u);
    if (!o.dress) for (let i = 0; i < 3; i++) { const y = chin + 0.16 * HH + i * 0.24 * HH; p.dot(tcx + 0.8 * T.a, y, 3 * u, INK); p.dot(tcx + 0.8 * T.a, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7)); }
  });
  p.inkRing(tp, ow, thick);
  if (rifle) {
    p.band([B0, B1], "#7a4b2a", 5 * u, 1.5 * u, "round");
    p.band([lerp2(B0, B1, 0.6), B1], "#8d949c", 2.4 * u, 1.2 * u, "round");
  }
  p.stroke(curve(near[0], near[1], near[2]), 5.2 * u, armCol); p.dot(near[2][0], near[2][1], 5.5 * u);
  if (opts.hold === "phone") drawHold(p, "phone", near[2][0] + 4 * u, near[2][1], u, 30);
  // ---- head ----
  const hx = 300 + 4 * u;
  hatBehind(p, o, H, hx, hc, light, thick, ow, true);
  const hp = blobPts(hx, hc, H);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);
  hatOn(p, o, hp, H, hx, hc, light, seed, 1, true);
  const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
  if (o.beard) { const u2 = W / 100; p.clip(hp, () => p.ell(hx + 14 * u2, hc + 0.8 * H.b, 0.85 * H.a, 0.48 * H.b, o.beard!, 0)); p.inkRing(hp, ow, thick); }
  faceSide(p, hx, hc, W, expr, lid, brim, skin, o.moustache, o.build === "stout");
  if (o.glasses) { const u2 = W / 100; p.ell(hx + 29 * u2, hc, 9 * u2, 8.5 * u2, null, 2.6 * u2); p.stroke([[hx + 20 * u2, hc - 2 * u2], [hx - 10 * u2, hc - 4 * u2]], 2.2 * u2); }
  p.rot = null;
};

/** rope + seat + seated kid on a 700 x 2300 canvas; the pivot is design (350, 20); kid drawn at 0.92 scale */
export const swingKid = (p: Pen, o: Outfit, kick: number, expr: Expr, light = DEF_LIGHT, blink: number = 0) => {
  const rope = 1830, k = 1.1, HH = 2 * headBlob(5, BUILD[o.build ?? "adult"].a, 1).b;
  // two ropes from the pivot to the ends of a wide plank, the kid framed between them: a single rope behind the kid
  // ended at the cap and read as a hanging. Far rope behind the kid, near rope drawn over (clear of the face).
  const seat = rope + 18, x0 = 150, x1 = 550;
  p.line([[350, 20], [x0 + 16, seat + 4]], "#a07a4c", 10);
  p.poly(rrect(x0, seat, x1, seat + 36, 10), "#b5653f", 9);
  const g = p.g;
  g.save();
  g.translate(350 - 300 * k, rope + 18 - (SWING_HIP + 0.12 * HH) * k);
  g.scale(k, k);
  bodySide(new Pen(g), o, { expr, mode: "swing", pose: kick, light, seed: 5, blink });
  g.restore();
  p.line([[350, 20], [x1 - 16, seat + 4]], "#a07a4c", 10);
};

// ---------------- effects ----------------
export const fxNote = (p: Pen, kind: number, col = "#1f2a44") => {
  p.ell(70, 200, 46, 34, col, 8, 0, 360, -20);
  p.stroke([[110, 190], [110, 40]], 14);
  if (kind === 0) p.poly([[110, 40], [170, 70], [170, 110], [110, 82]], col, 8);
  else {
    p.ell(150, 170, 40, 30, col, 8, 0, 360, -20);
    p.stroke([[186, 160], [186, 20]], 14);
    p.poly([[110, 40], [186, 20], [186, 50], [110, 70]], col, 8);
  }
};

/** spark / impact star on a 500 x 500 canvas; t in 0..1 */
export const fxBurst = (p: Pen, t: number, col = "#fff3b0", rays = 10, r0 = 40, r1 = 230) => {
  const c = 250, e = 1 - (1 - t) ** 3;
  for (let i = 0; i < rays; i++) {
    const a = rad((i * 360) / rays + 7 * (i % 2)), ra = r0 + (r1 - r0) * e * (0.75 + 0.25 * (i % 2));
    p.poly([[c + r0 * 0.5 * Math.cos(a + 0.18), c + r0 * 0.5 * Math.sin(a + 0.18)], [c + ra * Math.cos(a), c + ra * Math.sin(a)],
      [c + r0 * 0.5 * Math.cos(a - 0.18), c + r0 * 0.5 * Math.sin(a - 0.18)]], col, Math.max(3, 8 * (1 - t)));
  }
  if (t < 0.5) p.ell(c, c, r0 * (1.4 - t), r0 * (1.4 - t), WHITE, 8);
};

/** water splash crown on an 800 x 800 canvas; t in 0..1 */
export const fxSplash = (p: Pen, t: number) => {
  const c = 400, size = 800, rise = Math.sin(Math.min(1, t * 1.3) * Math.PI);
  const blue = "#bfe8ff", deep = "#6cc0f0";
  if (rise > 0.02) {
    const pts: P2[] = [];
    for (let i = 0; i < 19; i++) {
      const h = (i % 2 ? 260 : 130) * rise * (0.7 + 0.3 * Math.sin(i * 1.7));
      pts.push([c - 330 + (660 * i) / 18, size - 120 - h]);
    }
    p.poly([...pts, [c + 330, size - 90], [c - 330, size - 90]], blue, 10);
    p.ell(c, size - 100, 360, 46, deep, 10);
  }
  for (let i = 0; i < 8; i++) {
    const a = rad(200 + i * 18), d = 120 + 380 * t, y = size - 160 + d * Math.sin(a) + 520 * t * t, r = 26 * (1 - t) + 6;
    if (t > 0.08 && y < size - 40) p.ell(c + d * Math.cos(a), y, r, r * 1.25, blue, 7);
  }
};

/** dust puff on a 300 x 300 canvas; t in 0..1 */
export const fxPuff = (p: Pen, t: number) => {
  for (let i = 0; i < 5; i++) {
    const a = rad(160 + i * 55), d = 40 + 70 * t, r = (34 + 20 * (i % 2)) * (1 - 0.6 * t);
    p.ell(150 + d * Math.cos(a), 180 + d * 0.45 * Math.sin(a), r, r * 0.8, `rgba(238,225,205,${(1 - t).toFixed(3)})`, 0);
  }
};

/** circling stars on a 420 x 210 canvas */
export const fxStars = (p: Pen, t: number) => {
  for (let i = 0; i < 4; i++) {
    const a = t * Math.PI * 2 + (i * Math.PI) / 2, x = 210 + 150 * Math.cos(a), y = 110 + 40 * Math.sin(a), pts: P2[] = [];
    for (let k = 0; k < 10; k++) { const r = k % 2 ? 14 : 34, b = rad(k * 36 - 90); pts.push([x + r * Math.cos(b), y + r * Math.sin(b)]); }
    p.poly(pts, "#ffd84a", 6);
  }
};

/** three jittering strain ticks on a 300 x 300 canvas */
export const fxCreak = (p: Pen, t: number) => {
  const j = 6 * Math.sin(t * 40);
  for (const a of [-30, 0, 30]) {
    const b = rad(a - 90);
    p.stroke([[150 + 70 * Math.cos(b) + j, 230 + 70 * Math.sin(b)], [150 + 100 * Math.cos(b) + 10 + j, 230 + 100 * Math.sin(b)],
      [150 + 130 * Math.cos(b) + j, 230 + 130 * Math.sin(b)]], 10);
  }
};

/** flat water ring (drawn top-down) on a 600 x 600 canvas; t in 0..1 */
export const fxRing = (p: Pen, t: number) => {
  // thin light water rings (white crest, pale blue trailing rings), thinning as they spread
  const g = p.g;
  for (let k = 0; k < 3; k++) {
    const u = t - k * 0.22;
    if (u <= 0 || u >= 1) continue;
    g.beginPath(); g.ellipse(300, 300, 60 + 230 * u, 60 + 230 * u, 0, 0, Math.PI * 2);
    g.strokeStyle = k === 0 ? "#f6fcff" : "#cfe8fa"; g.lineWidth = 9 * (1 - u) + 3; g.stroke();
  }
};

/** text-free sign on a 700 x 520 canvas: "no marching in step on the bridge". A bridge (deck + arch + piers), four
 *  identical pairs of marching legs in the same stride (in step), a bold red X over all of it. */
export const fxSign = (p: Pen) => {
  const g = p.g, RED = "#d42f2f";
  p.poly(rrect(14, 14, 686, 506, 40), "#f6ecd2", 0);
  p.poly(rrect(14, 14, 686, 506, 40), null, 14);
  // bridge: deck, stone arch underneath, two piers
  p.poly(rrect(70, 352, 630, 384, 8), "#8a5a3a", 9);
  g.beginPath(); g.moveTo(112, 470); g.quadraticCurveTo(350, 300, 588, 470);
  g.strokeStyle = INK; g.lineWidth = 16; g.lineCap = "round"; g.stroke();
  for (const x of [88, 612]) p.poly(rrect(x - 16, 384, x + 16, 470, 4), "#8a5a3a", 9);
  // four identical soldiers' legs mid-stride: same leg forward on every one = in step
  for (const x of [150, 278, 406, 534]) {
    p.poly(rrect(x - 30, 150, x + 30, 214, 14), "#357650", 9);                  // coat hem
    p.stroke([[x - 8, 210], [x + 34, 262], [x + 46, 338]], 15, INK);           // front leg
    p.stroke([[x + 6, 210], [x - 12, 274], [x - 36, 336]], 15, INK);           // back leg
    p.poly(rrect(x + 30, 330, x + 74, 350, 9), INK, 0);                          // boots point forward
    p.poly(rrect(x - 52, 328, x - 8, 348, 9), INK, 0);
  }
  // big red X
  for (const [a, b] of [[[96, 70], [604, 452]], [[604, 70], [96, 452]]] as [[number, number], [number, number]][]) {
    p.stroke([a, b], 58, "#ffffff");
    p.stroke([a, b], 42, RED);
  }
};

/** soft cartoon cloud on a 600 x 300 canvas */
export const fxCloud = (p: Pen, seed: number) => {
  const blobs: [number, number, number][] = [[150, 190, 80], [250, 150, 105], [360, 160, 95], [450, 195, 70], [300, 210, 90]];
  for (const [x, y, r] of blobs) p.ell(x + ((seed * 37) % 20) - 10, y, r, r * 0.8, "#ffffff", 0);
  p.ell(300, 235, 230, 40, "#ffffff", 0);
};

/** cast shadow on a 128 x 256 canvas: dark soft contact pool at the feet (y 205) and a softer tail that runs up the
 *  canvas = away from the sun, fading with distance; multiply colour (sRGB-encoded linear ratio), white = no change */
export const fxShadow = (p: Pen, col: string) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 256);
  g.save(); g.filter = "blur(9px)";
  const lg = g.createLinearGradient(0, 205, 0, 22);
  lg.addColorStop(0, mix(col, WHITE, 0.08)); lg.addColorStop(0.55, mix(col, WHITE, 0.3)); lg.addColorStop(1, mix(col, WHITE, 0.85));
  g.fillStyle = lg;
  g.beginPath(); g.moveTo(40, 205); g.bezierCurveTo(36, 120, 46, 50, 64, 30); g.bezierCurveTo(82, 50, 92, 120, 88, 205); g.closePath(); g.fill();
  g.fillStyle = col; g.beginPath(); g.ellipse(64, 205, 30, 17, 0, 0, Math.PI * 2); g.fill();
  g.restore();
};

/** tight contact shadow right under the feet on a 128 x 128 canvas: dark core, short fall-off (multiply colour) */
export const fxContact = (p: Pen, col: string) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 128);
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [r, k] of [[0, 0], [0.32, 0.02], [0.5, 0.22], [0.66, 0.58], [0.82, 0.88], [1, 1]] as const) gr.addColorStop(r, mix(col, WHITE, k));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};

/** floating wooden plank, side-on, on a 320 x 110 canvas */
export const fxPlank = (p: Pen) => {
  p.poly(rrect(14, 30, 306, 78, 10), "#a8744a", 9);
  p.line([[40, 46], [150, 44], [270, 50]], "#7d5234", 4);
  p.line([[60, 62], [200, 64], [284, 60]], "#7d5234", 4);
  p.dot(36, 54, 5, INK); p.dot(284, 54, 5, INK);
};

/** floating marching drum (no text) on a 260 x 240 canvas: white shell, red hoops, ink zig-zag cord */
export const fxDrum = (p: Pen) => {
  p.poly(rrect(40, 70, 220, 190, 16), "#f1ece0", 9);
  p.poly(rrect(32, 58, 228, 86, 12), "#c9373a", 8);
  p.poly(rrect(32, 176, 228, 204, 12), "#c9373a", 8);
  p.line([[52, 88], [82, 172], [112, 88], [142, 172], [172, 88], [202, 172]], INK, 6);
  p.ell(130, 58, 98, 18, "#f7f3ea", 8);
};

/** soft ground contact blob on a 128 x 128 canvas, multiply colour (sRGB-encoded linear ratio) in the centre */
export const fxBlob = (p: Pen, col: string) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 128);
  // soft contact shadow: flat core, then a long smooth (roughly gaussian) fall-off to white = no change
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [r, k] of [[0, 0], [0.5, 0.04], [0.64, 0.18], [0.76, 0.42], [0.87, 0.72], [0.95, 0.92], [1, 1]] as const) gr.addColorStop(r, mix(col, WHITE, k));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};
