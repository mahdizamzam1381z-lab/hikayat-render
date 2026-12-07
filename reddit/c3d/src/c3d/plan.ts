// Shot plan for "The Cake" 30 s test (times from timeline_0_29.6.json, 30 fps, 888 frames).
// Every camera move is a smootherstep glide between keys; holds creep (lin keys) so nothing freezes.
import { GRADES, GradeParams } from "./grade";

export type V3 = [number, number, number];
export type Light = "party" | "memory" | "night" | "car";
export const SHOTS: { id: number; a: number; b: number; light: Light; set: number }[] = [
  { id: 0, a: 0, b: 95, light: "party", set: 0 },     // party two-shot, Derek lip-synced
  { id: 1, a: 95, b: 216, light: "party", set: 0 },   // Nora CU, shock
  { id: 2, a: 216, b: 391, light: "party", set: 0 },  // wide reveal: cake, Derek, Tessa
  { id: 3, a: 391, b: 719, light: "memory", set: 1 }, // kitchen flashback, golden memory light
  { id: 4, a: 719, b: 789, light: "night", set: 2 },  // Nora alone at night, table for two
  { id: 5, a: 789, b: 888, light: "car", set: 3 },    // car insert: hotel receipt under the seat
];
export const SET_X = [0, 60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660, 720, 780, 840, 900, 960, 1020, 1080, 1140, 1200, 1260, 1320, 1380, 1440, 1500, 1560, 1620, 1680, 1740, 1800, 1860, 1920, 1980, 2040, 2100, 2160, 2220, 2280, 2340]; // 32..39 = h06 carrots pack (sets_c6.ts) // 23..31 = WWII pack (h05_pilecki, sets_ww2.ts) // 11..22 = WWI pack (h04_lawrence, sets_ww1.ts) // 9 = field, 10 = coast (history pack) // 6 = driveway (story 2), 7 = bedroom, 8 = lake cabin (story 3)
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ss = (t: number) => { t = clamp01(t); return t * t * t * (t * (t * 6 - 15) + 10); };
export const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const L3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

export type CK = { f: number; p: V3; l: V3; fov: number; roll?: number; lin?: boolean };
const K = (f: number, p: V3, l: V3, fov: number, roll = 0, lin = false): CK => ({ f, p, l, fov, roll, lin });
const X = (k: CK, dx: number): CK => ({ ...k, p: [k.p[0] + dx, k.p[1], k.p[2]], l: [k.l[0] + dx, k.l[1], k.l[2]] });

