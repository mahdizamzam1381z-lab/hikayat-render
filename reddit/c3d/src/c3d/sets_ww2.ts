// WWII pack (2026-12-06, h05_pilecki "Witold Pilecki, Auschwitz 1940-43"). Nine library sets (SET 23..31) + inserts.
// Built for AERIAL and HIGH-ANGLE cameras (owner 2026-12-06: the rival cuts between eye level and bird's-eye views): the big
// exterior sets are wide, complete worlds (camp ~90 x 70 m) and the interiors have NO ceiling, so a camera above the walls
// can look straight down into the room (dollhouse view). Respect rules: no victims shown, no gore, guards in plain grey with
// NO insignia, no swastikas, the camp gate arch carries no lettering.
//  23 camp       brick blocks (2 columns x 3 rows each side of a central street / roll-call square), double barbed-wire fence on
//                bent concrete posts, 6 wooden guard towers, gate with a plain iron arch (front, x 0 z +10), stone pile +
//                wheelbarrows (work, x -9 z -30), bakery building OUTSIDE the fence (x +44 z -4) with telephone poles + wire.
//                dress `night: true` = night sky, lit windows, lamps, sweeping searchlights; `flash: [[f, x, y, z], ...]` muzzle flash.
//  24 barracks   long block room along -z (x +-3.2, z 0..-10, walls 3 m, no ceiling), three-tier bunks both sides, aisle, lamp.
//                dress `radio: true` = workbench with a home-made radio + parts in the aisle (z -1.6).
//  25 warsaw     1940 street along x (road z -4..0), tenement row at z -6 (5 storeys), pavement, lamp posts, a low park wall
//                at z +4; dress `trucks: true` (two canvas-top lorries), `ruins: true` (1945: broken facades + rubble),
//                `night: true`, `car: [f0, f1]` (a black 1947 car drives in from the left and stops at x 0).
//  26 cellar     underground HQ (brick, x +-2.5, z 0..-3, no ceiling): table + lamp + map + crates. Also the 1990 desk (insert).
//  27 bakery     night bakery (x +-3.5, z 0..-3.4, no ceiling): bread oven with fire, racks, kneading table, IRON DOOR in the
//                right wall (hinge x 3.5 z -0.6, opens with dress `door: [f0, f1]`).
//  28 forest     night meadow + birch / pine forest, moon; camp lights + tower far at z -38; dress `dawn: true` = misty dawn
//                clearing (empty field for "your grave is never found"); `flash: [[f, x, y, z]]`.
//  29 safehouse  country manor at dawn (white walls, porch, door at x 0 z -2.9 opening with dress `door: [f0, f1]`).
//  30 prison     1947 corridor (along -z, steel cell doors on the left) + cell pocket at x +10 (stool, cot, bulb, high
//                barred window); dress `shut: [f0, f1]` swings the foreground cell door (corridor) closed.
//  31 court      1948 courtroom: raised bench (3 judges) at z -4, dock rail right (x 1.6 z -1.4), gallery benches left.
import * as THREE from "three";
import { Kit, lam, col, box, cyl, ball, put, basic, texLam, shell, LP } from "./world";
import { ctex, rep, planksHD, brick, cobbleHD, grassHD } from "./paint";
import { NOINK } from "./ink";
import { glowCard } from "./sets3";
import { ss, clamp01, lerp } from "./plan";
import { INSERT_EXT } from "./sets_ww1";

export const WW2_INDEX: Record<string, number> = {
  camp: 23, camp_night: 23, barracks: 24, warsaw: 25, warsaw_ruins: 25, warsaw_night: 25, cellar: 26, bakery_in: 27,
  forest: 28, forest_dawn: 28, safehouse: 29, prison: 30, court: 31,
};
export const WW2_FIRST = 23, WW2_LAST = 31;

// ---------------- light presets ----------------
LP.camp = { dir: [-0.45, 0.78, 0.45], lit: [1.26, 1.25, 1.2], shade: [0.36, 0.38, 0.44], lift: [0.05, 0.05, 0.08], lambert: 0.34, term: 0.2, sat: 0.8, charTint: [0.95, 0.95, 0.94], charShade: 0.84, gain: 0.96, bounce: [0.01, 0.01, 0.01] };
LP.campNight = { dir: [0.4, 0.72, 0.55], lit: [0.78, 0.86, 1.2], shade: [0.09, 0.11, 0.24], lift: [0.03, 0.04, 0.1], lambert: 0.42, term: 0.2, sat: 0.88, charTint: [0.8, 0.85, 1.0], charShade: 0.74, gain: 0.8, bounce: [0, 0, 0.02] };
LP.barrack = { dir: [0.3, 0.8, 0.5], lit: [1.06, 0.9, 0.7], shade: [0.12, 0.12, 0.24], lift: [0.03, 0.03, 0.08], lambert: 0.42, term: 0.18, sat: 0.92, charTint: [0.95, 0.86, 0.78], charShade: 0.76, gain: 0.84, bounce: [0.02, 0.01, 0] };
LP.warsaw = { dir: [-0.5, 0.75, 0.45], lit: [1.32, 1.28, 1.2], shade: [0.36, 0.37, 0.45], lift: [0.05, 0.05, 0.09], lambert: 0.34, term: 0.2, sat: 0.86, charTint: [0.96, 0.95, 0.93], charShade: 0.85, gain: 0.97, bounce: [0.01, 0.01, 0] };
LP.cellar = { dir: [0.2, 0.9, 0.45], lit: [1.45, 1.12, 0.74], shade: [0.16, 0.13, 0.2], lift: [0.04, 0.03, 0.06], lambert: 0.45, term: 0.15, sat: 1.0, charTint: [1, 0.88, 0.74], charShade: 0.76, gain: 0.88, bounce: [0.04, 0.02, 0] };
LP.oven = { dir: [-0.4, 0.5, 0.75], lit: [1.6, 1.0, 0.56], shade: [0.14, 0.12, 0.24], lift: [0.04, 0.03, 0.07], lambert: 0.46, term: 0.15, sat: 1.04, charTint: [1, 0.84, 0.66], charShade: 0.74, gain: 0.88, bounce: [0.06, 0.02, 0] };
LP.forestNight = { dir: [-0.5, 0.62, 0.6], lit: [0.72, 0.84, 1.18], shade: [0.07, 0.1, 0.22], lift: [0.03, 0.04, 0.1], lambert: 0.44, term: 0.2, sat: 0.9, charTint: [0.78, 0.84, 1.0], charShade: 0.72, gain: 0.78, bounce: [0, 0, 0.02] };
LP.dawn = { dir: [0.8, 0.35, 0.45], lit: [1.6, 1.2, 0.98], shade: [0.34, 0.3, 0.46], lift: [0.06, 0.05, 0.1], lambert: 0.38, term: 0.15, sat: 0.98, charTint: [1, 0.9, 0.84], charShade: 0.82, gain: 0.98, bounce: [0.04, 0.02, 0.01] };
LP.bulb = { dir: [0.1, 0.95, 0.3], lit: [1.22, 1.16, 0.86], shade: [0.1, 0.12, 0.14], lift: [0.03, 0.04, 0.04], lambert: 0.5, term: 0.15, sat: 0.74, charTint: [0.94, 0.94, 0.82], charShade: 0.72, gain: 0.82, bounce: [0.01, 0.01, 0] };
LP.court = { dir: [-0.7, 0.55, 0.45], lit: [1.36, 1.3, 1.2], shade: [0.32, 0.3, 0.38], lift: [0.05, 0.05, 0.08], lambert: 0.36, term: 0.18, sat: 0.82, charTint: [0.97, 0.95, 0.92], charShade: 0.84, gain: 0.95, bounce: [0.02, 0.01, 0] };

