// Story 3 "The Lock Screen" (2026-12-04): two new library sets + re-dress helpers for existing sets.
//  - bedroom (SET 7): bed with headboard, two nightstands + lamps, window, dresser. Re-dress `hospital` swaps the home
//    decor for a hospital bed, IV pole, monitor and a mint wall panel (same room, L19). `sleeper` shows a sleeping
//    partner under the duvet (hair on the pillow), no card needed.
//  - cabin (SET 8): lake cabin exterior: log wall + porch deck with bench, railing, steps, a lake with a dock, pines,
//    far shore. Re-dress `night` swaps the sky and lights the windows + porch lamp.
//  - re-dress for library sets (all off by default, so stories 1-2 render exactly as before):
//    party: `party: "wedding" | "plain"` hides the birthday decor; wedding adds ivory banner, white tiered cake, white/gold
//    balloons, string lights; plain adds an armchair + family photos (a parent's living room).
//    night: `clock: [h, m]` re-sets the wall clock; `slide: [[f, n], ...]` shows a projector screen with slide n of 47.
//    bakery: `cafe: true` turns the NORA'S logo boxes into plain coffee-bag boxes.
import * as THREE from "three";
import { Kit, lam, col, box, cyl, ball, put, texLam, windowOn, shell, plantOn, phong, basic, balloon } from "./world";
import { planksHD, rep, ctex } from "./paint";
import * as D from "./decor";

export const glowCard = (() => {
  let t: THREE.CanvasTexture | null = null;
  return (a = 0.6, c = "255,200,120") => {
    if (!t) { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d")!, gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
      gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; }
    const [r, gg, b] = c.split(",").map((v) => Number(v) / 255);
    return new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(r, gg, b), transparent: true, opacity: a, depthWrite: false, blending: THREE.AdditiveBlending });
  };
})();