export const CAMS: Record<number, CK[]> = {
  0: [K(0, [-0.05, 1.42, 2.55], [-0.1, 1.24, -0.8], 30), K(95, [-0.05, 1.41, 2.3], [-0.1, 1.25, -0.8], 29.5, 0, true)],
  1: [K(95, [-0.3, 1.46, 1.05], [-0.6, 1.36, -0.6], 30), K(98, [-0.3, 1.46, 1.03], [-0.6, 1.36, -0.6], 30, 0, true),
    K(103, [-0.33, 1.46, 0.86], [-0.6, 1.37, -0.6], 28), K(140, [-0.34, 1.46, 0.8], [-0.6, 1.37, -0.6], 27.6, 0, true),
    K(170, [-0.35, 1.46, 0.76], [-0.6, 1.37, -0.6], 27.4, 2.5), K(216, [-0.36, 1.45, 0.7], [-0.6, 1.37, -0.6], 27, 3, true)],
  2: [K(216, [1.05, 1.62, -0.45], [1.0, 1.2, -1.9], 36), K(236, [1.05, 1.6, -0.55], [1.0, 1.2, -1.9], 35.5, 0, true),
    K(272, [0.6, 2.3, 5.6], [0.5, 1.15, -1.3], 42), K(282, [0.6, 2.28, 5.45], [0.5, 1.15, -1.3], 42, 0, true),
    K(306, [0.05, 1.62, 1.95], [0.3, 1.35, -0.95], 32), K(316, [0.05, 1.62, 1.85], [0.3, 1.35, -0.95], 32, 0, true),
    K(342, [2.6, 1.7, 0.6], [3.6, 1.35, -2.5], 32), K(362, [2.66, 1.69, 0.46], [3.6, 1.35, -2.5], 31.5, 0, true),
    K(382, [0.4, 2.6, 6.4], [0.5, 1.2, -1.3], 44, -4), K(391, [0.4, 2.62, 6.6], [0.5, 1.2, -1.3], 44, -4.5, true)],
  3: [K(391, [57.75, 1.4, -0.85], [57.45, 1.33, -1.6], 30), K(420, [57.75, 1.4, -0.97], [57.45, 1.33, -1.6], 29.5, 0, true),
    K(450, [60.3, 1.45, 1.6], [60.0, 1.15, -1.4], 36), K(478, [60.35, 1.45, 1.5], [60.0, 1.15, -1.4], 36, 0, true),
    K(508, [60.55, 1.5, 2.45], [60.55, 1.2, -1.3], 40), K(548, [60.55, 1.5, 2.3], [60.55, 1.2, -1.3], 40, 0, true),
    K(566, [60.45, 1.46, 2.0], [60.45, 1.2, -1.25], 38), K(664, [60.45, 1.46, 1.8], [60.45, 1.2, -1.25], 37.5, 0, true),
    K(704, [59.7, 1.45, 1.95], [59.6, 1.2, -1.1], 38), K(719, [59.6, 1.45, 1.9], [59.5, 1.2, -1.1], 38, 0, true)],
  4: [K(719, [120.0, 1.26, 1.45], [120.0, 1.05, -1.6], 36), K(789, [120.0, 1.22, 0.95], [120.0, 1.06, -1.6], 33.5, 0, true)],
  5: [K(789, [181.02, 1.06, 0.42], [180.05, 0.3, -0.42], 50), K(808, [181.0, 1.04, 0.38], [180.05, 0.29, -0.42], 49.5, 0, true),
    K(838, [180.76, 0.69, 0.3], [180.47, 0.575, -0.16], 34), K(870, [180.73, 0.67, 0.26], [180.47, 0.565, -0.16], 32, 0, true),
    K(882, [180.7, 0.64, 0.2], [180.475, 0.548, -0.16], 26), K(888, [180.7, 0.64, 0.19], [180.475, 0.548, -0.16], 25.8, 0, true)],
};
void X;

/** impact flip-shakes: sign flips every frame, decays over 7 f */
const KICKS: [number, number][] = [[101, 0.012], [383, 0.01]];
export const camFrom = (ks: CK[], f: number, kicks: [number, number][]) => {
  let p = ks[0].p, l = ks[0].l, fov = ks[0].fov, roll = ks[0].roll ?? 0;
  if (f >= ks[ks.length - 1].f) { const k = ks[ks.length - 1]; p = k.p; l = k.l; fov = k.fov; roll = k.roll ?? 0; }
  else for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i], b = ks[i + 1];
    if (f >= a.f && f < b.f) { const t = (f - a.f) / (b.f - a.f), e = b.lin ? t : ss(t); p = L3(a.p, b.p, e); l = L3(a.l, b.l, e); fov = lerp(a.fov, b.fov, e); roll = lerp(a.roll ?? 0, b.roll ?? 0, e); break; }
  }
  let shake = 0;
  for (const [kf, amp] of kicks) { const d = f - kf; if (d >= 0 && d < 7) shake += amp * (1 - d / 7) * (d % 2 ? -1 : 1); }
  return { p: [p[0] + shake, p[1] + shake * 0.6, p[2]] as V3, l, fov, roll: roll + shake * 60 };
};
export const camAt = (f: number) => {
  const s = shotAt(f), ks = CAMS[s.id];
  let p = ks[0].p, l = ks[0].l, fov = ks[0].fov, roll = ks[0].roll ?? 0;
  if (f >= ks[ks.length - 1].f) { const k = ks[ks.length - 1]; p = k.p; l = k.l; fov = k.fov; roll = k.roll ?? 0; }
  else for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i], b = ks[i + 1];
    if (f >= a.f && f < b.f) {
      const t = (f - a.f) / (b.f - a.f), e = b.lin ? t : ss(t);
      p = L3(a.p, b.p, e); l = L3(a.l, b.l, e); fov = lerp(a.fov, b.fov, e); roll = lerp(a.roll ?? 0, b.roll ?? 0, e);
      break;
    }
  }
  let shake = 0;
  for (const [kf, amp] of KICKS) { const d = f - kf; if (d >= 0 && d < 7) shake += amp * (1 - d / 7) * (d % 2 ? -1 : 1); }
  return { p: [p[0] + shake, p[1] + shake * 0.6, p[2]] as V3, l, fov, roll: roll + shake * 60 };
};

