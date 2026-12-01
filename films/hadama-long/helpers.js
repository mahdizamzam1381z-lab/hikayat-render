const V = (x) => x + VO;
// ---------------- camera ----------------
let cam = { x: 0, y: 0, s: 100 };
const K = Math.min(W, H) / 1080;   // caravan-long (16:9): scale from the short side so 1080x1920 and 1920x1080 keep the same character/line sizes
const X = (x) => W / 2 + (x - cam.x) * cam.s;
const Y = (y) => H * 0.5 - (y - cam.y) * cam.s;
const P = (x, y) => [X(x), Y(y)];

// ---------------- drawing helpers ----------------
function pth(pts, close = true) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); if (close) g.closePath(); }
function shape(pts, fill, lw = 0.05, stroke = OL) { pth(pts); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = Math.max(1.5 * K, Math.min(lw * cam.s, 7 * K)); g.strokeStyle = stroke; g.lineJoin = 'round'; g.stroke(); } }
function rect(x, y, w, h, fill, lw = .05) { shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, lw); }
function circ(x, y, r, fill, lw = .04) { g.beginPath(); g.arc(X(x), Y(y), r * cam.s, 0, 6.3); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = Math.max(1.5 * K, Math.min(lw * cam.s, 7 * K)); g.strokeStyle = OL; g.stroke(); } }
function ell(x, y, rx, ry, fill, lw = 0, rot = 0) { g.beginPath(); g.ellipse(X(x), Y(y), rx * cam.s, ry * cam.s, rot, 0, 6.3); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = Math.max(1.5 * K, Math.min(lw * cam.s, 7 * K)); g.strokeStyle = OL; g.stroke(); } }
function line(a, b, col = OL, lw = .05) { g.beginPath(); g.moveTo(X(a[0]), Y(a[1])); g.lineTo(X(b[0]), Y(b[1])); g.strokeStyle = col; g.lineWidth = Math.max(1.2 * K, lw * cam.s); g.lineCap = 'round'; g.stroke(); }
// limb with outline: polyline of world points
function limb(pts, col, w) { for (const [c, ww] of [[OL, w + .07], [col, w]]) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.strokeStyle = c; g.lineWidth = ww * cam.s; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); } }
const mixc = (a, b, f) => { const pa = a.match(/\w\w/g).map(h => parseInt(h, 16)), pb = b.match(/\w\w/g).map(h => parseInt(h, 16)); return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * f).toString(16).padStart(2, '0')).join(''); };

// ---------------- palette ----------------
const C = { sky0: '#5fb8ea', sky1: '#bfe6f7', sand: '#E9C27F', sandTop: '#F2D49A', dirt: '#C98A4E', dirtD: '#B4763E', peb: '#9b6a3a',
  stone: '#E3B873', stoneD: '#C99A55', stoneL: '#F0CD8E', lime: '#FBF6EA', limeD: '#E6DDC8', wood: '#A0683A', woodD: '#7C4E28',
  water: '#4FB3D9', waterD: '#2F8DB8', gold: '#F5C542', goldD: '#D99A1E', robe: '#F4F1E8', robeD: '#DCD6C8', skin: '#D9A16B', beard: '#1A1616', gran: '#8E6E6A', palm: '#5DA64A', palmD: '#3E7F33', cliff: '#D6A15E', cliffD: '#B98242' };