// ---------------- textures ----------------
const skyW2 = (kind: "grey" | "night" | "dawn" | "mist") => ctex("w2Sky_" + kind, 2048, 1024, (g, r) => {
  const st: Record<string, string[]> = { grey: ["#7c8088", "#a2a4a6", "#c2c0b8"], night: ["#050918", "#0e1634", "#1e2850"], dawn: ["#4a5a8a", "#d99a8a", "#f6d6a8"], mist: ["#9aa4b4", "#c8c8c8", "#e4dccc"] };
  const s = g.createLinearGradient(0, 0, 0, 1024); s.addColorStop(0, st[kind][0]); s.addColorStop(0.6, st[kind][1]); s.addColorStop(1, st[kind][2]); g.fillStyle = s; g.fillRect(0, 0, 2048, 1024);
  if (kind === "night") {
    g.fillStyle = "#fff6d0"; for (let i = 0; i < 260; i++) { g.globalAlpha = 0.25 + 0.7 * r(); g.beginPath(); g.arc(r() * 2048, r() * 650, 0.8 + 1.8 * r(), 0, 7); g.fill(); }
    g.globalAlpha = 1; const gr = g.createRadialGradient(1400, 250, 50, 1400, 250, 260); gr.addColorStop(0, "rgba(220,230,255,0.45)"); gr.addColorStop(1, "rgba(220,230,255,0)"); g.fillStyle = gr; g.fillRect(1100, 0, 600, 520);
    g.fillStyle = "#f6f0d8"; g.beginPath(); g.arc(1400, 250, 70, 0, 7); g.fill();
  } else {
    for (let i = 0; i < 34; i++) { g.fillStyle = kind === "dawn" ? `rgba(255,${200 + 30 * r()},${180 + 30 * r()},0.35)` : `rgba(${150 + 50 * r()},${150 + 50 * r()},${150 + 45 * r()},0.4)`; g.beginPath(); g.ellipse(r() * 2048, 80 + r() * 640, 160 + 220 * r(), 30 + 50 * r(), 0, 0, 7); g.fill(); }
    if (kind === "dawn") { const sg = g.createRadialGradient(1600, 900, 20, 1600, 900, 380); sg.addColorStop(0, "rgba(255,240,200,1)"); sg.addColorStop(0.25, "rgba(255,200,150,0.7)"); sg.addColorStop(1, "rgba(255,190,140,0)"); g.fillStyle = sg; g.fillRect(1100, 450, 948, 574); }
  }
  g.fillStyle = kind === "night" ? "#0a0f22" : kind === "dawn" ? "#5a5a6a" : "#6a6e70"; for (let i = 0; i < 34; i++) { g.beginPath(); g.arc(i * 64, 975, 40 + 40 * r(), Math.PI, 0); g.fill(); } g.fillRect(0, 975, 2048, 49);
});
const gravelW = () => ctex("w2Gravel", 1024, 1024, (g, r) => {
  g.fillStyle = "#8c8478"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 60; i++) { g.fillStyle = r() < 0.5 ? "rgba(110,100,88,0.35)" : "rgba(170,160,145,0.3)"; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 50 + 90 * r(), 30 + 50 * r(), r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 5000; i++) { g.fillStyle = ["#7a7266", "#9e968a", "#6a645a", "#b0a898"][i % 4]; g.fillRect(r() * 1024, r() * 1024, 2 + 3 * r(), 2 + 2 * r()); }
});
const dirtW = () => ctex("w2Dirt", 1024, 1024, (g, r) => {
  g.fillStyle = "#6a5c48"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 80; i++) { g.fillStyle = r() < 0.5 ? "rgba(80,66,48,0.4)" : "rgba(130,112,86,0.3)"; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 40 + 80 * r(), 20 + 40 * r(), r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 3000; i++) { g.fillStyle = ["#5a4c3a", "#7a6a52", "#4a3e30"][i % 3]; g.fillRect(r() * 1024, r() * 1024, 3, 3); }
});
/** brick block facade: plinth, two storeys of white-framed windows + attic windows; 1024 = one 12 m wall section */
const blockFacade = (lit: boolean) => ctex("w2Block" + (lit ? "L" : ""), 1024, 512, (g, r) => {
  g.fillStyle = "#9a4e3a"; g.fillRect(0, 0, 1024, 512);
  for (let y = 0; y < 512; y += 12) for (let x = (y / 12) % 2 ? -16 : 0; x < 1024; x += 32) { g.fillStyle = `rgba(${120 + 40 * r()},${50 + 25 * r()},${36 + 20 * r()},0.55)`; g.fillRect(x + 1, y + 1, 30, 10); }
  g.fillStyle = "rgba(60,30,24,0.35)"; for (let y = 0; y < 512; y += 12) g.fillRect(0, y, 1024, 1.5);
  g.fillStyle = "#6a5a50"; g.fillRect(0, 460, 1024, 52); g.fillStyle = "#d8cfc0"; g.fillRect(0, 238, 1024, 8);
  for (let k = 0; k < 8; k++) for (let row = 0; row < 2; row++) {
    const x = 36 + k * 126, y = 70 + row * 200, on = lit && ((k * 3 + row * 5) % 7 === 1);
    g.fillStyle = "#e8e2d6"; g.fillRect(x - 6, y - 6, 66, 106); g.fillStyle = on ? "#f6c46a" : "#2a3040"; g.fillRect(x, y, 54, 94);
    g.fillStyle = "#e8e2d6"; g.fillRect(x + 25, y, 4, 94); g.fillRect(x, y + 40, 54, 4);
  }
  for (let k = 0; k < 4; k++) { g.fillStyle = "#e8e2d6"; g.fillRect(100 + k * 250, 6, 60, 36); g.fillStyle = "#2a3040"; g.fillRect(106 + k * 250, 10, 48, 28); }
});
const tenement = (key: string, wall: string, lit: boolean, broken = false) => ctex("w2Ten" + key + (lit ? "L" : "") + (broken ? "B" : ""), 1024, 1536, (g, r) => {
  g.fillStyle = wall; g.fillRect(0, 0, 1024, 1536);
  for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(60,50,40,0.08)"; g.beginPath(); g.ellipse(r() * 1024, r() * 1536, 80 + 120 * r(), 40 + 90 * r(), 0, 0, 7); g.fill(); }
  g.fillStyle = "rgba(0,0,0,0.18)"; for (let row = 1; row < 6; row++) g.fillRect(0, 1536 - row * 270 - 6, 1024, 10);
  for (let row = 0; row < 5; row++) for (let k = 0; k < 5; k++) {
    const x = 70 + k * 190, y = 1536 - 250 - row * 270 - 120; if (broken && row >= 3 && (k + row) % 2) continue;
    const on = lit && (k * 7 + row * 3) % 9 === 2;
    g.fillStyle = "#e9e0cc"; g.fillRect(x - 10, y - 10, 110, 190); g.fillStyle = on ? "#f6c46a" : broken ? "#141418" : "#3a4658"; g.fillRect(x, y, 90, 170);
    if (!broken) { g.fillStyle = "#e9e0cc"; g.fillRect(x + 42, y, 6, 170); g.fillRect(x, y + 70, 90, 6); }
    if (row === 1 && k % 2 === 0 && !broken) { g.fillStyle = "#2a2420"; g.fillRect(x - 24, y + 170, 138, 12); for (let b = 0; b < 7; b++) g.fillRect(x - 20 + b * 21, y + 120, 5, 52); }
  }
  g.fillStyle = "#3a2e26"; g.fillRect(420, 1536 - 260, 180, 260); g.fillStyle = "#5a4a3a"; g.fillRect(434, 1536 - 246, 152, 246);
  g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, 1536 - 26, 1024, 26);
  if (broken) { g.globalCompositeOperation = "destination-out"; g.beginPath(); g.moveTo(0, 0); for (let x = 0; x <= 1024; x += 64) g.lineTo(x, 300 + 420 * r()); g.lineTo(1024, 0); g.closePath(); g.fill(); g.globalCompositeOperation = "source-over"; }
});
const woodPanel = () => ctex("w2Panel", 1024, 1024, (g) => {
  g.fillStyle = "#d8cdb6"; g.fillRect(0, 0, 1024, 1024); g.fillStyle = "#6a4a2e"; g.fillRect(0, 560, 1024, 464);
  for (let x = 0; x < 1024; x += 256) { g.strokeStyle = "#4a321e"; g.lineWidth = 10; g.strokeRect(x + 26, 596, 204, 390); }
  g.fillStyle = "#4a321e"; g.fillRect(0, 540, 1024, 26);
});
const plaster = (key: string, c: string, dirt = 0.12) => ctex("w2Pl" + key, 512, 512, (g, r) => {
  g.fillStyle = c; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(40,40,30,${dirt * r()})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 30 + 70 * r(), 20 + 60 * r(), 0, 0, 7); g.fill(); }
  g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, 440, 512, 72);
});
const strawTex = () => ctex("w2Straw", 256, 256, (g, r) => {
  g.fillStyle = "#b89a5a"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 600; i++) { g.strokeStyle = ["#cdb06a", "#9a7e44", "#d9bf80"][i % 3]; g.lineWidth = 2; const x = r() * 256, y = r() * 256, a = r() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 14 * Math.cos(a), y + 14 * Math.sin(a)); g.stroke(); }
});
const mapPL = () => ctex("w2MapPL", 1024, 768, (g, r) => {
  g.fillStyle = "#efe2c0"; g.fillRect(0, 0, 1024, 768); g.strokeStyle = "#5a4a3a"; g.lineWidth = 14; g.strokeRect(7, 7, 1010, 754);
  g.fillStyle = "#d9cfa8"; g.beginPath(); g.moveTo(180, 160); for (let i = 0; i < 18; i++) g.lineTo(180 + 640 * (i / 17) + 40 * (r() - 0.5), 140 + 60 * Math.sin(i)); g.lineTo(860, 620); g.lineTo(150, 640); g.closePath(); g.fill(); g.strokeStyle = "#7a5a3a"; g.lineWidth = 6; g.stroke();
  g.strokeStyle = "#7aa0c0"; g.lineWidth = 8; g.beginPath(); g.moveTo(560, 160); g.bezierCurveTo(600, 330, 480, 450, 520, 640); g.stroke();
  g.fillStyle = "#241726"; for (const [x, y, n] of [[560, 300, "WARSZAWA"], [420, 560, "KRAKÓW"], [330, 610, "OŚWIĘCIM"]] as const) { g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); g.font = "800 36px Montserrat, Arial"; g.fillText(n, x + 18, y - 10); }
  g.strokeStyle = "#c0282c"; g.lineWidth = 8; g.beginPath(); g.arc(330, 610, 40, 0, 7); g.stroke();
});