/** lens blur per beat: cInf (px at 1080) and focus point; lerped between keys */
type DK = { f: number; c: number; at: V3 };
const DOF: DK[] = [
  { f: 0, c: 12, at: [0.35, 1.45, -0.95] }, { f: 94, c: 12, at: [0.35, 1.45, -0.95] },
  { f: 95, c: 14, at: [-0.6, 1.45, -0.6] }, { f: 215, c: 14, at: [-0.6, 1.45, -0.6] },
  { f: 216, c: 11, at: [1.0, 1.2, -1.9] }, { f: 240, c: 11, at: [1.0, 1.2, -1.9] }, { f: 268, c: 0, at: [0.3, 1.3, -1.2] },
  { f: 284, c: 0, at: [0.3, 1.3, -1.2] }, { f: 302, c: 10, at: [0.35, 1.45, -0.95] }, { f: 318, c: 10, at: [0.35, 1.45, -0.95] },
  { f: 338, c: 9, at: [3.6, 1.45, -2.5] }, { f: 364, c: 9, at: [3.6, 1.45, -2.5] }, { f: 380, c: 0, at: [0.3, 1.3, -1.2] }, { f: 390, c: 0, at: [0.3, 1.3, -1.2] },
  { f: 391, c: 13, at: [57.45, 1.35, -1.58] }, { f: 420, c: 13, at: [57.45, 1.35, -1.58] }, { f: 448, c: 10, at: [60.08, 1.45, -1.55] },
  { f: 480, c: 10, at: [60.08, 1.45, -1.55] }, { f: 508, c: 8, at: [60.5, 1.45, -1.25] }, { f: 718, c: 8, at: [60.0, 1.45, -1.2] },
  { f: 719, c: 11, at: [119.5, 1.3, -1.75] }, { f: 788, c: 11, at: [119.5, 1.3, -1.75] },
  { f: 789, c: 9, at: [180.2, 0.3, -0.3] }, { f: 815, c: 11, at: [180.3, 0.4, -0.25] }, { f: 836, c: 14, at: [180.45, 0.58, -0.16] }, { f: 888, c: 14, at: [180.45, 0.56, -0.16] },
];
export const dofAt = (f: number): { cInf: number; focus: V3 } => {
  for (let i = 0; i < DOF.length - 1; i++) {
    const a = DOF[i], b = DOF[i + 1];
    if (f >= a.f && f < b.f) { const t = ss((f - a.f) / Math.max(1, b.f - a.f)); return { cInf: lerp(a.c, b.c, t), focus: L3(a.at, b.at, t) }; }
  }
  const z = DOF[DOF.length - 1];
  return { cInf: z.c, focus: z.at };
};

/** white "memory" dip into the flashback (no other transitions: hard cuts on the big jumps) */
export const flashAt = (f: number) => {
  if (f >= 380 && f < 391) return 0.9 * ss((f - 380) / 10);
  if (f >= 391 && f < 400) return 0.9 * (1 - ss((f - 391) / 9));
  return 0;
};