// ---------------- characters: HOST RIG v2 (dahaatarikh, 20 Nov 2026) — read <kit-root>/HOST_RIG.md ----------------
// Face features are drawn in SOLID colours, never with OL (OL can be transparent in the soft textured look → blank white eyes).
const FACE = { ink: '#1A1414', iris: '#4A2E1A', pupil: '#0E0A08', line: '#2A1E1A', mouth: '#8C2A24', tongue: '#C9574A', teeth: '#FFFFFF', lip: '#E58B77', skinL: '#E2AE7C' };
// an emotion is numbers so two can blend: hi/ho = inner/outer brow lift, as = extra lift of the back brow (one brow up),
// lid = upper-lid closure, low = lower-lid squint (smiling eyes), op = mouth open, cv = mouth curve (+smile/-frown), mw = mouth width,
// sc = eye size, ps = pupil size, tl = head tilt (- chin up / + head down-forward), ang = clenched teeth
const EMO0 = { hi: 0, ho: 0, as: 0, lid: .12, low: 0, op: 0, cv: .35, mw: .9, sc: 1, ps: 1, tl: 0, ang: 0 };
const EMO = {
  normal: { ...EMO0 },
  calm: { ...EMO0, lid: .2, cv: .5 },
  happy: { ...EMO0, hi: .05, ho: .03, lid: 0, low: .3, op: .6, cv: 1, mw: 1.2, tl: -.06 },
  joy: { ...EMO0, hi: .08, ho: .06, lid: 0, low: .5, op: .9, cv: 1, mw: 1.3, tl: -.1 },
  proud: { ...EMO0, hi: .02, ho: .05, lid: .3, low: .2, op: 0, cv: .9, mw: 1.1, tl: -.12 },
  wide: { ...EMO0, hi: .1, ho: .08, lid: 0, op: .75, cv: 0, mw: .55, sc: 1.15, ps: .72, tl: .04 },
  worried: { ...EMO0, hi: .09, ho: -.03, lid: .22, op: .18, cv: -.7, mw: .8, ps: .9, tl: .07 },
  sad: { ...EMO0, hi: .08, ho: -.05, lid: .4, op: 0, cv: -.9, mw: .8, tl: .12 },
  angry: { ...EMO0, hi: -.07, ho: .04, lid: .35, low: .1, op: .3, cv: -.4, mw: 1, ps: .9, tl: -.03, ang: 1 },
  think: { ...EMO0, hi: .02, ho: .05, as: .07, lid: .3, op: 0, cv: -.15, mw: .6, tl: .08 },
  sly: { ...EMO0, hi: -.02, ho: .05, as: .05, lid: .42, low: .15, op: 0, cv: .8, mw: 1, tl: -.05 },
  sleep: { ...EMO0, lid: 1 },
};
EMO.sweat = EMO.worried; EMO.cry = EMO.sad;
function emoOf(e) { if (!e) return EMO.normal; if (typeof e === 'object') return e; return EMO[e] || EMO.normal; }
function blendEmo(a, b, k) { const o = { name: k > .5 ? b.name : a.name }; for (const key in EMO0) o[key] = lerp(a[key] ?? EMO0[key], b[key] ?? EMO0[key], k); return o; }
// expression keyframes inside a shot: EXP(lt, [[0,'worried'], [1.2,'happy']]) → eased 0.22 s blends
function EXP(lt, keys, bt = .22) { let cur = { ...emoOf(keys[0][1]), name: keys[0][1] }; for (let i = 1; i < keys.length; i++) { const [t, n] = keys[i]; if (lt < t) break; cur = blendEmo(cur, { ...emoOf(n), name: n }, ss((lt - t) / bt)); } return cur; }
// gesture keyframes: GEST(lt, [[0,'stand'], [.8,'point'], [1.6, lt => POSE.wave(lt)]]) → eased blends with a small overshoot
function poseOf(p, lt) { const q = typeof p === 'string' ? POSE[p] : p; return typeof q === 'function' ? q(lt) : q; }
function GEST(lt, keys, bt = .3) { let cur = poseOf(keys[0][1], lt); for (let i = 1; i < keys.length; i++) { const [t, p] = keys[i]; if (lt < t) break; const k = clamp((lt - t) / bt); const e = ss(k) + Math.sin(Math.PI * k) * .1; const nx = poseOf(p, lt); cur = cur.map((a, j) => [lerp(a[0], nx[j][0], e), lerp(a[1], nx[j][1], e)]); } return cur; }
// keyed number (x position, hop height, tilt …): KEY(lt, [[0, 0], [1, 2]]) eased
function KEY(lt, keys, ease = eio) { if (lt <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (lt < keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], ease((lt - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]))); return keys[keys.length - 1][1]; }
const hsh2 = (k, j, sd) => { const s = Math.sin(k * 12.9898 + j * 78.233 + sd * 3.17) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
function faceLine(w) { return Math.max(1.4 * K, w * cam.s); }

// eyes + lids + brows (one call per head). hc = head centre, u = scale, f = facing, E = emotion numbers
function drawEyes(hc, u, f, E, lt, o, sd, skin) {
  const ex = hc[0] + f * .08 * u, ey = hc[1] - .02 * u;
  // blink every ~3 s (+ forced blink at o.blinkAt), 0.14 s
  const P = 2.6 + (Math.abs(sd) % 1.4), q = (lt + Math.abs(sd) * 1.7) % P; let bl = q < .14 ? Math.sin(Math.PI * q / .14) : 0;
  if (o.blinkAt !== undefined) { const d = lt - o.blinkAt; if (d > 0 && d < .14) bl = Math.max(bl, Math.sin(Math.PI * d / .14)); }
  if (o.blink === false) bl = 0;
  // gaze: base look + saccades (a new small target every ~0.85 s, 0.08 s jump)
  const base = o.look || [f * .6, 0], sa = o.sacc ?? 1, per = .85;
  const sk = Math.floor((lt + sd) / per), sfr = (lt + sd) / per - sk, e = ss(sfr * per / .08);
  const gx = clamp(base[0] + lerp(hsh2(sk - 1, 1, sd), hsh2(sk, 1, sd), e) * .35 * sa, -1.2, 1.2), gy = clamp(base[1] + lerp(hsh2(sk - 1, 2, sd), hsh2(sk, 2, sd), e) * .3 * sa, -1, 1);
  const sl = (E.ho - E.hi) * 3;   // lid slant follows the brows (angry: inner down, worried: inner up)
  for (const s of [0, 1]) {
    const exx = ex + f * (s ? .1 : -.02) * u, rx = .072 * u * E.sc * (s ? 1 : .9), ry = .088 * u * E.sc;
    const c = clamp(Math.max(E.lid, bl)), low = clamp(E.low) * (1 - bl);
    g.save(); g.beginPath(); g.ellipse(X(exx), Y(ey), rx * cam.s, ry * cam.s, 0, 0, 6.3); g.fillStyle = '#FFFFFF'; g.fill(); g.clip();
    // iris + pupil + highlight
    const px = exx + gx * .03 * u, py = ey + gy * .034 * u, ir = .047 * u * E.ps;
    circ(px, py, ir, FACE.iris, 0); circ(px, py, ir * .56, FACE.pupil, 0); circ(px - .014 * u, py + .016 * u, ir * .26, '#FFFFFF', 0);
    // upper lid (skin ellipse coming down) + lower lid (smile squint)
    const rot = sl * f * (s ? -1 : 1);
    if (c > .01) { ell(exx, ey + 2 * ry - 2 * ry * c, rx * 1.5, ry, skin, 0, rot); g.beginPath(); g.ellipse(X(exx), Y(ey + 2 * ry - 2 * ry * c), rx * 1.5 * cam.s, ry * cam.s, rot, 0, 6.3); g.strokeStyle = FACE.line; g.lineWidth = faceLine(.03 * u); g.stroke(); }
    if (low > .01) { ell(exx, ey - 2 * ry + 1.7 * ry * low, rx * 1.5, ry, skin, 0); }
    g.restore();
    g.beginPath(); g.ellipse(X(exx), Y(ey), rx * cam.s, ry * cam.s, 0, 0, 6.3); g.strokeStyle = FACE.line; g.lineWidth = faceLine(.022 * u); g.stroke();
    // brow: thick, tapered, inner end toward the other eye
    const sgn = (s ? -1 : 1) * f, xi = exx + sgn * .055 * u, xo = exx - sgn * .075 * u, xm = (xi + xo) / 2;
    const by0 = ey + ry + .045 * u + (s ? 0 : E.as * u) + (o.browUp || 0) * u;
    const yi = by0 + E.hi * u, yo = by0 + E.ho * u, ym = (yi + yo) / 2 + .018 * u;
    shape([[xi, yi + .028 * u], [xm, ym + .024 * u], [xo, yo + .012 * u], [xo, yo - .012 * u], [xm, ym - .02 * u], [xi, yi - .024 * u]], FACE.ink, 0);
  }
}
// mouth: closed curve or open shape with teeth / tongue
function drawMouth(mx, my, u, f, E, lt, o) {
  let op = E.op; if (o.talk) op = Math.max(op, (.2 + .5 * Math.abs(Math.sin(lt * 11.3) * Math.sin(lt * 4.7 + 1))) * o.talk);
  const w = .1 * u * E.mw, cv = E.cv * .04 * u, xl = mx - w, xr = mx + w;
  if (op < .06) { g.beginPath(); g.moveTo(X(xl), Y(my + cv)); g.quadraticCurveTo(X(mx), Y(my - cv), X(xr), Y(my + cv)); g.strokeStyle = FACE.lip; g.lineWidth = faceLine(.042 * u); g.lineCap = 'round'; g.stroke(); return; }
  const d = op * .11 * u, uy = my + Math.max(0, -cv) * 1.3, ly = my - d * 2 - Math.max(0, cv) * .7;
  const path = () => { g.beginPath(); g.moveTo(X(xl), Y(my + cv)); g.quadraticCurveTo(X(mx), Y(uy), X(xr), Y(my + cv)); g.quadraticCurveTo(X(mx), Y(ly), X(xl), Y(my + cv)); g.closePath(); };
  path(); g.fillStyle = FACE.mouth; g.fill(); g.save(); g.clip();
  if (E.ang > .5) { rect(xl - .02 * u, my - d * 1.5, 2 * w + .04 * u, d * 3 + .06 * u, FACE.teeth, 0); line([xl, (uy + ly) / 2 + .005 * u], [xr, (uy + ly) / 2 + .005 * u], '#9A8A86', .012 * u); }
  else { rect(xl - .02 * u, (uy + my + cv) / 2 - .028 * u, 2 * w + .04 * u, .07 * u, FACE.teeth, 0); ell(mx, ly + .01 * u, w * .6, d * .7, FACE.tongue, 0); }
  g.restore(); path(); g.strokeStyle = FACE.lip; g.lineWidth = faceLine(.022 * u); g.stroke();
}

// pose: arms = [[shoulderAng, elbowAng],[...]] (radians from straight down, positive = forward), lean, legs walk phase
// rig options: expr (name | EXP()), look [x,y] (-1..1, x>0 = where he faces), sacc (saccade amount, 0 = fixed gaze), blink (false = off), blinkAt,
//   talk (0..1 mouth flap), tilt (extra head tilt), nod (0..1 nodding), hop (feet lift, units of u), alive (breath+sway; default on for the host)
function person(x, y, o = {}) {
  const _pe = ENV_ON, _pol = OL; ENV_ON = false; OL = OL_HOST;   // OWNER TWEAK 24 Nov: characters keep the exact Aflaj look
  const h = o.h || 1.8, f = o.f || 1, u = h / 1.8; const lt = o.t || 0;
  const robe = o.robe || C.robe, robeD = mixc(robe, '#000000', .12);
  const sd = o.seed ?? ((h * 13.7 + (robe.charCodeAt(3) || 0) * .37) % 7);
  const alive = o.alive ?? (o.head === 'arab');
  let lean = (o.lean || 0) + (alive ? Math.sin(lt * 1.25 + sd) * .018 : 0);
  const cr = o.crouch || 0;
  let by = y + (o.bob ? Math.abs(Math.sin(lt * 7)) * .04 * u : 0) + (o.hop || 0) * u + (alive ? Math.sin(lt * 2.3 + sd) * .012 * u : 0);
  const R = (dx, dy) => { // rotate around feet by lean, mirror by facing
    const c = Math.cos(lean), s = Math.sin(lean); const rx = dx * c + dy * s, ry = -dx * s + dy * c; return [x + f * rx * u, by + ry * u]; };
  // legs
  // walk: phase from distance travelled (o.walkPh = |dx| / (.14 u)) → triangle stride keeps the stance foot locked to the ground (no foot slide)
  const ph = o.walk ? (o.walkPh ?? lt * (o.walkSpeed || 8)) : 0; const sw = o.walk ? (o.walkPh !== undefined ? (2 / Math.PI) * Math.asin(Math.sin(ph)) : Math.sin(ph)) * .22 : 0;
  for (const s of [-1, 1]) {
    const fx = s * .1 + (o.walk ? s * sw : 0);
    const lift = (o.walk && o.walkPh !== undefined) ? Math.max(0, s * Math.cos(ph)) * .16 : 0;
    const footY = (o.hop ? -(o.hop) * .5 : 0);
    if (cr) limb([R(s * .1, .55 - .42 * cr), R(s * .1 + .34 * cr, .32), R(fx, .06)], o.pants || '#3B3F55', .14 * u); else
    limb([R(s * .1, .55), R(fx, .06 + footY * .2 + lift)], o.pants || '#3B3F55', .14 * u);
    const [ax, ay] = R(fx + .06, .03 + lift); ell(ax, ay, .13 * u, .06 * u, '#6b4423', .03);
  }
  by -= .42 * cr * u;
  // arms (+ idle sway when alive)
  let arms = o.arms || [[.15, .3], [-.1, .2]]; if (typeof arms === 'string') arms = POSE[arms]; if (typeof arms === 'function') arms = arms(lt);
  if (alive) arms = arms.map((a, k) => [a[0] + Math.sin(lt * 1.8 + k * 1.7 + sd) * .045, a[1] + Math.sin(lt * 2.1 + k + sd) * .04]);
  const shoulder = (side) => R(side * .02, 1.38);
  const drawArm = (k) => {
    const [a1, a2] = arms[k]; const sh = shoulder(k ? -1 : 1);
    const el = [sh[0] + f * Math.sin(a1 + lean) * .36 * u, sh[1] - Math.cos(a1 + lean) * .36 * u];
    const hd = [el[0] + f * Math.sin(a1 + a2 + lean) * .34 * u, el[1] - Math.cos(a1 + a2 + lean) * .34 * u];
    limb([sh, el, hd], o.armC ? (k ? mixc(o.armC, '#000000', .15) : o.armC) : (k ? robeD : robe), .15 * u); circ(hd[0], hd[1], .075 * u, C.skin, .035); return hd;
  };
  const hb = drawArm(1);
  // a raised front arm would cross the face → draw it behind the head (face always readable)
  const a0 = arms[0], elY = Math.cos(a0[0] + lean) * -.36, hdY = elY - Math.cos(a0[0] + a0[1] + lean) * .34;
  const armBehind = o.armFront ? false : (o.head === 'arab' && Math.max(elY, hdY) > .12);
  let hf0 = null; if (armBehind) hf0 = drawArm(0);
  if (o.pack) { shape([R(-.46, 1.42), R(-.14, 1.44), R(-.14, .78), R(-.5, .82)], o.pack, .05); line(R(-.44, 1.2), R(-.16, 1.2), mixc(o.pack, '#000000', .3), .03); }
  // robe body
  if (o.kit) {
    shape([R(-.24, .86), R(.26, .86), R(.3, .56), R(-.28, .56)], o.shorts || '#FFFFFF', .045);
    shape([R(-.2, 1.45), R(.2, 1.45), R(.28, .8), R(-.26, .8)], o.kit, .05);
    if (o.hoops) for (const yy of [1.3, 1.1, .92]) shape([R(-.22, yy), R(.24, yy), R(.25, yy - .09), R(-.23, yy - .09)], o.hoops, 0);
    if (o.band) shape([R(-.2, 1.3), R(-.06, 1.3), R(-.06, 1.22), R(-.2, 1.22)], o.band, .02);
  } else
  shape([R(-.2, 1.45), R(.2, 1.45), R(.34, .28), R(-.32, .28)], robe, .05);
  if (o.belt) shape([R(-.24, .98), R(.26, .98), R(.27, .9), R(-.25, .9)], o.belt, .03);
  else line(R(-.05, 1.4), R(-.08, .3), robeD, .03);
  if (o.coat) { shape([R(-.24, 1.47), R(.24, 1.47), R(.32, .62), R(-.3, .62)], o.coat, .05); line(R(.02, 1.45), R(.06, .64), mixc(o.coat, '#000000', .25), .03); ell(...R(.0, 1.44), .3 * u, .1 * u, '#F2E6D0', .03); }
  const E = typeof o.expr === 'object' && o.expr ? o.expr : emoOf(o.expr);
  const exprName = typeof o.expr === 'string' ? o.expr : (o.expr && o.expr.name) || 'normal';
  const head = o.head || 'cn';
  // head (tilts around the neck: emotion tilt + idle sway + nod)
  const hc = R(.02, 1.76), nk = R(.02, 1.47);
  const tilt = (E.tl || 0) + (o.tilt || 0) + (alive ? Math.sin(lt * 1.6 + sd) * .025 : 0) + (o.nod ? Math.sin(lt * 9) * .06 * o.nod : 0);
  g.save(); g.translate(X(nk[0]), Y(nk[1])); g.rotate(tilt * f); g.translate(-X(nk[0]), -Y(nk[1]));
  const skin = o.skin || C.skin;
  let mouthAt = null;
  if (head === 'cr') {
    circ(hc[0], hc[1], .29 * u, skin, .05);
    g.beginPath(); g.arc(X(hc[0]), Y(hc[1]), .29 * u * cam.s, Math.PI + .25, -.25); g.closePath(); g.fillStyle = o.hair || '#1E1B1B'; g.fill();
    if (!o.noquiff) shape([[hc[0] - f * .22 * u, hc[1] + .2 * u], [hc[0] - f * .05 * u, hc[1] + .42 * u], [hc[0] + f * .1 * u, hc[1] + .33 * u], [hc[0] + f * .3 * u, hc[1] + .36 * u], [hc[0] + f * .24 * u, hc[1] + .16 * u]], o.hair || '#1E1B1B', .03);
    if (o.long) shape([[hc[0] - f * .3 * u, hc[1] + .05 * u], [hc[0] + f * .26 * u, hc[1] + .1 * u], [hc[0] - f * .05 * u, hc[1] - .6 * u], [hc[0] - f * .4 * u, hc[1] - .55 * u]], o.hair || '#1E1B1B', .03);
    ell(hc[0] + f * .2 * u, hc[1] - .08 * u, .05 * u, .035 * u, mixc(skin, '#e05a4a', .35));
    mouthAt = [hc[0] + f * .12 * u, hc[1] - .17 * u];
  }
  else if (head === 'cn' || head === 'enemy') {
    if (o.long) shape([[hc[0] - f * .3 * u, hc[1] + .05 * u], [hc[0] + f * .26 * u, hc[1] + .1 * u], [hc[0] - f * .05 * u, hc[1] - .6 * u], [hc[0] - f * .4 * u, hc[1] - .55 * u]], o.hair || '#1E1B1B', .03);
    circ(hc[0], hc[1], .29 * u, skin, .05);
    if (o.beard) shape([[hc[0] - .2 * u, hc[1] - .08 * u], [hc[0] + .28 * u, hc[1] - .08 * u], [hc[0] + .22 * u, hc[1] - .3 * u], [hc[0] + .02 * u, hc[1] - .4 * u], [hc[0] - .16 * u, hc[1] - .3 * u]], o.beard, .03);
    g.beginPath(); g.arc(X(hc[0]), Y(hc[1]), .29 * u * cam.s, Math.PI + .5, -.5); g.closePath(); g.fillStyle = o.hair || '#1E1B1B'; g.fill();
    if (!o.hat && !o.long) circ(hc[0] - f * .05 * u, hc[1] + .33 * u, .1 * u, '#1E1B1B', .03);
    ell(hc[0] + f * .2 * u, hc[1] - .08 * u, .05 * u, .035 * u, mixc(skin, '#e05a4a', .35));
    mouthAt = [hc[0] + f * .12 * u, hc[1] - .18 * u];
  }
  else if (o.head === 'thief') { circ(hc[0], hc[1], .27 * u, '#2b2b33', .05); shape([[hc[0] - .2 * u, hc[1] + .02 * u], [hc[0] + .24 * u, hc[1] + .02 * u], [hc[0] + .24 * u, hc[1] + .11 * u], [hc[0] - .2 * u, hc[1] + .11 * u]], C.skin, .02); }
  else {   // 'arab' = our host: ghutra + agal + black beard
    circ(hc[0], hc[1], .29 * u, skin, .05);
    g.beginPath(); g.arc(X(hc[0] + f * .02 * u), Y(hc[1] - .1 * u), .27 * u * cam.s, .05, Math.PI - .05); g.closePath(); g.fillStyle = o.beardC || C.beard; g.fill();
    // moustache
    shape([[hc[0] + f * .02 * u, hc[1] - .1 * u], [hc[0] + f * .26 * u, hc[1] - .1 * u], [hc[0] + f * .22 * u, hc[1] - .15 * u], [hc[0] + f * .04 * u, hc[1] - .15 * u]], o.beardC || C.beard, 0);
    ell(hc[0] + f * .25 * u, hc[1] - .06 * u, .055 * u, .05 * u, mixc(skin, '#8a4a2a', .25));
    mouthAt = [hc[0] + f * .13 * u, hc[1] - .2 * u];
    // ghutra (sits a little higher than v1 so the forehead + brows read)
    g.beginPath(); g.arc(X(hc[0]), Y(hc[1] + .15 * u), .3 * u * cam.s, Math.PI + .08, -.08); g.closePath(); g.fillStyle = o.wrap || '#FFFFFF'; g.fill(); g.lineWidth = Math.max(1.5 * K, .045 * cam.s); g.strokeStyle = OL; g.stroke();
    rect(hc[0] - .31 * u, hc[1] + .16 * u, .62 * u, .075 * u, o.band || '#C8433A', .02);
    shape([[hc[0] - f * .2 * u, hc[1] + .17 * u], [hc[0] - f * .38 * u, hc[1] - .45 * u + Math.sin(lt * 2.2 + sd) * .015 * u], [hc[0] - f * .15 * u, hc[1] - .4 * u]], o.wrap || '#FFFFFF', .035);
  }
  if (head !== 'thief') {
    if (mouthAt) drawMouth(mouthAt[0], mouthAt[1], u, f, E, lt, o);
    drawEyes(hc, u, f, E, lt, o, sd, skin);
  }
  if (o.hat === 'straw') { shape([[hc[0] - .6 * u, hc[1] + .1 * u], [hc[0] + .6 * u, hc[1] + .1 * u], [hc[0], hc[1] + .55 * u]], '#E3C27A', .045); line([hc[0] - .3 * u, hc[1] + .1 * u], [hc[0], hc[1] + .55 * u], '#B8954A', .025); line([hc[0] + .3 * u, hc[1] + .1 * u], [hc[0], hc[1] + .55 * u], '#B8954A', .025); }
  if (o.hat === 'helmet') { g.beginPath(); g.arc(X(hc[0]), Y(hc[1] + .05 * u), .32 * u * cam.s, Math.PI, 0); g.closePath(); g.fillStyle = '#A8392B'; g.fill(); g.lineWidth = Math.max(1.5 * K, .045 * cam.s); g.strokeStyle = OL; g.stroke(); line([hc[0], hc[1] + .37 * u], [hc[0], hc[1] + .6 * u], '#D9A13A', .07 * u); circ(hc[0], hc[1] + .62 * u, .07 * u, '#E2574C', .02); }
  if (o.beard && head !== 'cn' && head !== 'enemy') { shape([[hc[0] - .26 * u, hc[1] - .1 * u], [hc[0] + .28 * u, hc[1] - .1 * u], [hc[0] + .2 * u, hc[1] - .32 * u], [hc[0] + .02 * u, hc[1] - .4 * u], [hc[0] - .18 * u, hc[1] - .3 * u]], o.beard, .04); }
  if (o.hat === 'beanie') { g.beginPath(); g.arc(X(hc[0]), Y(hc[1] + .06 * u), .31 * u * cam.s, Math.PI, 0); g.closePath(); g.fillStyle = o.hatC || '#B23A3A'; g.fill(); g.lineWidth = Math.max(1.5 * K, .045 * cam.s); g.strokeStyle = OL; g.stroke(); rect(hc[0] - .32 * u, hc[1] + .02 * u, .64 * u, .1 * u, mixc(o.hatC || '#B23A3A', '#000000', .2), .03); circ(hc[0], hc[1] + .4 * u, .07 * u, '#EEE', .03); }
  if (o.hat === 'cap') { shape([[hc[0] - .3 * u, hc[1] + .16 * u], [hc[0] + .3 * u, hc[1] + .16 * u], [hc[0] + .34 * u, hc[1] + .44 * u], [hc[0] - .32 * u, hc[1] + .42 * u]], o.hatC || '#1F2A3A', .04); shape([[hc[0] - f * .05 * u, hc[1] + .16 * u], [hc[0] + f * .45 * u, hc[1] + .12 * u], [hc[0] + f * .3 * u, hc[1] + .22 * u]], '#111', .03); circ(hc[0] + f * .05 * u, hc[1] + .32 * u, .05 * u, '#E3C27A', .02); }
  if (o.hat === 'hard') { g.beginPath(); g.arc(X(hc[0]), Y(hc[1] + .08 * u), .32 * u * cam.s, Math.PI, 0); g.closePath(); g.fillStyle = o.hatC || '#F2C230'; g.fill(); g.lineWidth = Math.max(1.5 * K, .045 * cam.s); g.strokeStyle = OL; g.stroke(); rect(hc[0] - .4 * u, hc[1] + .05 * u, .8 * u, .07 * u, o.hatC || '#F2C230', .03); circ(hc[0] + f * .2 * u, hc[1] + .2 * u, .06 * u, '#FFF6B0', .02); }
  if (o.hat === 'stahl') { g.beginPath(); g.arc(X(hc[0]), Y(hc[1] + .1 * u), .34 * u * cam.s, Math.PI, 0); g.lineTo(X(hc[0] + .42 * u), Y(hc[1] - .0 * u)); g.lineTo(X(hc[0] - .42 * u), Y(hc[1] - .0 * u)); g.closePath(); g.fillStyle = '#5E6B4E'; g.fill(); g.lineWidth = Math.max(1.5 * K, .045 * cam.s); g.strokeStyle = OL; g.stroke(); }
  if (o.hat === 'pickel') { g.beginPath(); g.arc(X(hc[0]), Y(hc[1] + .12 * u), .31 * u * cam.s, Math.PI, 0); g.closePath(); g.fillStyle = '#2B2B2E'; g.fill(); line([hc[0], hc[1] + .42 * u], [hc[0], hc[1] + .62 * u], '#C9A440', .06 * u); rect(hc[0] - .36 * u, hc[1] + .1 * u, .72 * u, .05 * u, '#2B2B2E', 0); }
  if (o.glasses) { for (const s2 of [0, 1]) { g.beginPath(); g.arc(X(hc[0] + f * (.06 + s2 * .12) * u), Y(hc[1] - .02 * u), .1 * u * cam.s, 0, 6.3); g.strokeStyle = '#2A2A2A'; g.lineWidth = faceLine(.025 * u); g.stroke(); } }
  if (o.shades) { rect(hc[0] - f * .04 * u - .02 * u, hc[1] - .06 * u, f * .3 * u, .12 * u, '#111', .02); }
  if (exprName === 'sweat' || o.sweat) { const sy = (lt * 1.5) % 1; ell(hc[0] - f * .2 * u, hc[1] + (.1 - sy * .3) * u, .03 * u, .05 * u, '#8fd3f4', .015); ell(hc[0] + f * .3 * u, hc[1] + (.15 - ((sy + .5) % 1) * .3) * u, .025 * u, .042 * u, '#8fd3f4', .015); }
  if (exprName === 'cry' || o.tears) { for (let k = 0; k < 2; k++) { const q = ((lt * 1.3) + k * .5) % 1; ell(hc[0] + f * (.06 + k * .12) * u, hc[1] - (.06 + q * .35) * u, .035 * u, .055 * u, '#8fd3f4', .015); } }
  g.restore();
  const hf = armBehind ? hf0 : drawArm(0);
  ENV_ON = _pe; OL = _pol;
  return { hf, hb, hc };
}
// handy pose library ([front arm], [back arm]); functions take the shot-local time for looping gestures
const POSE = {
  stand: [[.08, .15], [-.08, .15]], hips: [[.6, -1.6], [-.6, 1.6]], carry: [[1.2, .6], [1.0, .7]], up: [[2.8, .2], [2.6, .3]],
  point: [[2.6, .1], [-.1, .2]], push: [[1.45, .1], [1.35, .1]], pull: [[1.3, .1], [1.2, .1]], shield: [[1.6, 1.6], [1.4, 1.8]], think: [[.4, 2.2], [-.2, .3]],
  shrug: [[1.1, -1.5], [-1.0, 1.5]], present: [[1.5, .15], [-.1, .2]], low: [[.9, .3], [-.2, .2]], count: [[2.0, .9], [-.1, .25]],
  cheeks: [[.9, 2.0], [.7, 2.2]], clutch: [[2.9, 1.9], [2.7, 2.0]], cross: [[.55, 1.9], [.45, 2.0]], shake: [[1.2, .2], [-.1, .2]],
  open: [[1.3, .2], [1.1, .3]], vee: [[2.6, .1], [2.3, .2]],
  scratch: (lt) => [[2.9, 1.9 + Math.sin(lt * 14) * .15], [-.1, .2]],
  wave: (lt) => [[2.5, .5 + Math.sin(lt * 9) * .45], [-.1, .2]],
  pump: (lt) => [[2.6 + Math.sin(lt * 10) * .25, .6 - Math.sin(lt * 10) * .3], [.3, .4]],
  talkL: (lt) => [[1.1 + Math.sin(lt * 4.3) * .25, .5 + Math.sin(lt * 6.1) * .3], [-.1, .2]],
  talk2: (lt) => [[1.0 + Math.sin(lt * 4.3) * .25, .5 + Math.sin(lt * 6.1) * .3], [.8 + Math.sin(lt * 3.7 + 1) * .2, .5]],
  clap: (lt) => [[1.35, .3 + Math.max(0, Math.sin(lt * 12)) * .5], [1.25, .4 + Math.max(0, Math.sin(lt * 12)) * .5]],
  shrugB: (lt) => [[1.1, -1.5 + Math.max(0, Math.sin(lt * 5)) * .3], [-1.0, 1.5 - Math.max(0, Math.sin(lt * 5)) * .3]],
};

function hammerArms(lt) { const k = Math.sin(lt * 9); return [[1.3 + k * .9, .4 - k * .2], [1.1, .4]]; }

