// Vertical (Short3D) caption groups, rival style (fix 6b, h04 stills round 1): 1-3 words per group (median 2, hard max 4),
// one line, ALL CAPS. Pure functions (no remotion imports) so the grouping can be checked from node without a render.
export type Word = [string, number, number];
export type Group = { w: Word[]; a: number; end: number; text: string; px: number };

/** Montserrat 900 advance widths (units per em 1000), measured from public/Montserrat.ttf at wght 900 */
const ADV: Record<string, number> = {
  A: 806, B: 773, C: 737, D: 826, E: 673, F: 644, G: 769, H: 804, I: 350, J: 574, K: 765, L: 617, M: 954, N: 804, O: 848, P: 743, Q: 848, R: 745,
  S: 657, T: 654, U: 784, V: 786, W: 1206, X: 762, Y: 710, Z: 687, "0": 692, "1": 418, "2": 608, "3": 614, "4": 712, "5": 619, "6": 661, "7": 645,
  "8": 678, "9": 661, " ": 700, /* h06: real gap = 0.55 em + stroke (Captions.tsx) */ ".": 304, ",": 304, "?": 606, "!": 314, "'": 254, '"': 489, "-": 390, ":": 304, ";": 304, "\u2019": 304, "\u201C": 594, "\u201D": 594, "\u2026": 922,
};
export const CAP = { size: 96, letter: 1, maxW: 0.78, minSize: 58, stroke: 14 }; // round 2: minSize 64 -> 58 so a 3-word group can replace a weak-word split (PAD YOUR SHOULDERS,);
/** text width in px at font size `size` (letter-spacing CAP.letter px per glyph, stroke adds half its width each side) */
export const textW = (t: string, size: number) => {
  let u = 0; for (const ch of t) u += ADV[ch] ?? 700;
  return (u * size) / 1000 + CAP.letter * t.length + CAP.stroke;
};
const WEAK = new Set(["A", "AN", "THE", "TO", "OF", "IN", "INTO", "ON", "AT", "BY", "FOR", "FROM", "WITH", "AND", "OR", "BUT", "YOUR", "MY", "HIS", "HER", "THEIR", "I", "IF", "SO"]);
const bare = (t: string) => t.toUpperCase().replace(/[^A-Z0-9']/g, "");
const ends = (t: string) => /[.?!,:;\u2026]["\u201D']?$/.test(t);

/** words -> caption groups. Runs break at punctuation and at pauses >= 8 f; each run is split by a small DP that prefers
 *  2-word groups, then 3, then 1 (4 only if short), never ends a group on a weak word when it can, never leaves a group on
 *  screen for under 6 f, and keeps every group on one line at >= CAP.minSize px. */
export const makeGroups = (words: Word[], width: number, maxK = 4): Group[] => {
  const maxPx = width * CAP.maxW;
  const runs: Word[][] = []; let cur: Word[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    const nx = words[i + 1];
    if (!nx || ends(w[0]) || nx[1] - w[2] >= 8) { runs.push(cur); cur = []; }
  });
  const out: Group[] = [];
  for (const r of runs) {
    const n = r.length, best: number[] = Array(n + 1).fill(Infinity), from: number[] = Array(n + 1).fill(-1);
    best[0] = 0;
    for (let i = 1; i <= n; i++) for (let k = 1; k <= Math.min(maxK, i); k++) {
      const seg = r.slice(i - k, i), text = seg.map((w) => w[0].toUpperCase()).join(" ");
      const wpx = textW(text, CAP.size);
      if (k > 1 && wpx * (CAP.minSize / CAP.size) > maxPx) continue; // would not fit one line even at the minimum size
      let c = k === 2 ? 0 : k === 3 ? 1.1 : k === 1 ? 1.4 : 4;
      if (k === 4 && wpx > maxPx) continue; // 4 words only when they fit at full size
      if (wpx > maxPx) c += 0.8 * (wpx / maxPx - 1) * 4; // prefer groups that need no shrinking
      if (i < n && WEAK.has(bare(seg[k - 1][0]))) c += 6; // round 2: was 2.5, which tied with a clean split (HIDDEN IN / THEIR LAUNDRY) // a weak word hanging at the end of a group (not at the run end)
      if (k === 1 && WEAK.has(bare(seg[0][0]))) c += 2; // a lone weak word
      if (i < n && r[i][1] - seg[0][1] < 6) c += 6; // would flash for under 6 f before the next group (e.g. a 0-length word)
      if (best[i - k] + c < best[i]) { best[i] = best[i - k] + c; from[i] = i - k; }
    }
    const cuts: number[] = []; for (let i = n; i > 0; i = from[i]) cuts.unshift(i);
    let s0 = 0;
    for (const c of cuts) { const seg = r.slice(s0, c); s0 = c; const text = seg.map((w) => w[0].toUpperCase()).join(" ");
      const wpx = textW(text, CAP.size); out.push({ w: seg, a: seg[0][1], end: 0, text, px: wpx > maxPx ? Math.max(CAP.minSize, Math.floor((CAP.size * maxPx) / wpx)) : CAP.size }); }
  }
  // on screen from the first word (1 f early) until the next group starts, or 10 f after its last word when a pause follows
  const setEnd = () => out.forEach((g, i) => { const last = g.w[g.w.length - 1][2], nx = out[i + 1]; g.end = nx ? Math.min(nx.a - 1, Math.max(last + 10, g.a + 6)) : last + 14; });
  setEnd();
  // final pass (h06): a group still on screen under 6 f (e.g. "IN THE" before "DARK.") merges with the next group of the same run
  // (next word within 8 f) when the merged line fits at >= CAP.minSize; one extra word over maxK is allowed for this only.
  for (let i = 0; i < out.length - 1; i++) {
    const g = out[i], nx = out[i + 1];
    if (g.end - g.a + 1 >= 6 || nx.a - g.w[g.w.length - 1][2] >= 8) continue;
    const w = [...g.w, ...nx.w], text = w.map((q) => q[0].toUpperCase()).join(" "), wpx = textW(text, CAP.size);
    if (wpx * (CAP.minSize / CAP.size) > maxPx) continue;
    out.splice(i, 2, { w, a: g.a, end: 0, text, px: wpx > maxPx ? Math.max(CAP.minSize, Math.floor((CAP.size * maxPx) / wpx)) : CAP.size }); setEnd(); i--;
  }
  return out;
};
