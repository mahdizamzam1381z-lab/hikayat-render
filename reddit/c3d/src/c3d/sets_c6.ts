// h06 "carrots" pack (2026-12-07, h06_carrots "Why Britain Told Everyone to Eat CARROTS"): bright, saturated, kid-friendly
// cel look (reference channel @claudeguyo). Eight library sets (SET 32..39) + 3D planes + Doctor Carrot cutout + inserts.
// No gore: a hit bomber only smokes and its crew floats down on parachutes. No swastikas / no German insignia on the bombers.
//  32 sky       night sky over blacked-out Britain: sky dome that follows the camera (deep moonlit blue, never black), moon,
//               cel clouds, moonlit patchwork ground 110 m below. dress `planes: [PlaneSpec]` (pool: 4 bombers "b", 1 night
//               fighter "f"), `tracers`, `waves` (radar pulses out and back), `target` ring, `chute`, `beams` (searchlights).
//  33 cockpit   cut-away night-fighter cockpit (pilot seat x 0 z 0, sits at y 0.38; panel at z +0.62 below y 0.95, side walls
//               x +-0.62, no glass in front) + radar compartment pocket at x +5 (operator x 5 z 0, radar set at x 5.62 z 0.35).
//               dress `muzzle: [f0, f1]` flashes the guns ahead, sky streaks rush past.
//  34 kitchen40 1940 family kitchen (x +-3, z 0..-3.2, walls 2.8, no ceiling): table x 0 z -1.4 (1.6 x 0.9, top y 0.76), bench
//               behind it (seat z -2.15..-2.5, sitters at z -2.1 y 0.4), door in the LEFT wall (x -3, z -1.6), taped window
//               x -0.9 on the back wall, dresser x +2.1, range x -2.3. dress `modern: true` = today's kitchen (fridge, no tape);
//               `food: ["cake","pudding","jam","carrots"]` = dishes on the table; `wireless: true` radio on the dresser.
//  35 street40  1941 London terrace street along x: road z 0..-4, pavement z -4..-5.5, brick terraces facade z -5.5 with doors,
//               poster boards (posters x -3.2, 0, 3.2 at y 1.75 on the wall), sandbags, lamp posts, a hoarding x 7.
//               dress `night: true` (blackout, moon, searchlights), `pop: [f0, f1, f2]` posters pop in, `papers: true` (news
//               stand + bundles), `drc: {x, z, s, f0, tip, lift}` Doctor Carrot cutout.
//  36 cave      torch-lit cave (dome r 7 centred z -4): kid stands x -1.8 z -0.6, the far wall to the right (x +5.2);
//               dress `echo: [f0, f1]` sound rings travel to the wall and back.
//  37 farm      sunny 1942 farm: furrowed field with carrot rows, red barn x -14 z -14, a carrot MOUNTAIN at x 4 z -16 (r 7, h 6),
//               wheelbarrow + carrots near x -1 z -3.
//  38 airfield  night airfield: runway along z (x -6..6), parked black night fighter nose to +z at x 0 z -8 (tail at z -18),
//               hangar x -16 z -22 (open front glows), floodlight pole x 7 z -4, sky dome + moon.
//  39 spyroom   imagined spies' office (x +-2.5, z 0..-3, walls 2.6, no ceiling): desk x 0 z -1.2 (top y 0.76), wall map of
//               Britain on the back wall, lamp on the desk (x -0.65), door in the RIGHT wall (x 2.5, z -2.2), filing cabinet x -2.1.
import * as THREE from "three";
import { Kit, lam, col, box, cyl, ball, put, basic, phong, LP } from "./world";
import { ctex, rep } from "./paint";
import { NOINK } from "./ink";
import { glowCard } from "./sets3";
import { ss, clamp01, lerp, GRADE_BY_NAME } from "./plan";
import { INSERT_EXT } from "./sets_ww1";
import { Actor, Flat } from "./people";
import { Outfit } from "./toon";

export const C6_INDEX: Record<string, number> = { sky: 32, cockpit: 33, kitchen40: 34, kitchen_now: 34, street40: 35, street40_night: 35, cave: 36, farm: 37, airfield: 38, spyroom: 39 };
export const C6_FIRST = 32, C6_LAST = 39;

// ---------------- light presets (bright, saturated cel; night stays readable deep blue) ----------------
LP.toonNight = { dir: [-0.55, 0.62, 0.55], lit: [1.05, 1.15, 1.55], shade: [0.26, 0.32, 0.62], lift: [0.06, 0.08, 0.16], lambert: 0.36, term: 0.18, sat: 1.12, charTint: [0.9, 0.95, 1.1], charShade: 0.82, gain: 0.98, bounce: [0, 0.01, 0.04] };
LP.toonCockpit = { dir: [-0.4, 0.75, 0.55], lit: [1.15, 1.22, 1.5], shade: [0.3, 0.36, 0.62], lift: [0.06, 0.08, 0.16], lambert: 0.34, term: 0.18, sat: 1.12, charTint: [0.96, 1.0, 1.1], charShade: 0.86, gain: 1.02, bounce: [0.02, 0.04, 0.02] };
LP.toonRadar = { dir: [0.5, 0.6, 0.6], lit: [0.95, 1.35, 1.05], shade: [0.2, 0.32, 0.36], lift: [0.04, 0.1, 0.08], lambert: 0.38, term: 0.18, sat: 1.12, charTint: [0.88, 1.08, 0.94], charShade: 0.84, gain: 1.0, bounce: [0, 0.05, 0.02] };
LP.toonDay = { dir: [-0.5, 0.78, 0.55], lit: [1.62, 1.55, 1.38], shade: [0.5, 0.52, 0.7], lift: [0.06, 0.07, 0.12], lambert: 0.32, term: 0.2, sat: 1.2, charTint: [1.02, 1.0, 0.97], charShade: 0.9, gain: 1.08, bounce: [0.02, 0.02, 0.01] };
LP.toonKitchen = { dir: [0.45, 0.8, 0.55], lit: [1.66, 1.48, 1.22], shade: [0.52, 0.46, 0.6], lift: [0.06, 0.06, 0.1], lambert: 0.32, term: 0.18, sat: 1.18, charTint: [1.04, 0.99, 0.94], charShade: 0.9, gain: 1.08, bounce: [0.04, 0.02, 0] };
LP.toonLamp = { dir: [-0.3, 0.85, 0.45], lit: [1.6, 1.3, 0.92], shade: [0.3, 0.26, 0.42], lift: [0.06, 0.05, 0.1], lambert: 0.38, term: 0.16, sat: 1.14, charTint: [1.04, 0.95, 0.86], charShade: 0.84, gain: 1.02, bounce: [0.04, 0.02, 0] };
LP.toonCave = { dir: [-0.6, 0.55, 0.6], lit: [1.5, 1.22, 0.86], shade: [0.2, 0.26, 0.52], lift: [0.05, 0.06, 0.14], lambert: 0.4, term: 0.18, sat: 1.15, charTint: [1.04, 0.96, 0.9], charShade: 0.84, gain: 1.0, bounce: [0.03, 0.02, 0] };
LP.toonStreetN = { dir: [-0.5, 0.65, 0.55], lit: [1.0, 1.1, 1.48], shade: [0.24, 0.3, 0.6], lift: [0.06, 0.08, 0.16], lambert: 0.36, term: 0.18, sat: 1.12, charTint: [0.92, 0.96, 1.1], charShade: 0.84, gain: 0.98, bounce: [0, 0.01, 0.04] };

// per-scene grades (extend GRADE_BY_NAME, no second pass): bright punchy day, warm kitchen, deep-blue readable night, green radar, cave
GRADE_BY_NAME.c6day = { ky: [0.02, 0.15, 0.33, 0.62, 0.86, 0.96, 1], sat: [1.12, 1.22, 1.18], tintS: [0.012, -0.004], tintM: [-0.006, 0.006], tintH: [-0.01, 0.006], vig: [0.14, 0.5] };
GRADE_BY_NAME.pfp = { ...GRADE_BY_NAME.c6day, vig: [0, 0.5] }; // brand stills (2026-12-24): h06 day grade, no vignette (flat brand background)
GRADE_BY_NAME.c6warm = { ky: [0.02, 0.14, 0.32, 0.61, 0.85, 0.96, 1], sat: [1.1, 1.2, 1.15], tintS: [0.006, 0.006], tintM: [-0.012, 0.012], tintH: [-0.012, 0.008], vig: [0.16, 0.48] };
GRADE_BY_NAME.c6night = { ky: [0.03, 0.13, 0.3, 0.58, 0.82, 0.94, 1], sat: [1.12, 1.16, 1.08], tintS: [0.04, -0.016], tintM: [0.02, -0.008], tintH: [0.0, 0.0], vig: [0.2, 0.44] };
GRADE_BY_NAME.c6radar = { ky: [0.03, 0.13, 0.3, 0.58, 0.82, 0.94, 1], sat: [1.1, 1.14, 1.08], tintS: [0.02, -0.02], tintM: [-0.012, -0.016], tintH: [-0.006, -0.006], vig: [0.24, 0.42] };
GRADE_BY_NAME.c6cave = { ky: [0.03, 0.13, 0.3, 0.58, 0.83, 0.95, 1], sat: [1.1, 1.16, 1.1], tintS: [0.03, -0.01], tintM: [-0.01, 0.008], tintH: [-0.01, 0.008], vig: [0.26, 0.4] };

// ---------------- small helpers ----------------
const glowM = (a: number, c: string) => glowCard(a, c);
const nk = <T extends THREE.Object3D>(m: T) => { m.layers.set(NOINK); return m; };
const em = (r: number, g: number, b: number) => basic({ color: new THREE.Color(r, g, b) });
const hash = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

