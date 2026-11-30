
// ---------------- scenes per shot — falconry «تدريب الصقر» (24 Nov 2026) ----------------
const pulse = (lt, at, up = .08, dn = .3) => lt < at ? 0 : lt < at + up ? (lt - at) / up : Math.max(0, 1 - (lt - at - up) / dn);
const sinp = (lt, a, b) => (lt > a && lt < b) ? Math.sin(Math.PI * (lt - a) / (b - a)) : 0;
const WP = (dx, h = HH) => Math.abs(dx) / (.14 * h / 1.8);
const runA = (q) => [[.9 + Math.sin(q * 15) * .7, .7], [.2 - Math.sin(q * 15) * .7, .6]];
const SHADE = [[2.85, 2.05], [-.1, .2]];
const FIST = [[.8, .8], [-.1, .2]];          // falcon fist: forearm level in front of the chest
const FISTH = [[1.05, .75], [-.1, .2]];      // fist a little higher (presenting)
const FISTG = [[.8, .8], [.95, .55]];        // fist + back hand reaching to the falcon (hood / jess / feed)
const FISTUP = [[2.35, .15], [-.1, .2]];     // launching arm thrust up
function grip(p, u = 1) { circ(p[0], p[1], .08 * u, C.skin, .035); }
function tintNight(a = .5) { g.fillStyle = `rgba(10,16,48,${a})`; g.fillRect(0, 0, W, H); }
function feather(x, y, rot, s = 1) { g.save(); g.translate(X(x), Y(y)); g.rotate(rot); g.translate(-X(x), -Y(y)); shape([[x - .22 * s, y], [x - .05 * s, y + .07 * s], [x + .22 * s, y + .02 * s], [x + .05 * s, y - .06 * s]], FA.fbL, .02); line([x - .25 * s, y - .01 * s], [x + .22 * s, y + .02 * s], FA.fbD, .015); g.restore(); }
function featherBurst(x, y, q, n = 6, sd = 3) { if (q <= 0 || q >= 1) return; const r = mulberry(sd); for (let j = 0; j < n; j++) { const a = r() * 6.3, v = .8 + r() * 1.2; feather(x + Math.cos(a) * v * q, y + Math.sin(a) * v * q - q * q * .8, a + q * 4 * (r() - .5), .8); } }
function phone(x, y, flash) { rect(x - .12, y - .2, .24, .4, '#1E2430', .02); if (flash > 0) { g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y, 2.2, 'rgba(255,255,255,A)', .8 * flash); g.restore(); } }
const visitor = (x, y, lt, o = {}) => { shadow(x, y, .55, .22); return person(x, y, { h: 3.1, t: lt, head: 'cr', robe: o.robe || '#3E6FB0', armC: o.robe || '#3E6FB0', pants: '#2E3446', hair: '#2A2020', alive: true, ...o }); };
function kidB(x, y, lt, o = {}) { const h = o.h || 2.3; shadow(x, y, .45, .22); return person(x, y, { h, f: o.f || 1, t: lt, head: 'arab', robe: '#F4F1E8', pants: C.skin, beardC: C.skin, band: '#1A1414', alive: true, seed: o.seed ?? 2.2, ...o }); }
function friend(x, y, lt, o = {}) { const h = o.h || 3.3; shadow(x, y, .8, .3); return person(x, y, FALCONER({ h, f: o.f || 1, t: lt, alive: true, seed: o.seed ?? 4.1, ...o })); }
// forearm angle of the front arm (for the mangala cuff) from an arms array
const foreA = (ar, lean = 0) => ar[0][0] + ar[0][1] + lean;
// host + mangala + falcon on the front fist. o.fo = falcon options (null = no falcon), o.mang (default true)
function hostF(x, lt, o = {}) { const ar = o.arms || FIST; const f = o.f || 1;
  const r = host(x, o.y || 0, lt, { ...o, arms: ar });
  if (o.mang !== false) mangala(r.hf, foreA(typeof ar === 'function' ? ar(lt) : ar, o.lean || 0), f, (o.h || HH) / 1.8, { cuff: o.cuff });
  let fr2 = null; if (o.fo !== null) { const fo = o.fo || {}; fr2 = falcon(r.hf[0] + f * (fo.dx || 0), r.hf[1] + .1 + (fo.dy || 0), lt, { f, jess: true, ...fo }); if (o.jessTo) sabbouq(sag([r.hf[0], r.hf[1] + .12], o.jessTo, .2), .035); }
  return { ...r, fal: fr2 }; }
function hostC(x, y, lt, o = {}) { const r = host(x, y, lt, o); if (o.mang) { const ar = poseOf(o.arms || POSE.stand, lt); mangala(r.hf, foreA(ar, o.lean || 0), o.f || 1, (o.h || HH) / 1.8, { cuff: o.cuff }); } return r; }
const hostF_NC = (x, lt, o = {}) => hostF(x, lt, { ...o, cuff: false });
const hostC_NC = (x, y, lt, o = {}) => hostC(x, y, lt, { ...o, cuff: false });
function scene(s, lt, t) { const n = s.n, d = s.d; T = t; const L = n === 'loop' ? lt - d : lt; if (n === 'loop') T = t - DUR; const fn = SC[n]; if (fn) fn(L, d); }

// ---- desert camp: black tent, acacia, dallah by the hearth; ph = time of day (0 noon … .5 night) ----
function campBg(lt, o = {}) { const ph = o.ph ?? .04; const sk = skyPh(lt, ph); const nt = sk.night;
  dunes(lt, { night: nt, big: o.big ?? 1 }); layer(.7, () => { acacia(-17, 0, 4.2, lt, 1); acacia(19, 0, 3.6, lt, 2); }); if (o.ax !== false) acacia(o.ax ?? 7.5, 0, 3.6, lt, 4);
  tent(o.tx ?? -5, 0, o.ts ?? .9, lt, { night: nt, flap: o.flap || 0 }); sandGround({ night: nt });
  if (o.fire !== false) { campfire(o.fx ?? -3.6, 0, lt, nt > .05 ? 1 : .35); dallah((o.fx ?? -3.6) + 1.3, 0, .9); }
  if (o.wakr) wakr(o.wakr, 0, 1.2); sandBlow(lt, .15, nt ? .08 : .22);
  return sk; }
