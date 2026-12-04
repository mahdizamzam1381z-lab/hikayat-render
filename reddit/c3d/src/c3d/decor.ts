// Painted Canvas2D textures for "The Cake" sets (our own designs): wallpapers, tiles, cabinet fronts, window views,
// the monster cake frosting, the party banner, the wedding photo, the hotel receipt, car fabric. Seams and edges are
// painted in as dark tints (textures.md recipe: flat base + soft blotches + dark seams, no photo noise).
import * as THREE from "three";
import { ctex, jit } from "./paint";
import { Pen, bodyFront, Outfit } from "./toon";

type G = CanvasRenderingContext2D;
const blot = (g: G, r: () => number, W: number, H: number, n: number, rgb: string, a: number, rad: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, R = rad * (0.5 + r());
    const gr = g.createRadialGradient(x, y, 0, x, y, R);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R);
  }
};
const rr = (g: G, x: number, y: number, w: number, h: number, k: number) => {
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k);
  g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};

/** party living room: mint wallpaper with cream stripes and tiny dots (1024 px = 1 m) */
export const wallParty = () => ctex("wallParty", 1024, 1024, (g, r) => {
  g.fillStyle = "#8fd0bd"; g.fillRect(0, 0, 1024, 1024);
  for (let x = 0; x < 1024; x += 256) { g.fillStyle = "#d9f0e2"; g.fillRect(x + 96, 0, 64, 1024); g.fillStyle = "rgba(60,110,100,0.25)"; g.fillRect(x + 92, 0, 4, 1024); g.fillRect(x + 160, 0, 4, 1024); }
  g.fillStyle = "#f5fbf2";
  for (let x = 0; x < 1024; x += 64) for (let y = 0; y < 1024; y += 64) if (((x / 64) % 4) !== 2) { g.beginPath(); g.arc(x + 32 + ((y / 64) % 2) * 16, y + 32, 6, 0, 7); g.fill(); }
  blot(g, r, 1024, 1024, 30, "40,90,80", 0.06, 160);
});
/** kitchen plaster: warm butter yellow */
export const wallKitchen = () => ctex("wallKitchen", 1024, 1024, (g, r) => {
  g.fillStyle = "#f1d48e"; g.fillRect(0, 0, 1024, 1024);
  blot(g, r, 1024, 1024, 60, "190,140,60", 0.08, 140); blot(g, r, 1024, 1024, 30, "255,245,210", 0.1, 120);
});
/** backsplash: small square tiles, teal and cream (1024 px = 0.6 m) */
export const tiles = () => ctex("tiles", 1024, 1024, (g, r) => {
  g.fillStyle = "#6e7f86"; g.fillRect(0, 0, 1024, 1024);
  const n = 8, s = 1024 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    g.fillStyle = jit(r, (i + j) % 3 === 0 ? "#4fb3b0" : "#f3ecd9", 0.05, 3, 0.1);
    rr(g, i * s + 5, j * s + 5, s - 10, s - 10, 8); g.fill();
    g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(i * s + 14, j * s + 14, s * 0.3, 6);
  }
});
/** floor checker: cream / terracotta tiles (1024 px = 1.2 m) */
export const checker = () => ctex("checker", 1024, 1024, (g, r) => {
  const n = 4, s = 1024 / n;
  g.fillStyle = "#5a4030"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    g.fillStyle = jit(r, (i + j) % 2 ? "#e7d6b4" : "#c46a45", 0.06, 3, 0.1); g.fillRect(i * s + 4, j * s + 4, s - 8, s - 8);
  }
  blot(g, r, 1024, 1024, 25, "90,50,30", 0.07, 120);
});
/** night dining room: dusky violet-blue wallpaper with a small diamond motif */
export const wallNight = () => ctex("wallNight", 1024, 1024, (g, r) => {
  g.fillStyle = "#6f78b8"; g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = "#8790cc";
  for (let x = 0; x < 1024; x += 128) for (let y = 0; y < 1024; y += 128) {
    const ox = ((y / 128) % 2) * 64;
    g.beginPath(); g.moveTo(x + ox + 64, y + 34); g.lineTo(x + ox + 86, y + 64); g.lineTo(x + ox + 64, y + 94); g.lineTo(x + ox + 42, y + 64); g.closePath(); g.fill();
  }
  blot(g, r, 1024, 1024, 30, "40,40,90", 0.08, 160);
});
/** round rug with rings */
export const rug = () => ctex("rug", 1024, 1024, (g) => {
  g.clearRect(0, 0, 1024, 1024);
  const rings = ["#d9634a", "#f2c46b", "#e98a6f", "#f7e7c6", "#d9634a"];
  rings.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(512, 512, 510 - i * 90, 0, 7); g.fill(); });
  g.strokeStyle = "rgba(60,30,30,0.5)"; g.lineWidth = 6; g.beginPath(); g.arc(512, 512, 506, 0, 7); g.stroke();
});
/** cabinet front: panel doors with knobs (1024 x 512 = 2 m x 1 m) */
export const cabinets = (col: string) => ctex("cab" + col, 1024, 512, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 4; i++) {
    const x = i * 256;
    g.fillStyle = "rgba(30,20,20,0.55)"; g.fillRect(x, 0, 5, 512);
    g.strokeStyle = "rgba(40,30,30,0.45)"; g.lineWidth = 6; rr(g, x + 34, 40, 188, 432, 10); g.stroke();
    g.fillStyle = "rgba(255,250,235,0.18)"; rr(g, x + 44, 50, 168, 30, 8); g.fill();
    g.fillStyle = "#3a2c28"; g.beginPath(); g.arc(x + (i % 2 ? 56 : 200), 256, 12, 0, 7); g.fill();
  }
  blot(g, r, 1024, 512, 20, "60,40,30", 0.06, 90);
});
/** stove front with two oven windows */
export const stoveFront = () => ctex("stove", 512, 512, (g) => {
  g.fillStyle = "#e9e4da"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#2d2a33"; rr(g, 60, 150, 392, 250, 18); g.fill();
  g.fillStyle = "#5a5866"; rr(g, 90, 175, 332, 120, 10); g.fill();
  g.fillStyle = "#1d1b22"; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(110 + i * 98, 80, 22, 0, 7); g.fill(); }
  g.fillStyle = "#b9b4a8"; g.fillRect(80, 128, 352, 12);
});
/** fridge door with a magnet-held photo slot is a separate card; this is the door enamel */
export const fridgeFront = () => ctex("fridge", 512, 1024, (g, r) => {
  g.fillStyle = "#cfe6ee"; g.fillRect(0, 0, 512, 1024);
  g.fillStyle = "rgba(40,60,70,0.6)"; g.fillRect(0, 360, 512, 8);
  g.fillStyle = "#8a99a3"; rr(g, 440, 120, 22, 200, 10); g.fill(); rr(g, 440, 420, 22, 260, 10); g.fill();
  blot(g, r, 512, 1024, 14, "255,255,255", 0.15, 120);
});