// ---------------- textures ----------------
const skyTex = (kind: "night" | "day" | "street") => ctex("c6Sky_" + kind, 1024, 1024, (g, r) => {
  const s = g.createLinearGradient(0, 0, 0, 1024);
  if (kind === "day") { s.addColorStop(0, "#2f86e8"); s.addColorStop(0.42, "#6fb8f6"); s.addColorStop(0.5, "#cfeafc"); s.addColorStop(0.52, "#9fc98a"); s.addColorStop(1, "#5f9a4a"); }
  else { s.addColorStop(0, "#0e1d55"); s.addColorStop(0.3, "#1d3a86"); s.addColorStop(0.47, "#3f68b8"); s.addColorStop(0.5, "#6f92cf"); s.addColorStop(0.53, "#24385e"); s.addColorStop(1, "#17263f"); }
  g.fillStyle = s; g.fillRect(0, 0, 1024, 1024);
  if (kind !== "day") { g.fillStyle = "#fff8dc"; for (let i = 0; i < 420; i++) { g.globalAlpha = 0.35 + 0.65 * r(); g.beginPath(); g.arc(r() * 1024, r() * 430, 0.6 + 1.5 * r(), 0, 7); g.fill(); } g.globalAlpha = 1; }
  // flat cel cloud bands near the horizon
  for (let i = 0; i < 26; i++) { const y = (kind === "day" ? 300 : 360) + r() * 130; g.fillStyle = kind === "day" ? `rgba(255,255,255,${0.55 + 0.3 * r()})` : `rgba(${110 + 30 * r()},${140 + 30 * r()},${200 + 30 * r()},${0.35 + 0.25 * r()})`;
    g.beginPath(); g.ellipse(r() * 1024, y, 40 + 70 * r(), 10 + 14 * r(), 0, 0, 7); g.fill(); }
});
const moonTex = () => ctex("c6Moon", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 30, 128, 128, 128); gr.addColorStop(0, "rgba(235,240,255,0.9)"); gr.addColorStop(0.45, "rgba(170,200,255,0.35)"); gr.addColorStop(1, "rgba(150,180,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); g.fillStyle = "#fbf6de"; g.beginPath(); g.arc(128, 128, 44, 0, 7); g.fill();
  g.fillStyle = "rgba(200,196,170,0.6)"; for (const [x, y, rr] of [[112, 116, 9], [140, 140, 7], [132, 104, 5], [116, 146, 5]]) { g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); }
});
/** moonlit patchwork England from above: fields, hedges, river, roads, dark blacked-out towns */
const groundTex = () => ctex("c6Ground", 2048, 2048, (g, r) => {
  g.fillStyle = "#2c4a5a"; g.fillRect(0, 0, 2048, 2048);
  const fc = ["#35606a", "#2f5560", "#3d6b6a", "#3a5f78", "#2a4f5a", "#476f66"];
  for (let i = 0; i < 70; i++) for (let j = 0; j < 70; j++) { if (r() < 0.12) continue; g.fillStyle = fc[Math.floor(r() * fc.length)]; g.fillRect(i * 30 + 2, j * 30 + 2, 26 + 30 * (r() < 0.3 ? 1 : 0), 26); }
  g.strokeStyle = "#1c3440"; g.lineWidth = 4; for (let i = 0; i < 70; i++) { g.beginPath(); g.moveTo(i * 30, 0); g.lineTo(i * 30 + 40 * Math.sin(i), 2048); g.stroke(); }
  g.strokeStyle = "#b8d4ee"; g.lineWidth = 22; g.beginPath(); g.moveTo(0, 900); for (let x = 0; x <= 2048; x += 64) g.lineTo(x, 900 + 220 * Math.sin(x / 300) + 80 * Math.sin(x / 90)); g.stroke(); // moonlit river
  g.strokeStyle = "#6f8496"; g.lineWidth = 8; for (const k of [0, 1, 2]) { g.beginPath(); g.moveTo(300 + k * 600, 0); g.lineTo(500 + k * 500, 2048); g.stroke(); }
  for (const [tx, ty] of [[620, 560], [1400, 1300], [400, 1600], [1650, 420]]) for (let i = 0; i < 90; i++) { g.fillStyle = r() < 0.5 ? "#1b2533" : "#273347"; g.fillRect(tx + (r() - 0.5) * 300, ty + (r() - 0.5) * 220, 10 + 10 * r(), 8 + 8 * r()); }
});
const brickTex = () => ctex("c6Brick", 1024, 512, (g, r) => {
  g.fillStyle = "#c0623e"; g.fillRect(0, 0, 1024, 512);
  for (let y = 0; y < 512; y += 16) for (let x = (y / 16) % 2 ? -20 : 0; x < 1024; x += 40) { g.fillStyle = `rgb(${180 + 40 * r()},${82 + 26 * r()},${54 + 20 * r()})`; g.fillRect(x + 2, y + 2, 36, 12); }
});
const tarmac = () => ctex("c6Tarmac", 512, 512, (g, r) => { g.fillStyle = "#3a4250"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2000; i++) { g.fillStyle = ["#333a46", "#444c5a", "#2e3440"][i % 3]; g.fillRect(r() * 512, r() * 512, 3, 3); } });
const grassTex = (dk: boolean) => ctex("c6Grass" + (dk ? "N" : "D"), 512, 512, (g, r) => {
  g.fillStyle = dk ? "#24485a" : "#5fb24a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1600; i++) { g.fillStyle = dk ? ["#1f4050", "#2b5466", "#2a4c4a"][i % 3] : ["#56a842", "#6cc052", "#4f9a3e"][i % 3]; g.fillRect(r() * 512, r() * 512, 3, 6); }
});
const soilTex = () => ctex("c6Soil", 512, 512, (g, r) => { g.fillStyle = "#8a5a36"; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 32) { g.fillStyle = "#6e4526"; g.fillRect(0, y, 512, 10); } for (let i = 0; i < 900; i++) { g.fillStyle = "#9a6a42"; g.fillRect(r() * 512, r() * 512, 3, 3); } });
const rockTex = () => ctex("c6Rock", 512, 512, (g, r) => {
  g.fillStyle = "#4a5a86"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 120; i++) { g.fillStyle = ["#3f4e78", "#566898", "#45557f", "#5c6f9e"][i % 4]; g.beginPath(); g.ellipse(r() * 512, r() * 512, 20 + 50 * r(), 12 + 30 * r(), r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = "rgba(30,36,60,0.6)"; g.lineWidth = 3; for (let i = 0; i < 30; i++) { g.beginPath(); g.moveTo(r() * 512, r() * 512); g.lineTo(r() * 512, r() * 512); g.stroke(); }
});
const wallpaper = (modern: boolean) => ctex("c6Wall" + (modern ? "M" : "O"), 512, 512, (g) => {
  g.fillStyle = modern ? "#bfe8dc" : "#f3dfa6"; g.fillRect(0, 0, 512, 512);
  if (!modern) for (let x = 16; x < 512; x += 64) for (let y = 16; y < 512; y += 64) { g.fillStyle = "#e48a5a"; g.beginPath(); g.arc(x + ((y / 64) % 2) * 32, y, 8, 0, 7); g.fill(); g.fillStyle = "#7bbf6a"; g.fillRect(x + ((y / 64) % 2) * 32 - 2, y + 8, 4, 12); }
  else { g.fillStyle = "#ffffff"; for (let y = 0; y < 512; y += 64) g.fillRect(0, y, 512, 4); }
});
const tilesC6 = (modern: boolean) => ctex("c6Tile" + (modern ? "M" : "O"), 512, 512, (g) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? (modern ? "#f4f4f4" : "#2f5f8a") : (modern ? "#d8dde4" : "#f2ead2"); g.fillRect(i * 64, j * 64, 64, 64); } });
const mapTex = () => ctex("c6Map", 512, 640, (g) => {
  g.fillStyle = "#e9dfbf"; g.fillRect(0, 0, 512, 640); g.fillStyle = "#9cc3e0"; g.fillRect(16, 16, 480, 608);
  g.fillStyle = "#8fc275"; g.strokeStyle = "#3a4a2a"; g.lineWidth = 5; g.beginPath(); // a cartoon Great Britain
  g.moveTo(250, 60); g.lineTo(300, 110); g.lineTo(280, 170); g.lineTo(330, 250); g.lineTo(310, 330); g.lineTo(370, 410); g.lineTo(400, 500); g.lineTo(330, 560); g.lineTo(200, 570); g.lineTo(250, 500);
  g.lineTo(210, 450); g.lineTo(240, 380); g.lineTo(200, 320); g.lineTo(220, 250); g.lineTo(180, 190); g.lineTo(210, 120); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(120, 300); g.lineTo(170, 290); g.lineTo(175, 360); g.lineTo(120, 370); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#d8342c"; for (const [x, y] of [[330, 520], [300, 430], [260, 330]]) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
  g.fillStyle = "#2a2a2a"; g.font = "900 40px Montserrat, Arial"; g.textAlign = "center"; g.fillText("ENGLAND ?", 256, 620);
});
const fridgeTex = () => ctex("c6Fridge", 256, 512, (g) => { g.fillStyle = "#f6f8fa"; g.fillRect(0, 0, 256, 512); g.fillStyle = "#c9d2dc"; g.fillRect(0, 180, 256, 6); g.fillRect(210, 60, 12, 90); g.fillRect(210, 230, 12, 150);
  for (const [x, y, c] of [[50, 260, "#ff7a3a"], [100, 300, "#3fa9f5"], [60, 330, "#ffd23f"]] as const) { g.fillStyle = c; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); } });
