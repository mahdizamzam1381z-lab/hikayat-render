// Burned-in English captions. Landscape (Cake3D): karaoke, one short phrase at a time, the word being spoken in yellow.
// Vertical (Short3D, every vertical story; fix 6b after h04 stills round 1): rival style - white only, 1-3 words per group
// (median 2, max 4, see capgroups.ts), one line, ALL CAPS, heavy outline + drop shadow, line centre at 69 % of the frame
// height, each group pops in at 118 % and settles to 100 % over 4 frames.
import React, { useMemo } from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/fonts";
import { PHRASES } from "./words";
import { makeGroups, CAP, Word } from "./capgroups";
import { STORY } from "./story";

loadFont({ family: "MontserratCap", url: staticFile("Montserrat.ttf"), weight: "100 900" });

const VerticalCaptions: React.FC<{ width: number; height: number }> = ({ width, height }) => {
  const f = useCurrentFrame();
  const groups = useMemo(() => makeGroups(PHRASES.flatMap((p) => p.w as Word[]), width, (STORY as unknown as { capMax?: number }).capMax ?? 4), [width]); // h06 style: capMax 2 (1-2 words)
  // round 2 (rival measurement): the line is laid out for the whole group and each word appears in place when it is spoken,
  // popping 118 % -> 100 % over 4 frames. Loop: the script's first word is revealed in the last 6 frames so the caption bridges to frame 0.
  let g = groups.find((q) => f >= q.a - 1 && f < q.end);
  let shown = (w: Word) => f >= w[1] - 1;
  if (STORY.vertical_loop !== false && groups.length && f >= STORY.frames - 6) { g = groups[0]; shown = (w: Word) => w === groups[0].w[0]; }
  if (!g) return null;
  const k = width / 1080; // sizes are authored for 1080 wide
  const loopStart = STORY.frames - 6;
  // final pass h06 (render 47936670774): with concurrency 2 one Chrome tab kept stale caption paint from the previous group
  // ("A IT DOWN." on every other frame of f476-490, "THEM S FINDING" at f367). Fix: the line remounts per group (key), a settled
  // word has no transform (no leftover compositor layer), and a full-frame layer whose style changes every frame forces a repaint.
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, backgroundColor: `rgba(0,0,0,${f % 2 ? 0.001 : 0})` }} />
      <div key={`g${g.a}`} style={{ position: "absolute", left: Math.round(width * 0.46), top: Math.round(height * ((STORY as unknown as { capY?: number }).capY ?? 0.69)), transform: "translate(-50%, -50%)",
        fontFamily: "MontserratCap, Montserrat, sans-serif", fontWeight: 900, fontSize: Math.round(g.px * k), lineHeight: 1.0, letterSpacing: CAP.letter * k,
        whiteSpace: "nowrap", color: "#FFFFFF", WebkitTextStroke: `${Math.max(8, Math.round(CAP.stroke * k * Math.min(1, g.px / CAP.size)))}px #141018`, paintOrder: "stroke fill",
        textShadow: `0 ${Math.round(7 * k)}px ${Math.round(12 * k)}px rgba(0,0,0,0.55)` }}>
        {g.w.map((w, i) => {
          const on = shown(w);
          const a0 = f >= loopStart && g === groups[0] && f >= STORY.frames - 6 ? loopStart : w[1] - 1;
          const t = Math.min(1, Math.max(0, (f - a0) / 4));
          const pop = 1.08 - 0.08 * (1 - Math.pow(1 - t, 3)); // h06: 1.12 -> 1.08 and a wider gap below (RELEASEDPRISONERS join seen in h05 at shrunk sizes) // after h04 round 2: 1.18 + 0.3em gap let a popping word touch its neighbour (TENYEARS) for ~2 f
          return <span key={i} style={{ display: "inline-block", visibility: on ? "visible" : "hidden", transform: on && t < 1 ? `scale(${pop.toFixed(4)})` : "none", transformOrigin: "50% 60%", marginLeft: i ? `calc(0.55em + ${Math.round(CAP.stroke * k)}px)` : 0 }}>{w[0].toUpperCase()}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const vert = height > width;
  if (vert) return <VerticalCaptions width={width} height={height} />;
  let idx = -1;
  for (let i = 0; i < PHRASES.length; i++) {
    const a = PHRASES[i].w[0][1], next = i + 1 < PHRASES.length ? PHRASES[i + 1].w[0][1] : 99999;
    const end = Math.min(next, PHRASES[i].w[PHRASES[i].w.length - 1][2] + 14);
    if (f >= a - 1 && f < end) { idx = i; break; }
  }
  if (idx < 0) return null;
  const ws = PHRASES[idx].w;
  return (
    // landscape: bottom line, 66 px. vertical (Short3D): big centred block in the 58-74 % band (below the faces in the upper-middle
    // third, above the Shorts UI in the bottom 20 %), 2-4 words, kept out of the right 15 % (paddingRight).
    <AbsoluteFill style={vert ? { justifyContent: "flex-start", alignItems: "center", paddingTop: Math.round(height * 0.6), paddingLeft: Math.round(width * 0.05), paddingRight: Math.round(width * 0.15) }
      : { justifyContent: "flex-end", alignItems: "center", paddingBottom: 64 }}>
      <div style={{ fontFamily: "MontserratCap, Montserrat, sans-serif", fontWeight: 900, fontSize: vert ? 92 : 66, lineHeight: 1.08, textAlign: "center", maxWidth: vert ? Math.round(width * 0.8) : 1500, letterSpacing: 0.5,
        textTransform: vert ? "uppercase" : "none" }}>
        {ws.map(([t, a, b], i) => {
          const nextA = i + 1 < ws.length ? ws[i + 1][1] : b + 14;
          const on = f >= a - 1 && f < Math.max(b, nextA) - 1;
          const pop = on ? 1 + (vert ? 0.1 : 0.06) * Math.max(0, 1 - (f - a + 1) / 4) : 1;
          return (
            <span key={i} style={{ display: "inline-block", margin: vert ? "0 20px" : "0 12px", color: on ? "#FFD83A" : "#FFFFFF", transform: `scale(${pop})`,
              WebkitTextStroke: vert ? "14px #141018" : "10px #141018", paintOrder: "stroke fill", textShadow: "0 6px 14px rgba(0,0,0,0.45)" }}>{t}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