// ---------------- primitives ----------------
const prismRoof = (p: THREE.Object3D, x: number, y: number, z: number, w: number, d: number, h: number, m: THREE.Material, alongZ = true) => {
  // gable roof: triangle (span w, height h) extruded along the ridge (length d); ridge along z (alongZ) or along x
  const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2);
  const mesh = new THREE.Mesh(g, m); mesh.position.set(x, y, z); if (!alongZ) mesh.rotation.y = Math.PI / 2;
  mesh.castShadow = true; mesh.receiveShadow = true; p.add(mesh); return mesh;
};
const tree = (p: THREE.Object3D, x: number, z: number, h: number, kind: "poplar" | "birch" | "pine", dark = false) => {
  if (kind === "pine") { cyl(p, 0.12, 0.16, h * 0.35, "#3a2a20", x, h * 0.17, z, {}, 6); put(p, new THREE.ConeGeometry(h * 0.22, h * 0.75, 7), col(dark ? "#16261e" : "#2a4a32"), x, h * 0.6, z); return; }
  if (kind === "birch") { cyl(p, 0.08, 0.11, h * 0.75, "#e8e4da", x, h * 0.37, z, {}, 6); const b = ball(p, h * 0.2, col(dark ? "#1e3024" : "#5a7a3a"), x, h * 0.8, z); b.scale.set(1, 1.4, 1); return; }
  cyl(p, 0.1, 0.14, h * 0.3, "#4a3a2a", x, h * 0.15, z, {}, 6); const b = ball(p, 0.6, col(dark ? "#1e2e22" : "#4a6236"), x, h * 0.62, z); b.scale.set(1.1, h / 1.6, 1.1);
};
/** concrete fence post bent inward at the top (toward +inward) */
const fencePost = (p: THREE.Object3D, x: number, z: number, ix: number, iz: number) => {
  box(p, 0.16, 2.8, 0.16, "#b8b4aa", x, 1.4, z); const t = box(p, 0.14, 0.7, 0.14, "#b8b4aa", x + ix * 0.22, 3.0, z + iz * 0.22);
  t.rotation.set(-iz * 0.6, 0, ix * 0.6);
  const ins = box(p, 0.06, 0.08, 0.06, "#f0ece4", x, 2.6, z, { cast: false }); void ins;
};
/** one fence line from (x0,z0) to (x1,z1): posts every 3 m + 7 wires; inward normal (ix, iz) */
const fenceLine = (p: THREE.Object3D, x0: number, z0: number, x1: number, z1: number, ix: number, iz: number, wires: THREE.Vector3[][]) => {
  const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 3));
  for (let k = 0; k <= n; k++) fencePost(p, lerp(x0, x1, k / n), lerp(z0, z1, k / n), ix, iz);
  for (let w = 0; w < 7; w++) { const y = 0.35 + w * 0.38; wires.push([new THREE.Vector3(x0, y, z0), new THREE.Vector3(x1, y, z1)]); }
  wires.push([new THREE.Vector3(x0 + ix * 0.4, 3.25, z0 + iz * 0.4), new THREE.Vector3(x1 + ix * 0.4, 3.25, z1 + iz * 0.4)]);
};
const wireMesh = (p: THREE.Object3D, segs: THREE.Vector3[][], c = "#2a2a2c") => {
  const pts: THREE.Vector3[] = []; for (const [a, b] of segs) pts.push(a, b);
  const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: c })); p.add(l); return l;
};
const tower = (p: THREE.Object3D, x: number, z: number, beams: THREE.Mesh[], lamps: THREE.Mesh[]) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); p.add(g);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const l = cyl(g, 0.08, 0.1, 5.2, "#5a4632", sx * 0.9, 2.6, sz * 0.9, {}, 6); l.rotation.set(-sz * 0.06, 0, sx * 0.06); }
  for (const y of [1.6, 3.4]) { box(g, 2.0, 0.08, 0.08, "#5a4632", 0, y, 0.9); box(g, 2.0, 0.08, 0.08, "#5a4632", 0, y, -0.9); box(g, 0.08, 0.08, 2.0, "#5a4632", 0.9, y, 0); box(g, 0.08, 0.08, 2.0, "#5a4632", -0.9, y, 0); }
  box(g, 2.4, 0.14, 2.4, "#6a543c", 0, 5.2, 0); box(g, 2.4, 0.9, 2.4, texLam(planksHD(), 1, 0.4, "#8a6a4a"), 0, 5.7, 0);
  box(g, 2.0, 0.55, 2.42, "#1e1a18", 0, 6.4, 0, { cast: false }); box(g, 2.42, 0.55, 2.0, "#1e1a18", 0, 6.4, 0, { cast: false });
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) box(g, 0.12, 0.6, 0.12, "#5a4632", sx * 1.1, 6.4, sz * 1.1);
  put(g, new THREE.ConeGeometry(1.9, 1.1, 4), col("#3a3a3e"), 0, 7.25, 0, { ry: Math.PI / 4 });
  const lp = ball(g, 0.16, basic({ color: new THREE.Color(3.2, 2.9, 2.2) }), 0.9, 6.1, 1.15, { cast: false }); lamps.push(lp);
  // searchlight beam (night): a long additive cone from the cabin, swept per frame
  const bm = new THREE.Mesh(new THREE.ConeGeometry(2.2, 26, 20, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.58, 0.5), transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
  bm.geometry.translate(0, -13, 0); bm.position.set(0.9, 6.1, 1.0); bm.layers.set(NOINK); bm.visible = false; g.add(bm); beams.push(bm);
  return g;
};
const lampPost = (p: THREE.Object3D, x: number, z: number, lamps: THREE.Mesh[], glows: THREE.Mesh[], h = 3.6) => {
  cyl(p, 0.05, 0.07, h, "#2a2a2a", x, h / 2, z, {}, 6); box(p, 0.5, 0.05, 0.05, "#2a2a2a", x + 0.22, h, z);
  put(p, new THREE.ConeGeometry(0.2, 0.16, 10, 1, true), col("#2a2a2a"), x + 0.45, h - 0.05, z);
  const b = ball(p, 0.08, basic({ color: new THREE.Color(1.0, 0.95, 0.85) }), x + 0.45, h - 0.12, z, { cast: false }); lamps.push(b);
  const gl = put(p, new THREE.PlaneGeometry(2.4, 2.4), glowCard(0.55, "255,214,150"), x + 0.45, h - 0.15, z + 0.05, { cast: false }); gl.layers.set(NOINK); gl.visible = false; glows.push(gl);
};
const wheelbarrow = (p: THREE.Object3D, x: number, z: number, ry: number) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g);
  box(g, 0.6, 0.28, 0.9, "#5a5a5e", 0, 0.45, 0); cyl(g, 0.17, 0.17, 0.06, "#2a2a2a", 0, 0.17, 0.55, { rz: Math.PI / 2 });
  for (const s of [-1, 1]) box(g, 0.05, 0.05, 1.0, "#6a4a2e", s * 0.26, 0.42, -0.5, { rx: 0.15 });
  for (let i = 0; i < 5; i++) ball(g, 0.12, col("#9a9488"), (i % 3 - 1) * 0.16, 0.62, (Math.floor(i / 3) - 0.5) * 0.25);
  return g;
};
const truck = (p: THREE.Object3D, x: number, z: number, ry: number) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g);
  box(g, 1.9, 1.3, 1.6, "#55594e", 2.0, 1.15, 0); box(g, 1.2, 0.5, 1.5, "#2a3036", 2.2, 1.55, 0, { cast: false }); // cab + windshield band
  box(g, 1.0, 0.8, 1.7, "#4a4e44", 3.2, 0.9, 0); // bonnet
  box(g, 4.2, 0.3, 2.1, "#3e4238", -0.9, 0.75, 0); for (const s of [-1, 1]) box(g, 4.2, 0.6, 0.06, "#4a4e44", -0.9, 1.15, s * 1.04);
  const tarp = put(g, new THREE.CylinderGeometry(1.05, 1.05, 4.2, 16, 1, false, -Math.PI / 2, Math.PI), col("#6a6a52"), -0.9, 1.45, 0, { rz: Math.PI / 2 }); tarp.scale.set(1, 1, 1);
  for (const [wx, s] of [[2.6, 1], [2.6, -1], [-1.6, 1], [-1.6, -1], [-0.6, 1], [-0.6, -1]] as const) cyl(g, 0.42, 0.42, 0.28, "#1a1a1a", wx, 0.42, s * 0.92, { rx: Math.PI / 2 });
  return g;
};
const carBlack = (p: THREE.Object3D) => {
  const g = new THREE.Group(); p.add(g); const k = lam({ color: "#1a1c22" });
  box(g, 4.2, 0.62, 1.7, k, 0, 0.62, 0); box(g, 2.2, 0.62, 1.5, k, -0.3, 1.2, 0);
  for (const s of [-1, 1]) box(g, 1.9, 0.42, 0.02, "#3a4658", -0.3, 1.22, s * 0.76, { cast: false });
  put(g, new THREE.SphereGeometry(0.5, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), k, 1.6, 0.85, 0, { rz: -Math.PI / 2 }).scale.set(0.6, 1.2, 1.4);
  for (const wx of [-1.4, 1.4]) for (const s of [-1, 1]) cyl(g, 0.36, 0.36, 0.22, "#0e0e10", wx, 0.36, s * 0.82, { rx: Math.PI / 2 });
  for (const s of [-1, 1]) ball(g, 0.1, basic({ color: new THREE.Color(2.6, 2.4, 1.6) }), 2.1, 0.75, s * 0.55, { cast: false });
  return g;
};
const bench = (p: THREE.Object3D, x: number, z: number, w: number, c = "#6a4a2e") => { box(p, w, 0.06, 0.4, c, x, 0.45, z); for (const s of [-1, 1]) box(p, 0.06, 0.45, 0.36, c, x + s * (w / 2 - 0.1), 0.225, z); box(p, w, 0.4, 0.05, c, x, 0.75, z - 0.2); };