const ovalSoft = () => ctex("c6Puff", 128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.7, "rgba(255,255,255,0.85)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });

// ---------------- posters + inserts ----------------
const ink = "#1e1a2a";
const T = (g: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, c = ink, w = 900, font = "Montserrat, Arial, sans-serif", stroke = 0) => {
  g.font = `${w} ${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; if (stroke) { g.lineWidth = stroke; g.strokeStyle = ink; g.lineJoin = "round"; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y);
};
/** a cartoon carrot at (x, y) pointing down-right; len in px */
const carrot = (g: CanvasRenderingContext2D, x: number, y: number, len: number, ang = 0.5, face = false) => {
  g.save(); g.translate(x, y); g.rotate(ang); g.lineJoin = "round";
  for (const d of [-0.35, 0, 0.35]) { g.save(); g.rotate(d); g.fillStyle = "#3fae3a"; g.strokeStyle = ink; g.lineWidth = len * 0.03; g.beginPath(); g.ellipse(0, -len * 0.2, len * 0.07, len * 0.2, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  g.fillStyle = "#ff8a1e"; g.strokeStyle = ink; g.lineWidth = len * 0.04; g.beginPath(); g.moveTo(-len * 0.16, 0); g.quadraticCurveTo(-len * 0.17, len * 0.5, 0, len); g.quadraticCurveTo(len * 0.17, len * 0.5, len * 0.16, 0); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "#c85a0a"; g.lineWidth = len * 0.02; for (const k of [0.25, 0.45, 0.65]) { g.beginPath(); g.moveTo(-len * 0.13 * (1 - k), len * k); g.lineTo(len * 0.02, len * k + len * 0.02); g.stroke(); }
  if (face) { g.fillStyle = ink; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * len * 0.05, len * 0.22, len * 0.022, 0, 7); g.fill(); } g.lineWidth = len * 0.015; g.strokeStyle = ink; g.beginPath(); g.arc(0, len * 0.27, len * 0.04, 0.2, Math.PI - 0.2); g.stroke(); }
  g.restore();
};
/** Doctor Carrot (Ministry of Food mascot): a carrot gent with a top hat and a briefcase. pose: tip 0..1 (hat raised), lift 0..1 (case raised), bob */
const drawDrCarrot = (g: CanvasRenderingContext2D, W: number, H: number, tip: number, lift: number, bob: number, smile = 1) => {
  g.clearRect(0, 0, W, H); g.save(); g.scale(W / 600, H / 1000); g.translate(0, 46 + bob * 10); g.lineJoin = "round"; g.lineCap = "round";
  const o = 9;
  // legs + shoes
  for (const s of [-1, 1]) { g.strokeStyle = ink; g.lineWidth = 16; g.beginPath(); g.moveTo(300 + s * 38, 760); g.lineTo(300 + s * 46, 905); g.stroke(); g.fillStyle = "#2a2230"; g.beginPath(); g.ellipse(300 + s * 62, 918, 44, 20, 0, 0, 7); g.fill(); g.lineWidth = 6; g.stroke(); }
  // body (a fat carrot)
  g.fillStyle = "#ff8a1e"; g.strokeStyle = ink; g.lineWidth = o; g.beginPath(); g.moveTo(170, 330); g.bezierCurveTo(160, 560, 230, 760, 300, 800); g.bezierCurveTo(370, 760, 440, 560, 430, 330); g.bezierCurveTo(400, 290, 200, 290, 170, 330); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "#c85a0a"; g.lineWidth = 6; for (const [y, w] of [[470, 70], [560, 60], [650, 44], [720, 30]]) { g.beginPath(); g.moveTo(300 - w, y); g.lineTo(300 - w + 50, y + 6); g.stroke(); }
  // arms: left holds the briefcase, right tips the hat
  const cy = 610 - lift * 170;
  g.strokeStyle = ink; g.lineWidth = 14; g.beginPath(); g.moveTo(180, 470); g.quadraticCurveTo(110, 520, 120, cy - 40); g.stroke();
  g.fillStyle = "#7a4a26"; g.lineWidth = o; g.beginPath(); g.roundRect(40, cy - 40, 150, 110, 12); g.fill(); g.stroke(); g.fillStyle = "#d9b25a"; g.fillRect(105, cy - 34, 22, 14); g.strokeStyle = ink; g.lineWidth = 7; g.beginPath(); g.arc(116, cy - 44, 22, Math.PI, 0); g.stroke();
  const hx = 300, hy = 300 - tip * 120, ha = -0.25 * tip;
  g.lineWidth = 14; g.beginPath(); g.moveTo(420, 470); g.quadraticCurveTo(500 - tip * 20, 420 - tip * 120, 430 - tip * 40, 330 - tip * 160); g.stroke();
  // face
  g.fillStyle = "#ffffff"; g.strokeStyle = ink; g.lineWidth = 6; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(300 + s * 52, 420, 30, 36, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = ink; g.beginPath(); g.arc(300 + s * 52 + 6, 426, 13, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(300 + s * 52 + 10, 420, 4, 0, 7); g.fill(); g.fillStyle = "#ffffff"; }
  g.strokeStyle = ink; g.lineWidth = 8; g.beginPath(); g.arc(300, 488, 46, 0.25, Math.PI - 0.25); g.stroke(); if (smile > 0.5) { g.fillStyle = "#8a1e1e"; g.beginPath(); g.arc(300, 492, 36, 0.3, Math.PI - 0.3); g.fill(); }
  g.fillStyle = "rgba(255,90,90,0.45)"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(300 + s * 100, 470, 22, 14, 0, 0, 7); g.fill(); }
  // leafy top + top hat
  for (const d of [-40, 0, 40]) { g.fillStyle = "#3fae3a"; g.strokeStyle = ink; g.lineWidth = 6; g.beginPath(); g.ellipse(300 + d, 300, 18, 46, d / 120, 0, 7); g.fill(); g.stroke(); }
  g.save(); g.translate(hx, hy); g.rotate(ha);
  g.fillStyle = "#1e1a24"; g.strokeStyle = ink; g.lineWidth = o; g.beginPath(); g.ellipse(0, 0, 130, 24, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.rect(-82, -190, 164, 190); g.fill(); g.stroke(); g.fillStyle = "#c0282c"; g.fillRect(-82, -48, 164, 30); g.strokeStyle = "rgba(255,255,255,0.25)"; g.lineWidth = 10; g.beginPath(); g.moveTo(-60, -170); g.lineTo(-60, -60); g.stroke();
  g.restore(); g.restore();
};
const poster = (g: CanvasRenderingContext2D, kind: number) => {
  g.clearRect(0, 0, 512, 720); g.lineJoin = "round";
  const bg = ["#ffe27a", "#9fdcff", "#ffd2e0"][kind % 3];
  g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 512, 720); g.fillStyle = bg; g.fillRect(16, 16, 480, 688); g.strokeStyle = ink; g.lineWidth = 10; g.strokeRect(16, 16, 480, 688);
  if (kind === 0) { T(g, "CARROTS", 256, 110, 96, "#ff6a00", 900, undefined, 10); T(g, "KEEP YOU HEALTHY", 256, 200, 38); T(g, "AND HELP YOU", 256, 250, 38); T(g, "SEE IN THE", 256, 300, 44); T(g, "BLACKOUT", 256, 362, 70, "#1e2a6a"); for (let i = 0; i < 3; i++) carrot(g, 150 + i * 110, 492 + (i % 2) * 12, 192, 0.25 - i * 0.2, i === 1); } // final pass: lower + shorter so the leaves clear BLACKOUT
  else if (kind === 1) { drawCarrotMini(g); T(g, "DR. CARROT", 256, 90, 70, "#ff6a00", 900, undefined, 8); T(g, "THE CHILDREN'S", 256, 610, 36); T(g, "BEST FRIEND", 256, 660, 46, "#1e2a6a"); }
  else { T(g, "EAT", 256, 100, 90, "#1e2a6a"); T(g, "MORE", 256, 190, 90, "#1e2a6a"); T(g, "CARROTS", 256, 290, 84, "#ff6a00", 900, undefined, 9); for (let i = 0; i < 4; i++) carrot(g, 120 + i * 90, 400 + (i % 2) * 40, 230, -0.2 + i * 0.15, i === 2); }
};
const drawCarrotMini = (g: CanvasRenderingContext2D) => { const c = document.createElement("canvas"); c.width = 300; c.height = 500; drawDrCarrot(c.getContext("2d")!, 300, 500, 0.6, 0.1, 0); g.drawImage(c, 106, 120, 300, 470); };

/** inserts (1024 x 1024 card, 9:16 frame sees the centre strip x 300..724). t = 0..1 progress over the shot */
const drawInsertC6 = (g: CanvasRenderingContext2D, k: string, t: number, f: number) => {
  g.clearRect(0, 0, 1024, 1024); g.lineJoin = "round";
  if (k === "c6_paper") { // newspaper front page: "CAT'S EYES" headline
    g.fillStyle = "#3a4fa0"; g.fillRect(0, 0, 1024, 1024);
    g.save(); g.translate(512, 520); g.rotate(-0.06 + 0.05 * (1 - ss(t))); g.scale(1 + 0.25 * (1 - ss(Math.min(1, t * 3))), 1 + 0.25 * (1 - ss(Math.min(1, t * 3))));
    g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(-300, -420, 620, 860); g.fillStyle = "#f6f1e2"; g.fillRect(-310, -430, 620, 860); g.strokeStyle = ink; g.lineWidth = 8; g.strokeRect(-310, -430, 620, 860);
    T(g, "THE DAILY NEWS", 0, -370, 54, ink, 900, "Georgia, serif"); g.fillStyle = ink; g.fillRect(-280, -335, 560, 6); g.fillRect(-280, -320, 560, 2);
    T(g, "NIGHT ACE", 0, -275, 50, "#c0282c"); T(g, "\u201CCAT'S", 0, -195, 100); T(g, "EYES\u201D", 0, -108, 110);
    // final pass: the photo sits above the caption band (it was under the caption at card y 510-810)
    g.fillStyle = "#cfd8e6"; g.fillRect(-200, -52, 400, 140); g.strokeStyle = ink; g.lineWidth = 6; g.strokeRect(-200, -52, 400, 140);
    // cartoon cat eyes glowing in the dark photo
    g.fillStyle = "#14204a"; g.fillRect(-196, -48, 392, 132);
    for (const s of [-1, 1]) { g.fillStyle = "#ffe14a"; g.beginPath(); g.ellipse(s * 80, 18, 56, 34, 0, 0, 7); g.fill(); g.fillStyle = ink; g.beginPath(); g.ellipse(s * 80, 18, 10, 30, 0, 0, 7); g.fill(); }
    for (let i = 0; i < 12; i++) { g.fillStyle = "rgba(40,30,40,0.45)"; g.fillRect(-280, 120 + i * 24, i % 3 === 2 ? 380 : 560, 8); }
    g.restore();
  } else if (k === "c6_poster") { // the poster, full frame
    g.fillStyle = "#c0623e"; g.fillRect(0, 0, 1024, 1024); for (let y = 0; y < 1024; y += 32) for (let x = (y / 32) % 2 ? -40 : 0; x < 1024; x += 80) { g.fillStyle = "#b45634"; g.fillRect(x + 3, y + 3, 74, 26); }
    const c = document.createElement("canvas"); c.width = 512; c.height = 720; poster(c.getContext("2d")!, 0);
    const s = 1.0 + 0.05 * t; g.drawImage(c, 512 - 256 * s, 70, 512 * s, 720 * s);
  } else if (k === "c6_radio") { // 1940 wireless on a dresser, dial glowing, sound waves
    g.fillStyle = "#f3dfa6"; g.fillRect(0, 0, 1024, 1024); g.fillStyle = "#8a5a32"; g.fillRect(0, 700, 1024, 324);
    g.fillStyle = "#7a4520"; g.strokeStyle = ink; g.lineWidth = 12; g.beginPath(); g.roundRect(300, 330, 424, 380, 60); g.fill(); g.stroke();
    g.fillStyle = "#e9cf8f"; g.beginPath(); g.roundRect(340, 370, 344, 180, 70); g.fill(); g.stroke(); for (let x = 370; x < 660; x += 26) { g.fillStyle = "#b8945a"; g.fillRect(x, 385, 10, 150); }
    g.fillStyle = "#ffe08a"; g.beginPath(); g.roundRect(380, 580, 264, 60, 20); g.fill(); g.stroke(); g.fillStyle = "#c0282c"; g.fillRect(380 + 220 * t, 584, 8, 52);
    for (const x of [420, 604]) { g.fillStyle = "#3a2010"; g.beginPath(); g.arc(x, 680, 18, 0, 7); g.fill(); }
    g.strokeStyle = "#ff8a1e"; g.lineWidth = 14; g.lineCap = "round"; for (let i = 0; i < 3; i++) { const r = 90 + i * 60 + 30 * ((f % 20) / 20); for (const s of [-1, 1]) { g.beginPath(); g.arc(512, 450, r + 160, s < 0 ? Math.PI - 0.5 : -0.5, s < 0 ? Math.PI + 0.5 : 0.5); g.stroke(); } }
  } else if (k === "c6_jam") { // a jar of carrot jam on the table
    g.fillStyle = "#f3dfa6"; g.fillRect(0, 0, 1024, 560); g.fillStyle = "#e9eef2"; g.fillRect(0, 560, 1024, 464); for (let x = 0; x < 1024; x += 64) { g.fillStyle = "#cfe0f2"; g.fillRect(x, 560, 32, 464); }
    g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(530, 850, 230, 40, 0, 0, 7); g.fill();
    g.fillStyle = "#ff7a18"; g.strokeStyle = ink; g.lineWidth = 12; g.beginPath(); g.roundRect(320, 230, 400, 560, 60); g.fill(); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.roundRect(350, 280, 40, 440, 20); g.fill();
    g.fillStyle = "#e9e2c8"; g.beginPath(); g.roundRect(300, 150, 440, 100, 20); g.fill(); g.stroke(); g.fillStyle = "#c0282c"; for (let x = 310; x < 730; x += 60) g.fillRect(x, 160, 30, 80);
    g.fillStyle = "#fffaf0"; g.beginPath(); g.roundRect(360, 310, 320, 230, 16); g.fill(); g.stroke(); T(g, "CARROT", 520, 380, 64); T(g, "JAM", 520, 470, 84, "#ff6a00", 900, undefined, 6);
  } else if (k === "c6_radar") { // the A.I. radar set: two round green scopes, TOP SECRET stamp lands at t 0.45
    g.fillStyle = "#16241e"; g.fillRect(0, 0, 1024, 1024);
    g.fillStyle = "#4a5a4a"; g.strokeStyle = ink; g.lineWidth = 12; g.beginPath(); g.roundRect(250, 260, 524, 520, 30); g.fill(); g.stroke();
    for (const [x, y] of [[512, 400], [512, 640]]) { g.fillStyle = "#0a1a10"; g.beginPath(); g.arc(x, y, 100, 0, 7); g.fill(); g.stroke();
      const gr = g.createRadialGradient(x, y, 10, x, y, 96); gr.addColorStop(0, "#9dff8a"); gr.addColorStop(0.6, "#2fbf4a"); gr.addColorStop(1, "#0d4a1a"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 92, 0, 7); g.fill();
      g.strokeStyle = "#d8ffcc"; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y + 80); g.lineTo(x, y - 80); g.stroke(); g.beginPath(); g.moveTo(x - 4, y - 10 - 30 * Math.sin(f / 3)); g.lineTo(x - 40, y - 20); g.stroke(); g.strokeStyle = ink; g.lineWidth = 12; }
    for (const y of [300, 520, 740]) for (const x of [300, 724]) { g.fillStyle = "#c9c2a0"; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); }
    if (t > 0.45) { const k2 = ss(Math.min(1, (t - 0.45) * 6)); g.save(); g.translate(512, 520); g.rotate(-0.2); g.scale(2.2 - 1.2 * k2, 2.2 - 1.2 * k2); g.globalAlpha = k2;
      g.strokeStyle = "#e0281e"; g.lineWidth = 14; g.strokeRect(-260, -70, 520, 140); T(g, "TOP SECRET", 0, 4, 84, "#e0281e"); g.restore(); g.globalAlpha = 1; }
  } else if (k === "c6_scope") { // one big scope: the blip slides to the centre line = bomber dead ahead
    g.fillStyle = "#101a16"; g.fillRect(0, 0, 1024, 1024); g.fillStyle = "#3a4a3a"; g.beginPath(); g.arc(512, 512, 400, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 14; g.stroke();
    const gr = g.createRadialGradient(512, 512, 20, 512, 512, 340); gr.addColorStop(0, "#7dff70"); gr.addColorStop(0.55, "#22b040"); gr.addColorStop(1, "#06301a"); g.fillStyle = gr; g.beginPath(); g.arc(512, 512, 330, 0, 7); g.fill();
    g.strokeStyle = "rgba(220,255,210,0.55)"; g.lineWidth = 4; for (const r of [110, 220]) { g.beginPath(); g.arc(512, 512, r, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(512, 190); g.lineTo(512, 834); g.stroke(); g.beginPath(); g.moveTo(190, 512); g.lineTo(834, 512); g.stroke();
    const e = ss(t), bx = 512 + 220 * (1 - e), by = 512 - 150 * (1 - e); g.fillStyle = "#f4ffe8"; g.shadowColor = "#b6ff9a"; g.shadowBlur = 40; g.beginPath(); g.ellipse(bx, by, 34, 22, 0, 0, 7); g.fill(); g.shadowBlur = 0;
    if (e > 0.9) { g.strokeStyle = "#ffe14a"; g.lineWidth = 10; g.beginPath(); g.arc(512, 512, 70 + 10 * Math.sin(f / 2), 0, 7); g.stroke(); }
  } else if (k === "c6_tally") { // 20 victories: 19 night (moon), 1 day (sun)
    g.fillStyle = "#1d2a56"; g.fillRect(0, 0, 1024, 1024); T(g, "VICTORIES", 512, 120, 70, "#ffffff", 900, undefined, 8);
    const n = Math.round(20 * ss(t * 1.15));
    for (let i = 0; i < 20; i++) { const cx = 330 + (i % 4) * 120, cy = 215 + Math.floor(i / 4) * 92; if (i >= n) continue; const night = i < 19;
      g.fillStyle = night ? "#2f3a66" : "#ffd23f"; g.strokeStyle = night ? "#9fb4ff" : ink; g.lineWidth = 5; g.beginPath(); g.roundRect(cx - 52, cy - 40, 104, 80, 12); g.fill(); g.stroke();
      g.fillStyle = night ? "#e8ecff" : "#3a2a10"; g.beginPath(); g.moveTo(cx - 36, cy); g.lineTo(cx + 36, cy); g.lineTo(cx + 30, cy - 5); g.lineTo(cx - 30, cy - 5); g.fill(); g.fillRect(cx - 5, cy - 22, 10, 40); g.fillRect(cx - 14, cy + 14, 28, 5);
      if (night) { g.fillStyle = "#fff3b0"; g.beginPath(); g.arc(cx + 34, cy - 24, 10, 0, 7); g.fill(); g.fillStyle = "#2f3a66"; g.beginPath(); g.arc(cx + 39, cy - 28, 9, 0, 7); g.fill(); } }
    if (n >= 19) T(g, "19 AT NIGHT", 512, 800, 72, "#ffe14a", 900, undefined, 8);
  } else if (k === "c6_carrot") { // one hero carrot spinning in, sparkle
    const gr = g.createRadialGradient(512, 512, 50, 512, 512, 620); gr.addColorStop(0, "#fff2a8"); gr.addColorStop(1, "#ff9a3a"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,0.25)" : "rgba(255,200,80,0.2)"; g.beginPath(); g.moveTo(512, 512); g.arc(512, 512, 900, (i / 16) * 6.283 + f / 40, ((i + 1) / 16) * 6.283 + f / 40); g.fill(); }
    carrot(g, 512, 250, 560, -0.12 + 0.12 * Math.sin(f / 6), true);
    for (const [x, y] of [[360, 330], [690, 420], [400, 700]]) { const s = 20 + 10 * Math.sin(f / 3 + x); g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(x, y - s * 2); g.lineTo(x + s * 0.5, y); g.lineTo(x, y + s * 2); g.lineTo(x - s * 0.5, y); g.closePath(); g.fill(); }
  }
};

// ---------------- planes ----------------
type PlaneObj = { g: THREE.Group; props: THREE.Object3D[]; kind: "b" | "f"; engines: THREE.Vector3[]; nose: THREE.Vector3 };
/** German twin-engine night bomber (He 111 shape, no insignia): length ~16 m, span 22 m, nose toward -z */
const makeBomber = (): PlaneObj => {
  const g = new THREE.Group(), top = col("#56655a"), under = col("#9eb4c8"), glass = basic({ color: new THREE.Color(0.7, 0.86, 1.1), transparent: true, opacity: 0.85 });
  const fu = put(g, new THREE.CylinderGeometry(0.95, 0.35, 13, 18), top, 0, 0, 0.8, { rx: -Math.PI / 2 }); fu.scale.set(1, 1, 1.05);
  const nose = put(g, new THREE.SphereGeometry(0.98, 20, 14), glass, 0, 0.02, -5.7); nose.scale.set(1, 0.95, 1.35);
  for (let i = 0; i < 4; i++) box(g, 0.05, 1.7, 0.05, "#2a3030", 0, 0.02, -6.1 + i * 0.45, { rz: 0, cast: false });
  box(g, 22, 0.32, 3.4, top, 0, -0.1, -0.6); box(g, 21.6, 0.06, 3.3, under, 0, -0.29, -0.6, { cast: false });
  for (const s of [-1, 1]) { box(g, 0.6, 0.3, 2.6, top, s * 10.6, -0.1, -0.2); }
  const engines: THREE.Vector3[] = [], props: THREE.Object3D[] = [];
  for (const s of [-1, 1]) { put(g, new THREE.CylinderGeometry(0.62, 0.5, 3.6, 16), top, s * 4.2, -0.05, -2.0, { rx: -Math.PI / 2 }); cyl(g, 0.35, 0.35, 0.3, "#2a2a2a", s * 4.2, -0.05, -3.85, { rx: Math.PI / 2 });
    const pr = new THREE.Group(); pr.position.set(s * 4.2, -0.05, -4.05); g.add(pr); props.push(pr);
    nk(put(pr, new THREE.CircleGeometry(1.9, 32), basic({ color: new THREE.Color(0.75, 0.8, 0.9), transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }), 0, 0, 0, { cast: false }));
    for (let b = 0; b < 3; b++) box(pr, 0.22, 1.8, 0.06, "#2a2a2a", 0, 0, 0, { rz: (b * Math.PI * 2) / 3 }).geometry.translate(0, 0.9, 0);
    engines.push(new THREE.Vector3(s * 4.2, 0.2, -1.0)); }
  box(g, 7.2, 0.18, 1.7, top, 0, 0.15, 7.0); put(g, new THREE.BoxGeometry(0.2, 2.4, 2.0), top, 0, 1.25, 7.0, { rx: 0.25 });
  put(g, new THREE.SphereGeometry(0.42, 12, 10), glass, 0, 0.88, 0.8).scale.set(1, 0.7, 1.6);
  return { g, props, kind: "b", engines, nose: new THREE.Vector3(0, 0, -7) };
};
/** RAF Beaufighter night fighter: black, stubby nose behind two big radial engines, arrowhead radar aerial on the nose, night roundels */
const makeFighter = (): PlaneObj => {
  const g = new THREE.Group(), blk = col("#23262e"), dk = col("#181a20"), glass = basic({ color: new THREE.Color(0.6, 0.78, 1.05), transparent: true, opacity: 0.85 });
  put(g, new THREE.CylinderGeometry(0.78, 0.3, 11.5, 18), blk, 0, 0.05, 0.9, { rx: -Math.PI / 2 });
  const nose = put(g, new THREE.SphereGeometry(0.8, 18, 12), blk, 0, 0.05, -4.85); nose.scale.set(1, 1, 0.55);
  put(g, new THREE.SphereGeometry(0.5, 14, 10), glass, 0, 0.72, -3.6).scale.set(1, 0.75, 1.7);
  box(g, 17.6, 0.3, 3.0, blk, 0, -0.1, -1.2); box(g, 0.4, 0.28, 2.4, blk, 8.7, -0.1, -0.9);
  box(g, 0.4, 0.28, 2.4, blk, -8.7, -0.1, -0.9);
  const engines: THREE.Vector3[] = [], props: THREE.Object3D[] = [];
  for (const s of [-1, 1]) { put(g, new THREE.CylinderGeometry(0.95, 0.75, 4.2, 18), blk, s * 3.1, -0.05, -3.0, { rx: -Math.PI / 2 }); cyl(g, 0.98, 0.98, 0.5, dk, s * 3.1, -0.05, -5.0, { rx: Math.PI / 2 });
    const pr = new THREE.Group(); pr.position.set(s * 3.1, -0.05, -5.35); g.add(pr); props.push(pr);
    nk(put(pr, new THREE.CircleGeometry(1.95, 32), basic({ color: new THREE.Color(0.7, 0.75, 0.9), transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }), 0, 0, 0, { cast: false }));
    for (let b = 0; b < 3; b++) box(pr, 0.24, 1.9, 0.06, "#111216", 0, 0, 0, { rz: (b * Math.PI * 2) / 3 }).geometry.translate(0, 0.95, 0);
    engines.push(new THREE.Vector3(s * 3.1, 0.2, -2.2)); }
  // night roundels (dark blue + red) on the fuselage sides and wings
  for (const s of [-1, 1]) { nk(put(g, new THREE.CircleGeometry(0.4, 28), basic({ color: "#2a4aa8" }), s * 0.485, 0.05, 2.6, { ry: s * Math.PI / 2, cast: false })); nk(put(g, new THREE.CircleGeometry(0.18, 24), basic({ color: "#d8342c" }), s * 0.495, 0.05, 2.6, { ry: s * Math.PI / 2, cast: false }));
    nk(put(g, new THREE.CircleGeometry(0.75, 28), basic({ color: "#2a4aa8" }), s * 6.5, 0.06, -1.1, { rx: -Math.PI / 2, cast: false })); nk(put(g, new THREE.CircleGeometry(0.34, 24), basic({ color: "#d8342c" }), s * 6.5, 0.07, -1.1, { rx: -Math.PI / 2, cast: false })); }
  // arrowhead A.I. aerial on the nose (the secret, hiding in plain sight)
  box(g, 0.05, 0.05, 0.9, "#c8ccd2", 0, 0.05, -5.6, { cast: false }); box(g, 0.7, 0.04, 0.04, "#c8ccd2", 0, 0.05, -5.85, { ry: 0.5, cast: false }); box(g, 0.7, 0.04, 0.04, "#c8ccd2", 0, 0.05, -5.85, { ry: -0.5, cast: false });
  box(g, 6.2, 0.16, 1.5, blk, 0, 0.3, 6.6); put(g, new THREE.BoxGeometry(0.2, 2.2, 1.8), blk, 0, 1.3, 6.6, { rx: 0.25 });
  return { g, props, kind: "f", engines, nose: new THREE.Vector3(0, 0, -5.9) };
};
/** a plane parked on its undercarriage (tail-down 3-point stance) for the airfield */
const parkFighter = (p: THREE.Group, x: number, z: number) => {
  const f = makeFighter(); f.props.forEach((pr) => (pr.children[0].visible = false)); // parked: blades only, no spinning-prop disc
  f.g.position.set(x, 2.15, z); f.g.rotation.set(0.12, Math.PI, 0, "YXZ"); p.add(f.g);
  for (const s of [-1, 1]) { box(p, 0.16, 1.7, 0.16, "#2a2c30", x + s * 3.1, 0.95, z + 2.6); put(p, new THREE.CylinderGeometry(0.55, 0.55, 0.36, 20), col("#15161a"), x + s * 3.1, 0.55, z + 2.6, { rz: Math.PI / 2 }); }
  put(p, new THREE.CylinderGeometry(0.28, 0.28, 0.2, 14), col("#15161a"), x, 0.3, z - 6.2, { rz: Math.PI / 2 }); box(p, 0.1, 0.9, 0.1, "#2a2c30", x, 0.75, z - 6.2);
  return f;
};

// ---------------- cast (fixed designs from now on) ----------------
/** John Cunningham, RAF night-fighter pilot: brown leather flying helmet + goggles, yellow life vest over dark blue */
export const CUNNINGHAM: Outfit = { jacket: "#f2c230", pants: "#3a4766", boots: "#1e1a1a", hat: "flyhelm", cap: "#7a4a26", skin: "#f3cfae", buttons: "#c8962a" };
/** his radar operator (illustrative): same kit, moustache */
export const RADAROP: Outfit = { jacket: "#f2c230", pants: "#3a4766", boots: "#1e1a1a", hat: "flyhelm", cap: "#6a4022", skin: "#ecc29c", moustache: "#5a3a26", buttons: "#c8962a" };
export const MUM40: Outfit = { jacket: "#e8574a", dress: "#3f7fc8", pants: "#3f7fc8", boots: "#5a3a2a", hat: "hair", hair: "#8a4a22", hairStyle: "bun", skin: "#f8d6b8", buttons: "#fff2d6" };
export const DAD40: Outfit = { jacket: "#3f8a5a", inner: "#f4ead6", style: "cardigan", pants: "#5a4a3a", boots: "#2a1e18", hat: "hair", hair: "#4a3020", hairStyle: "short", moustache: "#4a3020", skin: "#f0c8a6", buttons: "#f4ead6" };
export const BOY40: Outfit = { jacket: "#f2a33a", pants: "#3f5a8c", boots: "#5a3a2a", hat: "hair", hair: "#c9742a", hairStyle: "short", build: "kid", skin: "#ffe2c8" };
export const GIRL40: Outfit = { jacket: "#e85a8a", dress: "#e85a8a", pants: "#e85a8a", boots: "#7a3a2a", hat: "hair", hair: "#5a3420", hairStyle: "bob", build: "kid", skin: "#f8d2b4" };
export const spy = (v = 0): Outfit => ({ jacket: v ? "#a8884e" : "#8e7a52", pants: "#3a3634", boots: "#1a1414", hat: "fedora", cap: v ? "#3a3438" : "#4a4038", moustache: v ? undefined : "#3a2a20", skin: v ? "#f2d2b6" : "#ecc4a2", belt: "#5a4a30", buttons: "#2a2420", glasses: v === 1 });
export const WARDEN: Outfit = { jacket: "#2a3350", pants: "#232a40", boots: "#141414", hat: "brodie", cap: "#24262c", skin: "#f0c8a6", moustache: "#6a4a2a", buttons: "#c9ccd2", belt: "#1e1e22" };
export const FARMER: Outfit = { jacket: "#3f7fc8", inner: "#d8342c", style: "blazer", pants: "#3f6aa8", boots: "#4a3020", hat: "cap", cap: "#7a6a4a", skin: "#eab48a", beard: "#9a6a3a", build: "stout" };
export const KIDCAVE: Outfit = { jacket: "#ffd23f", pants: "#2f6ad0", boots: "#d8342c", hat: "hair", hair: "#3a2418", hairStyle: "curly", build: "kid", skin: "#d9a27a" };
export const PARENT_NOW: Outfit = { jacket: "#7a5ad8", inner: "#ffffff", style: "blazer", pants: "#2f3a52", boots: "#ffffff", hat: "hair", hair: "#2a1a14", hairStyle: "bob", skin: "#c98b5e", glasses: true };
export const KID_NOW: Outfit = { jacket: "#2fc0a8", pants: "#3a5ad0", boots: "#ff5a5a", hat: "hair", hair: "#e0a050", hairStyle: "short", build: "kid", skin: "#ffe0c4" };
export const OFFICIAL: Outfit = { jacket: "#2e2a36", inner: "#f4efe4", style: "blazer", pants: "#3a3434", boots: "#1a1414", hat: "tophat", moustache: "#cfcfd6", skin: "#f5d2b0", build: "stout", glasses: true };
export const addC6Cast = (cast: Record<string, Actor>, A: THREE.Object3D) => {
  Object.assign(cast, { cun: new Actor(A, CUNNINGHAM, 201), rop: new Actor(A, RADAROP, 202), mum40: new Actor(A, MUM40, 203), dad40: new Actor(A, DAD40, 204), boy40: new Actor(A, BOY40, 205), girl40: new Actor(A, GIRL40, 206),
    spy0: new Actor(A, spy(0), 207), spy1: new Actor(A, spy(1), 208), warden: new Actor(A, WARDEN, 209), farmer: new Actor(A, FARMER, 210), kidc: new Actor(A, KIDCAVE, 211), parent: new Actor(A, PARENT_NOW, 212), kidnow: new Actor(A, KID_NOW, 213), official: new Actor(A, OFFICIAL, 214) });
};

// ---------------- handles ----------------
export type C6H = {
  dome: THREE.Mesh; moon: THREE.Mesh; ground: THREE.Mesh; clouds: THREE.Group;
  bombers: PlaneObj[]; fighter: PlaneObj; tracers: THREE.Mesh[]; puffs: THREE.Mesh[]; flashes: THREE.Mesh[]; chutes: THREE.Group[]; waves: THREE.Mesh[]; ring: THREE.Mesh; beams: THREE.Mesh[];
  ck: { dome: THREE.Mesh; streaks: THREE.Mesh[]; muzzle: THREE.Mesh[]; scopes: THREE.Mesh[] };
  kit: { old: THREE.Object3D[]; modern: THREE.Object3D[]; food: Record<string, THREE.Object3D>; wireless: THREE.Object3D };
  st: { day: THREE.Object3D[]; night: THREE.Object3D[]; posters: THREE.Mesh[]; boards: THREE.Object3D[]; papers: THREE.Object3D; beams: THREE.Mesh[]; winN: THREE.Material[]; winD: THREE.Material[]; win: THREE.Mesh[] };
  drc: Flat; cave: { rings: THREE.Mesh[]; torch: THREE.Mesh };
  air: { dome: THREE.Mesh; plane: PlaneObj }; spy: { lamp: THREE.Mesh };
  farmDome: THREE.Mesh; kDome: THREE.Mesh; sDome: THREE.Mesh;
};

const domeMesh = (p: THREE.Object3D, kind: "night" | "day" | "street", r = 180) => {
  const m = nk(put(p, new THREE.SphereGeometry(r, 48, 24), basic({ map: skyTex(kind), side: THREE.BackSide, depthWrite: false }), 0, 0, 0, { cast: false }));
  m.renderOrder = -10; m.receiveShadow = false; return m;
};
const cloud = (p: THREE.Object3D, x: number, y: number, z: number, s: number, c = "#a9bde8") => {
  const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); const m = lam({ color: c });
  for (let i = 0; i < 7; i++) { const b = ball(g, s * (0.55 + 0.45 * hash(i, x)), m, (i - 3) * s * 0.55, s * 0.25 * hash(i, y), s * 0.4 * (hash(i, z) - 0.5), { cast: false }); b.scale.y = 0.62; }
  return g;
};

export const buildC6 = (sets: THREE.Group[], kit: Kit, SX: number[], root: THREE.Object3D): C6H => {
  void kit;
  const prev = INSERT_EXT.fn;
  INSERT_EXT.fn = (g, k, t, f) => (k.startsWith("c6_") ? drawInsertC6(g, k, t, f) : prev?.(g, k, t, f));

  // ======== 32 sky ========
  let p = sets[32]; let X = SX[32];
  const dome = domeMesh(p, "night", 190);
  const moon = nk(put(p, new THREE.PlaneGeometry(36, 36), basic({ map: moonTex(), transparent: true, depthWrite: false }), X, 60, -150, { cast: false })); moon.renderOrder = -9;
  const ground = put(p, new THREE.PlaneGeometry(1400, 1400), lam({ map: rep(groundTex(), 3, 3) }), X, -110, -200, { rx: -Math.PI / 2, cast: false });
  const clouds = new THREE.Group(); p.add(clouds);
  for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1, far = i % 3 === 0; // round 2: clouds kept out of the flight corridor (one sat in front of the loop camera)
    cloud(clouds, X + (far ? (hash(i, 1) - 0.5) * 240 : side * (55 + 70 * hash(i, 1))), far ? -62 + 14 * hash(i, 2) : -30 + 40 * hash(i, 2), far ? -60 - hash(i, 3) * 200 : 40 - hash(i, 3) * 300, 5 + 7 * hash(i, 4), i % 3 ? "#8ea6dc" : "#a6b9e6"); }
  const bombers = [makeBomber(), makeBomber(), makeBomber(), makeBomber()]; bombers.forEach((b) => { b.g.visible = false; p.add(b.g); });
  const fighter = makeFighter(); fighter.g.visible = false; p.add(fighter.g);
  const tracers: THREE.Mesh[] = []; for (let i = 0; i < 10; i++) { const t = nk(put(p, new THREE.CylinderGeometry(0.09, 0.09, 4.5, 6), em(3.2, 2.4, 0.8), 0, 0, 0, { cast: false })); t.visible = false; tracers.push(t); }
  const puffM = basic({ map: ovalSoft(), color: "#7d8aa8", transparent: true, depthWrite: false });
  const puffs: THREE.Mesh[] = []; for (let i = 0; i < 48; i++) { const m = nk(put(root, new THREE.PlaneGeometry(1, 1), puffM, 0, 0, 0, { cast: false })); m.visible = false; m.renderOrder = 3; puffs.push(m); }
  const flashes: THREE.Mesh[] = []; for (let i = 0; i < 4; i++) { const m = nk(put(p, new THREE.PlaneGeometry(6, 6), glowM(1, "255,220,140"), 0, 0, 0, { cast: false })); m.visible = false; flashes.push(m); }
  const chutes: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) { const c = new THREE.Group(); p.add(c); c.visible = false;
    const d = put(c, new THREE.SphereGeometry(1.6, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), lam({ color: i % 2 ? "#f4f0e2" : "#ffd23f", side: THREE.DoubleSide }), 0, 2.4, 0); d.scale.y = 0.7;
    for (const [a, b] of [[-1.5, 0], [1.5, 0], [0, -1.5], [0, 1.5]]) { const L = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(a, 2.35, b), new THREE.Vector3(0, 0.6, 0)]), new THREE.LineBasicMaterial({ color: "#2a2a30" })); c.add(L); }
    put(c, new THREE.CapsuleGeometry(0.22, 0.6, 4, 8), col("#5a5e66"), 0, 0.3, 0); ball(c, 0.2, "#f0c8a6", 0, 0.85, 0); chutes.push(c); }
  const waveM = basic({ color: new THREE.Color(0.5, 2.6, 3.0), transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide });
  const waveR = basic({ color: new THREE.Color(0.6, 3.0, 1.0), transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide });
  const waves: THREE.Mesh[] = []; for (let i = 0; i < 10; i++) { const w = nk(put(p, new THREE.TorusGeometry(1, 0.06, 6, 40, Math.PI * 0.7), i < 5 ? waveM : waveR, 0, 0, 0, { cast: false })); w.visible = false; w.renderOrder = 4; waves.push(w); }
  const ring = nk(put(p, new THREE.TorusGeometry(1, 0.05, 6, 48), basic({ color: new THREE.Color(3.0, 2.6, 0.6), transparent: true, depthWrite: false }), 0, 0, 0, { cast: false })); ring.visible = false;
  const beamM = basic({ color: new THREE.Color(0.75, 0.85, 1.0), transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const beams: THREE.Mesh[] = []; for (let i = 0; i < 3; i++) { const m = nk(put(p, new THREE.CylinderGeometry(2.2, 0.4, 160, 18, 1, true), beamM, X - 60 + i * 60, -110 + 80, -150, { cast: false })); m.geometry.translate(0, 0, 0); beams.push(m); }

  // ======== 33 cockpit (+ radar pocket at x +5) ========
  p = sets[33]; X = SX[33];
  const ckDome = domeMesh(p, "night", 120);
  const inner = col("#4f7a5a"), skin = col("#22252c");
  box(p, 1.3, 0.1, 2.4, "#3a3f46", X, -0.05, 0); // floor
  for (const s of [-1, 1]) { box(p, 0.08, 0.98, 2.4, skin, X + s * 0.66, 0.49, 0); box(p, 0.04, 0.9, 2.3, inner, X + s * 0.61, 0.47, 0, { cast: false }); }
  box(p, 1.24, 0.08, 0.08, "#2a2c32", X, 0.98, -0.5); // coaming behind
  for (const s of [-1, 1]) { box(p, 0.06, 0.8, 0.06, "#2a2c32", X + s * 0.6, 1.38, -0.45, { rz: -s * 0.25 }); box(p, 0.06, 0.06, 1.4, "#2a2c32", X + s * 0.46, 1.74, -0.2, { cast: false }); }
  box(p, 0.96, 0.06, 0.06, "#2a2c32", X, 1.78, -0.45, { cast: false });
  // seat behind the pilot + head armour
  box(p, 0.62, 0.1, 0.5, "#6a4a30", X, 0.38, -0.25); box(p, 0.62, 0.95, 0.1, "#5a3e28", X, 0.85, -0.52);
  // instrument panel ahead (low) with glowing dials
  const panTex = ctex("c6Panel", 512, 256, (g) => { g.fillStyle = "#1e2228"; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 6; i++) { const x = 60 + (i % 3) * 190, y = 70 + Math.floor(i / 3) * 120; g.fillStyle = "#0e1014"; g.beginPath(); g.arc(x, y, 46, 0, 7); g.fill(); g.strokeStyle = "#b8ffd0"; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 38, 2.4, 7.0); g.stroke(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 * Math.cos(i * 1.3), y + 30 * Math.sin(i * 1.3)); g.stroke(); } });
  box(p, 1.16, 0.5, 0.12, [skin, skin, skin, skin, skin, basic({ map: panTex, color: new THREE.Color(1.3, 1.3, 1.3) })], X, 0.7, 0.66, { cast: false });
  const streakM = basic({ map: ovalSoft(), color: "#b8c8f0", transparent: true, opacity: 0.5, depthWrite: false });
  const streaks: THREE.Mesh[] = []; for (let i = 0; i < 14; i++) { const m = nk(put(p, new THREE.PlaneGeometry(6, 2.4), streakM, X, 0, 0, { cast: false })); m.renderOrder = -5; streaks.push(m); }
  const muzzle: THREE.Mesh[] = []; for (let i = 0; i < 2; i++) { const m = nk(put(p, new THREE.PlaneGeometry(2.2, 2.2), glowM(1, "255,210,120"), X + (i ? 0.9 : -0.9), 0.55, 3.2, { cast: false })); m.visible = false; muzzle.push(m); }
  // radar compartment pocket at x +5: walls, seat, the radar set with two glowing scopes (faces the camera side, +z/-x)
  const RX = X + 5;
  box(p, 1.8, 0.1, 2.4, "#3a3f46", RX, -0.05, 0); for (const s of [-1, 1]) box(p, 0.08, 1.5, 2.4, inner, RX + s * 0.9, 0.75, 0, { cast: false });
  box(p, 1.8, 1.5, 0.08, inner, RX, 0.75, -1.2, { cast: false });
  box(p, 0.6, 0.1, 0.5, "#6a4a30", RX, 0.38, -0.25); box(p, 0.6, 0.7, 0.1, "#5a3e28", RX, 0.75, -0.52);
  const rset = new THREE.Group(); rset.position.set(RX + 0.62, 0.95, 0.35); rset.rotation.y = -0.6; p.add(rset);
  box(rset, 0.5, 0.62, 0.36, "#4a5a4a", 0, 0, 0);
  const scopes: THREE.Mesh[] = [];
  for (const y of [0.14, -0.14]) { cyl(rset, 0.1, 0.1, 0.06, "#0a1a10", 0, y, 0.18, { rx: Math.PI / 2 }); const s = nk(put(rset, new THREE.CircleGeometry(0.085, 24), em(0.5, 2.4, 0.7), 0, y, 0.215, { cast: false })); scopes.push(s); }
  nk(put(rset, new THREE.PlaneGeometry(1.4, 1.4), glowM(0.5, "120,255,140"), 0, 0, 0.3, { cast: false }));

  // ======== 34 kitchen40 / kitchen today ========
  p = sets[34]; X = SX[34];
  const kDome = domeMesh(p, "day", 60);
  const old: THREE.Object3D[] = [], modern: THREE.Object3D[] = [];
  const room = (wall: THREE.Material, floor: THREE.Material, bag: THREE.Object3D[]) => {
    bag.push(box(p, 7, 0.1, 4.2, floor, X, -0.05, -1.4, { cast: false }));
    bag.push(box(p, 6, 2.8, 0.12, wall, X, 1.4, -3.26, { cast: false }));
    // left wall with a DOOR opening at z -1.2..-2.0 (x -3)
    bag.push(box(p, 0.12, 2.8, 1.2, wall, X - 3.06, 1.4, -2.6, { cast: false })); bag.push(box(p, 0.12, 2.8, 1.2, wall, X - 3.06, 1.4, -0.6, { cast: false })); bag.push(box(p, 0.12, 0.7, 0.8, wall, X - 3.06, 2.45, -1.6, { cast: false }));
    bag.push(box(p, 0.12, 2.8, 3.2, wall, X + 3.06, 1.4, -1.6, { cast: false }));
  };
  room(lam({ map: rep(wallpaper(false), 4, 2) }), lam({ map: rep(tilesC6(false), 4, 3) }), old);
  room(lam({ map: rep(wallpaper(true), 4, 2) }), lam({ map: rep(tilesC6(true), 4, 3) }), modern);
  // door leaf (open, swung into the room against the wall) + frame
  for (const bag of [old, modern]) { bag.push(box(p, 0.08, 2.1, 0.08, "#f4eee2", X - 3.0, 1.05, -1.2, { cast: false })); bag.push(box(p, 0.08, 2.1, 0.08, "#f4eee2", X - 3.0, 1.05, -2.0, { cast: false })); bag.push(box(p, 0.08, 0.08, 0.88, "#f4eee2", X - 3.0, 2.1, -1.6, { cast: false })); }
  old.push(box(p, 0.05, 2.0, 0.78, "#3f7a5a", X - 2.66, 1.0, -2.2, { ry: 1.2 })); modern.push(box(p, 0.05, 2.0, 0.78, "#ffffff", X - 2.66, 1.0, -2.2, { ry: 1.2 }));
  // window on the back wall (x -0.9): moon/blue view, taped cross in 1940, blackout curtains
  const winOld = basic({ map: skyTex("day") }); const winNew = basic({ map: skyTex("day") });
  old.push(put(p, new THREE.PlaneGeometry(1.2, 1.0), winOld, X - 0.9, 1.7, -3.19, { cast: false })); modern.push(put(p, new THREE.PlaneGeometry(1.2, 1.0), winNew, X - 0.9, 1.7, -3.19, { cast: false }));
  for (const bag of [old, modern]) { bag.push(box(p, 1.36, 0.08, 0.1, "#ffffff", X - 0.9, 2.24, -3.15, { cast: false })); bag.push(box(p, 1.36, 0.08, 0.14, "#ffffff", X - 0.9, 1.16, -3.13, { cast: false })); for (const s of [-1, 1]) bag.push(box(p, 0.08, 1.1, 0.1, "#ffffff", X - 0.9 + s * 0.64, 1.7, -3.15, { cast: false })); }
  for (const r of [0.7, -0.7]) old.push(box(p, 1.5, 0.06, 0.02, "#f4eed2", X - 0.9, 1.7, -3.17, { rz: r, cast: false }));
  for (const s of [-1, 1]) old.push(box(p, 0.34, 1.4, 0.05, "#2a2c44", X - 0.9 + s * 0.86, 1.65, -3.12, { cast: false }));
  // table (both eras) + bench behind it
  box(p, 1.6, 0.07, 0.9, "#c98a4a", X, 0.76, -1.4); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(p, 0.07, 0.74, 0.07, "#8a5a2a", X + sx * 0.72, 0.37, -1.4 + sz * 0.36);
  box(p, 1.62, 0.03, 0.92, "#fffaf0", X, 0.8, -1.4, { cast: false }); // cloth
  box(p, 1.8, 0.08, 0.36, "#9a6a3a", X, 0.42, -2.33); for (const sx of [-0.8, 0.8]) box(p, 0.08, 0.42, 0.3, "#7a4a22", X + sx, 0.21, -2.33);
  // 1940: range (left back), dresser with plates (right back)
  old.push(box(p, 1.0, 0.9, 0.6, "#2a2c32", X - 2.3, 0.45, -2.9)); old.push(box(p, 1.0, 0.06, 0.62, "#4a4e56", X - 2.3, 0.92, -2.9)); old.push(cyl(p, 0.18, 0.16, 0.2, "#c0282c", X - 2.4, 1.05, -2.9));
  old.push(box(p, 1.2, 0.9, 0.5, "#7a9ad0", X + 2.1, 0.45, -2.95)); old.push(box(p, 1.2, 1.1, 0.25, "#7a9ad0", X + 2.1, 1.45, -3.08));
  for (let i = 0; i < 5; i++) old.push(cyl(p, 0.16, 0.16, 0.02, i % 2 ? "#ffffff" : "#ffd23f", X + 1.66 + i * 0.22, 1.5, -2.98, { rx: Math.PI / 2 - 0.2, cast: false }));
  const wireless = new THREE.Group(); p.add(wireless); box(wireless, 0.42, 0.34, 0.22, "#7a4520", X + 2.3, 1.08, -2.9); box(wireless, 0.32, 0.14, 0.02, "#e9cf8f", X + 2.3, 1.12, -2.78, { cast: false });
  // today: fridge (right back), counter + oven (left back), fruit bowl
  modern.push(box(p, 0.8, 1.9, 0.65, [col("#eef2f6"), col("#eef2f6"), col("#eef2f6"), col("#eef2f6"), lam({ map: fridgeTex() }), col("#eef2f6")], X + 2.3, 0.95, -2.85));
  modern.push(box(p, 1.6, 0.9, 0.6, "#ffffff", X - 2.0, 0.45, -2.9)); modern.push(box(p, 1.62, 0.05, 0.64, "#9aa4b0", X - 2.0, 0.92, -2.9)); modern.push(box(p, 0.6, 0.5, 0.04, "#1e2228", X - 2.2, 0.45, -2.59, { cast: false }));
  // food on the table
  const food: Record<string, THREE.Object3D> = {};
  { const c = new THREE.Group(); p.add(c); cyl(c, 0.2, 0.2, 0.03, "#ffffff", X - 0.45, 0.83, -1.3); cyl(c, 0.16, 0.16, 0.16, "#c9742a", X - 0.45, 0.92, -1.3); cyl(c, 0.165, 0.165, 0.04, "#fff3dc", X - 0.45, 1.02, -1.3);
    for (let i = 0; i < 5; i++) { const a = i * 1.26; const cc = put(c, new THREE.ConeGeometry(0.018, 0.08, 8), col("#ff8a1e"), X - 0.45 + 0.1 * Math.cos(a), 1.05, -1.3 + 0.1 * Math.sin(a), { rz: Math.PI / 2 }); void cc; } food.cake = c; }
  { const c = new THREE.Group(); p.add(c); cyl(c, 0.17, 0.17, 0.03, "#ffffff", X + 0.05, 0.83, -1.25); const d = ball(c, 0.13, "#d8701e", X + 0.05, 0.86, -1.25); d.scale.y = 0.85; ball(c, 0.03, "#c0282c", X + 0.05, 0.98, -1.25); food.pudding = c; }
  { const c = new THREE.Group(); p.add(c); cyl(c, 0.07, 0.07, 0.16, "#ff7a18", X + 0.5, 0.9, -1.35); cyl(c, 0.075, 0.075, 0.04, "#c0282c", X + 0.5, 1.0, -1.35); cyl(c, 0.07, 0.07, 0.14, "#ff7a18", X + 0.65, 0.89, -1.5); cyl(c, 0.075, 0.075, 0.04, "#f4eed2", X + 0.65, 0.98, -1.5); food.jam = c; }
  { const c = new THREE.Group(); p.add(c); cyl(c, 0.17, 0.17, 0.03, "#ffffff", X + 0.1, 0.83, -1.15); for (let i = 0; i < 6; i++) put(c, new THREE.ConeGeometry(0.022, 0.16, 8), col("#ff8a1e"), X + 0.02 + (i % 3) * 0.07, 0.86, -1.2 + Math.floor(i / 3) * 0.08, { rz: Math.PI / 2 }); food.carrots = c; }

  // ======== 35 street40 ========
  p = sets[35]; X = SX[35];
  const stDay: THREE.Object3D[] = [], stNight: THREE.Object3D[] = [];
  stDay.push(domeMesh(p, "day", 150)); stNight.push(domeMesh(p, "night", 150));
  box(p, 60, 0.1, 30, "#4a4f5a", X, -0.05, 0, { cast: false }); box(p, 60, 0.02, 4, lam({ map: rep(tarmac(), 12, 1) }), X, 0.005, -2, { cast: false });
  box(p, 60, 0.16, 1.5, "#b8b4aa", X, 0.08, -4.75, { cast: false }); box(p, 60, 0.18, 0.12, "#8a867c", X, 0.09, -4.0, { cast: false });
  for (let i = -12; i <= 12; i++) box(p, 1.0, 0.02, 0.12, "#f4f1e6", X + i * 2.5, 0.02, -2, { cast: false }); // final pass: dashes run along the street (were thin sticks across it)
  const brick = lam({ map: rep(brickTex(), 6, 2) });
  box(p, 40, 6.5, 0.3, brick, X, 3.25, -5.65, { cast: false }); box(p, 40, 0.3, 0.6, "#3a3440", X, 6.6, -5.6, { cast: false });
  const winD = basic({ color: new THREE.Color(0.55, 0.75, 1.05) }), winN = basic({ color: new THREE.Color(0.06, 0.07, 0.12) });
  const stWins: THREE.Mesh[] = [];
  for (let i = -8; i <= 8; i++) { const wx = X + i * 2.4;
    if (i % 2 === 0) { box(p, 0.9, 2.0, 0.08, ["#2f5f8a", "#c0282c", "#2f7a4a", "#1e1a2a"][(i + 8) % 4], wx, 1.15, -5.47, { cast: false }); box(p, 1.1, 0.12, 0.2, "#f4eee2", wx, 2.2, -5.45, { cast: false }); }
    else { const w = put(p, new THREE.PlaneGeometry(0.9, 1.0), winD, wx, 1.5, -5.48, { cast: false }); stWins.push(w); }
    const w2 = put(p, new THREE.PlaneGeometry(0.9, 1.1), winD, wx, 4.4, -5.48, { cast: false }); stWins.push(w2); box(p, 1.1, 0.1, 0.16, "#f4eee2", wx, 3.8, -5.45, { cast: false }); }
  // poster boards on the wall (posters drawn per frame from pop keys)
  const posters: THREE.Mesh[] = [], boards: THREE.Object3D[] = []; // final pass: the brown board pops in with its poster (no blank boards before the pop)
  [[-3.6, 0], [-1.2, 1], [1.2, 2], [3.6, 0]].forEach(([px, kind], i) => { boards.push(box(p, 1.22, 1.62, 0.04, "#6a4a30", X + px, 1.75, -5.47, { cast: false }));
    const cv = document.createElement("canvas"); cv.width = 512; cv.height = 720; poster(cv.getContext("2d")!, kind); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = nk(put(p, new THREE.PlaneGeometry(1.1, 1.5), lam({ map: t }), X + px, 1.75, -5.43, { cast: false })); posters.push(m); void i; });
  // big hoarding (x 7)
  box(p, 3.4, 2.4, 0.1, "#6a4a30", X + 7.2, 2.2, -5.4, { cast: false }); { const cv = document.createElement("canvas"); cv.width = 512; cv.height = 720; poster(cv.getContext("2d")!, 2); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
    nk(put(p, new THREE.PlaneGeometry(1.6, 2.2), lam({ map: t }), X + 6.4, 2.2, -5.33, { cast: false })); const cv2 = document.createElement("canvas"); cv2.width = 512; cv2.height = 720; poster(cv2.getContext("2d")!, 0); const t2 = new THREE.CanvasTexture(cv2); t2.colorSpace = THREE.SRGBColorSpace;
    nk(put(p, new THREE.PlaneGeometry(1.6, 2.2), lam({ map: t2 }), X + 8.0, 2.2, -5.33, { cast: false })); }
  // sandbags by a door (x -6), lamp posts, pillar box
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) { const b = ball(p, 0.26, "#c9a86a", X - 7.4 + i * 0.5 + r * 0.25, 0.22 + r * 0.32, -5.05); b.scale.set(1, 0.55, 0.7); }
  for (const lx of [-9, 5]) { cyl(p, 0.06, 0.08, 3.6, "#2a3040", X + lx, 1.8, -4.3); box(p, 0.3, 0.36, 0.3, "#2a3040", X + lx, 3.7, -4.3); }
  cyl(p, 0.22, 0.24, 1.2, "#d8342c", X - 4.9, 0.6, -4.5); cyl(p, 0.26, 0.26, 0.1, "#d8342c", X - 4.9, 1.24, -4.5);
  // newspaper stand (dress papers)
  const papers = new THREE.Group(); p.add(papers); box(papers, 1.4, 0.9, 0.6, "#2f7a4a", X + 1.8, 0.45, -4.6); box(papers, 1.5, 0.06, 0.7, "#24603a", X + 1.8, 0.93, -4.6);
  for (let i = 0; i < 4; i++) box(papers, 0.44, 0.08, 0.32, "#f6f1e2", X + 1.3 + i * 0.32, 0.99 + (i % 2) * 0.04, -4.6, { ry: 0.2 * (i - 1.5) });
  const sign = ctex("c6NewsSign", 512, 256, (g) => { g.fillStyle = "#fff8e0"; g.fillRect(0, 0, 512, 256); g.strokeStyle = ink; g.lineWidth = 10; g.strokeRect(5, 5, 502, 246); T(g, "NIGHT ACE", 256, 90, 70, "#c0282c"); T(g, "\u201CCAT'S EYES\u201D", 256, 180, 66); });
  nk(put(papers, new THREE.PlaneGeometry(0.9, 0.45), lam({ map: sign }), X + 1.8, 0.5, -4.29, { cast: false }));
  const stBeams: THREE.Mesh[] = []; for (let i = 0; i < 3; i++) { const m = nk(put(p, new THREE.CylinderGeometry(1.8, 0.3, 90, 16, 1, true), beamM, X - 14 + i * 14, 30, -40, { cast: false })); stNight.push(m); stBeams.push(m); }

  // Doctor Carrot cutout (billboard), any set
  const drc = new Flat(root, 600, 1000, 1.15, 1.92, true); drc.mesh.geometry.translate(0, 0.96, 0);

  // ======== 36 cave ========
  p = sets[36]; X = SX[36];
  const rock = lam({ map: rep(rockTex(), 4, 2) });
  const cd = put(p, new THREE.SphereGeometry(7, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), rock, X, 0, -4, { cast: false }); (cd.material as THREE.MeshLambertMaterial).side = THREE.BackSide; cd.scale.set(1, 0.62, 1);
  box(p, 16, 0.1, 16, lam({ map: rep(rockTex(), 6, 6), color: "#8a96c0" }), X, -0.05, -4, { cast: false });
  for (let i = 0; i < 9; i++) { const b = ball(p, 0.3 + 0.4 * hash(i, 7), "#5a6a96", X - 5 + hash(i, 8) * 10, 0.1, -8 + hash(i, 9) * 4); b.scale.y = 0.6; }
  for (let i = 0; i < 7; i++) put(p, new THREE.ConeGeometry(0.18 + 0.1 * hash(i, 3), 0.9 + 0.6 * hash(i, 4), 7), col("#5a6a96"), X - 4 + i * 1.4, 4.0 - 0.3 * hash(i, 5), -6 + 2 * hash(i, 6), { rx: Math.PI });
  box(p, 0.5, 4.2, 8, rock, X + 5.6, 2.1, -3, { cast: false }); // the far (right) wall the echo bounces off
  const ringM = basic({ color: new THREE.Color(1.6, 2.4, 3.0), transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide });
  const rings: THREE.Mesh[] = []; for (let i = 0; i < 8; i++) { const r = nk(put(p, new THREE.TorusGeometry(1, 0.035, 6, 40, Math.PI * 0.8), ringM, 0, 0, 0, { cast: false })); r.visible = false; rings.push(r); }
  const torch = nk(put(p, new THREE.PlaneGeometry(2.4, 2.4), glowM(0.45, "255,210,140"), X - 1.4, 1.1, -0.5, { cast: false })); // final pass: was 4 m wide through the kid card (line across his head + haze); now 2.4 m and set per frame 0.8 m behind the torch

  // ======== 37 farm ========
  p = sets[37]; X = SX[37];
  const farmDome = domeMesh(p, "day", 170);
  box(p, 300, 0.1, 300, lam({ map: rep(grassTex(false), 40, 40) }), X, -0.06, -40, { cast: false });
  box(p, 40, 0.06, 24, lam({ map: rep(soilTex(), 8, 6) }), X, -0.01, -10, { cast: false });
  for (let r = 0; r < 10; r++) for (let i = 0; i < 26; i++) { const t = put(p, new THREE.ConeGeometry(0.12, 0.35, 5), col(i % 2 ? "#3fae3a" : "#4fc04a"), X - 19 + i * 1.5 + 0.3 * hash(i, r), 0.17, -1.5 - r * 2.2, { cast: false }); void t; }
  // barn
  box(p, 8, 5, 7, "#c8342c", X - 16, 2.5, -16); put(p, new THREE.ConeGeometry(6.2, 2.6, 4), col("#5a3a2a"), X - 16, 6.3, -16, { ry: Math.PI / 4 }); box(p, 2.6, 3.4, 0.1, "#f4eee2", X - 16, 1.7, -12.45, { cast: false });
  // the carrot mountain: instanced carrots heaped in a cone (r 7, h 6) at x 4 z -16
  { const n = 1500, geo = new THREE.ConeGeometry(0.16, 0.9, 7); geo.rotateX(Math.PI / 2); const im = new THREE.InstancedMesh(geo, col("#ff8a1e"), n); const o = new THREE.Object3D();
    const lg = new THREE.ConeGeometry(0.12, 0.3, 5); lg.rotateX(-Math.PI / 2); lg.translate(0, 0, -0.55); const il = new THREE.InstancedMesh(lg, col("#3fae3a"), n);
    for (let i = 0; i < n; i++) { const h = hash(i, 1), a = hash(i, 2) * Math.PI * 2, rr = 7 * Math.sqrt(hash(i, 3)), y = Math.max(0.1, 6 * (1 - rr / 7) - 0.3 + 0.4 * h);
      o.position.set(X + 4 + rr * Math.cos(a), y, -16 + rr * Math.sin(a)); o.rotation.set(hash(i, 4) * 3, hash(i, 5) * 6, hash(i, 6) * 3); o.updateMatrix(); im.setMatrixAt(i, o.matrix); il.setMatrixAt(i, o.matrix); }
    im.castShadow = true; im.receiveShadow = true; p.add(im, il); const core = put(p, new THREE.ConeGeometry(6.6, 5.6, 24), col("#f07a14"), X + 4, 2.8, -16, { cast: false }); void core; }
  // wheelbarrow + crate of carrots near the farmer
  box(p, 1.1, 0.4, 0.7, "#3f6aa8", X - 1.2, 0.55, -3.2); cyl(p, 0.25, 0.25, 0.1, "#2a2a2a", X - 0.5, 0.25, -3.2, { rx: Math.PI / 2, rz: Math.PI / 2 });
  for (let i = 0; i < 8; i++) put(p, new THREE.ConeGeometry(0.06, 0.3, 6), col("#ff8a1e"), X - 1.5 + (i % 4) * 0.18, 0.8, -3.35 + Math.floor(i / 4) * 0.2, { rz: Math.PI / 2 });
  for (let i = 0; i < 6; i++) cloud(p, X - 60 + i * 26, 22 + 6 * hash(i, 2), -90 - 30 * hash(i, 3), 5, "#ffffff");

  // ======== 38 airfield ========
  p = sets[38]; X = SX[38];
  const airDome = domeMesh(p, "night", 170);
  const moon2 = nk(put(p, new THREE.PlaneGeometry(30, 30), basic({ map: moonTex(), transparent: true, depthWrite: false }), X + 30, 50, -140, { cast: false })); moon2.renderOrder = -9;
  box(p, 300, 0.1, 300, lam({ map: rep(grassTex(true), 40, 40) }), X, -0.06, -40, { cast: false });
  box(p, 12, 0.03, 120, lam({ map: rep(tarmac(), 2, 20) }), X, 0.0, -30, { cast: false });
  for (let i = 0; i < 14; i++) box(p, 0.3, 0.02, 3, "#e8eef6", X, 0.02, 10 - i * 8, { cast: false });
  for (let i = 0; i < 12; i++) for (const s of [-1, 1]) { ball(p, 0.08, em(3, 2.6, 1.6), X + s * 6.3, 0.1, 6 - i * 9); }
  // hangar (half cylinder, open front glowing)
  box(p, 14, 5, 16, "#56607a", X - 16, 2.5, -22); put(p, new THREE.CylinderGeometry(7, 7, 16, 28), col("#4a546c"), X - 16, 5, -22, { rx: Math.PI / 2 });
  put(p, new THREE.PlaneGeometry(12, 4.4), em(1.5, 1.15, 0.72), X - 16, 2.2, -13.98, { cast: false }); box(p, 12.4, 0.2, 0.2, "#2a2e36", X - 16, 4.5, -13.95, { cast: false });
  // floodlight
  cyl(p, 0.1, 0.12, 6, "#2a2e36", X + 8, 3, -4); box(p, 0.6, 0.4, 0.3, "#2a2e36", X + 8, 6.1, -4); nk(put(p, new THREE.PlaneGeometry(4, 4), glowM(0.7, "255,230,180"), X + 7.9, 6.0, -3.8, { cast: false }));
  nk(put(p, new THREE.CircleGeometry(6, 32), glowM(0.25, "255,230,180"), X + 4, 0.03, -4, { rx: -Math.PI / 2, cast: false }));
  const airPlane = parkFighter(p, X, -10);
  for (let i = 0; i < 6; i++) cloud(p, X - 90 + i * 36, 30 + 8 * hash(i, 2), -120, 7, "#8fa6d8");

  // ======== 39 spyroom ========
  p = sets[39]; X = SX[39];
  const sDome = domeMesh(p, "street", 60);
  const sw = lam({ map: rep(wallpaper(false), 3, 2), color: "#b8c6e0" });
  box(p, 6, 0.1, 4, lam({ map: rep(tilesC6(false), 3, 2), color: "#c8b89a" }), X, -0.05, -1.2, { cast: false });
  box(p, 5, 2.6, 0.12, sw, X, 1.3, -3.06, { cast: false }); box(p, 0.12, 2.6, 3, sw, X - 2.56, 1.3, -1.5, { cast: false });
  box(p, 0.12, 2.6, 1.6, sw, X + 2.56, 1.3, -0.8, { cast: false }); box(p, 0.12, 0.5, 1.1, sw, X + 2.56, 2.35, -2.15, { cast: false }); // right wall with a DOOR at z -1.6..-2.7
  box(p, 0.12, 2.6, 0.3, sw, X + 2.56, 1.3, -2.85, { cast: false }); box(p, 0.86, 2.1, 0.06, "#5a3a24", X + 2.07, 1.05, -2.95); // open door leaf (folded back against the back wall)
  nk(put(p, new THREE.PlaneGeometry(1.3, 1.62), lam({ map: mapTex() }), X, 1.65, -2.99, { cast: false })); box(p, 1.42, 1.74, 0.03, "#5a3a24", X, 1.65, -3.0, { cast: false });
  box(p, 1.8, 0.07, 0.85, "#7a4a26", X, 0.76, -1.2); for (const sx of [-1, 1]) box(p, 0.5, 0.72, 0.8, "#6a3e20", X + sx * 0.62, 0.36, -1.2);
  cyl(p, 0.1, 0.12, 0.04, "#2a5a3a", X - 0.65, 0.81, -1.35); cyl(p, 0.015, 0.015, 0.36, "#2a5a3a", X - 0.65, 0.99, -1.35); const lampShade = put(p, new THREE.ConeGeometry(0.16, 0.14, 16, 1, true), col("#2a8a4a"), X - 0.65, 1.18, -1.3); void lampShade;
  const spyLamp = nk(put(p, new THREE.PlaneGeometry(0.9, 0.9), glowM(0.4, "255,220,150"), X - 0.65, 1.1, -1.25, { cast: false })); // final pass: 3 m -> 0.9 m (the big glow plane washed the spies into ghosts)
  box(p, 0.6, 1.4, 0.55, "#7a8494", X - 2.1, 0.7, -2.6); for (let i = 0; i < 3; i++) box(p, 0.4, 0.06, 0.02, "#d8dde4", X - 2.1, 0.35 + i * 0.42, -2.32, { cast: false });
  for (let i = 0; i < 3; i++) box(p, 0.4, 0.03, 0.3, "#f6f1e2", X + 0.3 + i * 0.12, 0.81 + i * 0.03, -1.15, { ry: 0.3 * i, cast: false });

  return { dome, moon, ground, clouds, bombers, fighter, tracers, puffs, flashes, chutes, waves, ring, beams,
    ck: { dome: ckDome, streaks, muzzle, scopes }, kit: { old, modern, food, wireless }, st: { day: stDay, night: stNight, posters, boards, papers, beams: stBeams, winN: [winN], winD: [winD], win: stWins },
    drc, cave: { rings, torch }, air: { dome: airDome, plane: airPlane }, spy: { lamp: spyLamp }, farmDome, kDome, sDome };
};

// ---------------- per frame ----------------
/** plane path key: [f, x, y, z, yawDeg, pitchDeg, rollDeg] (x local); yaw 0 = nose toward -z */
type PK = [number, number, number, number, number, number, number];
export type PlaneSpec = { k: "b" | "f"; i?: number; p: PK[]; hit?: number; fall?: number; smoke?: number; hide?: number };
const pathAt = (ks: PK[], f: number): number[] => {
  if (f <= ks[0][0]) return ks[0].slice(1); const z = ks[ks.length - 1]; if (f >= z[0]) { // extrapolate along the last segment
    if (ks.length < 2) return z.slice(1); const a = ks[ks.length - 2], k = (f - z[0]) / Math.max(1, z[0] - a[0]); return z.slice(1).map((v, i) => i < 3 ? v + (v - a[i + 1]) * k : v); }
  for (let i = 0; i < ks.length - 1; i++) { const a = ks[i], b = ks[i + 1]; if (f >= a[0] && f < b[0]) { const t = (f - a[0]) / (b[0] - a[0]); return a.slice(1).map((v, j) => lerp(v, b[j + 1], t)); } }
  return z.slice(1);
};
const placePlane = (o: PlaneObj, s: PlaneSpec, f: number, cx: number) => {
  const q = pathAt(s.p, f); let [x, y, z, yaw, pitch, roll] = q;
  if (s.fall !== undefined && f > s.fall) { const t = (f - s.fall) / 30; y -= 9 * t * t; pitch -= Math.min(35, 40 * t); roll += 60 * t; }
  o.g.position.set(cx + x, y, z); o.g.rotation.set((pitch * Math.PI) / 180, (yaw * Math.PI) / 180, (roll * Math.PI) / 180, "YXZ");
  o.props.forEach((pr, i) => (pr.rotation.z = f * 1.7 + i));
  o.g.updateMatrixWorld(true);
};
const worldOf = (o: PlaneObj, v: THREE.Vector3) => v.clone().applyMatrix4(o.g.matrixWorld);

export const updateC6 = (h: C6H, si: number, f: number, cam: THREE.PerspectiveCamera, d: Record<string, unknown>, cx: number, sun: THREE.DirectionalLight) => {
  h.drc.mesh.visible = false; h.puffs.forEach((m) => (m.visible = false));
  if (si < C6_FIRST || si > C6_LAST) return;
  // shadows: a 12 m box around the look point for the outdoor sets, tight for rooms
  const sc = sun.shadow.camera, ext = si === 37 || si === 38 || si === 35 ? 16 : 6; sc.left = sc.bottom = -ext; sc.right = sc.top = ext; sc.updateProjectionMatrix();
  // Doctor Carrot (street / kitchen): {x, z, s, tip: [f0, f1], lift: [f0, f1], hop}
  const dr = d.drc as { x: number; z: number; s?: number; tip?: [number, number]; lift?: [number, number]; y?: number } | undefined;
  if (dr) { const tip = dr.tip ? ss((f - dr.tip[0]) / Math.max(1, dr.tip[1] - dr.tip[0])) : 0, lift = dr.lift ? ss((f - dr.lift[0]) / Math.max(1, dr.lift[1] - dr.lift[0])) : 0, bob = Math.abs(Math.sin(f / 4.5));
    h.drc.draw(`${Math.round(tip * 20)}|${Math.round(lift * 20)}|${Math.round(bob * 6)}`, (_p, g) => drawDrCarrot(g, 600, 1000, tip, lift, bob / 1));
    const m = h.drc.mesh; m.visible = true; m.position.set(cx + dr.x, dr.y ?? 0, dr.z); m.rotation.set(0, Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z), 0); m.scale.setScalar(dr.s ?? 1); }
  if (si === 32) {
    h.dome.position.copy(cam.position); h.moon.position.set(cam.position.x + 12, cam.position.y + 55, cam.position.z - 150); h.moon.quaternion.copy(cam.quaternion);
    const planes = (d.planes as PlaneSpec[] | undefined) ?? [];
    h.bombers.forEach((b) => (b.g.visible = false)); h.fighter.g.visible = false;
    const objs: PlaneObj[] = []; let bi = 0;
    for (const s of planes) { const o = s.k === "f" ? h.fighter : h.bombers[(s.i ?? bi++) % 4]; o.g.visible = s.hide === undefined || f < s.hide; placePlane(o, s, f, cx); objs.push(o); }
    // smoke trails: puffs sampled from the plane's own past positions (deterministic)
    let pi = 0;
    planes.forEach((s, k) => { if (s.smoke === undefined || f < s.smoke) return; const o = objs[k];
      for (let j = 0; j < 14 && pi < h.puffs.length; j++) { const tf = f - j * 2; if (tf < s.smoke) break; placePlane(o, s, tf, cx); const e = worldOf(o, o.engines[0]); const m = h.puffs[pi++];
        m.visible = true; m.position.set(e.x + 0.4 * Math.sin(j * 2.1), e.y + 0.15 * j, e.z); m.quaternion.copy(cam.quaternion); const sz = 1.2 + 0.5 * j; m.scale.set(sz, sz, 1); }
      placePlane(o, s, f, cx); });
    // tracers from the fighter nose to the first bomber during [f0, f1]
    const tr = d.tracers as [number, number] | undefined; h.tracers.forEach((t) => (t.visible = false)); h.flashes.forEach((m) => (m.visible = false));
    const fi = planes.findIndex((s) => s.k === "f"), bix = planes.findIndex((s) => s.k === "b");
    if (tr && fi >= 0 && bix >= 0 && f >= tr[0] && f < tr[1]) { const a = worldOf(objs[fi], objs[fi].nose), b = worldOf(objs[bix], objs[bix].engines[0]); const dir = b.clone().sub(a), L = dir.length(); dir.normalize();
      h.tracers.forEach((t, i) => { const u = (((f - tr[0]) * 0.18 + i / h.tracers.length) % 1); if (u * L < 3) return; t.visible = true; t.position.copy(a).addScaledVector(dir, u * L + (i % 2 ? 0.5 : -0.5)); t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); });
      const fl = h.flashes[0]; fl.visible = (f - tr[0]) % 4 < 2; fl.position.copy(b); fl.quaternion.copy(cam.quaternion); fl.scale.setScalar(0.8 + 0.4 * Math.sin(f)); }
    for (const [k, s] of planes.entries()) if (s.hit !== undefined && f >= s.hit && f < s.hit + 8) { const fl = h.flashes[1 + (k % 3)]; fl.visible = true; fl.position.copy(worldOf(objs[k], objs[k].engines[0])); fl.quaternion.copy(cam.quaternion); fl.scale.setScalar(1.6 * (1 - (f - s.hit) / 8) + 0.4); }
    // parachutes: [[f0, x, y, z], ...] float down + sway
    const ch = (d.chute as [number, number, number, number][] | undefined) ?? []; h.chutes.forEach((c, i) => { const q = ch[i]; c.visible = !!q && f >= q[0]; if (!q || f < q[0]) return; const t = (f - q[0]) / 30;
      c.position.set(cx + q[1] + 0.6 * Math.sin(t * 2), q[2] - 1.8 * t, q[3]); c.rotation.z = 0.12 * Math.sin(t * 2.4); c.scale.setScalar(Math.min(1, 0.3 + t * 3)); });
    // radar waves: {f0, f1} out from fighter nose to bomber[0], echoes return
    const wv = d.waves as [number, number] | undefined; h.waves.forEach((w) => (w.visible = false));
    if (wv && fi >= 0 && bix >= 0 && f >= wv[0] && f < wv[1]) { const a = worldOf(objs[fi], objs[fi].nose), b = worldOf(objs[bix], new THREE.Vector3(0, 0, 0)); const dir = b.clone().sub(a), L = dir.length(); dir.normalize();
      const qi = cam.quaternion.clone().invert(), sd = dir.clone().applyQuaternion(qi), ang = Math.atan2(sd.y, sd.x);
      h.waves.forEach((w, i) => { const out = i < 5, ph = ((f - wv[0]) / 18 + (i % 5) / 5); const u = ph % 1; if (!out && (f - wv[0]) < 12) return;
        const pos = out ? a.clone().addScaledVector(dir, u * L) : b.clone().addScaledVector(dir, -u * L); w.visible = true; w.position.copy(pos);
        w.quaternion.copy(cam.quaternion); w.rotateZ((out ? ang : ang + Math.PI) - 0.35 * Math.PI); const r = out ? 1.2 + 4 * u : 4.6 - 3 * u; w.scale.setScalar(r); }); }
    const tg = d.target as [number, number] | undefined; h.ring.visible = !!tg && bix >= 0 && f >= tg[0];
    if (h.ring.visible) { h.ring.position.copy(worldOf(objs[bix], new THREE.Vector3(0, 0, 0))); h.ring.quaternion.copy(cam.quaternion); const k = ss((f - tg![0]) / 8); h.ring.scale.setScalar(lerp(30, 14, k) * (1 + 0.04 * Math.sin(f / 2))); }
    const bm = !!d.beams; h.beams.forEach((m, i) => { m.visible = bm; m.rotation.set(0, 0, 0.35 * Math.sin(f / 40 + i * 2) + (i - 1) * 0.3); });
  }
  if (si === 33) {
    h.ck.dome.position.copy(cam.position);
    h.ck.streaks.forEach((m, i) => { const z = -4 - ((f * 0.9 + i * 13) % 36); m.position.set(cx + (i % 2 ? 1 : -1) * (5 + 6 * hash(i, 2)) + (i > 9 ? 5 : 0), -2 + 6 * hash(i, 3), z); m.quaternion.copy(cam.quaternion); });
    const mz = d.muzzle as [number, number] | undefined; h.ck.muzzle.forEach((m, i) => { m.visible = !!mz && f >= mz[0] && f < mz[1] && (f + i) % 3 < 2; m.quaternion.copy(cam.quaternion); });
    h.ck.scopes.forEach((s, i) => { const k = 0.8 + 0.25 * Math.sin(f / 3 + i); (s.material as THREE.MeshBasicMaterial).color.setRGB(0.5 * k, 2.4 * k, 0.7 * k); });
  }
  if (si === 34) {
    const mod = !!d.modern; h.kit.old.forEach((o) => (o.visible = !mod)); h.kit.modern.forEach((o) => (o.visible = mod)); h.kit.wireless.visible = !mod;
    const fd = (d.food as string[] | undefined) ?? []; for (const [k, o] of Object.entries(h.kit.food)) o.visible = fd.includes(k);
  }
  if (si === 35) {
    const nt = !!d.night; h.st.day.forEach((o) => (o.visible = !nt)); h.st.night.forEach((o) => (o.visible = nt));
    if (nt) h.st.night[0].position.copy(cam.position); else h.st.day[0].position.copy(cam.position);
    h.st.win.forEach((w) => (w.material = nt ? h.st.winN[0] : h.st.winD[0]));
    h.st.beams.forEach((m, i) => (m.rotation.z = 0.4 * Math.sin(f / 35 + i * 2.2) + (i - 1) * 0.25));
    const pop = d.pop as number[] | undefined; // pop keys: poster i appears at pop[i] (scale 0 -> 1.15 -> 1 over 6 f)
    h.st.posters.forEach((m, i) => { if (!pop) { m.scale.setScalar(1); return; } const t = (f - (pop[i] ?? -999)) / 6; const s = t < 0 ? 0.001 : t < 0.6 ? lerp(0.2, 1.18, t / 0.6) : t < 1 ? lerp(1.18, 1, (t - 0.6) / 0.4) : 1; m.scale.setScalar(s); });
    h.st.boards.forEach((b, i) => { const s = h.st.posters[i].scale.x; b.visible = s > 0.01; b.scale.setScalar(Math.max(0.001, s)); });
    h.st.papers.visible = !!d.papers;
  }
  if (si === 36) {
    const ec = d.echo as [number, number, number?] | undefined; h.cave.rings.forEach((r) => (r.visible = false));
    const ta = (d.torchAt as number[] | undefined) ?? [-1.4, 1.1, -0.5]; const back = new THREE.Vector3(); cam.getWorldDirection(back);
    h.cave.torch.position.set(cx + ta[0], ta[1], ta[2]).addScaledVector(back, 0.8);
    h.cave.torch.quaternion.copy(cam.quaternion); h.cave.torch.scale.setScalar(1 + 0.05 * Math.sin(f / 3));
    if (ec && f >= ec[0] && f < ec[1]) { const x0 = ec[2] ?? -1.35, x1 = 5.3, y = 1.0, z = -0.6; // echo[2] = ring start x (s43 kid nearer the wall)
      h.cave.rings.forEach((r, i) => { const out = i < 4, ph = (f - ec[0]) / 16 - (i % 4) * 0.22 - (out ? 0 : 1); if (ph < 0 || ph > 1) return; r.visible = true;
        const x = out ? lerp(x0, x1, ph) : lerp(x1, x0, ph); r.position.set(cx + x, y, z); r.quaternion.copy(cam.quaternion); r.rotateZ(out ? -0.4 * Math.PI : 0.6 * Math.PI); r.scale.setScalar(out ? 0.25 + 1.1 * ph : 1.3 - 0.9 * ph); }); }
  }
  if (si === 37) h.farmDome.position.copy(cam.position);
  if (si === 34) h.kDome.position.copy(cam.position);
  if (si === 39) h.sDome.position.copy(cam.position);
  if (si === 38) { h.air.dome.position.copy(cam.position); h.air.plane.props.forEach((pr, i) => (pr.rotation.z = 0.4 + i)); }
  if (si === 39) { h.spy.lamp.quaternion.copy(cam.quaternion); }
};
void clamp01; void phong;
