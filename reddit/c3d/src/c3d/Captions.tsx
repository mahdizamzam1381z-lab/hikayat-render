// Burned-in English karaoke captions: one short phrase at a time, the word being spoken in yellow.
import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/fonts";
import { PHRASES } from "./words";

loadFont({ family: "MontserratCap", url: staticFile("Montserrat.ttf"), weight: "100 900" });

export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const vert = height > width;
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