/** sky + garden seen through a window. kind: day (party), golden (kitchen memory), night, street (car) */
export const windowView = (kind: "day" | "golden" | "night" | "street") => ctex("win_" + kind, 1024, 1024, (g, r) => {
  const top = { day: "#4f8fdc", golden: "#f39b5a", night: "#101a44", street: "#5fa3e8" }[kind];
  const hor = { day: "#c7e2f5", golden: "#ffd796", night: "#2b3a78", street: "#d5ecfa" }[kind];
  const sky = g.createLinearGradient(0, 0, 0, 700); sky.addColorStop(0, top); sky.addColorStop(1, hor);
  g.fillStyle = sky; g.fillRect(0, 0, 1024, 1024);
  if (kind === "night") {
    g.fillStyle = "#fff6d0"; for (let i = 0; i < 70; i++) { g.globalAlpha = 0.4 + 0.6 * r(); g.beginPath(); g.arc(r() * 1024, r() * 560, 1.5 + 2.5 * r(), 0, 7); g.fill(); }
    g.globalAlpha = 1; g.fillStyle = "#fff3c4"; g.beginPath(); g.arc(760, 220, 70, 0, 7); g.fill();
    g.fillStyle = "#101a44"; g.beginPath(); g.arc(790, 200, 62, 0, 7); g.fill();
  } else {
    if (kind === "golden") { const s = g.createRadialGradient(300, 600, 0, 300, 600, 300); s.addColorStop(0, "rgba(255,250,220,1)"); s.addColorStop(0.25, "rgba(255,230,160,0.9)"); s.addColorStop(1, "rgba(255,200,120,0)"); g.fillStyle = s; g.fillRect(0, 300, 700, 600); }
    g.fillStyle = kind === "golden" ? "#ffe2bc" : "#ffffff";
    for (const [x, y, k] of [[200, 180, 1], [640, 120, 1.3], [880, 300, 0.8]] as const) for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + (i - 2) * 50 * k, y - (i % 2) * 26 * k, 70 * k, 46 * k, 0, 0, 7); g.fill(); }
  }
  // far houses / trees / hedge
  const far = { day: "#8cb59a", golden: "#c98a6a", night: "#1c2554", street: "#93b8a4" }[kind];
  g.fillStyle = far;
  for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(i * 150 + 40, 700, 120 + 40 * r(), Math.PI, 0); g.fill(); }
  if (kind === "street" || kind === "night") {
    for (let i = 0; i < 4; i++) {
      const x = 60 + i * 260, h = 220 + 60 * r();
      g.fillStyle = kind === "night" ? "#232c5c" : jit(r, "#e8c9a0", 0.12, 20, 0.3); g.fillRect(x, 720 - h, 190, h);
      g.fillStyle = kind === "night" ? "#ffd27a" : "#7fb0d8";
      for (let k = 0; k < 4; k++) if (kind !== "night" || r() > 0.4) g.fillRect(x + 24 + (k % 2) * 90, 720 - h + 40 + Math.floor(k / 2) * 80, 52, 50);
      g.fillStyle = kind === "night" ? "#151b3d" : "#b3563f"; g.beginPath(); g.moveTo(x - 14, 720 - h); g.lineTo(x + 95, 720 - h - 70); g.lineTo(x + 204, 720 - h); g.fill();
    }
  }
  const near = { day: "#5f9e62", golden: "#9c6a4a", night: "#121a3a", street: "#4f8f5a" }[kind];
  g.fillStyle = near; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(i * 95, 790, 70 + 30 * r(), 0, 7); g.fill(); }
  g.fillStyle = kind === "street" ? "#8d8f98" : near; g.fillRect(0, 790, 1024, 234);
  if (kind === "street") { g.fillStyle = "#f5f1e3"; for (let x = 0; x < 1024; x += 160) g.fillRect(x, 900, 90, 14); }
  if (kind === "day") { g.fillStyle = "#f5efe0"; for (let x = 10; x < 1024; x += 60) g.fillRect(x, 760, 30, 120); g.fillRect(0, 790, 1024, 18); }
});