const NIGHT: GradeParams = { ky: [0, 0.075, 0.22, 0.5, 0.76, 0.9, 1], sat: [1.0, 1.05, 1.0], tintS: [0.035, -0.006], tintM: [0.012, 0], tintH: [-0.006, 0.004], vig: [0.32, 0.32] };
const MEMORY: GradeParams = { ...GRADES.golden, sat: [0.92, 1.0, 1.05], tintS: [0.012, 0.012], tintM: [-0.012, 0.014], vig: [0.3, 0.36] };
// WWI pack (2026-12-05): ww1 = muted khaki/mud day (sat down, warm shadows); cold = blue night / rain (loop open + close)
const WW1: GradeParams = { ky: [0, 0.09, 0.26, 0.56, 0.8, 0.93, 1], sat: [0.82, 0.86, 0.9], tintS: [0.012, 0.01], tintM: [-0.006, 0.008], tintH: [-0.01, 0.006], vig: [0.26, 0.38] };
const COLD: GradeParams = { ky: [0, 0.08, 0.22, 0.5, 0.76, 0.9, 1], sat: [0.95, 0.95, 0.92], tintS: [0.045, -0.012], tintM: [0.018, -0.004], tintH: [-0.004, 0.002], vig: [0.34, 0.32] };
// WWII pack (h05_pilecki, 2026-12-06): per-scene colour grades (remotion-rules item 3: extend GRADE_BY_NAME, no second pass)
// camp = drained grey-green, warm-less; amber = cellar / bakery fire; dawn = soft rose; bulb = sickly prison yellow-green; court = faded sepia; warsaw = muted brown-grey
const CAMP: GradeParams = { ky: [0, 0.085, 0.25, 0.54, 0.79, 0.92, 1], sat: [0.7, 0.74, 0.8], tintS: [-0.004, 0.012], tintM: [-0.008, 0.004], tintH: [-0.004, 0.002], vig: [0.32, 0.34] };
const AMBER: GradeParams = { ky: [0, 0.08, 0.24, 0.53, 0.79, 0.92, 1], sat: [0.95, 1.02, 1.0], tintS: [0.02, -0.012], tintM: [-0.016, 0.01], tintH: [-0.012, 0.008], vig: [0.36, 0.3] };
const DAWN: GradeParams = { ky: [0, 0.1, 0.27, 0.56, 0.8, 0.93, 1], sat: [0.92, 0.96, 0.98], tintS: [0.03, -0.004], tintM: [-0.004, 0.01], tintH: [-0.016, 0.012], vig: [0.26, 0.38] };
const BULB: GradeParams = { ky: [0, 0.07, 0.22, 0.5, 0.77, 0.91, 1], sat: [0.66, 0.7, 0.76], tintS: [0.004, 0.018], tintM: [-0.012, 0.012], tintH: [-0.012, 0.004], vig: [0.42, 0.26] };
const COURT: GradeParams = { ky: [0, 0.09, 0.26, 0.55, 0.8, 0.93, 1], sat: [0.72, 0.76, 0.8], tintS: [0.008, 0.006], tintM: [-0.014, 0.012], tintH: [-0.014, 0.012], vig: [0.3, 0.34] };
const WARSAW: GradeParams = { ky: [0, 0.09, 0.26, 0.55, 0.8, 0.93, 1], sat: [0.8, 0.84, 0.88], tintS: [0.006, 0.008], tintM: [-0.01, 0.008], tintH: [-0.008, 0.006], vig: [0.28, 0.36] };
export const GRADE_BY_NAME: Record<string, GradeParams> = { day: GRADES.day, golden: GRADES.golden, memory: MEMORY, night: NIGHT, ww1: WW1, cold: COLD,
  camp: CAMP, amber: AMBER, dawn: DAWN, bulb: BULB, court: COURT, warsaw: WARSAW };
export const GRADE_OF: Record<number, GradeParams> = { 0: GRADES.day, 1: GRADES.day, 2: GRADES.day, 3: MEMORY, 4: NIGHT, 5: GRADES.day };
