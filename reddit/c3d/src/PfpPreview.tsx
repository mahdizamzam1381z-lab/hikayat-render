// Brand stills (2026-12-24): circle-crop previews of the square profile pictures at their real on-screen sizes
// (220 / 110 / 40 px) on a light (white) and a dark (black) app background. DOM only, no 3D. The images are the
// Square3D stills that tools/stills.mjs copied into the bundle's public folder; `files` lists their staticFile names.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

const Circle: React.FC<{ src: string; d: number; ring: string }> = ({ src, d, ring }) => (
  <div style={{ width: d, height: d, borderRadius: "50%", overflow: "hidden", boxShadow: `0 0 0 1px ${ring}`, flex: "none" }}>
    <Img src={staticFile(src)} style={{ width: d, height: d, display: "block" }} />
  </div>
);

const Row: React.FC<{ files: string[]; bg: string; fg: string; ring: string }> = ({ files, bg, fg, ring }) => (
  <div style={{ flex: 1, background: bg, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 20px" }}>
    {files.map((f) => (
      <div key={f} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14 }}>
          <Circle src={f} d={220} ring={ring} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <Circle src={f} d={110} ring={ring} />
            <Circle src={f} d={40} ring={ring} />
          </div>
        </div>
        <div style={{ color: fg, fontFamily: "sans-serif", fontSize: 16 }}>{f.replace(/^pfp_|\.png$/g, "")}</div>
      </div>
    ))}
  </div>
);

export const PfpPreview: React.FC<{ files: string[] }> = ({ files }) => (
  <AbsoluteFill style={{ display: "flex", flexDirection: "column" }}>
    <Row files={files} bg="#ffffff" fg="#222" ring="#dbdbdb" />
    <Row files={files} bg="#000000" fg="#ddd" ring="#363636" />
  </AbsoluteFill>
);