/** monster cake frosting: green "fur" scallops, purple spots; the front of the top tier carries a toothy grin */
export const cakeFur = (grin: boolean) => ctex("cakeFur" + grin, 1024, 256, (g, r) => {
  g.fillStyle = "#62c25a"; g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = "#3f9a43"; g.lineWidth = 7; g.lineCap = "round";
  for (let i = 0; i < 260; i++) { const x = r() * 1024, y = r() * 256; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y + 12, x + 2, y + 26); g.stroke(); }
  g.fillStyle = "#9a5fd0"; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(r() * 1024, 40 + r() * 180, 22 + 14 * r(), 18 + 10 * r(), 0, 0, 7); g.fill(); }
  g.fillStyle = "#f6f0ff"; for (let x = 0; x < 1024; x += 64) { g.beginPath(); g.arc(x + 32, 0, 30, 0, Math.PI); g.fill(); } // drippy top
  if (grin) { // mouth across the front quarter (u 0.125..0.375 faces +z on a three.js cylinder)
    g.fillStyle = "#5a1e28"; g.beginPath(); g.ellipse(256, 150, 120, 70, 0, 0, Math.PI); g.fill();
    g.fillStyle = "#ffffff"; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(256 + k * 44 - 18, 150); g.lineTo(256 + k * 44 + 18, 150); g.lineTo(256 + k * 44, 186); g.fill(); }
    g.strokeStyle = "#241726"; g.lineWidth = 8; g.beginPath(); g.ellipse(256, 150, 120, 70, 0, 0, Math.PI); g.closePath(); g.stroke();
  }
});
/** sponge/cake board sides: pale pink with sprinkles */
export const frosting = (col: string) => ctex("frost" + col, 512, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 512, 256);
  const c = ["#ff5f7e", "#ffd23f", "#4fc3f7", "#7ed957", "#ffffff"];
  for (let i = 0; i < 160; i++) { g.save(); g.translate(r() * 512, r() * 256); g.rotate(r() * 3); g.fillStyle = c[i % 5]; rr(g, -7, -2.5, 14, 5, 2.5); g.fill(); g.restore(); }
});
/** party banner (pennants with letters); transparent outside the flags */
export const banner = () => ctex("banner", 2048, 256, (g) => {
  g.clearRect(0, 0, 2048, 256);
  const txt = "HAPPY 1ST BIRTHDAY", cols = ["#ef5a5a", "#f6b93b", "#4fb3d9", "#7bc96f", "#b37fe0"];
  const n = txt.length, w = 2048 / n;
  g.strokeStyle = "#5a4638"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 26); g.quadraticCurveTo(1024, 60, 2048, 26); g.stroke();
  for (let i = 0; i < n; i++) {
    if (txt[i] === " ") continue;
    const x = i * w, y = 26 + 34 * (1 - ((i / (n - 1)) * 2 - 1) ** 2);
    g.fillStyle = cols[i % 5]; g.beginPath(); g.moveTo(x + 6, y); g.lineTo(x + w - 6, y); g.lineTo(x + w / 2, y + 190); g.closePath(); g.fill();
    g.strokeStyle = "#241726"; g.lineWidth = 6; g.stroke();
    g.fillStyle = "#ffffff"; g.font = "bold 78px Montserrat, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(txt[i], x + w / 2, y + 66);
  }
});
/** curtain fabric: soft coral with vertical folds */
export const curtain = (col: string) => ctex("curtain" + col, 512, 512, (g) => {
  g.fillStyle = col; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) { const gr = g.createLinearGradient(x, 0, x + 64, 0); gr.addColorStop(0, "rgba(60,20,30,0.25)"); gr.addColorStop(0.5, "rgba(255,255,255,0.12)"); gr.addColorStop(1, "rgba(60,20,30,0.25)"); g.fillStyle = gr; g.fillRect(x, 0, 64, 512); }
});
/** sofa / chair upholstery */
export const fabric = (col: string) => ctex("fabric" + col, 512, 512, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(0,0,0,0.05)"; g.lineWidth = 2; for (let y = 0; y < 512; y += 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  blot(g, r, 512, 512, 16, "255,255,255", 0.08, 90); blot(g, r, 512, 512, 16, "0,0,0", 0.06, 90);
});
/** car seat cloth: grey-blue weave with stitched panels */
export const seatCloth = () => ctex("seatCloth", 512, 512, (g, r) => {
  g.fillStyle = "#b9784c"; g.fillRect(0, 0, 512, 512); // tan leather, tufted bands with stitched seams
  for (let y = 0; y < 512; y += 64) {
    const gr = g.createLinearGradient(0, y, 0, y + 64); gr.addColorStop(0, "rgba(90,40,20,0.35)"); gr.addColorStop(0.25, "rgba(255,230,200,0.12)"); gr.addColorStop(0.75, "rgba(255,230,200,0.05)"); gr.addColorStop(1, "rgba(90,40,20,0.3)");
    g.fillStyle = gr; g.fillRect(96, y, 320, 64);
  }
  g.strokeStyle = "rgba(60,25,15,0.7)"; g.lineWidth = 5; for (const x of [96, 416]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  g.strokeStyle = "rgba(255,235,205,0.55)"; g.lineWidth = 3; g.setLineDash([9, 7]);
  for (const x of [86, 426]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  g.setLineDash([]); blot(g, r, 512, 512, 12, "60,30,10", 0.07, 100);
});
/** car floor mat: dark ribbed rubber */
export const floorMat = () => ctex("floorMat", 512, 512, (g) => {
  g.fillStyle = "#2f3138"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#3d4049"; for (let y = 8; y < 512; y += 32) g.fillRect(0, y, 512, 12);
});
/** wall clock face */
export const clockFace = (h: number, m: number) => ctex(`clock${h}_${m}`, 256, 256, (g) => {
  g.fillStyle = "#fbf3df"; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill();
  g.strokeStyle = "#241726"; g.lineWidth = 12; g.stroke();
  g.fillStyle = "#241726"; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.arc(128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96, 6, 0, 7); g.fill(); }
  g.lineCap = "round";
  const hand = (a: number, l: number, w: number) => { g.lineWidth = w; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(a) * l, 128 - Math.cos(a) * l); g.stroke(); };
  hand(((h % 12) + m / 60) / 12 * Math.PI * 2, 56, 12); hand((m / 60) * Math.PI * 2, 84, 8);
});
/** hotel receipt (our own invented hotel) */
export const receipt = () => ctex("receipt", 512, 900, (g) => {
  g.fillStyle = "#fbfaf5"; g.fillRect(0, 0, 512, 900);
  g.fillStyle = "#ffffff"; for (let x = 0; x < 512; x += 32) { g.beginPath(); g.moveTo(x, 900); g.lineTo(x + 16, 880); g.lineTo(x + 32, 900); g.fill(); }
  g.fillStyle = "#2a2230"; g.textAlign = "center";
  g.font = "900 64px Montserrat, Arial, sans-serif"; g.fillText("HOTEL", 256, 110);
  g.font = "800 40px Montserrat, Arial, sans-serif"; g.fillText("LANTERN BAY", 256, 165);
  g.fillRect(40, 200, 432, 6);
  g.textAlign = "left"; g.font = "700 34px Montserrat, Arial, sans-serif";
  const L: [string, string][] = [["ROOM", "KING 412"], ["GUESTS", "2"], ["NIGHTS", "1"], ["CHECK-IN", "THU"], ["", "11:40 PM"]];
  L.forEach(([a, b], i) => { g.fillText(a, 44, 270 + i * 62); g.textAlign = "right"; g.fillText(b, 468, 270 + i * 62); g.textAlign = "left"; });
  g.fillRect(40, 600, 432, 4);
  g.font = "900 46px Montserrat, Arial, sans-serif"; g.fillText("TOTAL", 44, 680); g.textAlign = "right"; g.fillText("$289.00", 468, 680);
  g.textAlign = "center"; g.font = "600 28px Montserrat, Arial, sans-serif"; g.fillText("THANK YOU FOR STAYING", 256, 780);
  g.strokeStyle = "rgba(190,40,50,0.85)"; g.lineWidth = 7; g.beginPath(); g.ellipse(360, 518, 130, 44, -0.05, 0, 7); g.stroke(); // someone circled the time
});