// ---------------- textures ----------------
const wallBed = () => ctex("wallBed3", 1024, 1024, (g, r) => {
  g.fillStyle = "#c9b8dc"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 160; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.18)" : "rgba(90,70,120,0.12)"; const x = r() * 1024, y = r() * 1024; g.beginPath(); g.arc(x, y, 10 + 8 * r(), 0, 7); g.fill(); }
});
const duvet = (c1: string, c2: string, key: string) => ctex(key, 512, 512, (g) => {
  g.fillStyle = c1; g.fillRect(0, 0, 512, 512); g.fillStyle = c2; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 22, 512);
  g.fillStyle = "rgba(255,255,255,0.25)"; for (let y = 0; y < 512; y += 64) g.fillRect(0, y, 512, 4);
});
const mint = () => ctex("mintWall3", 512, 512, (g) => { g.fillStyle = "#cfe6dc"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#b9d6ca"; g.fillRect(0, 300, 512, 14); g.fillStyle = "#e4f1ea"; g.fillRect(0, 314, 512, 198); });
const monitorTex = () => ctex("monitor3", 512, 384, (g) => {
  g.fillStyle = "#0c1418"; g.fillRect(0, 0, 512, 384); g.strokeStyle = "#5cf08a"; g.lineWidth = 5; g.beginPath();
  for (let x = 0; x < 512; x += 4) { const p = (x % 128); const y = 120 - (p > 50 && p < 58 ? 70 : p > 58 && p < 64 ? -30 : 0); x === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  g.strokeStyle = "#5cc8f0"; g.beginPath(); for (let x = 0; x < 512; x += 4) { const y = 240 + 18 * Math.sin(x / 22); x === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  g.fillStyle = "#5cf08a"; g.font = "800 64px Montserrat, Arial, sans-serif"; g.fillText("72", 360, 340); g.fillStyle = "#5cc8f0"; g.font = "700 40px Montserrat, Arial, sans-serif"; g.fillText("98%", 40, 340);
});
const logs = () => ctex("logs3", 1024, 1024, (g, r) => {
  g.fillStyle = "#8a5a36"; g.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 1024; y += 96) {
    const gr = g.createLinearGradient(0, y, 0, y + 96); gr.addColorStop(0, "#a06a40"); gr.addColorStop(0.5, "#8a5a36"); gr.addColorStop(1, "#5e3b22");
    g.fillStyle = gr; g.fillRect(0, y, 1024, 96); g.fillStyle = "#4a2e1a"; g.fillRect(0, y + 92, 1024, 4);
    for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(60,36,20,0.35)"; g.fillRect(r() * 1024, y + 20 + r() * 50, 60 + r() * 120, 3); }
  }
});
const daySky = () => ctex("daySky3", 2048, 1024, (g, r) => {
  const s = g.createLinearGradient(0, 0, 0, 1024); s.addColorStop(0, "#4f8fdc"); s.addColorStop(0.7, "#bfe0f6"); s.addColorStop(1, "#e8f4fb");
  g.fillStyle = s; g.fillRect(0, 0, 2048, 1024);
  g.fillStyle = "rgba(255,255,255,0.9)"; for (let c = 0; c < 9; c++) { const cx = r() * 2048, cy = 120 + r() * 360; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(cx + k * 40 - 100, cy + 12 * Math.sin(k * 1.7), 40 + 30 * r(), 0, 7); g.fill(); } }
  g.fillStyle = "#6f8fa0"; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(i * 84, 860, 110 + 60 * r(), Math.PI, 0); g.fill(); }
  g.fillStyle = "#3e6a4a"; for (let i = 0; i < 70; i++) { const x = i * 30 + r() * 10; g.beginPath(); g.moveTo(x - 22, 960); g.lineTo(x, 760 + 60 * r()); g.lineTo(x + 22, 960); g.fill(); } g.fillRect(0, 940, 2048, 84);
});
const nightSky3 = () => ctex("nightSky3", 2048, 1024, (g, r) => {
  const s = g.createLinearGradient(0, 0, 0, 1024); s.addColorStop(0, "#070b22"); s.addColorStop(0.6, "#172250"); s.addColorStop(1, "#2a3668");
  g.fillStyle = s; g.fillRect(0, 0, 2048, 1024);
  g.fillStyle = "#fff6d0"; for (let i = 0; i < 300; i++) { g.globalAlpha = 0.3 + 0.7 * r(); g.beginPath(); g.arc(r() * 2048, r() * 700, 1 + 2 * r(), 0, 7); g.fill(); }
  g.globalAlpha = 1; g.fillStyle = "#fff3c4"; g.beginPath(); g.arc(620, 220, 56, 0, 7); g.fill();
  g.fillStyle = "#121a3a"; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(i * 84, 860, 110 + 60 * r(), Math.PI, 0); g.fill(); }
  g.fillStyle = "#0a1226"; for (let i = 0; i < 70; i++) { const x = i * 30 + r() * 10; g.beginPath(); g.moveTo(x - 22, 960); g.lineTo(x, 760 + 60 * r()); g.lineTo(x + 22, 960); g.fill(); } g.fillRect(0, 940, 2048, 84);
});
const water = (night: boolean) => ctex(night ? "water3n" : "water3", 1024, 1024, (g, r) => {
  g.fillStyle = night ? "#16224a" : "#3f86b8"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 500; i++) { g.fillStyle = night ? (r() < 0.2 ? "rgba(255,240,190,0.35)" : "rgba(80,110,170,0.4)") : (r() < 0.5 ? "rgba(255,255,255,0.35)" : "rgba(30,90,140,0.5)"); g.fillRect(r() * 1024, r() * 1024, 20 + 40 * r(), 3); }
});
const grass = () => ctex("grass3", 512, 512, (g, r) => { g.fillStyle = "#5f9a46"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2500; i++) { g.fillStyle = ["#4f8a3a", "#6fae52", "#558f40"][i % 3]; g.fillRect(r() * 512, r() * 512, 2, 6); } });
const weddingBanner = (t: string) => ctex("wbanner_" + t, 2048, 256, (g) => {
  const n = t.length; const w = 2048 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? "#fbf6ec" : "#f3e6cf"; g.beginPath(); g.moveTo(i * w + 6, 10); g.lineTo((i + 1) * w - 6, 10); g.lineTo((i + 0.5) * w, 240); g.closePath(); g.fill();
    g.strokeStyle = "#d4b062"; g.lineWidth = 6; g.stroke();
    if (t[i] !== " ") { g.fillStyle = "#b8903a"; g.font = `900 ${Math.min(110, w * 0.8)}px Montserrat, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(t[i], (i + 0.5) * w, 92); }
  }
});
export const coffeeBox = () => ctex("coffeeBox3", 512, 512, (g) => {
  g.fillStyle = "#f3ede2"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#6b4a32"; g.fillRect(0, 190, 512, 132);
  g.fillStyle = "#f3ede2"; g.font = "900 70px Montserrat, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("COFFEE", 256, 258);
  g.fillStyle = "#6b4a32"; g.beginPath(); g.ellipse(256, 410, 34, 50, 0.4, 0, 7); g.fill(); g.strokeStyle = "#f3ede2"; g.lineWidth = 6; g.beginPath(); g.moveTo(236, 370); g.quadraticCurveTo(262, 410, 276, 450); g.stroke();
});

/** a projector slide: blurred chat bubbles + "n of 47" */
export const drawSlide = (g: CanvasRenderingContext2D, W: number, H: number, n: number) => {
  g.fillStyle = "#f6f7fb"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#2b2d38"; g.font = "800 44px Montserrat, Arial, sans-serif"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("Messages", 40, 52);
  g.textAlign = "right"; g.fillStyle = "#c0353a"; g.font = "900 46px Montserrat, Arial, sans-serif"; g.fillText(`${n} of 47`, W - 40, 52);
  g.fillStyle = "#d9dce6"; g.fillRect(0, 100, W, 4);
  let s = 11 + n; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  g.filter = "blur(5px)";
  for (let i = 0; i < 6; i++) {
    const out = i % 2 === 1, w = 300 + r() * 360, y = 140 + i * 82, x = out ? W - 40 - w : 40;
    g.fillStyle = out ? "#3b82f6" : "#e4e6ee"; g.beginPath(); g.roundRect(x, y, w, 62, 28); g.fill();
    g.fillStyle = out ? "#dbe8ff" : "#8a8fa0"; for (let k = 0; k < 3; k++) g.fillRect(x + 24 + k * (w - 48) / 3, y + 26, (w - 60) / 3 - 10, 10);
  }
  g.filter = "none";
};

// ---------------- bedroom (+ hospital re-dress) ----------------
export type BedroomH = { home: THREE.Group; hosp: THREE.Group; sleeper: THREE.Group };
export const buildBedroom = (p: THREE.Group, kit: Kit, X: number): BedroomH => {
  const home = new THREE.Group(), hosp = new THREE.Group(), sleeper = new THREE.Group(); p.add(home, hosp, sleeper);
  shell(p, X, 7, -2.8, 3.4, 2.9, texLam(wallBed(), 7, 2.9), texLam(planksHD(), 3, 3, "#c9a07a"));
  windowOn(p, X + 2.3, 1.6, -2.8, 1.1, 1.25, D.windowView("day"), 0, "#f6f1e6", 1.2);
  // ---- home: wooden bed, duvet, pillows, nightstands + lamps, dresser, frames, rug, plant
  put(home, new THREE.CircleGeometry(1.4, 40), lam({ map: D.rug() }), X + 1.9, 0.006, -0.9, { rx: -Math.PI / 2, cast: false });
  box(home, 1.8, 1.1, 0.1, "#7a4a32", X, 0.55, -2.72); box(home, 1.9, 0.08, 0.14, "#5e3624", X, 1.12, -2.7);
  box(home, 1.7, 0.28, 2.0, "#7a4a32", X, 0.2, -1.75); box(home, 1.66, 0.2, 1.96, "#f4efe6", X, 0.44, -1.75);
  box(home, 1.74, 0.16, 1.5, lam({ map: rep(duvet("#8fb3d9", "#7aa0c9", "duvetBlue3"), 2, 2) }), X, 0.58, -1.45);
  box(home, 1.74, 0.03, 0.42, "#f4efe6", X, 0.67, -2.0);
  for (const sx of [-0.42, 0.42]) { const pl = put(home, new THREE.CapsuleGeometry(0.16, 0.42, 6, 12), col("#fbf8f2"), X + sx, 0.66, -2.45, { rz: Math.PI / 2 }); pl.scale.set(1, 1, 0.55); }
  for (const s of [-1, 1]) {
    const nx = X + s * 1.25;
    box(home, 0.5, 0.56, 0.42, "#a8743f", nx, 0.28, -2.5); box(home, 0.44, 0.04, 0.02, "#7a4b2a", nx, 0.4, -2.285);
    cyl(home, 0.08, 0.1, 0.04, "#3a2c28", nx + s * 0.08, 0.58, -2.55); cyl(home, 0.015, 0.015, 0.3, "#3a2c28", nx + s * 0.08, 0.75, -2.55);
    cyl(home, 0.12, 0.17, 0.2, "#fbe6b5", nx + s * 0.08, 0.95, -2.55);
  }
  box(home, 1.2, 0.9, 0.5, "#e8dcc8", X - 2.5, 0.45, -2.5); for (let i = 0; i < 3; i++) box(home, 1.1, 0.02, 0.02, "#b8a888", X - 2.5, 0.2 + i * 0.28, -2.245);
  for (const [x, y, c] of [[X - 2.5, 1.55, "#f2c46b"], [X - 1.3, 1.75, "#7bc96f"]] as const) { box(home, 0.45, 0.36, 0.04, "#6b4a3a", x, y, -2.77, { cast: false }); box(home, 0.36, 0.27, 0.02, c, x, y, -2.75, { cast: false }); }
  plantOn(home, kit, X + 3.0, -2.4, 0.8);
  // ---- sleeper: the partner asleep under the duvet, hair on the pillow (dress.sleeper)
  const lump = put(sleeper, new THREE.CapsuleGeometry(0.24, 0.9, 6, 14), lam({ map: rep(duvet("#8fb3d9", "#7aa0c9", "duvetBlue3"), 1, 1) }), X + 0.42, 0.7, -1.6, { rx: Math.PI / 2 });
  lump.scale.set(1, 1, 0.6);
  const hair = ball(sleeper, 0.15, col("#2b221f"), X + 0.42, 0.78, -2.38); hair.scale.set(1.05, 0.85, 0.9);
  ball(sleeper, 0.1, col("#f5d2b0"), X + 0.42, 0.74, -2.26).scale.set(1, 0.7, 0.7);
  // ---- hospital (dress.hospital): mint wall panel, white bed with raised back, rails, IV pole, monitor, curtain
  put(hosp, new THREE.PlaneGeometry(6.6, 2.85), lam({ map: rep(mint(), 3, 1) }), X, 1.43, -2.735, { cast: false });
  box(hosp, 1.0, 0.5, 2.1, "#d9dee4", X, 0.35, -1.7); box(hosp, 0.96, 0.18, 2.0, "#ffffff", X, 0.69, -1.7);
  box(hosp, 0.98, 0.14, 1.4, lam({ color: "#dce9f2" }), X, 0.82, -1.35);
  box(hosp, 0.96, 0.62, 0.14, "#ffffff", X, 1.0, -2.55, { rx: -0.45 });
  put(hosp, new THREE.CapsuleGeometry(0.15, 0.4, 6, 12), col("#ffffff"), X, 1.2, -2.58, { rz: Math.PI / 2, rx: -0.45 }).scale.set(1, 1, 0.55);
  for (const s of [-1, 1]) { box(hosp, 0.03, 0.18, 1.0, "#b9c0c8", X + s * 0.52, 0.92, -1.6); for (const z of [-2.0, -1.2]) cyl(hosp, 0.012, 0.012, 0.2, "#b9c0c8", X + s * 0.52, 0.83, z); }
  cyl(hosp, 0.012, 0.012, 1.9, "#c8ccd2", X - 0.85, 0.95, -2.2); cyl(hosp, 0.18, 0.18, 0.02, "#8a9099", X - 0.85, 0.02, -2.2);
  box(hosp, 0.16, 0.24, 0.05, phong("#e6f4fb", 90), X - 0.85, 1.75, -2.2); box(hosp, 0.3, 0.02, 0.02, "#c8ccd2", X - 0.85, 1.88, -2.2);
  cyl(hosp, 0.025, 0.025, 1.3, "#7a8088", X + 0.95, 0.65, -2.5); box(hosp, 0.5, 0.38, 0.08, "#2b2d38", X + 0.95, 1.45, -2.5);
  put(hosp, new THREE.PlaneGeometry(0.44, 0.32), basic({ map: monitorTex(), color: new THREE.Color(1.1, 1.1, 1.1) }), X + 0.95, 1.45, -2.455, { cast: false });
  box(hosp, 3.0, 0.03, 0.03, "#c8ccd2", X - 2.2, 2.7, -1.2); for (let i = 0; i < 7; i++) box(hosp, 0.4, 2.4, 0.03, i % 2 ? "#a9d3c6" : "#b7dccf", X - 3.3 + i * 0.36, 1.48, -1.2 + 0.05 * (i % 2), { cast: false, ry: i % 2 ? 0.25 : -0.25 });
  box(hosp, 0.5, 0.75, 0.42, "#e8ecf0", X + 1.1, 0.38, -1.4); cyl(hosp, 0.05, 0.04, 0.12, "#f2c46b", X + 1.1, 0.81, -1.4); ball(hosp, 0.07, "#ef5a5a", X + 1.1, 0.92, -1.4); // bedside cart + flowers
  hosp.visible = false; sleeper.visible = false;
  return { home, hosp, sleeper };
};

// ---------------- lake cabin ----------------
export type CabinH = { day: THREE.Group; night: THREE.Group; sky: THREE.Mesh; lake: THREE.Mesh; lakeT: [THREE.Texture, THREE.Texture] };
export const buildCabin = (p: THREE.Group, kit: Kit, X: number): CabinH => {
  const day = new THREE.Group(), night = new THREE.Group(); p.add(day, night);
  const sky = put(p, new THREE.PlaneGeometry(110, 46), basic({ map: daySky() }), X + 8, 10, -40, { cast: false });
  box(p, 40, 0.1, 14, texLam(grass(), 12, 4), X - 4, -0.05, -1, { cast: false });
  const lakeT: [THREE.Texture, THREE.Texture] = [rep(water(false), 6, 3), rep(water(true), 6, 3)];
  const lake = put(p, new THREE.PlaneGeometry(70, 36), basic({ map: lakeT[0], color: new THREE.Color(1, 1, 1) }), X + 10, 0.01, -26, { rx: -Math.PI / 2, cast: false });
  box(p, 22, 0.1, 4, texLam(grass(), 6, 1), X + 10, -0.04, -7.5, { cast: false }); // shore strip by the cabin
  put(p, new THREE.PlaneGeometry(40, 0.6), col("#cdb48a"), X + 10, 0.02, -9.3, { rx: -Math.PI / 2, cast: false }); // sand line
  // dock out into the lake (right)
  const dk = col("#9a7a56");
  box(p, 1.2, 0.08, 9, texLam(planksHD(), 1, 6, "#b0906a"), X + 4.2, 0.22, -13.5); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) cyl(p, 0.06, 0.06, 0.5, dk, X + 4.2 + s * 0.55, 0.0, -9.5 - i * 1.6);
  // pines + bushes
  for (const [x, z, s] of [[-6.5, -4.5, 1.3], [-5.2, -6.5, 1.0], [7.5, -5.5, 1.2], [9.0, -7.0, 0.9], [-7.8, -1.5, 1.1], [11, -4.0, 1.4]] as const) {
    put(p, new THREE.ConeGeometry(1.0 * s, 3.2 * s, 8), col("#2f5d36"), X + x, 1.9 * s, z); put(p, new THREE.ConeGeometry(0.8 * s, 2.4 * s, 8), col("#3a6e40"), X + x, 2.9 * s, z);
    cyl(p, 0.12, 0.15, 0.6, "#5a3a24", X + x, 0.3, z);
  }
  for (let i = 0; i < 5; i++) ball(p, 0.45, "#3f7d3c", X + 1.6 + i * 0.5, 0.3, -2.9 - (i % 2) * 0.3).scale.set(1.2, 0.8, 1);
  // cabin: log walls, roof, door, windows (glow at night)
  const lw = lam({ map: rep(logs(), 3, 1.5) });
  box(p, 6.2, 3.0, 0.3, lw, X - 1.6, 1.5, -2.85); box(p, 0.3, 3.0, 4.0, lw, X - 4.7, 1.5, -4.7); box(p, 0.3, 3.0, 4.0, lw, X + 1.5, 1.5, -4.7);
  put(p, new THREE.BoxGeometry(7.2, 0.16, 3.0), col("#4a3a3a"), X - 1.6, 3.35, -2.0, { rx: 0.42 });
  box(p, 0.95, 2.05, 0.06, "#6b3f2a", X - 1.2, 1.43, -2.68); ball(p, 0.04, "#d4b062", X - 0.85, 1.4, -2.64);
  const wins: [number, number][] = [[-3.0, 1.75], [0.4, 1.75]];
  for (const [wx, wy] of wins) {
    put(day, new THREE.PlaneGeometry(0.9, 0.8), basic({ map: D.windowView("day"), color: new THREE.Color(0.75, 0.75, 0.8) }), X + wx, wy, -2.69, { cast: false });
    put(night, new THREE.PlaneGeometry(0.9, 0.8), basic({ color: new THREE.Color(2.0, 1.4, 0.7) }), X + wx, wy, -2.69, { cast: false });
    put(night, new THREE.PlaneGeometry(1.8, 1.6), glowCard(0.35), X + wx, wy, -2.6, { cast: false });
    box(p, 1.04, 0.07, 0.08, "#efe4cc", X + wx, wy + 0.44, -2.66, { cast: false }); box(p, 1.04, 0.07, 0.08, "#efe4cc", X + wx, wy - 0.44, -2.66, { cast: false });
    box(p, 0.06, 0.8, 0.06, "#efe4cc", X + wx, wy, -2.66, { cast: false });
  }
  // porch deck (top y 0.4), posts, rail, steps, bench, crate, lantern
  box(p, 4.8, 0.4, 2.2, texLam(planksHD(), 2, 1, "#b0906a"), X - 1.6, 0.2, -1.6);
  for (const px of [-3.9, -1.6, 0.7]) box(p, 0.14, 2.4, 0.14, "#6b4a30", X + px, 1.6, -0.6);
  box(p, 4.8, 0.14, 0.18, "#6b4a30", X - 1.6, 2.85, -0.6);
  box(p, 1.9, 0.06, 0.08, "#7a5636", X - 2.75, 1.25, -0.6); for (let i = 0; i < 8; i++) box(p, 0.05, 0.8, 0.05, "#7a5636", X - 3.6 + i * 0.25, 0.82, -0.6, { cast: false });
  for (let i = 0; i < 3; i++) box(p, 1.1, 0.13, 0.3, "#9a7a56", X + 1.35, 0.065 + i * 0.13, -1.05 - i * 0.3);
  box(p, 1.6, 0.08, 0.45, "#7a5636", X - 2.6, 0.85, -2.4); box(p, 1.6, 0.5, 0.06, "#7a5636", X - 2.6, 1.15, -2.62); for (const s of [-1, 1]) box(p, 0.08, 0.45, 0.4, "#5e3b22", X - 2.6 + s * 0.72, 0.62, -2.4);
  box(p, 0.45, 0.35, 0.45, "#a8743f", X - 1.4, 0.575, -1.7); // crate / side table
  cyl(p, 0.12, 0.12, 0.22, "#2b2d38", X - 1.4, 0.86, -1.7);
  // porch lamp by the door
  cyl(p, 0.07, 0.09, 0.22, "#2e2c33", X - 0.4, 2.15, -2.65);
  ball(night, 0.07, basic({ color: new THREE.Color(4, 3, 1.5) }), X - 0.4, 2.12, -2.58, { cast: false });
  put(night, new THREE.PlaneGeometry(2.6, 2.6), glowCard(0.55), X - 0.4, 2.1, -2.5, { cast: false });
  put(night, new THREE.CircleGeometry(1.8, 36), glowCard(0.28), X - 1.4, 0.41, -1.6, { rx: -Math.PI / 2, cast: false });
  // string of bulbs along the porch beam (visible both, glowing at night)
  for (let i = 0; i <= 12; i++) { const t = i / 12, x = X - 3.9 + 4.6 * t, y = 2.72 - 0.16 * Math.sin(Math.PI * t);
    ball(day, 0.035, col("#f4ead0"), x, y, -0.62, { cast: false }); ball(night, 0.04, basic({ color: new THREE.Color(3.2, 2.4, 1.2) }), x, y, -0.62, { cast: false }); }
  plantOn(p, kit, X - 4.2, -1.0, 0.8);
  night.visible = false;
  return { day, night, sky, lake, lakeT };
};
export const cabinNight = (h: CabinH, on: boolean) => {
  h.day.visible = !on; h.night.visible = on;
  const sm = h.sky.material as THREE.MeshBasicMaterial, lm = h.lake.material as THREE.MeshBasicMaterial;
  const st = on ? nightSky3() : daySky(), lt = h.lakeT[on ? 1 : 0];
  if (sm.map !== st) { sm.map = st; sm.needsUpdate = true; }
  if (lm.map !== lt) { lm.map = lt; lm.needsUpdate = true; }
};

// ---------------- party re-dress (wedding / plain living room) ----------------
export type PartyH = { bday: THREE.Object3D[]; table: THREE.Object3D[]; wed: THREE.Group; plain: THREE.Group; bannerMesh: THREE.Mesh };
export const partyRedress = (p: THREE.Group, kit: Kit, skip: Set<THREE.Object3D> = new Set()): PartyH => {
  const banner = D.banner(), bday: THREE.Object3D[] = [], table: THREE.Object3D[] = [];
  for (const o of p.children) {
    if (skip.has(o)) continue;
    const m = o as THREE.Mesh, q = o.position, geo = m.geometry as THREE.BufferGeometry & { parameters?: Record<string, number> };
    const mat = m.material as THREE.MeshBasicMaterial | undefined;
    const isLine = (o as THREE.Line).isLine === true;
    const isBday = isLine || (mat && !Array.isArray(mat) && mat.map === banner) || geo?.type === "ShapeGeometry" || geo?.type === "ExtrudeGeometry"
      || (geo?.type === "SphereGeometry" && Math.abs((geo.parameters?.radius ?? 0) - 0.19) < 1e-3)
      || (geo?.type === "CylinderGeometry" && geo.parameters?.radiusBottom === 0 && Math.abs((geo.parameters?.radiusTop ?? 0) - 0.025) < 1e-3)
      || (Math.abs(q.x - 1.0) < 0.45 && Math.abs(q.z + 1.9) < 0.45 && q.y > 0.865)          // the monster cake
      || (q.x > 1.75 && q.x < 2.25 && q.z > -1.45 && q.z < -0.9 && q.y >= 0.29 && o.children.length === 0); // high chair
    if (isBday) bday.push(o);
    else if ((Math.abs(q.x - 1.0) < 1.35 && Math.abs(q.z + 1.9) < 0.55 && q.y < 1.0) || (q.x > 1.9 && q.x < 2.6 && q.z > -1.6 && q.z < -0.9 && q.y < 0.3)) table.push(o);
  }
  // wedding reception: ivory banner, white 3-tier cake, white + gold balloons, string lights
  const wed = new THREE.Group(); p.add(wed);
  const bannerMesh = put(wed, new THREE.PlaneGeometry(3.8, 0.48), basic({ map: weddingBanner("JUST MARRIED"), alphaTest: 0.5, side: THREE.DoubleSide }), 0.2, 2.62, -3.12, { cast: false });
  const tx = 1.0, tz = -1.9, iv = col("#fbf8f2");
  cyl(wed, 0.3, 0.3, 0.22, iv, tx, 0.96, tz); cyl(wed, 0.22, 0.22, 0.2, iv, tx, 1.17, tz); cyl(wed, 0.14, 0.14, 0.18, iv, tx, 1.36, tz);
  for (const [r, y] of [[0.3, 0.86], [0.22, 1.07], [0.14, 1.27]] as const) put(wed, new THREE.TorusGeometry(r, 0.018, 8, 40), col("#e9d6a8"), tx, y, tz, { rx: Math.PI / 2, cast: false });
  for (let i = 0; i < 5; i++) ball(wed, 0.035, col(["#f6b7c8", "#ffffff", "#f6b7c8"][i % 3]), tx - 0.06 + (i % 3) * 0.05, 1.47, tz + (i > 2 ? 0.04 : -0.02));
  const wc = ["#fbf8f2", "#e9cf8a", "#fbf8f2", "#f3dcc0"];
  [[-0.3, 2.15, -2.3], [0.0, 2.45, -2.5], [0.35, 2.2, -2.2], [2.1, 2.3, -2.4], [2.4, 2.05, -2.1], [-4.2, 2.2, -2.6], [-3.85, 2.45, -2.8], [4.3, 2.4, -1.2]].forEach(([x, y, z], i) =>
    balloon(wed, x, y, z, wc[i % 4], [x < 0.5 && x > -1 ? tx - 1.2 : x > 3 ? 4.3 : x < -3 ? -4.0 : tx + 1.2, 0.86, x > 3 ? -1.2 : tz]));
  for (const [x0, x1] of [[-4.9, -1.75], [2.6, 4.9]] as const) for (let i = 0; i <= 10; i++) {
    const t = i / 10; ball(wed, 0.035, basic({ color: new THREE.Color(3.0, 2.4, 1.4) }), x0 + (x1 - x0) * t, 2.85 - 0.2 * Math.sin(Math.PI * t), -3.08, { cast: false });
  }
  // a parent's living room: armchair, side table + lamp, family photos
  const plain = new THREE.Group(); p.add(plain);
  const ch = lam({ map: rep(D.fabric("#8a6a4a"), 1, 1) });
  box(plain, 0.95, 0.42, 0.85, ch, 1.4, 0.25, -2.2); box(plain, 0.95, 0.7, 0.2, ch, 1.4, 0.75, -2.58); for (const s of [-1, 1]) box(plain, 0.18, 0.55, 0.85, ch, 1.4 + s * 0.47, 0.4, -2.2);
  box(plain, 0.5, 0.06, 0.5, "#7a4a32", 0.4, 0.6, -2.5); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(plain, 0.04, 0.58, 0.04, "#5a3424", 0.4 + sx * 0.2, 0.29, -2.5 + sz * 0.2);
  cyl(plain, 0.03, 0.03, 0.4, "#3a2c28", 0.4, 0.83, -2.55); cyl(plain, 0.12, 0.2, 0.24, "#fbe6b5", 0.4, 1.12, -2.55);
  for (const [x, y, c] of [[-0.1, 1.85, "#d9a77a"], [0.55, 2.05, "#9ac3d9"], [1.15, 1.8, "#c9b2d9"], [1.75, 2.1, "#e3c48a"]] as const) { box(plain, 0.42, 0.34, 0.04, "#5e3b22", x, y, -3.16, { cast: false }); box(plain, 0.33, 0.25, 0.02, c, x, y, -3.14, { cast: false }); }
  wed.visible = plain.visible = false;
  void kit;
  return { bday, table, wed, plain, bannerMesh };
};
export const setWeddingBanner = (h: PartyH, t: string) => {
  const m = h.bannerMesh.material as THREE.MeshBasicMaterial, tx = weddingBanner(t);
  if (m.map !== tx) { m.map = tx; m.needsUpdate = true; }
};