// ---------------- inserts (drawn on the shared WW1 insert card; keys start with "w2_") ----------------
const pap = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, c = "#efe4c4") => { g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(x + 12, y + 14, w, h); g.fillStyle = c; g.fillRect(x, y, w, h); g.strokeStyle = "#241726"; g.lineWidth = 8; g.strokeRect(x, y, w, h); };
const T = (g: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, c = "#241726", font = "Georgia, serif", w = 800) => { g.fillStyle = c; g.font = `${w} ${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
const handW = (g: CanvasRenderingContext2D, x: number, y: number, ang: number, cuff: string, s = 1, stripes = false) => {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); g.lineWidth = 9; g.strokeStyle = "#241726";
  g.fillStyle = cuff; g.beginPath(); g.roundRect(-72, 120, 144, 300, 20); g.fill(); g.stroke();
  if (stripes) { g.save(); g.beginPath(); g.roundRect(-72, 120, 144, 300, 20); g.clip(); g.fillStyle = "#3e4c6e"; for (let i = -72; i < 80; i += 36) g.fillRect(i, 120, 18, 300); g.restore(); g.beginPath(); g.roundRect(-72, 120, 144, 300, 20); g.stroke(); }
  g.fillStyle = "#efc8a4"; g.beginPath(); g.ellipse(0, 70, 80, 92, 0, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(-64 + i * 34, -62 + Math.abs(i - 1.5) * 10, 28, 92, 14); g.fill(); g.stroke(); }
  g.beginPath(); g.roundRect(62, 20, 72, 30, 15); g.fill(); g.stroke(); g.restore();
};
const fabric = (g: CanvasRenderingContext2D) => { g.fillStyle = "#d4cfbd"; g.fillRect(0, 0, 1024, 1024); g.fillStyle = "#3e4c6e"; for (let x = 0; x < 1024; x += 128) g.fillRect(x + 64, 0, 64, 1024);
  g.strokeStyle = "rgba(40,30,30,0.12)"; g.lineWidth = 2; for (let y = 0; y < 1024; y += 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y + 3); g.stroke(); } };
export const drawInsertW2 = (g: CanvasRenderingContext2D, k: string, t: number, f: number) => {
  g.clearRect(0, 0, 1024, 1024); g.lineJoin = "round";
  if (k === "w2_patch") { // full-frame striped cloth with the white number tab: red triangle + 4859 (the loop image)
    fabric(g); g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(318, 376, 420, 300);
    g.fillStyle = "#f4f1e6"; g.fillRect(300, 360, 420, 300); g.strokeStyle = "#241726"; g.lineWidth = 10; g.strokeRect(300, 360, 420, 300);
    g.strokeStyle = "rgba(36,23,38,0.5)"; g.lineWidth = 4; g.setLineDash([14, 10]); g.strokeRect(318, 378, 384, 264); g.setLineDash([]);
    g.fillStyle = "#c8202a"; g.beginPath(); g.moveTo(420, 400); g.lineTo(600, 400); g.lineTo(510, 500); g.closePath(); g.fill(); g.stroke();
    T(g, "4859", 510, 576, 118, "#1e1a22", "Montserrat, Arial, sans-serif", 900);
  } else if (k === "w2_campmap") { // a pencil sketch of the new camp: fence rectangle, blocks, towers, OŚWIĘCIM, a red ring
    g.fillStyle = "#e9ddbc"; g.fillRect(0, 0, 1024, 1024); g.strokeStyle = "rgba(120,90,60,0.25)"; g.lineWidth = 3; for (let y = 40; y < 1024; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
    g.strokeStyle = "#3a3040"; g.lineWidth = 7; g.setLineDash([22, 10]); g.strokeRect(250, 260, 520, 520); g.setLineDash([]);
    g.fillStyle = "#8a5a46"; for (let c = 0; c < 2; c++) for (let r2 = 0; r2 < 3; r2++) { g.fillRect(300 + c * 290 + 0, 310 + r2 * 150, 130, 90); g.strokeRect(300 + c * 290, 310 + r2 * 150, 130, 90); }
    for (const [x, y] of [[250, 260], [770, 260], [250, 780], [770, 780]] as const) { g.fillStyle = "#3a3040"; g.fillRect(x - 18, y - 18, 36, 36); }
    T(g, "OŚWIĘCIM", 512, 170, 78, "#241726", "Georgia, serif", 900); T(g, "1940", 512, 880, 60, "#5a4a3a");
    const k2 = Math.min(1, t * 2); g.strokeStyle = "#c0282c"; g.lineWidth = 14; g.beginPath(); g.ellipse(512, 520, 330, 330, 0, -1.5, -1.5 + k2 * 6.3); g.stroke();
    T(g, "?", 512, 540, 160 * k2 + 1, "#c0282c", "Montserrat, Arial", 900);
  } else if (k === "w2_idcard" || k === "w2_idname") { // papers in another man's name, a hand takes them (t 0..1)
    g.fillStyle = "#6b4a2e"; g.fillRect(0, 0, 1024, 1024); for (let y = 0; y < 1024; y += 60) { g.fillStyle = "rgba(40,24,12,0.35)"; g.fillRect(0, y, 1024, 4); }
    const dy = k === "w2_idcard" ? -60 * ss(t) : 0;
    g.save(); g.translate(0, dy); pap(g, 190, 220, 640, 560, "#e6dcc0");
    T(g, "DOWÓD OSOBISTY", 510, 300, 50, "#3a2e2a"); g.fillStyle = "#8a7a62"; g.fillRect(230, 340, 560, 5);
    g.fillStyle = "#cfc4a4"; g.fillRect(240, 380, 170, 220); g.strokeStyle = "#241726"; g.lineWidth = 6; g.strokeRect(240, 380, 170, 220);
    g.fillStyle = "#8a7a6a"; g.beginPath(); g.ellipse(325, 460, 48, 58, 0, 0, 7); g.fill(); g.fillRect(270, 520, 110, 70);
    T(g, "NAZWISKO", 610, 400, 28, "#5a4a3a"); T(g, "SERAFIŃSKI", 610, 455, 62, "#1e2a5a", "'Permanent Marker', Georgia, serif", 900);
    T(g, "IMIĘ", 610, 530, 28, "#5a4a3a"); T(g, "TOMASZ", 610, 585, 62, "#1e2a5a", "'Permanent Marker', Georgia, serif", 900);
    for (let i = 0; i < 3; i++) { g.fillStyle = "rgba(90,74,58,0.5)"; g.fillRect(250, 650 + i * 36, 520 - i * 80, 6); }
    g.restore();
    if (k === "w2_idcard") handW(g, 860 - 80 * ss(t), 700 + dy, -0.9, "#5a4636", 1.0);
  } else if (k === "w2_bowl") { // a dented bowl of thin soup in two hands, seen from above
    g.fillStyle = "#5a5048"; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(30,26,22,0.2)"; g.fillRect((i * 97) % 1024, (i * 211) % 1024, 120, 6); }
    handW(g, 210, 560, -1.9, "#d4cfbd", 0.9, true); handW(g, 814, 560, 1.9, "#d4cfbd", 0.9, true);
    g.fillStyle = "#9aa0a8"; g.strokeStyle = "#241726"; g.lineWidth = 10; g.beginPath(); g.ellipse(512, 520, 270, 250, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = "#b8a878"; g.beginPath(); g.ellipse(512, 530, 205, 188, 0, 0, 7); g.fill();
    g.fillStyle = "rgba(255,255,240,0.25)"; g.beginPath(); g.ellipse(450, 470, 80, 30, -0.4, 0, 7); g.fill();
    for (const [x, y] of [[560, 560], [470, 600], [600, 480]] as const) { g.fillStyle = "#8a7a4a"; g.beginPath(); g.ellipse(x, y, 16, 10, 0.5, 0, 7); g.fill(); }
    g.strokeStyle = "rgba(36,23,38,0.6)"; g.lineWidth = 6; g.beginPath(); g.arc(300, 420, 40, 3.6, 5.2); g.stroke();
  } else if (k === "w2_note") { // a tiny folded report slipped into a coat seam (t 0..1 = slide in)
    g.fillStyle = "#4a4438"; g.fillRect(0, 0, 1024, 1024); for (let y = 0; y < 1024; y += 8) { g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, y, 1024, 3); }
    g.strokeStyle = "#2a261e"; g.lineWidth = 14; g.setLineDash([26, 14]); g.beginPath(); g.moveTo(140, 640); g.lineTo(900, 600); g.stroke(); g.setLineDash([]);
    g.fillStyle = "#2a261e"; g.beginPath(); g.moveTo(300, 610); g.quadraticCurveTo(520, 660, 740, 600); g.lineTo(740, 630); g.quadraticCurveTo(520, 690, 300, 640); g.fill();
    const s = ss(t), y = 330 + 250 * s; g.save(); g.beginPath(); g.rect(0, 0, 1024, 625); g.clip();
    pap(g, 380, y - 120, 260, 200, "#f2ead2"); for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(40,40,60,0.6)"; g.fillRect(400, y - 96 + i * 28, 210 - (i % 2) * 50, 6); }
    g.restore(); handW(g, 560, y - 210, 3.0, "#4a4438", 0.9);
  } else if (k === "w2_europe") { // a sketch map: a dotted route from Oświęcim to London (reports to the Polish government-in-exile)
    g.fillStyle = "#e6dcbc"; g.fillRect(0, 0, 1024, 1024); g.fillStyle = "#bcd0dc"; g.fillRect(0, 0, 1024, 1024);
    g.fillStyle = "#e6dcbc"; g.beginPath(); g.moveTo(1024, 1024); g.lineTo(140, 1024); g.lineTo(180, 760); g.lineTo(300, 640); g.lineTo(260, 520); g.lineTo(420, 430); g.lineTo(520, 260); g.lineTo(760, 230); g.lineTo(1024, 160); g.closePath(); g.fill(); g.strokeStyle = "#5a4a3a"; g.lineWidth = 6; g.stroke();
    g.beginPath(); g.moveTo(150, 420); g.lineTo(230, 300); g.lineTo(200, 200); g.lineTo(120, 260); g.lineTo(90, 380); g.closePath(); g.fill(); g.stroke();
    const A = [790, 720], B = [170, 330], n = Math.floor(30 * Math.min(1, t * 1.3));
    g.strokeStyle = "#c0282c"; g.lineWidth = 12; g.lineCap = "round"; for (let i = 0; i < n; i++) { const u0 = i / 30, u1 = (i + 0.55) / 30, cu = (u: number) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u - 260 * Math.sin(Math.PI * u)];
      const [x0, y0] = cu(u0), [x1, y1] = cu(u1); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
    g.fillStyle = "#241726"; for (const [x, y, s] of [[790, 720, "OŚWIĘCIM"], [170, 330, "LONDON"]] as const) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); T(g, s, x + (x > 500 ? -10 : 90), y + 50, 46, "#241726", "Montserrat, Arial", 900); }
  } else if (k === "w2_radio") { // home-made radio: valves, coils, wires on a board, hands with a screwdriver
    g.fillStyle = "#6a4a2e"; g.fillRect(0, 0, 1024, 1024); g.fillStyle = "#8a6a44"; g.fillRect(160, 250, 700, 520); g.strokeStyle = "#241726"; g.lineWidth = 10; g.strokeRect(160, 250, 700, 520);
    for (let i = 0; i < 3; i++) { const x = 290 + i * 160; g.fillStyle = "rgba(220,235,255,0.7)"; g.beginPath(); g.ellipse(x, 380, 46, 80, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#2a2a2a"; g.fillRect(x - 44, 450, 88, 40); g.strokeRect(x - 44, 450, 88, 40);
      g.fillStyle = `rgba(255,170,80,${0.5 + 0.4 * Math.sin(f / 3 + i)})`; g.beginPath(); g.arc(x, 400, 16, 0, 7); g.fill(); }
    g.strokeStyle = "#b8642c"; g.lineWidth = 9; for (let k2 = 0; k2 < 9; k2++) { g.beginPath(); g.ellipse(720, 400 + k2 * 14, 60, 12, 0, 0, Math.PI); g.stroke(); }
    g.strokeStyle = "#c0282c"; g.lineWidth = 7; g.beginPath(); g.moveTo(290, 490); g.bezierCurveTo(300, 620, 600, 560, 700, 680); g.stroke(); g.strokeStyle = "#2a5a8a"; g.beginPath(); g.moveTo(450, 490); g.bezierCurveTo(470, 640, 300, 640, 260, 720); g.stroke();
    g.fillStyle = "#c9c9c9"; g.beginPath(); g.arc(560, 660, 44, 0, 7); g.fill(); g.stroke();
    handW(g, 820 - 40 * Math.sin(f / 4), 860, -0.6, "#d4cfbd", 0.8, true);
  } else if (k === "w2_wirecut") { // pliers bite through the telephone wire (snap at t ~ 0.55)
    g.fillStyle = "#0e1428"; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 80; i++) { g.fillStyle = "rgba(255,246,210,0.6)"; g.fillRect((i * 173) % 1024, (i * 97) % 400, 3, 3); }
    g.fillStyle = "#3a2a20"; g.fillRect(470, 0, 84, 1024); g.strokeStyle = "#241726"; g.lineWidth = 8; g.strokeRect(470, -10, 84, 1040);
    g.fillStyle = "#e9e4d6"; for (const y of [300, 330]) { g.beginPath(); g.ellipse(512, y, 26, 16, 0, 0, 7); g.fill(); g.stroke(); }
    const cut = t > 0.55, sag = cut ? 120 * ss((t - 0.55) / 0.45) : 0; g.strokeStyle = "#1a1a1a"; g.lineWidth = 9;
    g.beginPath(); g.moveTo(0, 300); g.quadraticCurveTo(250, 330, cut ? 360 : 512, cut ? 330 + sag : 300); g.stroke();
    g.beginPath(); g.moveTo(cut ? 640 : 512, cut ? 330 + sag : 300); g.quadraticCurveTo(800, 330, 1024, 300); g.stroke();
    const close = Math.min(1, t / 0.55);
    g.save(); g.translate(430, 300); g.rotate(-0.35 + 0.18 * close); g.fillStyle = "#6a6a72"; g.fillRect(-20, -10, 120, 26); g.strokeRect(-20, -10, 120, 26); g.fillStyle = "#c0282c"; g.fillRect(100, -12, 260, 30); g.strokeRect(100, -12, 260, 30); g.restore();
    g.save(); g.translate(430, 300); g.rotate(0.35 - 0.18 * close); g.fillStyle = "#6a6a72"; g.fillRect(-20, -16, 120, 26); g.strokeRect(-20, -16, 120, 26); g.fillStyle = "#c0282c"; g.fillRect(100, -18, 260, 30); g.strokeRect(100, -18, 260, 30); g.restore();
    handW(g, 760, 420, -2.2, "#d4cfbd", 0.9, true);
    if (cut && t < 0.75) { g.strokeStyle = "rgba(255,240,180,0.9)"; g.lineWidth = 6; for (let i = 0; i < 6; i++) { const a = i * 1.05; g.beginPath(); g.moveTo(512 + 30 * Math.cos(a), 310 + 30 * Math.sin(a)); g.lineTo(512 + 70 * Math.cos(a), 310 + 70 * Math.sin(a)); g.stroke(); } }
  } else if (k === "w2_paper") { // a post-war newspaper: the column about him is blacked out, the name inked over (t 0..1)
    g.fillStyle = "#5a4030"; g.fillRect(0, 0, 1024, 1024);
    pap(g, 140, 90, 744, 860, "#ece4d0"); T(g, "GAZETA", 512, 170, 78, "#1e1a18", "Georgia, serif", 900); g.fillStyle = "#1e1a18"; g.fillRect(170, 220, 684, 6);
    T(g, "1948", 512, 250, 28, "#5a4a3a");
    for (let c = 0; c < 2; c++) for (let l = 0; l < 20; l++) { g.fillStyle = "rgba(40,36,32,0.5)"; g.fillRect(180 + c * 340, 300 + l * 30, 300 - (l % 4 === 3 ? 90 : 0), 8); }
    T(g, "PILECKI", 512, 520, 92, "#1e1a18", "Georgia, serif", 900);
    const k2 = ss(Math.min(1, t * 1.4)); g.fillStyle = "#0c0a0a";
    g.fillRect(260, 470, 520 * k2, 100); for (let l = 0; l < 6; l++) g.fillRect(180, 610 + l * 40, 640 * Math.min(1, Math.max(0, k2 * 1.4 - l * 0.12)), 24);
    if (k2 > 0.02 && k2 < 1) { g.fillStyle = "#2a2a30"; g.save(); g.translate(260 + 520 * k2, 520); g.rotate(-0.5); g.fillRect(-14, -240, 28, 230); g.fillStyle = "#0c0a0a"; g.fillRect(-20, -14, 40, 30); g.restore(); }
  } else if (k === "w2_cuffs") { // handcuffs click shut on wrists (suit cuffs)
    g.fillStyle = "#2a2a30"; g.fillRect(0, 0, 1024, 1024);
    handW(g, 380, 420, 0.25, "#5d6068", 1.0); handW(g, 640, 420, -0.25, "#5d6068", 1.0);
    const c = ss(Math.min(1, t * 2)); g.strokeStyle = "#b8bcc4"; g.lineWidth = 22;
    for (const x of [400, 620]) { g.beginPath(); g.ellipse(x, 600, 80, 40, 0, Math.PI * (1 - c), Math.PI * 2); g.stroke(); }
    g.lineWidth = 12; g.beginPath(); g.moveTo(480, 600); g.lineTo(540, 600); g.stroke();
  }
};

export type WW2H = {
  camp: { day: THREE.Object3D[]; night: THREE.Object3D[]; beams: THREE.Mesh[]; lamps: THREE.Mesh[]; glows: THREE.Mesh[]; flashes: THREE.Mesh[]; winD: THREE.Material[]; winN: THREE.Material[]; blocks: THREE.Mesh[] };
  war: { trucks: THREE.Group; ruins: THREE.Group; fac: THREE.Group; car: THREE.Group; skyD: THREE.Mesh; skyN: THREE.Mesh; glows: THREE.Mesh[] };
  radio: THREE.Group; bakeDoor: THREE.Group; fire: THREE.Mesh[]; forest: { skyN: THREE.Mesh; skyD: THREE.Mesh; mist: THREE.Mesh[]; flashes: THREE.Mesh[]; farGlow: THREE.Mesh[] };
  safeDoor: THREE.Group; cellDoor: THREE.Group; glows: THREE.Mesh[];
};

export const buildWW2 = (sets: THREE.Group[], kit: Kit, SX: number[]): WW2H => {
  void kit;
  INSERT_EXT.fn = drawInsertW2;
  const glows: THREE.Mesh[] = [];
  const glowAt = (p: THREE.Object3D, x: number, y: number, z: number, s: number, a: number, c: string) => { const m = put(p, new THREE.PlaneGeometry(s, s), glowCard(a, c), x, y, z, { cast: false }); m.layers.set(NOINK); glows.push(m); return m; };
  // ======== 23 camp ========
  let p = sets[23], X = SX[23];
  const skyD = put(p, new THREE.PlaneGeometry(260, 90), basic({ map: skyW2("grey") }), X, 18, -70, { cast: false }), skyN = put(p, new THREE.PlaneGeometry(260, 90), basic({ map: skyW2("night") }), X, 18, -70, { cast: false });
  put(p, new THREE.PlaneGeometry(200, 160), lam({ map: rep(grassHD(), 50, 40), color: "#9aa088" }), X, -0.02, -20, { rx: -Math.PI / 2, cast: false });
  put(p, new THREE.PlaneGeometry(60, 52), lam({ map: rep(gravelW(), 12, 10) }), X, 0.0, -16, { rx: -Math.PI / 2, cast: false }); // inside the wire
  put(p, new THREE.PlaneGeometry(8, 40), lam({ map: rep(dirtW(), 2, 10) }), X, 0.005, 26, { rx: -Math.PI / 2, cast: false }); // road to the gate
  put(p, new THREE.PlaneGeometry(90, 6), lam({ map: rep(dirtW(), 18, 1) }), X + 20, 0.004, 13, { rx: -Math.PI / 2, cast: false }); // road along the front, to the bakery
  const facD = lam({ map: rep(blockFacade(false), 1, 1) }), facN = lam({ map: rep(blockFacade(true), 1, 1) });
  const roofM = lam({ map: rep(brick(), 4, 2), color: "#7a3a30" });
  const blocks: THREE.Mesh[] = [];
  for (const bx of [-24, -12, 12, 24]) for (const bz of [-2, -18, -34]) {
    const m = box(p, 8, 6.2, 13, [facD, facD, col("#7a3a30"), col("#7a3a30"), facD, facD], X + bx, 3.1, bz); blocks.push(m);
    prismRoof(p, X + bx, 6.2, bz, 8.6, 13.4, 2.4, roofM, true);
    box(p, 1.4, 2.2, 0.15, "#4a3a30", X + bx + (bx < 0 ? 4.05 : -4.05), 1.1, bz, { ry: Math.PI / 2, cast: false }); // door on the street side
  }
  // roll-call square: lamps along the street, a kitchen hut at the back
  const lamps: THREE.Mesh[] = [], lglows: THREE.Mesh[] = [];
  for (const z of [6, -8, -24, -38]) for (const s of [-1, 1]) lampPost(p, X + s * 6.5, z, lamps, lglows, 4.2);
  box(p, 14, 4, 6, lam({ map: rep(blockFacade(false), 1, 0.6) }), X, 2, -46); prismRoof(p, X, 4, -46, 14.4, 6.4, 1.8, roofM, false);
  // work area: stone pile + wheelbarrows (x -9, z -30 is between the columns: use the back strip x -6..6, z -40..-44)
  for (let i = 0; i < 26; i++) { const b = ball(p, 0.2 + 0.18 * Math.abs(Math.sin(i * 2.3)), col(i % 3 ? "#9a9488" : "#86807a"), X - 3 + (i % 7) * 0.42 + 0.2 * Math.sin(i), 0.15 + Math.floor(i / 7) * 0.2, -40.5 + 0.3 * Math.cos(i * 1.7)); b.scale.y = 0.7; }
  wheelbarrow(p, X + 1.2, -39.5, 0.4); wheelbarrow(p, X + 3.5, -38.2, -0.6);
  // double fence (inner at +-30 / z +9..-50, outer 2 m outside), posts bent inward
  const wires: THREE.Vector3[][] = [];
  for (const o of [0, 2]) {
    const x0 = -30 - o, x1 = 30 + o, z0 = 9 + o, z1 = -50 - o;
    fenceLine(p, X + x0, z0, X - 3.5 - o * 0, z0, 0, -1, wires); fenceLine(p, X + 3.5, z0, X + x1, z0, 0, -1, wires); // front, gap for the gate
    fenceLine(p, X + x1, z0, X + x1, z1, -1, 0, wires); fenceLine(p, X + x1, z1, X + x0, z1, 0, 1, wires); fenceLine(p, X + x0, z1, X + x0, z0, 1, 0, wires);
  }
  wireMesh(p, wires);
  // the gate: two brick pillars, iron leaves, a plain iron arch with scrollwork (no lettering)
  for (const s of [-1, 1]) { box(p, 0.8, 3.0, 0.8, lam({ map: rep(brick(), 1, 2), color: "#a8604a" }), X + s * 3.9, 1.5, 10.0); box(p, 1.0, 0.2, 1.0, "#6a5a50", X + s * 3.9, 3.1, 10.0); }
  for (const s of [-1, 1]) { const leaf = new THREE.Group(); leaf.position.set(X + s * 3.5, 0, 10.0); leaf.rotation.y = s * 1.1; p.add(leaf);
    for (let i = 0; i <= 8; i++) box(leaf, 0.05, 2.4, 0.05, "#1e1e22", -s * (0.1 + i * 0.4), 1.25, 0, { cast: true }); box(leaf, 3.4, 0.08, 0.06, "#1e1e22", -s * 1.7, 2.4, 0); box(leaf, 3.4, 0.08, 0.06, "#1e1e22", -s * 1.7, 0.25, 0); }
  { const arch = put(p, new THREE.TorusGeometry(3.6, 0.07, 6, 40, Math.PI), col("#1e1e22"), X, 3.0, 10.0); arch.scale.set(1, 0.42, 1); const a2 = put(p, new THREE.TorusGeometry(3.3, 0.05, 6, 40, Math.PI), col("#1e1e22"), X, 3.0, 10.0); a2.scale.set(1, 0.34, 1);
    for (let i = 0; i < 9; i++) { const ang = Math.PI * (0.1 + 0.8 * i / 8); box(p, 0.04, 0.32, 0.04, "#1e1e22", X + 3.45 * Math.cos(ang), 3.0 + 1.3 * Math.sin(ang), 10.0, { rz: Math.PI / 2 - ang }); } }
  const beams: THREE.Mesh[] = [];
  for (const [x, z] of [[-32, 11], [32, 11], [-32, -52], [32, -52], [-32, -20], [32, -20], [-8, 12], [8, 12]] as const) tower(p, X + x, z, beams, lamps);
  const bakeGlow: THREE.Mesh[] = [], bakeWin: THREE.Mesh[] = [];
  // the bakery OUTSIDE the fence (x +44, z -4): brick house, chimney, iron door facing the road (+z), lit window at night
  { const bx = X + 44, bz = -4; box(p, 9, 4.2, 7, lam({ map: rep(brick(), 3, 1.4), color: "#b06a52" }), bx, 2.1, bz); prismRoof(p, bx, 4.2, bz, 9.4, 7.4, 2.0, roofM, false);
    box(p, 1.0, 3.8, 1.0, lam({ map: rep(brick(), 1, 2), color: "#9a5a46" }), bx + 2.6, 5.0, bz - 1.5);
    box(p, 1.2, 2.2, 0.12, "#3a3a40", bx - 1.5, 1.1, bz + 3.52); for (let i = 0; i < 4; i++) box(p, 1.1, 0.04, 0.02, "#2a2a2e", bx - 1.5, 0.4 + i * 0.5, bz + 3.6, { cast: false });
    const w = put(p, new THREE.PlaneGeometry(1.4, 1.0), basic({ color: new THREE.Color(0.1, 0.1, 0.14) }), bx + 1.8, 2.0, bz + 3.52, { cast: false }); w.name = "bakeWin";
    bakeGlow.push(glowAt(p, bx + 1.8, 2.0, bz + 3.7, 3.2, 0.5, "255,170,90")); (w.material as THREE.MeshBasicMaterial).color.setRGB(0.1, 0.1, 0.14); bakeWin.push(w); }
  // telephone poles along the front road + wire
  const tw: THREE.Vector3[][] = []; let prev: THREE.Vector3 | null = null;
  for (let x = 6; x <= 62; x += 8) { cyl(p, 0.09, 0.12, 6.5, "#4a3a2a", X + x, 3.25, 15.5, {}, 6); box(p, 1.2, 0.08, 0.08, "#4a3a2a", X + x, 6.2, 15.5); const pt = new THREE.Vector3(X + x, 6.25, 15.5); if (prev) tw.push([prev, pt]); prev = pt; }
  tw.push([new THREE.Vector3(X + 38, 6.25, 15.5), new THREE.Vector3(X + 41, 3.6, -0.5)]); wireMesh(p, tw, "#1a1a1a");
  for (let x = -60; x <= 60; x += 4) { tree(p, X + x, 22 + 2 * Math.sin(x), 6 + Math.sin(x * 1.3), "poplar"); }
  for (let i = 0; i < 40; i++) { const x = -70 + (i % 20) * 7 + 2 * Math.sin(i), z = -62 - Math.floor(i / 20) * 7; tree(p, X + x, z, 9 + 2 * Math.sin(i * 1.7), i % 3 ? "birch" : "pine"); }
  const litWin = put(p, new THREE.PlaneGeometry(1.4, 1.0), basic({ color: new THREE.Color(2.2, 1.5, 0.7) }), X + 45.8, 2.0, -0.47, { cast: false });
  const nightOn = [skyN, ...lglows, ...bakeGlow, litWin], dayOn: THREE.Object3D[] = [skyD];
  const flashes: THREE.Mesh[] = []; for (let i = 0; i < 3; i++) { const fm = put(p, new THREE.PlaneGeometry(3, 3), glowCard(1, "255,230,160"), X, 6, 0, { cast: false }); fm.layers.set(NOINK); fm.visible = false; flashes.push(fm); }
  // ======== 24 barracks ========
  p = sets[24]; X = SX[24];
  shell(p, X, 6.4, -10, 0.6, 3.0, texLam(plaster("bw", "#bfb4a0", 0.2), 4, 1), texLam(planksHD(), 3, 6, "#7a5a3e"), "#5a4632", false);
  const str = lam({ map: rep(strawTex(), 2, 1) });
  for (const s of [-1, 1]) for (let z = -1.2; z > -9.6; z -= 2.1) {
    for (const y of [0.3, 1.15, 2.0]) { box(p, 1.3, 0.08, 1.85, "#6a4a2e", X + s * 2.45, y, z); box(p, 1.2, 0.12, 1.75, str, X + s * 2.45, y + 0.1, z); }
    for (const dz of [-0.92, 0.92]) for (const dx of [-0.62, 0.62]) box(p, 0.08, 2.4, 0.08, "#5a3e26", X + s * 2.45 + dx, 1.2, z + dz);
  }
  for (const s of [-1, 1]) for (let z = -2.1; z > -9.6; z -= 4.2) { put(p, new THREE.PlaneGeometry(0.9, 0.7), basic({ color: new THREE.Color(0.1, 0.12, 0.22) }), X + s * 3.18, 2.55, z, { ry: -s * Math.PI / 2, cast: false }); }
  { const lx = X, lz = -4.15; cyl(p, 0.01, 0.01, 0.6, "#2a2a2a", lx, 2.75, lz); const b = ball(p, 0.07, basic({ color: new THREE.Color(2.6, 2.0, 1.1) }), lx, 2.42, lz, { cast: false }); void b; glowAt(p, lx, 2.42, lz + 0.05, 3.2, 0.45, "255,190,110"); }
  box(p, 0.8, 0.5, 0.5, "#5a4a3a", X + 0.6, 0.25, -8.6); cyl(p, 0.25, 0.25, 0.6, "#5a5a5a", X - 0.8, 0.3, -9.2);
  const radio = new THREE.Group(); p.add(radio); radio.visible = false;
  { box(radio, 1.1, 0.06, 0.6, "#6a4a2e", X, 0.78, -1.6); for (const dx of [-0.48, 0.48]) for (const dz of [-0.24, 0.24]) box(radio, 0.05, 0.78, 0.05, "#5a3e26", X + dx, 0.39, -1.6 + dz);
    box(radio, 0.42, 0.26, 0.26, "#4a3a2a", X - 0.1, 0.94, -1.65); for (let i = 0; i < 3; i++) { cyl(radio, 0.03, 0.03, 0.1, "#e0e8f0", X - 0.22 + i * 0.12, 1.12, -1.65, {}, 8); }
    for (let i = 0; i < 6; i++) box(radio, 0.06, 0.02, 0.04, ["#c0282c", "#2a5a8a", "#b8642c"][i % 3], X + 0.25 + (i % 3) * 0.06, 0.82, -1.5 - Math.floor(i / 3) * 0.1, { cast: false });
    const rg = put(radio, new THREE.PlaneGeometry(0.9, 0.9), glowCard(0.35, "255,170,90"), X - 0.1, 1.05, -1.5, { cast: false }); rg.layers.set(NOINK); }
  // ======== 25 warsaw ========
  p = sets[25]; X = SX[25];
  const wSkyD = put(p, new THREE.PlaneGeometry(200, 80), basic({ map: skyW2("grey") }), X, 20, -50, { cast: false }), wSkyN = put(p, new THREE.PlaneGeometry(200, 80), basic({ map: skyW2("night") }), X, 20, -50, { cast: false });
  put(p, new THREE.PlaneGeometry(120, 4.4), lam({ map: rep(cobbleHD(), 30, 1.1), color: "#a8a49c" }), X, 0, -2, { rx: -Math.PI / 2, cast: false });
  put(p, new THREE.PlaneGeometry(120, 2), lam({ map: rep(gravelW(), 30, 0.5), color: "#b8b4aa" }), X, 0.06, -5, { rx: -Math.PI / 2, cast: false });
  put(p, new THREE.PlaneGeometry(120, 30), lam({ map: rep(grassHD(), 30, 8), color: "#8a9078" }), X, -0.01, 15, { rx: -Math.PI / 2, cast: false });
  put(p, new THREE.PlaneGeometry(120, 3), lam({ map: rep(gravelW(), 30, 0.7), color: "#b8b4aa" }), X, 0.04, 1.4, { rx: -Math.PI / 2, cast: false });
  const fac = new THREE.Group(), ruins = new THREE.Group(); p.add(fac, ruins); ruins.visible = false;
  const walls = ["#c9b89a", "#b8a48a", "#d2c4a6", "#a89a86", "#c4ae92", "#bca58a"];
  const tenD: THREE.Material[] = [], tenN: THREE.Material[] = [];
  for (let i = 0; i < 9; i++) { const x = -36 + i * 9, h = 14 + 2 * Math.sin(i * 1.7);
    const md = lam({ map: tenement("d" + i, walls[i % 6], false) }), mn = lam({ map: tenement("n" + i, walls[i % 6], true) }); tenD.push(md); tenN.push(mn);
    const m = box(fac, 9, h, 8, [col("#8a7a66"), col("#8a7a66"), col("#6a5a4a"), col("#6a5a4a"), md, col("#8a7a66")], X + x, h / 2, -10); m.userData.i = i;
    box(fac, 9.2, 0.5, 0.4, "#8a7a66", X + x, h + 0.25, -5.9);
    const mr = lam({ map: tenement("r" + i, walls[i % 6], false, true), transparent: true, alphaTest: 0.5 }); const hr = h * (0.45 + 0.35 * Math.abs(Math.sin(i * 2.1)));
    put(ruins, new THREE.PlaneGeometry(9, h), mr, X + x, h / 2, -6.02, { cast: true });
    for (let k = 0; k < 7; k++) { const b = ball(ruins, 0.6 + 0.6 * Math.abs(Math.sin(i + k)), col(k % 2 ? "#8a7a66" : "#6a5e52"), X + x - 4 + k * 1.3, 0.2, -5.4 + 0.4 * Math.sin(k)); b.scale.y = 0.45; }
    void hr; }
  for (let x = -40; x <= 40; x += 2.4) { box(p, 2.2, 0.7, 0.4, "#8a8278", X + x, 0.35, 4.2); }
  for (let x = -38; x <= 38; x += 6) tree(p, X + x, 7, 6.5, "poplar");
  const wl: THREE.Mesh[] = [], wg: THREE.Mesh[] = []; for (let x = -32; x <= 32; x += 10) lampPost(p, X + x, -4.3, wl, wg, 4);
  const trucks = new THREE.Group(); p.add(trucks); truck(trucks, X - 7, -2.2, 0); truck(trucks, X + 7.5, -1.6, Math.PI);
  const car = carBlack(p); car.visible = false;
  // ======== 26 cellar ========
  p = sets[26]; X = SX[26];
  shell(p, X, 5.2, -3.2, 1.2, 2.8, texLam(brick(), 4, 2, "#a08070"), texLam(planksHD(), 2, 2, "#6a4e36"), "#4a3426", false);
  box(p, 1.8, 0.06, 1.0, "#6a4a2e", X, 0.78, -1.4); for (const dx of [-0.8, 0.8]) for (const dz of [-0.42, 0.42]) box(p, 0.06, 0.78, 0.06, "#5a3e26", X + dx, 0.39, -1.4 + dz);
  for (const [cx2, cz2] of [[-1.15, -1.4], [1.15, -1.4], [0, -2.25]] as const) { box(p, 0.42, 0.04, 0.42, "#5a3e26", X + cx2, 0.45, cz2); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(p, 0.03, 0.45, 0.03, "#5a3e26", X + cx2 + sx * 0.18, 0.225, cz2 + sz * 0.18); }
  put(p, new THREE.PlaneGeometry(1.5, 1.1), lam({ map: mapPL() }), X - 0.9, 1.75, -3.13, { cast: false });
  for (let i = 0; i < 5; i++) box(p, 0.5, 0.4, 0.4, "#6b5034", X + 1.9, 0.2 + (i % 3) * 0.41, -2.7 + Math.floor(i / 3) * 0.45);
  { const lx = X + 1.0, lz = -2.35; cyl(p, 0.008, 0.008, 0.7, "#2a2a2a", lx, 2.45, lz); put(p, new THREE.ConeGeometry(0.26, 0.2, 14, 1, true), col("#3a4a3a"), lx, 2.05, lz); ball(p, 0.06, basic({ color: new THREE.Color(2.8, 2.2, 1.3) }), lx, 1.98, lz, { cast: false }); glowAt(p, lx, 1.9, lz + 0.1, 3.4, 0.4, "255,200,130"); }
  // ======== 27 bakery interior ========
  p = sets[27]; X = SX[27];
  shell(p, X, 7, -3.4, 1.4, 3.2, texLam(brick(), 5, 2.2, "#b8806a"), texLam(planksHD(), 3, 3, "#8a6a4a"), "#5a4030", false);
  { const ox = X - 1.2, oz = -2.9; box(p, 3.2, 2.2, 1.0, lam({ map: rep(brick(), 2, 1.4), color: "#9a5a46" }), ox, 1.1, oz); const dome = ball(p, 1.5, lam({ map: rep(brick(), 2, 1), color: "#9a5a46" }), ox, 2.2, oz - 0.2); dome.scale.set(1.05, 0.45, 0.6);
    for (const dx of [-0.75, 0.75]) { box(p, 1.0, 0.7, 0.06, "#2a2a2e", ox + dx, 1.05, oz + 0.52); const fr = put(p, new THREE.PlaneGeometry(0.8, 0.5), basic({ color: new THREE.Color(3.0, 1.6, 0.6) }), ox + dx, 1.02, oz + 0.56, { cast: false }); fr.name = "fire"; }
    glowAt(p, ox, 1.1, oz + 0.7, 4.2, 0.55, "255,150,70"); }
  for (const z of [-0.8, -2.0]) { for (const y of [0.5, 1.0, 1.5, 2.0]) box(p, 1.0, 0.04, 0.55, "#6a4a2e", X - 3.0, y, z); for (const dz of [-0.26, 0.26]) box(p, 0.04, 2.1, 0.04, "#5a3e26", X - 2.5, 1.05, z + dz);
    for (const y of [0.5, 1.0, 1.5, 2.0]) for (let k = 0; k < 4; k++) { const l = ball(p, 0.11, col("#b8783e"), X - 3.35 + k * 0.22, y + 0.08, z); l.scale.set(1, 0.6, 1.6); } }
  box(p, 2.2, 0.08, 1.0, "#c9b48a", X + 0.6, 0.9, -1.2); for (const dx of [-1.0, 1.0]) for (const dz of [-0.42, 0.42]) box(p, 0.07, 0.9, 0.07, "#6a4a2e", X + 0.6 + dx, 0.45, -1.2 + dz);
  for (let k = 0; k < 4; k++) { const d = ball(p, 0.16, col("#efe4c8"), X + 0.1 + k * 0.35, 0.98, -1.2 + 0.15 * Math.sin(k)); d.scale.set(1.3, 0.5, 1); }
  for (let k = 0; k < 3; k++) cyl(p, 0.24, 0.28, 0.7, "#e6dcc4", X + 2.6, 0.35, -2.8 + k * 0.6);
  const bakeDoor = new THREE.Group(); bakeDoor.position.set(X + 3.48, 0, -0.5); p.add(bakeDoor);
  { const leaf = new THREE.Group(); leaf.name = "leaf"; bakeDoor.add(leaf); box(leaf, 0.08, 2.2, 1.1, "#3a3a42", 0, 1.1, -0.55); for (let i = 0; i < 6; i++) ball(leaf, 0.03, "#6a6a72", -0.05, 0.3 + i * 0.35, -0.06); box(leaf, 0.06, 0.06, 0.2, "#8a8a90", -0.08, 1.1, -0.95); }
  // ======== 28 forest ========
  p = sets[28]; X = SX[28];
  const fN = put(p, new THREE.PlaneGeometry(200, 80), basic({ map: skyW2("night") }), X, 18, -60, { cast: false }), fD = put(p, new THREE.PlaneGeometry(200, 80), basic({ map: skyW2("dawn") }), X, 18, -60, { cast: false });
  put(p, new THREE.PlaneGeometry(160, 120), lam({ map: rep(grassHD(), 40, 30), color: "#6a7a5a" }), X, -0.01, -20, { rx: -Math.PI / 2, cast: false });
  for (let i = 0; i < 70; i++) { const x = -40 + (i % 14) * 6 + 2.5 * Math.sin(i * 3.1), z = -12 - Math.floor(i / 14) * 5 + 1.5 * Math.cos(i); if (Math.abs(x) < 3 && z > -30) continue; tree(p, X + x, z, 8 + 3 * Math.abs(Math.sin(i)), i % 3 ? "birch" : "pine", true); }
  for (let i = 0; i < 16; i++) { const x = (i % 2 ? -1 : 1) * (9 + (i % 5) * 4), z = 4 - Math.floor(i / 2) * 3; tree(p, X + x, z, 9, i % 3 ? "pine" : "birch", true); }
  const farGlow: THREE.Mesh[] = [];
  { const tx = X - 6, tz = -40; for (const s of [-1, 1]) for (const ss2 of [-1, 1]) cyl(p, 0.08, 0.1, 6, "#141418", tx + s * 0.8, 3, tz + ss2 * 0.8, {}, 5); box(p, 2.2, 1.2, 2.2, "#141418", tx, 6.4, tz); put(p, new THREE.ConeGeometry(1.8, 1, 4), col("#141418"), tx, 7.5, tz, { ry: Math.PI / 4 });
    for (let k = 0; k < 6; k++) { const m = glowAt(p, X - 20 + k * 8, 1.5, -44, 10, 0.35, "255,200,140"); farGlow.push(m); } }
  const mist: THREE.Mesh[] = []; for (let i = 0; i < 10; i++) { const m = put(p, new THREE.PlaneGeometry(26, 6), glowCard(0.22, "235,230,240"), X - 30 + i * 7, 1.2, -6 - (i % 4) * 6, { cast: false }); m.rotation.x = -0.2; m.layers.set(NOINK); m.renderOrder = 3; m.visible = false; mist.push(m); }
  const fflash: THREE.Mesh[] = []; for (let i = 0; i < 3; i++) { const fm = put(p, new THREE.PlaneGeometry(2.4, 2.4), glowCard(1, "255,230,160"), X, 6, -40, { cast: false }); fm.layers.set(NOINK); fm.visible = false; fflash.push(fm); }
  // ======== 29 safehouse ========
  p = sets[29]; X = SX[29];
  put(p, new THREE.PlaneGeometry(200, 80), basic({ map: skyW2("dawn") }), X, 18, -60, { cast: false });
  put(p, new THREE.PlaneGeometry(160, 120), lam({ map: rep(grassHD(), 40, 30), color: "#a0a080" }), X, -0.01, -20, { rx: -Math.PI / 2, cast: false });
  put(p, new THREE.PlaneGeometry(1.6, 30), lam({ map: rep(dirtW(), 1, 10) }), X, 0.004, 12, { rx: -Math.PI / 2, cast: false });
  { const hz = -6.5; box(p, 12, 4.6, 7, lam({ map: rep(plaster("sh", "#ece6d8", 0.08), 4, 1.6) }), X, 2.3, hz); prismRoof(p, X, 4.6, hz, 12.6, 7.6, 3.0, lam({ map: rep(brick(), 6, 3), color: "#5a4a48" }), false);
    box(p, 4, 0.25, 2.0, "#d8d2c4", X, 0.125, hz + 4.5); box(p, 4.2, 0.25, 2.4, "#e8e2d4", X, 3.3, hz + 4.6); for (const dx of [-2.0, -1.2, 1.2, 2.0]) cyl(p, 0.14, 0.16, 3.1, "#f2ece0", X + dx, 1.7, hz + 5.5, {}, 10);
    put(p, new THREE.ConeGeometry(2.8, 1.2, 3), col("#5a4a48"), X, 4.0, hz + 4.6, { rx: 0, ry: Math.PI / 2 }).scale.set(1.0, 1, 0.45);
    for (const dx of [-4.2, -2.6, 2.6, 4.2]) for (const y of [1.6]) { put(p, new THREE.PlaneGeometry(0.9, 1.3), basic({ color: new THREE.Color(0.2, 0.24, 0.32) }), X + dx, y, hz + 3.52, { cast: false }); box(p, 1.1, 0.08, 0.1, "#f2ece0", X + dx, y - 0.7, hz + 3.55); }
    // door trim (h05 fix 2026-12-07): jambs + lintel only, so the open doorway shows the dark hall behind (was one solid plaster-coloured
    // slab that hid the opening: "the house has no door")
    for (const dx of [-0.6, 0.6]) box(p, 0.1, 2.3, 0.06, "#f2ece0", X + dx, 1.15, hz + 3.53, { cast: false });
    box(p, 1.3, 0.1, 0.06, "#f2ece0", X, 2.3, hz + 3.53, { cast: false }); }
  const safeDoor = new THREE.Group(); safeDoor.position.set(X - 0.55, 0, -2.92); p.add(safeDoor);
  { const leaf = new THREE.Group(); leaf.name = "leaf"; safeDoor.add(leaf); box(leaf, 1.1, 2.2, 0.08, "#5a3e26", 0.55, 1.1, 0); box(leaf, 0.8, 0.6, 0.02, "#4a3220", 0.55, 1.6, 0.05, { cast: false }); ball(leaf, 0.04, "#c9a24a", 0.95, 1.1, 0.06); }
  put(p, new THREE.PlaneGeometry(1.1, 2.2), basic({ color: new THREE.Color(0.34, 0.2, 0.1) }), X, 1.1, -2.98, { cast: false }); // dim warm hall behind the open door (was near-white, read as wall)
  for (let x = -20; x <= 20; x += 1.6) if (Math.abs(x) > 1.2) { box(p, 0.08, 1.0, 0.08, "#7a6a52", X + x, 0.5, 3); } box(p, 18, 0.06, 0.05, "#7a6a52", X - 11, 0.8, 3); box(p, 18, 0.06, 0.05, "#7a6a52", X + 11, 0.8, 3);
  for (const [x, z] of [[-10, -9], [9, -10], [-14, -4], [13, -3], [-7, -16], [6, -17]] as const) tree(p, X + x, z, 9, "poplar");
  for (let i = 0; i < 30; i++) tree(p, X - 60 + i * 4, -30 - 3 * Math.sin(i), 8, i % 2 ? "birch" : "pine");
  // ======== 30 prison ========
  p = sets[30]; X = SX[30];
  const gw = texLam(plaster("pr", "#8a9484", 0.25), 3, 1);
  shell(p, X, 3.2, -12, 1.0, 3.0, gw, texLam(gravelW(), 2, 6, "#7a7a74"), "#4a524a", false);
  for (let z = -1.5; z > -11.5; z -= 2.6) { box(p, 0.1, 2.0, 1.0, "#3a4038", X - 1.56, 1.0, z, { cast: false }); box(p, 0.06, 0.2, 0.3, "#1a1e1a", X - 1.5, 1.5, z, { cast: false }); }
  for (let z = -2; z > -12; z -= 3.3) { cyl(p, 0.006, 0.006, 0.5, "#2a2a2a", X, 2.75, z); ball(p, 0.06, basic({ color: new THREE.Color(2.2, 2.1, 1.5) }), X, 2.48, z, { cast: false }); glowAt(p, X, 2.45, z + 0.05, 2.6, 0.4, "240,235,180"); }
  const cellDoor = new THREE.Group(); cellDoor.position.set(X + 1.55, 0, -0.2); p.add(cellDoor);
  { const leaf = new THREE.Group(); leaf.name = "leaf"; cellDoor.add(leaf); box(leaf, 0.08, 2.1, 1.0, "#3a4038", 0, 1.05, -0.5); box(leaf, 0.1, 0.22, 0.32, "#1a1e1a", -0.02, 1.5, -0.5); for (let i = 0; i < 4; i++) ball(leaf, 0.025, "#5a605a", -0.05, 0.3 + i * 0.5, -0.08); }
  { const cx = X + 10; shell(p, cx, 3.2, -3.2, 1.0, 3.0, gw, texLam(gravelW(), 2, 2, "#6a6a64"), "#4a524a", false);
    box(p, 0.42, 0.04, 0.42, "#5a4632", cx, 0.45, -1.4); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(p, 0.03, 0.45, 0.03, "#5a4632", cx + sx * 0.18, 0.225, -1.4 + sz * 0.18);
    box(p, 0.8, 0.3, 1.9, "#4a4a44", cx - 1.1, 0.25, -2.1); box(p, 0.7, 0.1, 1.8, "#7a7464", cx - 1.1, 0.45, -2.1);
    put(p, new THREE.PlaneGeometry(0.6, 0.4), basic({ color: new THREE.Color(0.5, 0.55, 0.7) }), cx + 0.6, 2.4, -3.18, { cast: false }); for (let b = 0; b < 4; b++) cyl(p, 0.015, 0.015, 0.4, "#1a1a1a", cx + 0.42 + b * 0.12, 2.4, -3.15, {}, 5);
    cyl(p, 0.006, 0.006, 0.5, "#2a2a2a", cx - 0.7, 2.75, -0.7); ball(p, 0.06, basic({ color: new THREE.Color(2.4, 2.3, 1.6) }), cx - 0.7, 2.48, -0.7, { cast: false }); glowAt(p, cx - 0.7, 2.45, -0.65, 2.2, 0.35, "240,235,180"); }
  // ======== 31 court ========
  p = sets[31]; X = SX[31];
  shell(p, X, 9, -5, 1.5, 4.0, texLam(woodPanel(), 4, 1), texLam(planksHD(), 4, 4, "#8a6a4a"), "#4a321e", false);
  for (const z of [-1.0, -3.4]) { put(p, new THREE.PlaneGeometry(1.2, 2.2), basic({ color: new THREE.Color(1.15, 1.15, 1.1) }), X - 4.44, 2.4, z, { ry: Math.PI / 2, cast: false }); }
  box(p, 7, 0.5, 1.6, "#5a3e26", X, 0.25, -4.1); box(p, 6.4, 1.1, 0.3, "#6a4a2e", X, 1.05, -3.45); box(p, 6.6, 0.08, 0.7, "#4a321e", X, 1.62, -3.65);
  for (const dx of [-1.6, 0, 1.6]) { box(p, 0.6, 1.4, 0.1, "#3a2a1e", X + dx, 1.2, -4.65); }
  box(p, 0.4, 0.05, 0.3, "#efe6cc", X - 0.4, 1.67, -3.6, { cast: false }); box(p, 0.4, 0.05, 0.3, "#efe6cc", X + 1.2, 1.67, -3.55, { cast: false });
  { const dx = X + 1.9, dz = -1.4; box(p, 2.0, 0.08, 0.08, "#4a321e", dx, 1.0, dz + 0.55); box(p, 0.08, 0.08, 1.2, "#4a321e", dx - 1.0, 1.0, dz); box(p, 0.08, 0.08, 1.2, "#4a321e", dx + 1.0, 1.0, dz);
    for (let i = 0; i <= 6; i++) box(p, 0.05, 1.0, 0.05, "#4a321e", dx - 1.0 + i * (2 / 6), 0.5, dz + 0.55); box(p, 2.0, 0.12, 1.2, "#6a4a2e", dx, 0.06, dz); }
  for (let r = 0; r < 3; r++) bench(p, X - 2.3, -0.6 + r * 1.2, 3.2);
  box(p, 1.4, 0.8, 0.6, "#5a3e26", X - 0.2, 0.4, -2.3); // clerk's table
  return {
    camp: { day: dayOn, night: nightOn, beams, lamps, glows: lglows, flashes, winD: [facD], winN: [facN], blocks },
    war: { trucks, ruins, fac, car, skyD: wSkyD, skyN: wSkyN, glows: wg }, radio, bakeDoor, fire: [],
    forest: { skyN: fN, skyD: fD, mist, flashes: fflash, farGlow }, safeDoor, cellDoor, glows,
  };
};

type Dress = Record<string, unknown>;
const swing = (g: THREE.Group, d: [number, number] | undefined, f: number, open: number, shut: number) => {
  const leaf = g.getObjectByName("leaf"); if (!leaf) return;
  if (!d) { leaf.rotation.y = shut; return; }
  const t = ss(clamp01((f - d[0]) / Math.max(1, d[1] - d[0]))); leaf.rotation.y = lerp(shut, open, t);
};
export const updateWW2 = (h: WW2H, si: number, f: number, cam: THREE.Camera, d: Dress, cx: number) => {
  h.glows.forEach((m, i) => m.scale.setScalar(1 + 0.06 * Math.sin(f * 0.7 + i * 1.9)));
  const flashUp = (ms: THREE.Mesh[], list: [number, number, number, number][] | undefined) => {
    ms.forEach((m, i) => { const q = list?.[i]; const on = !!q && f >= q[0] && f < q[0] + 3; m.visible = on; if (on && q) { m.position.set(cx + q[1], q[2], q[3]); m.quaternion.copy(cam.quaternion); m.scale.setScalar(1 + (f - q[0]) * 0.4); } });
  };
  if (si === 23) {
    const n = !!d.night;
    for (const o of h.camp.night) o.visible = n; for (const o of h.camp.day) o.visible = !n;
    for (const m of h.camp.blocks) { const ms = m.material as THREE.Material[]; const want = n ? h.camp.winN[0] : h.camp.winD[0]; if (ms[4] !== want) { ms[0] = ms[1] = ms[4] = ms[5] = want; } }
    h.camp.beams.forEach((b, i) => { b.visible = n; if (n) { const a = Math.sin(f / 38 + i * 1.7) * 0.9; b.rotation.set(0.75 + 0.15 * Math.sin(f / 51 + i), a + (i % 2 ? Math.PI : 0), 0, "YXZ"); } });
    flashUp(h.camp.flashes, d.flash as [number, number, number, number][] | undefined);
  }
  if (si === 24) h.radio.visible = !!d.radio;
  if (si === 25) {
    const n = !!d.night, r = !!d.ruins; h.war.skyD.visible = !n; h.war.skyN.visible = n; h.war.glows.forEach((g) => (g.visible = n));
    h.war.trucks.visible = !!d.trucks; h.war.ruins.visible = r; h.war.fac.visible = !r;
    const c = d.car as [number, number] | undefined; h.war.car.visible = !!c;
    if (c) h.war.car.position.set(cx - 18 + 18 * ss(clamp01((f - c[0]) / Math.max(1, c[1] - c[0]))), 0, -1.6);
  }
  if (si === 27) swing(h.bakeDoor, d.door as [number, number] | undefined, f, -1.5, 0);
  if (si === 28) {
    const dn = !!d.dawn; h.forest.skyN.visible = !dn; h.forest.skyD.visible = dn; h.forest.farGlow.forEach((m) => (m.visible = !dn));
    h.forest.mist.forEach((m, i) => { m.visible = dn; m.position.x = cx - 30 + i * 7 + 1.5 * Math.sin(f / 60 + i); });
    flashUp(h.forest.flashes, d.flash as [number, number, number, number][] | undefined);
  }
  if (si === 29) swing(h.safeDoor, d.door as [number, number] | undefined, f, -1.5, 0); // -1.5: open leaf clear of the man in the doorway
  if (si === 30) swing(h.cellDoor, d.shut as [number, number] | undefined, f, 0, 1.4);
};