/** wedding photo on the fridge: tiny bride + groom drawn with our own cast pen (Nora + Derek, young) */
export const weddingPhoto = (nora: Outfit, derek: Outfit) => ctex("wedding", 640, 512, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 640, 512);
  const sky = g.createLinearGradient(0, 24, 0, 420); sky.addColorStop(0, "#8fc3f0"); sky.addColorStop(1, "#e3f1fb");
  g.fillStyle = sky; g.fillRect(24, 24, 592, 400);
  g.fillStyle = "#7bc96f"; g.fillRect(24, 330, 592, 94);
  g.fillStyle = "#f7c6d9"; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(60 + i * 31, 70 + (i % 3) * 14, 7, 0, 7); g.fill(); }
  const draw = (o: Outfit, x: number, expr: "grin" | "smile_closed", seed: number, facing: -1 | 1) => {
    g.save(); g.translate(x, 34); g.scale(0.39, 0.39);
    bodyFront(new Pen(g), o, { mode: "stand", expr, facing, seed, armL: { e: [0.1, 0.4], h: [0.05, 0.75] } });
    g.restore();
  };
  draw({ ...derek, style: "blazer", jacket: "#2f3040", inner: "#ffffff" }, 300, "grin", 3, 1);
  draw({ ...nora, style: undefined, jacket: "#ffffff", dress: "#ffffff", hairStyle: "ponytail" }, 112, "smile_closed", 2, 1);
  g.fillStyle = "#4a3a36"; g.font = "700 30px Montserrat, Arial, sans-serif"; g.textAlign = "center"; g.fillText("N + D", 320, 470);
});
/** dark doorway / hallway seen through the kitchen door */
export const hallway = () => ctex("hall", 512, 1024, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#5b4a6b"); gr.addColorStop(1, "#3b2f4a");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 1024);
  g.fillStyle = "#8c7aa0"; g.fillRect(140, 180, 220, 300); g.fillStyle = "#e7c46a"; g.fillRect(170, 210, 160, 240);
  g.fillStyle = "#2d2438"; g.fillRect(0, 860, 512, 164);
});

export const texMat = (t: THREE.Texture, rx = 1, ry = 1) => { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return c; };