function dunesBg(lt, o = {}) { const sk = skyPh(lt, o.ph ?? .03); dunes(lt, { night: sk.night, big: o.big ?? 1.2 }); acacia(o.ax ?? 14, 0, 3.6, lt, 3); if (o.ax2 !== false) acacia(o.ax2 ?? -22, 0, 3, lt, 5); sandGround({ night: sk.night }); sandBlow(lt, .15, .25); return sk; }
function festBg(lt, o = {}) { skyPh(lt, .06); dunes(lt, { big: .9 }); layer(.6, () => { tent(-14, 0, .8, lt); tent(13, 0, .9, lt); tent(-1, 0, .7, lt); }); sandGround(); sandBlow(lt, .15, .18); }
// ---- hook + loop share one scene: frame 0 == last frame ----
function fistScene(L) {
  campBg(L, { ph: .04, wakr: 6.2 });
  // L<0 (loop): it dives at the lure hanging from his glove (front) → binds to the lure → steps up onto the fist → settles into frame 0
  // L>0 (hook): alert → bates (wings blast open, screech) → launches straight at the camera
  const ex = EXP(L, [[-3.6, 'happy'], [-2.0, 'joy'], [-.9, 'proud'], [.55, 'wide'], [1.2, 'worried']]);
  const ar = L < 1.2 ? GEST(L, [[-3.6, [[1.3, .25], [-.1, .2]]], [-1.4, FISTG], [-.8, FIST]]) : GEST(L, [[1.2, FIST], [1.32, 'shield']]);
  const cr = KEY(L, [[1.2, 0], [1.5, .3]]);
  const onFist = L > -1.4 && L < 1.2;
  const fo = onFist ? { wing: L > .45 ? 1 : KEY(L, [[-1.4, .9], [-1.0, 0]]), flap: L > .45 ? 1 : (L < -1.0 ? .5 : 0), fq: 15, lean: L > .45 ? KEY(L, [[.45, 0], [.9, .7], [1.2, .9]]) : KEY(L, [[-1.4, -.2], [-1.0, 0]]), mood: L > .25 ? 'wild' : (L < -.6 ? 'proud' : 'alert'), beak: L > .5 ? .3 + .7 * Math.abs(Math.sin(L * 9)) : 0, crest: L > .3 ? clamp((L - .3) / .2) : 0, look: L > .25 ? [1, .8] : [.4, .1], sacc: L > .25 ? 0 : 1, fluff: KEY(L, [[-.9, 0], [-.6, .7], [-.3, 0]]), tail: L > .45 ? 1 : 0, dy: L < -1.0 ? KEY(L, [[-1.4, -.5], [-1.0, 0]]) : 0, dx: L < -1.0 ? KEY(L, [[-1.4, .1], [-1.0, 0]]) : 0 } : null;
  const r = hostF(0, L, { arms: ar, expr: ex, look: L > .5 ? [1, .6] : (L < -1.4 ? [1, .5] : [1, .1]), sacc: L > .5 || L < -1.4 ? 0 : 1, crouch: cr, lean: L > 1.2 ? -.1 : 0, fo, mang: true });
  if (L < -1.4) { const lp = [r.hf[0] + .1 + Math.sin(L * 6) * .12 * clamp((-2.0 - L) / .5), r.hf[1] - .75]; line(r.hf, lp, '#E8DCC0', .03); talwah(lp[0], lp[1], Math.sin(L * 6) * .3 * clamp((-2.0 - L) / .5), 1.0);
    if (L < -2.0) { const q = clamp((L + 3.53) / 1.53); const sc = lerp(.5, 2.4, q * q); falcon(lerp(3.5, lp[0] + .2, q), lerp(8.5, lp[1] + 1.4, q), L, { mode: 'front', s: sc, wing: .7, flap: .4, legs: q > .6 ? 'grab' : undefined, fq: 10 }); }
    else falcon(lp[0], lp[1] + .05, L, { wing: KEY(L, [[-2.0, 1], [-1.6, .5]]), flap: .5, mood: 'proud', jess: true, lean: .25, look: [.4, -.5] }); }
  if (L > -1.45 && L < -1.0) { const q = clamp((L + 1.45) / .45); const lp = [lerp(r.hf[0] + .1, r.hb[0], q), lerp(r.hf[1] - .75, r.hb[1] - .5, q)]; talwah(lp[0], lp[1], 0, 1.0); line(r.hb, lp, '#E8DCC0', .03); }
  if (L > -1.4 && L < -.9) ell(r.hf[0] + .2, r.hf[1] + .12, .1, .06, '#8E4A3A', .02);
  if (L > 1.2) { const q = clamp((L - 1.2) / .55); const sc = lerp(1.0, 4.2, q * q); const tx = cam.x, ty = cam.y - .25; FG = () => { falcon(lerp(r.hf[0] + .4, tx, q), lerp(r.hf[1] + 1.0, ty, q), L, { mode: 'front', s: sc, wing: .5, flap: 1, fq: 16, beak: .8, legs: 'grab' }); featherBurst(r.hf[0] + .4, r.hf[1] + .8, clamp((L - 1.0) / .7), 7, 5); }; }
  if (L > .5 && L < 1.25) featherBurst(r.hf[0], r.hf[1] + .9, clamp((L - .55) / .7), 4, 9);
}
const SC = {
  // 1 «الصقر ينتفض على يدك… ويطير» — alert → bates → launches AT the camera (punch), host ducks
  hook(lt) { fistScene(lt); },
  // 2 «وما يلتفت لك» — he sprints after it, arm out; it shrinks into the sky
  flyoff(lt) { dunesBg(lt, { ax: 12 });
    const hx = KEY(lt, [[0, 0], [1.35, 4.6]], (q) => 1 - (1 - q) * (1 - q)); const run = lt < 1.35;
    hostC_NC(hx, 0, lt, { mang: true, walk: run, walkPh: WP(hx), arms: run ? runA(lt) : GEST(lt, [[1.35, runA(1.35)], [1.4, 'point'], [1.8, 'low']]), lean: run ? .18 : KEY(lt, [[1.35, .18], [1.6, -.05]]), expr: EXP(lt, [[0, 'wide'], [1.4, 'worried'], [1.8, 'sad']]), look: [1, .9], sacc: 0 });
    const q = clamp(lt / 2.0); falcon(lerp(4.6, 10, q), lerp(5.6, 9.2, q), lt, { mode: 'fly', s: lerp(1.5, .5, q), flap: 1, fq: 12, wing: .2, lean: -.35, mood: 'wild', jess: false });
    flock(lt, -6, 11, .8, 3, .5, 2); }, 
  // 3 «تعبت لين صدته… وراح!» — kneels, empty fist; a feather drifts onto his palm; he closes it, slaps the sand
  lost(lt) { campBg(lt, { ph: .06 });
    const ar = GEST(lt, [[0, [[1.1, .35], [-.1, .2]]], [1.25, [[1.0, .9], [-.1, .2]]], [1.55, [[.4, .2], [-.1, .2]]]]);
    const r = hostC_NC(0, 0, lt, { mang: true, crouch: .55, arms: ar, expr: EXP(lt, [[0, 'sad'], [1.25, 'angry'], [1.9, 'sad']]), look: lt < 1.2 ? [1, -.4] : [1, -.6], sacc: lt < 1.2 ? 0 : 1, lean: KEY(lt, [[1.4, 0], [1.6, .12], [2.1, .06]]), tears: lt > 1.8 });
    const q = clamp(lt / 1.0); if (lt < 1.25) feather(lerp(r.hf[0] + .9, r.hf[0], q) + Math.sin(lt * 5) * .25 * (1 - q), lerp(r.hf[1] + 2.4, r.hf[1] + .15, q), Math.sin(lt * 4) * .8 * (1 - q), 1.8);
    puff(r.hf[0], .05, clamp((lt - 1.6) / .5), .9, '220,180,120'); },
  // 4 «كيف تخلي طير وحشي يصيد لك، ويرجع ليدك؟» — WIDE#1 wild falcon circling over tiny him → keyed cut-in: he raises the empty fist, think → sly
  question(lt) { const wide = lt < 2.33; dunesBg(lt, { ph: .05, ax: 9, big: 1.3 });
    if (wide) { const a = lt * 1.6; falcon(Math.cos(a) * 3.0, 8.4 + Math.sin(a) * .8, lt, { mode: 'fly', s: 1.15, f: Math.sin(a) > 0 ? -1 : 1, flap: Math.sin(lt * 3) > .3 ? .9 : .15, fq: 11, wing: .3, lean: .1 });
      hostC_NC(0, 0, lt, { arms: GEST(lt, [[0, 'stand'], [.5, SHADE], [1.6, [[1.5, .3], [-.1, .2]]]]), expr: EXP(lt, [[0, 'worried'], [1.2, 'wide']]), look: [Math.cos(lt * 1.6) * .8, 1], sacc: 0, mang: true }); }
    else { const l2 = lt - 2.33; hostC_NC(0, 0, lt, { arms: GEST(l2, [[0, 'stand'], [.25, FIST], [1.0, 'think']]), expr: EXP(l2, [[0, 'think'], [1.05, 'sly']]), look: l2 < .9 ? [1, .1] : [1, .5], sacc: l2 < .9 ? 0 : 1, nod: l2 > 1.2 ? .5 : 0, mang: true });
      flock(lt, -3, 9, .6, 2, .5, 4); } },
  // 5 «أول ما تمسكه، يرفرف ويصرخ» — fresh wild falcon on his cuffed fist, wings beating, screaming, feathers fly; he leans back; it stays on the fist
  grab(lt) { campBg(lt, { ph: .07 });
    const lean = KEY(lt, [[0, .3], [.3, .7], [1.0, .45], [1.6, .85], [2.3, .6], [3.0, .75]]);
    const ar = GEST(lt, [[0, FIST], [1.6, [[.6, .9], [-.4, .3]]]]);
    const r = hostF_NC(0, lt, { arms: ar, lean: KEY(lt, [[0, 0], [1.6, -.14]]), expr: EXP(lt, [[0, 'wide'], [1.6, 'worried']]), look: [1, .3], sweat: lt > 1.2,
      fo: { wing: 1, flap: 1, fq: 16, lean, mood: 'wild', beak: .2 + .8 * Math.abs(Math.sin(lt * 7)), crest: 1, tail: 1, look: [1, -.2], sacc: 0, jess: false } });
    featherBurst(r.hf[0] + .4, r.hf[1] + .8, fr(lt / 1.1), 5, Math.floor(lt / 1.1) + 2); }, 
  // 6 «وكل شي حوله يخوفه» — close on its head: tent cloth flaps (.4), a goat bleat (.9, head whips), a kid runs past (1.5)
  scared(lt) { campBg(lt, { ph: .07, flap: sinp(lt, .3, 1.2), tx: -1.5, fire: false });
    if (lt > .8 && lt < 1.5) pigeon(lerp(4, -2, (lt - .8) / .7), 3.9 + Math.sin(lt * 9) * .1, lt, { fly: .01, f: -1 });
    if (lt > 1.4) sandBlow(lt * 3, 2.2, .6 * sinp(lt, 1.4, 2.06), 9);
    const look = lt < .4 ? [.6, 0] : lt < .9 ? [-1, .2] : lt < 1.45 ? [1, .4] : [-.8, -.4];
    hostF_NC(0, lt, { arms: FIST, expr: 'worried', look: [1, .3], jess: false,
      fo: { jess: false, mood: 'scared', look, sacc: .3, crest: .6 + .4 * pulse(lt, .9, .05, .5), hx: (lt > .4 && lt < .55 ? -.04 : 0) + (lt > .9 && lt < 1.05 ? .05 : 0) + (lt > 1.45 && lt < 1.6 ? -.04 : 0), fluff: .3 * pulse(lt, 1.45, .05, .4), beak: .5 * pulse(lt, .95, .05, .4), hy: -.03 * pulse(lt, 1.5, .05, .4) } }); },
  // 7 «فتغطي عيونه بالبرقع… ويهدأ» — back hand slips the leather burqa down over its head (contact), tugs the tie; it goes still, rouses; ✓
  hood(lt) { campBg(lt, { ph: .08 });
    const k = KEY(lt, [[0, 0], [.35, 0], [1.0, 1]]); const ar = GEST(lt, [[0, [[.8, .8], [1.9, .1]]], [1.0, [[.8, .8], [1.5, .5]]], [1.6, FIST]]);
    const r = hostF_NC(0, lt, { arms: ar, expr: EXP(lt, [[0, 'think'], [1.6, 'calm'], [2.0, 'happy']]), look: [1, .3], sacc: 0,
      fo: { mood: lt < 1.0 ? 'scared' : 'calm', look: [.2, .8], hood: k, fluff: KEY(lt, [[1.5, 0], [1.8, .8], [2.3, .2]]), wing: .3 * pulse(lt, .5, .05, .3), flap: .5 } });
    const hc = r.fal.hc; if (k < .99) { grip([hc[0] - .05, hc[1] + .25 + (1 - k) * .35]); } else if (lt < 1.6) grip([hc[0] - .2, hc[1] + .05]);
    markPill(true, .78, .3, clamp((lt - 2.0) / .3)); },
  // 8 «بس إذا شاف طير، ينتفض وينقضّ عليه» — he lifts the hood (.2); pigeons cross (.8); it launches after them (1.3) and is gone; empty fist ✗ (2.2)
  bate(lt) { campBg(lt, { ph: .08 }); for (let j = 0; j < 4; j++) pigeon(lerp(-7, 10, clamp((lt - .3) / 2.2)) + j * 1.1, 6.4 + (j % 2) * .6, lt + j * .2, { fly: .01 });
    const tw = pulse(lt, .9, .06, .5) + pulse(lt, 1.6, .06, .5);
    const ar = GEST(lt, [[0, FIST], [1.0, [[.8, .8], [1.8, .35]]], [2.2, [[.8, .8], [1.8, .35 + Math.sin(lt * 9) * .12]]]]);
    const r = hostF_NC(0, lt, { arms: ar, expr: EXP(lt, [[0, 'calm'], [.7, 'worried'], [1.8, 'think']]), look: lt < 1.7 ? [.6, 1] : [1, .1], sacc: 0, tilt: lt > 2.2 ? Math.sin(lt * 9) * .08 : 0,
      fo: { hood: 1, jess: false, mood: 'alert', crest: tw, wing: tw * .8, flap: 1, fq: 16, lean: -tw * .25, hx: tw * .04, look: [.3, 1] } });
    if (lt > 1.0) grip([r.fal.hc[0] - .15, r.fal.hc[1] + .25]); },
  // 9 «فتركّب له رباطين برجوله» — next day: hooded falcon; close on the legs: he fits a leather strap on each leg (.3 / 1.2)
  straps(lt) { campBg(lt, { ph: .03 });
    const r = hostF_NC(0, lt, { arms: GEST(lt, [[0, [[.8, .8], [1.05, .7]]], [.9, [[.8, .8], [1.15, .6]]]]), expr: EXP(lt, [[0, 'think'], [1.6, 'calm']]), look: [1, -.6], sacc: 0,
      fo: { hood: 1, mood: 'calm', jess: false } });
    const ft = [r.hf[0], r.hf[1] + .12];
    for (const [sg, t0] of [[-1, .3], [1, 1.2]]) { const w = clamp((lt - t0) / .5); if (w <= 0) continue; const a = [ft[0] + sg * .085, ft[1] + .05]; rect(a[0] - .05, a[1] - .02, .1, .07 * w + .01, '#6E3A1A', .02); line([a[0], a[1] - .02], [a[0] - .02, a[1] - .02 - .16 * w], '#6E3A1A', .045); }
    const hp = lt < 2.0 ? [ft[0] + (lt < 1.2 ? -.085 : .085) + Math.cos(lt * 12) * .06, ft[1] + .05 + Math.sin(lt * 12) * .03] : r.hb; grip(hp, 1.2); }, 
  // 10 «وتشبّك فيها السبوق قبل تفك البرقع» — he clips the braided sabbouq to both straps, wraps it round his fingers (1.0), then lifts the hood (1.8)
  clip(lt) { campBg(lt, { ph: .04 });
    const k = KEY(lt, [[0, 1], [1.75, 1], [2.15, 0]]);
    const r = hostF_NC(0, lt, { arms: GEST(lt, [[0, [[.8, .8], [1.1, .65]]], [1.0, [[.8, .8], [.4, .9]]], [1.6, [[.8, .8], [1.6, .4]]], [2.3, FIST]]), expr: EXP(lt, [[0, 'calm'], [1.0, 'proud'], [2.2, 'sly']]), look: [1, .1],
      fo: { hood: k, mood: 'alert', look: [.6, .2], blinkAt: 2.25, jess: true } });
    const ft = [r.hf[0], r.hf[1] + .02]; const c = clamp(lt / .9);
    sabbouq(sag(ft, lt < 1.0 ? [lerp(ft[0] + .5, ft[0], c), ft[1] - .3] : [r.hf[0] - .1, r.hf[1] - .05], .12), .035);
    if (lt < 1.0) grip([lerp(ft[0] + .5, ft[0], c), ft[1] - .3], 1.2);
    if (lt > 1.75 && lt < 2.5) { const hc = r.fal.hc; const q = clamp((lt - 1.75) / .4); const hp = [hc[0] + .05 + q * .5, hc[1] + .1 + q * .8]; hoodOn(hp, .2, 1, 1, lt); grip([hp[0], hp[1] + .12]); } },
  // 11 «وأنت تقرر متى تطلقه» — it bates (.3), the sabbouq holds (.7), it flaps back to the fist (1.3); he nods ✓
  decide(lt) { campBg(lt, { ph: .09 }); for (let j = 0; j < 3; j++) pigeon(lerp(-6, 9, clamp(lt / 1.6)) + j * 1.1, 6.2 + (j % 2) * .5, lt + j * .2, { fly: .01 });
    const lean = KEY(lt, [[0, 0], [.3, .2], [.7, 1.1], [1.0, 1.0], [1.3, .1], [1.6, 0]]);
    const r = hostF(0, lt, { arms: GEST(lt, [[0, FIST], [.7, [[.75, .85], [.6, .9]]], [1.5, [[.8, .8], [.2, .4]]]]), expr: EXP(lt, [[0, 'calm'], [.4, 'wide'], [1.4, 'proud']]), look: [1, .4], nod: lt > 1.6 ? .6 : 0, cuff: false,
      fo: { lean, wing: lt > .25 && lt < 1.45 ? 1 : 0, flap: 1, fq: 16, mood: lt < 1.3 ? 'wild' : 'alert', look: [.6, 1], sacc: 0, beak: .5 * pulse(lt, .7, .05, .4), tail: lean > .3 ? 1 : 0, bell: true } });
    const ft = [r.hf[0] + Math.sin(lean) * .3, r.hf[1] + .15]; sabbouq(sag(ft, [r.hf[0] - .05, r.hf[1] - .02], lt > .65 && lt < 1.2 ? 0 : .1), .03);
    markPill(true, .78, .3, clamp((lt - 1.6) / .3)); },
  // 12 «بس مخالبه حادة، وتغرز في يدك» — bare fist (no cuff, no glove): talons squeeze (.5), he winces, hand trembles (1.2), eyes water (2.0)
  talons(lt) { campBg(lt, { ph: .1 });
    const shake = lt > 1.2 && lt < 2.0 ? Math.sin(lt * 40) * .02 : 0; const ar = GEST(lt, [[0, [[.8, .8 + shake], [-.1, .2]]], [1.2, [[.8, .8 + shake], [.4, 1.6]]]]);
    const r = host(0, 0, lt, { arms: ar, expr: EXP(lt, [[0, 'calm'], [.55, 'angry'], [2.0, 'sad']]), look: [1, -.5], sacc: 0, tears: lt > 2.0, sweat: lt > .8 });
    mangala(r.hf, foreA(poseOf(ar, lt)), 1, HU, { cuff: false });
    const st = clamp(lt / .45); const wr = [r.hf[0] - .42, r.hf[1] + .02];
    falcon(lerp(r.hf[0], wr[0], st), lerp(r.hf[1] + .1, wr[1] + .1, st) + Math.sin(Math.PI * st) * .12, lt, { mood: 'alert', jess: true, hx: shake * 2, look: [.5, -.2], wing: st < 1 ? .4 : 0, flap: .4 });
    const pq = clamp((lt - .5) / .2); if (pq > 0) for (let j = 0; j < 5; j++) { const a = -2.6 + j * .45; const rr = .22 + .03 * Math.sin(lt * 20 + j); line([wr[0] + Math.cos(a) * rr, wr[1] + Math.sin(a) * rr], [wr[0] + Math.cos(a) * (rr + .14), wr[1] + Math.sin(a) * (rr + .14)], `rgba(255,255,255,${.95 * pq})`, .035); }
    arcs(wr[0] - .1, wr[1], fr(lt * 1.5) * (lt > .5 ? 1 : 0), .5, -1, '255,240,200'); },
  // 13 «فتلبس المنقلة على ساعدك» — the falcon waits on the perch; he pulls the cloth cuff up his forearm (contact) and the glove on (1.4)
  mangala(lt) { campBg(lt, { ph: .1 });
    const P0 = wakr(2.6, 0, 1.25); falcon(P0[0], P0[1], lt, { f: -1, mood: 'alert', jess: true, look: [-.6, -.2] });
    const ar = GEST(lt, [[0, [[.7, .7], [.9, .7]]], [1.3, FIST]]);
    const r = host(0, 0, lt, { arms: ar, expr: EXP(lt, [[0, 'think'], [1.4, 'happy']]), look: lt < 1.3 ? [1, -.5] : [1, .2] });
    const k = clamp(lt / 1.1); const a = foreA(poseOf(ar, lt)); const dx = -Math.sin(a), dy = Math.cos(a);
    const hfk = [r.hf[0] + dx * .25 * (1 - k) * HU, r.hf[1] + dy * .25 * (1 - k) * HU]; mangala(hfk, a, 1, HU, { glove: lt > 1.4 }); if (lt > 1.4) mangala(r.hf, a, 1, HU);
    if (lt < 1.3) grip(r.hb); }, 
  // 14 «قماش يحمي يدك من مخالبه» — close: the falcon steps up (.2) and grips the cloth cuff; he flexes, no pain, grin (1.2)
  cuffok(lt) { campBg(lt, { ph: .1 });
    const P0 = [2.0, 2.6]; const st = clamp((lt - .1) / .5);
    const r = hostC(0, 0, lt, { mang: true, arms: FIST, expr: EXP(lt, [[0, 'worried'], [.7, 'happy'], [1.3, 'joy']]), look: [1, -.3], sacc: 0, hop: lt > 1.3 ? Math.abs(Math.sin((lt - 1.3) * 8)) * .03 : 0 });
    const fp = [lerp(P0[0], r.hf[0], st), lerp(P0[1], r.hf[1] + .1, st) + Math.sin(Math.PI * st) * .3];
    falcon(fp[0], fp[1], lt, { mood: 'alert', jess: true, wing: st < 1 ? .6 : 0, flap: .6, look: [.4, -.4] });
    if (lt > .7) for (let j = 0; j < 3; j++) star(r.hf[0] + .6 + j * .25, r.hf[1] + .4 + Math.sin(lt * 4 + j) * .1, .07 * clamp((lt - .7) / .3), '#FFE89A'); }, 
  // 14 «بس للحين يخاف منك، وما يرتاح» — he leans in; it leans away, wings half open, hisses (.55); he backs off (1.6)
  afraid(lt) { campBg(lt, { ph: .12 });
    const hl = KEY(lt, [[0, 0], [.5, .14], [1.6, .14], [2.0, -.06]]);
    hostF(KEY(lt, [[0, 0], [.5, .2], [1.6, .2], [2.0, -.1]]), lt, { arms: FIST, lean: hl, expr: EXP(lt, [[0, 'happy'], [.6, 'wide'], [1.7, 'worried']]), look: [1, -.1], tilt: hl > .1 ? .08 : 0,
      fo: { mood: 'scared', lean: KEY(lt, [[0, 0], [.5, -.45], [1.8, -.4], [2.4, -.15]]), wing: KEY(lt, [[.45, 0], [.6, .55], [1.8, .5], [2.3, .1]]), flap: .15, beak: .9 * sinp(lt, .5, 1.5), crest: .9, look: [-.2, .5], sacc: .4 } }); },
  // 15 «فتشيله على يدك يوم ورا يوم» — time-lapse: sun races, dusk, campfire night, dawn — he walks it round the camp; it grows calmer
  days(lt, d) { const ph = KEY(lt, [[0, .02], [d, .98]], (q) => q); const sk = campBg(lt, { ph, fx: 0 });
    const hx = KEY(lt, [[0, -2.2], [d, 2.2]], (q) => q);
    hostF(hx, lt, { walk: true, walkPh: WP(hx + 2.2), arms: FIST, expr: EXP(lt, [[0, 'calm'], [1.4, 'think'], [2.4, 'happy']]), look: [1, .2],
      fo: { mood: lt < 1.0 ? 'scared' : lt < 2.0 ? 'alert' : 'calm', fluff: clamp((lt - 1.9) / .6) * .6, look: [-.2, .1], crest: lt < 1.0 ? .5 : 0 } });
    if (sk.night > .05) darkness(0, 1.2, 12, .65 * sk.night, '6,8,24'); },
  // 16 «وتطعّمه من قفازك» — a small piece in the GLOVED hand: it snatches (.5), tears (1.0), gulps (1.5); he smiles softly
  feed(lt) { campBg(lt, { ph: .12 });
    const ar = GEST(lt, [[0, FIST], [.15, [[.8, .8], [2.0, .25]]], [1.3, [[.8, .8], [1.7, .4]]]]);
    const r = hostF(0, lt, { arms: ar, expr: EXP(lt, [[0, 'calm'], [1.0, 'happy']]), look: [1, .1], sacc: 0,
      fo: { mood: 'alert', lean: KEY(lt, [[0, 0], [.4, .25], [.6, .2], [1.0, .1], [1.2, .2], [1.5, 0]]), hy: KEY(lt, [[1.5, 0], [1.65, .06], [1.8, 0]]), bob: lt > .6 && lt < 1.2 ? 1 : 0, look: [.6, -.6], sacc: 0, beak: .6 * pulse(lt, .95, .05, .25) } });
    circ(r.hb[0], r.hb[1], .17, '#8A5A34', .03); line([r.hb[0] - .1, r.hb[1] - .05], [r.hb[0] + .1, r.hb[1] - .05], '#5E3A22', .03);
    if (lt < .55) ell(r.hb[0] + .08, r.hb[1] + .12, .12, .07, '#8E4A3A', .025);
    else if (lt < 1.1) ell(r.fal.hc[0] + .25, r.fal.hc[1] - .25, .08, .05, '#8E4A3A', .02); }, 
  // 17 «يعرف إن يدك يعني أكل… ويرتاح لك» — it fluffs, eyes half shut, foot tucked; he strokes its chest with a feather (1.2); nods (2.0)
  bond(lt) { campBg(lt, { ph: .14 });
    const r = hostF(0, lt, { arms: GEST(lt, [[0, FIST], [1.0, [[.8, .8], [1.25, .75]]]]), expr: EXP(lt, [[0, 'calm'], [1.2, 'happy'], [2.0, 'proud']]), look: [1, -.1], nod: lt > 2.0 ? .6 : 0,
      fo: { mood: lt < .8 ? 'alert' : 'sleepy', fluff: KEY(lt, [[0, .1], [.6, .9]]), legs: lt > .7 ? 'tuck' : 'perch', look: [-.3, 0] } });
    if (lt > 1.0) { const st = Math.sin((lt - 1.0) * 6) * .12; const fp = [r.fal.body[0] + .3, r.fal.body[1] + st]; feather(fp[0], fp[1], -1.1, 1.2); grip([fp[0] - .1, fp[1] - .25]); } },
  // 18 «بعدين تربطه بخيط طويل» — the perch in the sand; he kneels and knots a long line to the sabbouq (1.2), stands (1.8)
  creance(lt) { dunesBg(lt, { ph: .03, ax: 7 });
    const P0 = wakr(1.2, 0, 1.2); falcon(P0[0], P0[1], lt, { f: -1, mood: 'alert', jess: true, look: [-.6, -.4], fluff: .2 });
    const kn = KEY(lt, [[0, .5], [1.6, .5], [2.0, 0]]);
    const r = hostC(-1.0, 0, lt, { crouch: kn, arms: GEST(lt, [[0, [[1.5, .2], [1.3, .3]]], [1.2, [[1.3, .1], [.9, .3]]], [1.8, [[.4, .3], [-.1, .2]]]]), expr: EXP(lt, [[0, 'think'], [1.3, 'calm']]), look: [1, -.3], mang: true });
    const coil = [-2.6, .05]; for (let i = 0; i < 4; i++) ell(coil[0], coil[1] + i * .03, .5 - i * .05, .12, null, .03); sabbouq(sag([P0[0] - .05, P0[1] - .18], lt < 1.8 ? r.hf : [r.hf[0], r.hf[1]], .3), .025);
    line(lt < 1.8 ? r.hf : r.hf, coil, '#E8DCC0', .025); grip(r.hf); },
  // 19 «وتناديه من مسافة قريبة» — he steps back, holds out the fist with meat, whistles; it flies the short line to him (1.0–1.6)
  call(lt) { dunesBg(lt, { ph: .03, ax: 9 });
    const P0 = wakr(-.2, 0, 1.2); const st = clamp((lt - 1.0) / .5);
    const ar = GEST(lt, [[0, 'stand'], [.5, FIST]]);
    const r = hostC(2.2, 0, lt, { mang: true, f: -1, arms: ar, expr: EXP(lt, [[0, 'calm'], [.6, 'think'], [1.55, 'joy']]), look: [1, -.1], talk: lt > .55 && lt < .85 ? .3 : 0 });
    if (lt > .5) ell(r.hf[0] - .1, r.hf[1] + .12, .1, .06, '#8E4A3A', .02);
    const fp = st <= 0 ? P0 : [lerp(P0[0], r.hf[0], st), lerp(P0[1], r.hf[1] + .1, st) + Math.sin(Math.PI * st) * .5];
    falcon(fp[0], fp[1], lt, { f: 1, mood: st >= 1 ? 'calm' : 'alert', jess: true, look: [1, -.2], wing: st > 0 && st < 1 ? 1 : (st >= 1 ? clamp(1 - (lt - 1.5) / .3) : 0), flap: 1, lean: st > 0 && st < 1 ? -.2 : (st >= 1 ? KEY(lt, [[1.6, 0], [1.8, .3], [2.2, .1]]) : 0), bob: lt > 1.8 ? .8 : 0 });
    sabbouq([[fp[0], fp[1] - .05], [fp[0] - .1, fp[1] - .25]], .025); line([fp[0] - .1, fp[1] - .25], [-2.2, .05], '#E8DCC0', .025);
    if (lt > .55 && lt < .85) arcs(r.hc[0] - .6, r.hc[1] - .2, (lt - .55) / .3, .5, -1); },
  // 20 «وكل يوم تبعد أكثر… وهو يجيك أسرع» — WIDE#2: far from the perch; it flies the whole line across the dunes; sun moves (days)
  farther(lt, d) { dunesBg(lt, { ph: KEY(lt, [[0, .02], [d, .1]]), ax: 1, ax2: -16 });
    const P0 = wakr(-10, 0, 1.2); const hx = 7;
    const thr = clamp((lt - .3) / .4); const lp = [lerp(hx - .8, hx - 2.2, thr), .25 + Math.sin(Math.PI * thr) * 1.2];
    const r = hostC(hx, 0, lt, { mang: true, f: -1, arms: GEST(lt, [[0, [[.4, .3], [2.4, .3]]], [.3, [[.4, .3], [1.3, .2]]], [.8, 'stand']]), expr: EXP(lt, [[0, 'calm'], [2.6, 'joy']]), look: [1, .1], talk: lt > .7 && lt < 1.0 ? .3 : 0 });
    line(r.hb, lp, '#E8DCC0', .03); talwah(lp[0], lp[1], thr * 3, 1.0);
    const st = clamp((lt - .9) / 2.0); const fp = [lerp(P0[0], lp[0], ease2(st)), lerp(P0[1], lp[1] + .1, st) + Math.sin(Math.PI * st) * 2.2];
    if (st > 0 && st < 1) falcon(fp[0], fp[1] + .5, lt, { mode: 'fly', s: 1.1, flap: 1, fq: 13, lean: -.05, legs: st > .8 ? 'grab' : undefined }); else falcon(fp[0], fp[1], lt, { f: st >= 1 ? 1 : 1, mood: 'alert', jess: true, wing: st >= 1 ? clamp(1 - (lt - 2.9) / .3) : 0, flap: .4, lean: st >= 1 ? .4 : 0 });
    g.setLineDash([.25 * cam.s, .18 * cam.s]); line([fp[0], fp[1] + .1], [P0[0] - 1, .05], 'rgba(255,248,230,.8)', .04); g.setLineDash([]); },
  // 21 «بس الصيد بالسما، مو على يدك» — he looks up at birds high above; the falcon looks up too; he scratches his head (1.0)
  sky(lt) { dunesBg(lt, { ph: .04, ax: 10 }); flock(lt, -4, 10.5, .9, 4, .6, 6);
    hostF(0, lt, { arms: GEST(lt, [[0, FIST], [1.0, [[.8, .8], [2.9, 1.9 + Math.sin(lt * 14) * .15]]]]), expr: EXP(lt, [[0, 'wide'], [1.0, 'think']]), look: [.6, 1], sacc: 0, tilt: -.1,
      fo: { mood: 'alert', look: [.2, 1], sacc: .3, crest: .5 } }); },
  // 22 «فتلوّح بالتلواح: جناحين مربوطة بحبل» — he pulls the lure from his bag (.3) and shows it (1.0); the falcon's head snaps to it (1.4)
  lure(lt) { dunesBg(lt, { ph: .1, ax: 10 });
    talwah(1.6, .22, 0, 1.3); line([1.6, .22], [-.4, 1.6], '#E8DCC0', .03);
    const r = hostC(-.6, 0, lt, { mang: true, crouch: .5, arms: GEST(lt, [[0, [[.9, .4], [-.1, .2]]], [.8, [[1.3, .2], [-.1, .2]]]]), expr: EXP(lt, [[0, 'calm'], [1.0, 'happy']]), look: [1, -.5], sacc: 0, nod: lt > 1.4 ? .5 : 0 });
    if (lt > .8) ell(r.hf[0] + .12, r.hf[1] + .1, .1, .06, '#8E4A3A', .02);
    falcon(1.6, .25, lt, { f: -1, mood: lt > .9 ? 'calm' : 'proud', wing: KEY(lt, [[0, .7], [.5, 0]]), flap: .3, lean: KEY(lt, [[0, .4], [.9, .4], [1.2, .6], [1.6, .2]]), look: lt > .8 ? [-1, -.2] : [-.3, -.8], sacc: 0, bob: lt > 1.2 && lt < 1.7 ? 1 : 0, jess: true }); },
  // 23 «كأنها طير» — he swings it round overhead; it reads like a flying bird; the falcon on the perch leans in, ready (2.0)
  swing(lt) { dunesBg(lt, { ph: .04, ax: 11 });
    const P0 = wakr(4.8, 0, 1.2); falcon(P0[0], P0[1], lt, { f: -1, mood: lt > 1.9 ? 'wild' : 'alert', bob: lt > 1.0 ? .6 : 0, lean: lt > 1.9 ? .35 : 0, crest: .8, look: [-.6, .8], sacc: 0, jess: true });
    const sp = KEY(lt, [[0, 0], [.3, 0], [1.2, 1], [3.7, 1.6]]); const a = lt * 7 * sp;
    const r = hostC(0, 0, lt, { mang: true, arms: GEST(lt, [[0, FIST], [.3, [[.8, .8], [2.75, .25]]]]), expr: EXP(lt, [[0, 'calm'], [1.2, 'joy']]), look: [1, .6] });
    const c0 = [r.hb[0], r.hb[1] + .3], R2 = 1.7 * clamp(sp * 1.2); const lp = [c0[0] + Math.cos(a) * R2, c0[1] + Math.sin(a) * R2 * .45 + .2];
    line(r.hb, lp, '#E8DCC0', .03); talwah(lp[0], lp[1], a + 1.57, 1.0); grip(r.hb);
    if (sp > .5) arcs(c0[0], c0[1] + .2, fr(lt * 2.3), 1.1, 1, '255,250,235'); },
  // 24 «ينقض عليه وتسحبه» — it stoops at the lure / at us (.8 punch); he yanks it away (.9); it overshoots and banks (1.2)
  stoop(lt) { dunesBg(lt, { ph: .04, ax: 9 });
    const yank = clamp((lt - .85) / .2);
    const r = hostC(-2.2, 0, lt, { arms: GEST(lt, [[0, [[1.3, .2], [-.1, .2]]], [.85, [[.5, .4], [-.1, .2]]]]), lean: yank > 0 ? -.12 * yank : 0, expr: EXP(lt, [[0, 'sly'], [.9, 'joy']]), look: [1, .2], mang: true });
    const lp = [lerp(r.hf[0] + 2.4, r.hf[0] - .6, yank), lerp(.4, 1.6, yank)]; line(r.hf, lp, '#E8DCC0', .03); talwah(lp[0], lp[1], yank * 2, 1.0); grip(r.hf);
    if (lt < .9) { const q = clamp(lt / .9); const sc = lerp(.6, 2.6, q * q); falcon(lerp(5, lp[0] + .4, q), lerp(9, lp[1] + 1.4, q), lt, { mode: 'front', s: sc * .8, wing: .2, flap: .2, legs: q > .6 ? 'grab' : undefined, beak: .3 }); }
    else { const q = clamp((lt - .9) / 1.1); falcon(lerp(1.0, 6.5, q), lerp(1.2, 5.5, q * q), lt, { mode: 'fly', s: 1.4, flap: 1, fq: 14, lean: -.6, legs: q < .3 ? 'grab' : undefined }); featherBurst(1.0, 1.2, q * 1.5, 3, 7); } },
  // 25 «فيتعلم يعيد لين يمسكه» — pass, pass, then it binds to the lure (1.4) and lands mantling over it; he claps; ✓
  again(lt) { dunesBg(lt, { ph: .05, ax: 10 });
    const sw = lt < 1.4 ? Math.sin(lt * 6) : 0; const lp = lt < 1.4 ? [1.2 + sw * 2.2, .4 + Math.abs(Math.cos(lt * 6)) * 1.4] : [2.2, .2];
    const r = hostC(-2.6, 0, lt, { arms: lt < 1.4 ? [[1.3 + sw * .25, .2], [-.1, .2]] : POSE.clap(lt), expr: EXP(lt, [[0, 'sly'], [1.45, 'joy']]), look: [1, .1], mang: true });
    if (lt < 1.4) { line(r.hf, lp, '#E8DCC0', .03); talwah(lp[0], lp[1], sw, 1.0); grip(r.hf); }
    if (lt < 1.4) { const k = lt < .7 ? lt / .7 : (lt - .7) / .7; const dir = lt < .7 ? 1 : -1; falcon(lerp(-6 * dir + 1.2, 6 * dir + 1.2, k), 2.2 + Math.sin(k * 3.14) * -.9, lt, { mode: 'fly', s: 1.15, f: dir, flap: 1, fq: 14, lean: .1, legs: Math.abs(k - .5) < .15 ? 'grab' : undefined }); }
    else { talwah(2.2, .25, 0, 1.0); line([2.2, .25], [r.hf[0], r.hf[1]], '#E8DCC0', .025); falcon(2.2, .25, lt, { f: -1, mood: 'proud', wing: KEY(lt, [[1.4, 1], [1.8, .7]]), flap: .2, lean: .5, tail: 1, look: [-.5, -.6], sacc: 0 }); puff(2.2, .05, clamp((lt - 1.4) / .5), .8, '220,180,120'); }
    markPill(true, .78, .3, clamp((lt - 1.75) / .3)); },
  // 26 «وإذا صار يرجع لك على طول» — one call: it comes straight back and lands on the cuff (1.4), wings braking; he nods
  ret(lt) { dunesBg(lt, { ph: .05, ax: -13 });
    const ar = GEST(lt, [[0, 'stand'], [.2, [[1.3, .2], [-.1, .2]]], [2.1, FIST]]); const st = clamp((lt - .3) / 1.4);
    const r = hostC(1.5, 0, lt, { mang: true, f: -1, arms: ar, expr: EXP(lt, [[0, 'calm'], [1.75, 'joy'], [2.4, 'proud']]), look: [1, .1], nod: lt > 2.6 ? .6 : 0 });
    const lp = lt < 2.1 ? [r.hf[0] - .15 + Math.sin(lt * 7) * .15 * (1 - st), r.hf[1] - .7] : [r.hf[0], r.hf[1] + .1];
    if (lt < 2.1) { line(r.hf, lp, '#E8DCC0', .03); talwah(lp[0], lp[1], Math.sin(lt * 7) * .4 * (1 - st), 1.0); }
    if (st < 1) falcon(lerp(-8, lp[0] + .2, st), lerp(5.5, lp[1] + .5, st), lt, { mode: 'fly', s: 1.1, f: 1, flap: st > .8 ? 1 : .7, fq: 14, wing: st > .8 ? .8 : 0, lean: st > .8 ? -.8 : 0, legs: st > .7 ? 'grab' : undefined });
    else if (lt < 2.1) falcon(lp[0], lp[1] + .05, lt, { f: -1, wing: KEY(lt, [[1.7, 1], [2.0, .3]]), flap: .5, mood: 'proud', jess: true, lean: .2 });
    else { falcon(r.hf[0], r.hf[1] + .1, lt, { f: -1, mood: 'calm', jess: true, look: [-.6, 0], bob: lt > 2.3 && lt < 2.8 ? 1 : 0 }); }
    if (lt > 1.9 && lt < 2.6) ell(r.hf[0] - .15, r.hf[1] + .15, .1, .06, '#8E4A3A', .02); },
  // 27 «تفك الخيط… ويطير حر» — he unclips the line (.3), launches it (.8); it climbs into open sky; camera tilts up with it
  free(lt) { dunesBg(lt, { ph: .05, ax: 9 });
    const ar = GEST(lt, [[0, [[.8, .8], [1.0, .6]]], [.55, FIST], [.8, FISTUP]]);
    const r = hostF(0, lt, { arms: ar, expr: EXP(lt, [[0, 'calm'], [.8, 'joy']]), look: lt < .8 ? [1, -.3] : [.6, 1], sacc: 0, fo: lt < .85 ? { mood: 'alert', look: [.3, .6], wing: lt > .7 ? 1 : 0, flap: 1 } : null });
    if (lt < .55) { grip(r.hb); line(r.hb, [r.hb[0] - .3, .05], '#E8DCC0', .025); } else line([-.5, .05], [-2.5, .05], '#E8DCC0', .025);
    if (lt >= .85) { const q = clamp((lt - .85) / 1.37); falcon(r.hf[0] + q * 3.5, r.hf[1] + .6 + q * 5.2, lt, { mode: 'fly', s: lerp(1, 1.4, q), flap: 1, fq: 13, lean: -.9, jess: true }); } },
  // 28 «ويصير شريكك بالمقناص» — dawn hunt: hooded falcon; he slips the hood (1.0), releases from the fist (1.5)
  partner(lt) { dunesBg(lt, { ph: .82, ax: 12 });
    const k = KEY(lt, [[0, 1], [.9, 1], [1.2, 0]]); const ar = GEST(lt, [[0, FIST], [.85, FISTG], [1.25, FIST], [1.5, FISTUP]]);
    const r = hostF(0, lt, { arms: ar, expr: EXP(lt, [[0, 'calm'], [1.0, 'sly'], [1.5, 'joy']]), look: [1, .2], fo: lt < 1.55 ? { hood: k, mood: lt > 1.2 ? 'wild' : 'calm', look: [1, 0], sacc: 0, crest: lt > 1.2 ? 1 : 0 } : null });
    if (lt > .9 && lt < 1.4) { const q = clamp((lt - .9) / .3); const hp = [r.hf[0] + .1 + q * .5, r.hf[1] + 1.3 + q * .9]; hoodOn(hp, .17, 1, 1, lt); grip([hp[0], hp[1] + .1]); }
    if (lt >= 1.55) { const q = clamp((lt - 1.55) / .57); falcon(r.hf[0] + q * 4, r.hf[1] + .6 + q * 1.2, lt, { mode: 'fly', s: 1.05, flap: 1, fq: 15, lean: -.3, jess: true }); } },
  // 29 «يطارد الحبارى، ويرجع ليدك» — tracking: a houbara flushes and runs/flies low, the falcon closes in; it slips over a dune crest; the falcon swings back to his fist (2.2)
  chase(lt) { dunesBg(lt, { ph: .85, ax: 26, ax2: 6 });
    const hq = clamp(lt / 1.5); houbara(lerp(4, 15.5, hq), 0, lt, { s: 1.2, run: hq < .35 ? 1 : 0, fly: hq < .35 ? 0 : clamp((hq - .35) / .2) * (1 - clamp((hq - .85) / .15) * .7) });
       // near dune crest (the houbara dips behind it)
    const r = hostF(19.5, lt, { f: -1, arms: GEST(lt, [[0, 'stand'], [1.5, [[1.3, .2], [-.1, .2]]]]), expr: EXP(lt, [[0, 'wide'], [1.7, 'proud']]), look: [1, .2], fo: null }); const lp = [r.hf[0] - .1 + Math.sin(lt * 8) * .2 * (lt < 2.3 ? 1 : 0), r.hf[1] - .7]; if (lt > 1.5) { line(r.hf, lp, '#E8DCC0', .03); talwah(lp[0], lp[1], Math.sin(lt * 8) * .4 * (lt < 2.3 ? 1 : 0), 1.0); }
    if (lt < 1.7) { const q = clamp(lt / 1.6); falcon(lerp(0, 15, q), 2.6 + Math.sin(q * 3) * .4, lt, { mode: 'fly', s: 1.05, flap: q > .7 ? .5 : 1, fq: 15, lean: .05, sweep: .15 }); }
    else if (lt < 2.3) { const q = clamp((lt - 1.7) / .6); falcon(lerp(16.5, lp[0] - .3, q), lerp(4.2, lp[1] + .7, q), lt, { mode: 'fly', s: 1.05, f: 1, flap: 1, fq: 14, wing: q > .7 ? .8 : 0, lean: q > .7 ? -.8 : 0, legs: q > .6 ? 'grab' : undefined }); }
    else falcon(lp[0], lp[1] + .05, lt, { f: -1, wing: KEY(lt, [[2.3, .9], [2.6, .2]]), flap: .4, mood: 'proud', jess: true, lean: .2 }); },
  // 30 «تقول اليونسكو إن الصقارة عمرها أكثر من أربع آلاف سنة» — WIDE#3: a row of falconers with hooded falcons, tents; «+4000»; one falcon rouses (1.2)
  today(lt) { festBg(lt);
    const C4 = [[-6, '#F4F1E8', '#1A1414', '#1A1616', 'calm'], [-2, '#EDE6D4', '#1A1414', '#3A2E28', 'happy'], [2, '#F4F1E8', '#C8433A', '#1A1616', 'proud'], [6, '#E8E2D2', '#1A1414', '#BDB6AE', 'calm']];
    C4.forEach(([x, robe, band, bc, ex], i) => { const r = friend(x, 0, lt + i, { robe, band, beardC: bc, wrap: i === 1 ? '#E9C6C0' : '#FFFFFF', arms: FIST, expr: EXP(lt, [[0, ex], [1.3 + i * .1, 'happy']]), seed: 1 + i * 1.7, h: 3.3 });
      mangala(r.hf, foreA(FIST), 1, 3.3 / 1.8); falcon(r.hf[0], r.hf[1] + .1, lt + i * .7, { hood: 1, jess: true, s: .95, fluff: i === 2 ? .9 * sinp(lt, 1.2, 1.8) : .1, wing: i === 2 ? .4 * sinp(lt, 1.2, 1.6) : 0, flap: .5, seed: i }); });
    numPill('+4000', 0, 7.6, clamp((lt - .4) / .4)); },
  // 31 (families) — grandfather passes a young falcon to a boy's small cuff (1.0–1.5); the boy beams; grandfather nods
  ages(lt) { festBg(lt);
    const r1 = friend(0, 0, lt, { robe: '#E8E2D2', beardC: '#C9C2B8', arms: GEST(lt, [[0, FIST], [.9, FISTH]]), expr: EXP(lt, [[0, 'calm'], [1.6, 'proud']]), nod: lt > 1.7 ? .5 : 0, seed: 3.3 });
    mangala(r1.hf, foreA(poseOf(GEST(lt, [[0, FIST], [.9, FISTH]]), lt)), 1, 3.3 / 1.8);
    const r2 = kidB(2.6, 0, lt, { f: -1, arms: GEST(lt, [[0, 'stand'], [.6, FIST]]), expr: EXP(lt, [[0, 'wide'], [1.55, 'joy']]), look: [1, .3], hop: lt > 1.6 ? Math.abs(Math.sin((lt - 1.6) * 7)) * .15 : 0 });
    if (lt > .6) mangala(r2.hf, foreA(FIST), -1, 2.3 / 1.8);
    const st = clamp((lt - 1.0) / .5); const fp = [lerp(r1.hf[0], r2.hf[0], st), lerp(r1.hf[1], r2.hf[1], st) + .1 + Math.sin(Math.PI * st) * .5];
    falcon(fp[0], fp[1], lt, { s: .8, f: st > .5 ? -1 : 1, mood: st > .9 ? 'calm' : 'alert', jess: true, wing: st > 0 && st < 1 ? .8 : 0, flap: 1, look: [-.4, -.3] }); },
  // 32 «وفي ألفين وعشرة دخلت قائمة التراث» — he presents his falcon; a visitor's phone flash (1.45); «2010»
  y2010(lt) { festBg(lt);
    const ar = GEST(lt, [[0, FIST], [.4, FISTH]]);
    hostF(0, lt, { arms: ar, expr: EXP(lt, [[0, 'calm'], [.5, 'proud'], [1.6, 'happy']]), look: [1, .1], nod: lt > 1.7 ? .4 : 0, fo: { mood: 'proud', look: [.7, 0], wing: .8 * sinp(lt, .5, 1.3), flap: .4, bell: true } });
    const v = visitor(4.2, 0, lt, { f: -1, hat: 'straw', robe: '#5E8A9A', arms: [[1.6, .5], [1.4, .7]], expr: EXP(lt, [[0, 'happy'], [1.5, 'wide']]), seed: 2.7 }); phone(v.hf[0], v.hf[1] + .15, pulse(lt, 1.45, .04, .3));
    numPill('2010', 2.2, 5.6, clamp((lt - .6) / .4)); },
  // 33 «ومن دولها السعودية وقطر والإمارات» — three falconers side by side raise their falcons (no flags, no map)
  countries(lt) { festBg(lt);
    const P3 = [[-.6, '#E9C6C0', '#1A1414', 'happy', 4.1], [2.4, '#FFFFFF', '#C8433A', 'proud', 1.3], [5.4, '#FFFFFF', '#1A1414', 'joy', 5.9]];
    P3.forEach(([x, wrap, band, ex, sd], i) => { const ar = GEST(lt, [[0, FIST], [.8 + i * .2, FISTUP]]);
      const r = i === 1 ? host(x, 0, lt, { arms: ar, expr: EXP(lt, [[0, 'calm'], [1.0, ex]]), look: [1, .6] }) : friend(x, 0, lt, { wrap, band, arms: ar, expr: EXP(lt, [[0, 'calm'], [.8 + i * .2, ex]]), seed: sd, beardC: i === 2 ? '#3A2E28' : '#1A1616' });
      mangala(r.hf, foreA(poseOf(ar, lt)), 1, (i === 1 ? HH : 3.3) / 1.8);
      falcon(r.hf[0], r.hf[1] + .1, lt + i, { s: .95, jess: true, mood: 'proud', wing: clamp((lt - .9 - i * .2) / .2) * (1 - clamp((lt - 1.9 - i * .2) / .3)), flap: .8, seed: i * 2, look: [.6, .6] }); }); },
  // 34 «والصقر اللي طار من يدك؟» — it wheels high, folds and dives toward him (1.3 → punch 1.75)
  flyback(lt) { dunesBg(lt, { ph: .05, ax: 8, big: 1.4 });
    const r = hostC(0, 0, lt, { mang: true, arms: GEST(lt, [[0, SHADE], [.6, [[.8, .8], [2.75, .25]]], [1.4, [[1.3, .25], [-.1, .2]]]]), expr: EXP(lt, [[0, 'think'], [.6, 'joy'], [1.4, 'happy']]), look: [.4, 1], sacc: 0 });
    if (lt > .6) { const a = lt * 8; const hh = lt < 1.4 ? r.hb : r.hf; const lp = lt < 1.4 ? [r.hb[0] + Math.cos(a) * 1.3, r.hb[1] + .3 + Math.sin(a) * .5] : [r.hf[0] + .1, r.hf[1] - .75]; line(hh, lp, '#E8DCC0', .03); talwah(lp[0], lp[1], lt < 1.4 ? a + 1.57 : 0, 1.0); }
    if (lt < 1.3) { const a = lt * 2.4; falcon(2 + Math.cos(a) * 3, 11 + Math.sin(a) * 1, lt, { mode: 'fly', s: .7, f: Math.sin(a) > 0 ? -1 : 1, flap: .5, fq: 10, wing: .3 }); }
    else { const q = clamp((lt - 1.3) / .72); falcon(lerp(2, 1.4, q), lerp(11, 6.5, q), lt, { mode: 'front', s: lerp(.6, 2.4, q * q), wing: .15, flap: .1 }); } },
  // 35 «الحين يطير… ويرجع لك» — it lands on his fist and settles → last frame == frame 0
  loop(L) { fistScene(L); },
};
