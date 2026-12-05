// History pack (2026-12-04, Squire-style Shorts). Two library sets + an animated war elephant card + drifting smoke.
//  - field (SET 9): an ancient battlefield at dusk: trampled grass, scattered round shields and Roman scuta, broken spears
//    stuck in the ground, a fallen standard, rocks, smoky orange sky with smoke columns and far hills; billboard smoke puffs
//    drift up (dress `smoke: true`), a painted strip of far spear ranks (dress `ranks: 0..1` opacity).
//  - coast (SET 10): a southern-Italian beach in morning light: sea, sand, a beached Greek warship with oars, mast and
//    striped sail, two more ships at sea; ships bob on the swell.
//  - Elephant: side-view war elephant card (grey, red blanket with gold trim, wooden tower with shields), walk cycle,
//    trunk raise for a trumpet. Driven from dress `eleph: [{x, z, s, m, x1, z1, f0, f1, tr}]`.
import * as THREE from "three";
import { Kit, lam, col, box, cyl, ball, put, basic } from "./world";
import { rep, ctex } from "./paint";
import { Pen, INK } from "./toon";
import { NOINK } from "./ink";
import { cardShade } from "./cardshade";

const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

// ---------------- textures ----------------
const duskSky = (sun = true) => ctex(sun ? "duskSkyH" : "duskSkyH0", 2048, 1024, (g, r) => {
  const s = g.createLinearGradient(0, 0, 0, 1024);
  s.addColorStop(0, "#3a2c4e"); s.addColorStop(0.35, "#7a4a5a"); s.addColorStop(0.62, "#d9844a"); s.addColorStop(0.8, "#f6c066"); s.addColorStop(1, "#f9dd9a");
  g.fillStyle = s; g.fillRect(0, 0, 2048, 1024);
  if (sun) { g.fillStyle = "rgba(255,236,170,0.9)"; g.beginPath(); g.arc(1320, 770, 70, 0, 7); g.fill(); }
  const sg = g.createRadialGradient(1320, 770, 60, 1320, 770, 420); sg.addColorStop(0, "rgba(255,220,140,0.55)"); sg.addColorStop(1, "rgba(255,220,140,0)"); g.fillStyle = sg; if (sun) g.fillRect(800, 300, 1100, 724);
  for (const [cx, w] of [[380, 120], [760, 90], [1640, 140], [1900, 80]] as const) { // smoke columns rising from far fires
    for (let i = 0; i < 26; i++) { const y = 860 - i * 30, x = cx + Math.sin(i * 0.45) * 24 + i * 6, rr = w * (0.4 + i * 0.05);
      g.fillStyle = `rgba(${60 + i * 2},${50 + i * 2},${62 + i},${0.5 - i * 0.016})`; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); }
  }
  g.fillStyle = "#6a4a5a"; for (let i = 0; i < 22; i++) { g.beginPath(); g.arc(i * 100, 900, 140 + 70 * r(), Math.PI, 0); g.fill(); }
  g.fillStyle = "#4a3444"; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(i * 72 + 30, 950, 90 + 40 * r(), Math.PI, 0); g.fill(); }
  g.fillRect(0, 950, 2048, 74);
});
const morningSky = () => ctex("morningSkyH", 2048, 1024, (g, r) => {
  const s = g.createLinearGradient(0, 0, 0, 1024); s.addColorStop(0, "#3f7fd0"); s.addColorStop(0.65, "#a9d4f2"); s.addColorStop(1, "#fbe6c4");
  g.fillStyle = s; g.fillRect(0, 0, 2048, 1024);
  g.fillStyle = "rgba(255,255,255,0.92)"; for (let c = 0; c < 8; c++) { const cx = r() * 2048, cy = 140 + r() * 380; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(cx + k * 44 - 110, cy + 12 * Math.sin(k * 1.7), 40 + 34 * r(), 0, 7); g.fill(); } }
  g.fillStyle = "#8aa3b0"; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(i * 260 - 120, 900); g.lineTo(i * 260 + 40, 700 + 90 * r()); g.lineTo(i * 260 + 220, 900); g.fill(); } // far headland
});
const trampled = () => ctex("trampledH", 1024, 1024, (g, r) => {
  g.fillStyle = "#5f6236"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 70; i++) { g.fillStyle = r() < 0.5 ? "rgba(96,74,48,0.35)" : "rgba(80,62,40,0.3)"; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 40 + 90 * r(), 20 + 40 * r(), r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 5000; i++) { g.fillStyle = ["#53562e", "#6e703c", "#4a4a2a", "#7a6e44"][i % 4]; g.fillRect(r() * 1024, r() * 1024, 2, 5 + 4 * r()); }
});
const sand = () => ctex("sandH", 1024, 1024, (g, r) => { g.fillStyle = "#e6cf98"; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 4000; i++) { g.fillStyle = ["#d9bf86", "#f0dcaa", "#cdb07a"][i % 3]; g.fillRect(r() * 1024, r() * 1024, 3, 3); } });
const sea = () => ctex("seaH", 1024, 1024, (g, r) => {
  g.fillStyle = "#2f7fae"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 700; i++) { g.fillStyle = r() < 0.4 ? "rgba(255,255,255,0.4)" : "rgba(20,80,130,0.45)"; g.fillRect(r() * 1024, r() * 1024, 24 + 50 * r(), 3); }
});
const scutumTex = () => ctex("scutumH", 256, 512, (g) => {
  g.fillStyle = "#a8282c"; g.fillRect(0, 0, 256, 512); g.strokeStyle = "#f0d27a"; g.lineWidth = 12; g.strokeRect(14, 14, 228, 484);
  g.fillStyle = "#d9b25a"; g.beginPath(); g.arc(128, 256, 34, 0, 7); g.fill();
  g.strokeStyle = "#f0d27a"; g.lineWidth = 10; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(128 + s * 30, 230); g.lineTo(128 + s * 80, 150); g.lineTo(128 + s * 54, 190); g.lineTo(128 + s * 96, 90); g.stroke(); }
});
const hoplonTex = (c: string) => ctex("hoplonH" + c, 512, 512, (g) => {
  g.fillStyle = "#c98f3a"; g.beginPath(); g.arc(256, 256, 254, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(256, 256, 214, 0, 7); g.fill();
  g.fillStyle = "#f0d27a"; g.beginPath(); for (let i = 0; i < 16; i++) { const rr = i % 2 ? 30 : 110, a = (i * Math.PI) / 8 - Math.PI / 2; i ? g.lineTo(256 + rr * Math.cos(a), 256 + rr * Math.sin(a)) : g.moveTo(256 + rr * Math.cos(a), 256 + rr * Math.sin(a)); } g.fill();
});
const ranksTex = () => ctex("ranksH", 2048, 256, (g, r) => { // far phalanx: helmets, shields and a forest of spears in silhouette
  g.clearRect(0, 0, 2048, 256); g.fillStyle = "#3a2a36"; g.strokeStyle = "#3a2a36";
  for (let row = 0; row < 3; row++) for (let i = 0; i < 90; i++) {
    const x = i * 23 + row * 11 + r() * 6, y = 170 + row * 26;
    g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.fillRect(x - 9, y, 18, 40); g.lineWidth = 2; g.beginPath(); g.moveTo(x + 6, y + 20); g.lineTo(x + 8 + (r() - 0.5) * 6, 20 + row * 14 + r() * 20); g.stroke();
  }
});
const sailTex = () => ctex("sailH", 512, 512, (g) => { g.fillStyle = "#f3e6c8"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#a3242c"; for (let x = 0; x < 512; x += 128) g.fillRect(x + 32, 0, 64, 512); });
const eyeTex = () => ctex("shipEyeH", 256, 128, (g) => {
  g.clearRect(0, 0, 256, 128); g.fillStyle = "#fbf4e4"; g.beginPath(); g.ellipse(128, 64, 110, 50, 0, 0, 7); g.fill();
  g.fillStyle = "#1f1a1a"; g.beginPath(); g.arc(140, 64, 34, 0, 7); g.fill(); g.strokeStyle = "#1f1a1a"; g.lineWidth = 10; g.beginPath(); g.ellipse(128, 64, 110, 50, 0, 0, 7); g.stroke();
});
let _puff: THREE.CanvasTexture | null = null;
const puffMat = (c: string, a: number) => {
  if (!_puff) { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const gg = cv.getContext("2d")!; const rr = rng(5);
    for (let i = 0; i < 9; i++) { const x = 128 + (rr() - 0.5) * 90, y = 128 + (rr() - 0.5) * 70, rad = 50 + 30 * rr(), gr = gg.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, "rgba(255,255,255,0.7)"); gr.addColorStop(1, "rgba(255,255,255,0)"); gg.fillStyle = gr; gg.fillRect(0, 0, 256, 256); }
    _puff = new THREE.CanvasTexture(cv); _puff.colorSpace = THREE.SRGBColorSpace; }
  return new THREE.MeshBasicMaterial({ map: _puff, color: new THREE.Color(c), transparent: true, opacity: a, depthWrite: false, fog: false });
};

/** sky all the way round (for reverse angles), behind the front sky card */
const skyDome = (p: THREE.Group, X: number, t: THREE.Texture) => {
  const tt = t.clone(); tt.wrapS = THREE.RepeatWrapping; tt.repeat.set(3, 1); tt.needsUpdate = true;
  put(p, new THREE.CylinderGeometry(70, 70, 60, 48, 1, true), basic({ map: tt, side: THREE.BackSide }), X, 10, 0, { cast: false });
};

// ---------------- battlefield ----------------
export type FieldH = { puffs: { m: THREE.Mesh; x: number; y: number; z: number; s: number; v: number; ph: number }[]; ranks: THREE.Mesh };
export const buildField = (p: THREE.Group, kit: Kit, X: number): FieldH => {
  void kit;
  put(p, new THREE.PlaneGeometry(130, 52), basic({ map: duskSky() }), X, 12, -46, { cast: false });
  skyDome(p, X, duskSky(false));
  put(p, new THREE.PlaneGeometry(90, 60), lam({ map: rep(trampled(), 14, 9) }), X, 0, -20, { rx: -Math.PI / 2, cast: false });
  const ranks = put(p, new THREE.PlaneGeometry(34, 4.2), basic({ map: ranksTex(), transparent: true, depthWrite: false }), X + 2, 2.0, -24, { cast: false });
  const r = rng(91);
  // scattered shields: round hoplons and Roman scuta, lying or propped
  const hop = ["#2f4f8a", "#7a2230", "#2f6a4a"];
  for (let i = 0; i < 26; i++) {
    const x = X + (r() - 0.5) * 22, z = -1.2 - r() * 16; if (Math.abs(x - X) < 0.9 && z > -3) continue;
    if (r() < 0.5) put(p, new THREE.CylinderGeometry(0.46, 0.46, 0.05, 28), [lam({ color: "#8a5a24" }), lam({ map: hoplonTex(hop[i % 3]) }), lam({ color: "#8a5a24" })], x, 0.06 + r() * 0.15, z, { rx: (r() - 0.5) * 0.9, rz: (r() - 0.5) * 0.9 });
    else put(p, new THREE.BoxGeometry(0.62, 0.05, 1.1), [col("#7a1e22"), col("#7a1e22"), lam({ map: scutumTex() }), col("#5a1a1a"), col("#7a1e22"), col("#7a1e22")], x, 0.08 + r() * 0.1, z, { ry: r() * 3, rx: (r() - 0.5) * 0.6 });
  }
  // broken spears stuck in the ground at angles
  for (let i = 0; i < 34; i++) {
    const x = X + (r() - 0.5) * 26, z = -1.5 - r() * 18, L = 0.8 + r() * 1.8;
    const sp = new THREE.Group(); sp.position.set(x, 0, z); sp.rotation.set((r() - 0.5) * 0.9, r() * 3, (r() - 0.5) * 0.9); p.add(sp);
    cyl(sp, 0.022, 0.026, L, "#7a5232", 0, L / 2, 0, {}, 6);
    if (r() < 0.5) put(sp, new THREE.ConeGeometry(0.05, 0.22, 6), col("#c9ced6"), 0, L + 0.1, 0);
  }
  // fallen standard + a few rocks
  const st = new THREE.Group(); st.position.set(X - 2.6, 0.1, -4.5); st.rotation.set(0, 0.6, 1.25); p.add(st);
  cyl(st, 0.03, 0.03, 2.6, "#6b4a2a", 0, 1.3, 0, {}, 8); box(st, 0.7, 0.5, 0.02, "#a3242c", 0.36, 2.3, 0);
  for (let i = 0; i < 14; i++) ball(p, 0.18 + r() * 0.3, col(["#8a8070", "#76705f", "#9a907c"][i % 3]), X + (r() - 0.5) * 24, 0.04, -2 - r() * 18).scale.set(1.2, 0.55, 1);
  // smoke puffs (billboards, drift upward)
  const puffs: FieldH["puffs"] = [];
  for (let i = 0; i < 22; i++) {
    const m = put(p, new THREE.PlaneGeometry(1, 1), puffMat(i % 3 ? "#5a4e58" : "#8a7a80", 0.32 + 0.2 * r()), 0, 0, 0, { cast: false });
    m.layers.set(NOINK); m.renderOrder = 3;
    puffs.push({ m, x: X + (r() - 0.5) * 26, y: 0.4 + r() * 2, z: -3 - r() * 16, s: 2 + r() * 4, v: 0.006 + r() * 0.01, ph: r() * 6 });
  }
  return { puffs, ranks };
};
export const fieldUpdate = (h: FieldH, f: number, cam: THREE.Camera, smoke: boolean, ranks: number) => {
  for (const q of h.puffs) {
    q.m.visible = smoke; if (!smoke) continue;
    const t = (f * q.v + q.ph) % 3;
    q.m.position.set(q.x + 0.3 * Math.sin(f / 40 + q.ph), q.y + t * 1.2, q.z); q.m.quaternion.copy(cam.quaternion);
    const k = q.s * (0.8 + 0.25 * t); q.m.scale.set(k, k, 1);
    (q.m.material as THREE.MeshBasicMaterial).opacity = 0.42 * Math.min(1, t * 2) * Math.max(0, 1 - t / 3);
  }
  h.ranks.visible = ranks > 0; (h.ranks.material as THREE.MeshBasicMaterial).opacity = ranks;
};

// ---------------- coast + ships ----------------
const ship = (p: THREE.Object3D, L: number, beam: number) => {
  const g = new THREE.Group(); p.add(g);
  const sh = new THREE.Shape(); // side profile, x along the keel (bow at +x), y up
  sh.moveTo(-L / 2, 0.9); sh.quadraticCurveTo(-L / 2 - 0.3, 1.6, -L / 2 - 0.1, 2.0); sh.lineTo(-L / 2 + 0.3, 1.2);
  sh.lineTo(L / 2 - 0.6, 1.2); sh.quadraticCurveTo(L / 2 + 0.2, 1.25, L / 2 + 0.6, 0.35); sh.lineTo(L / 2 - 0.2, 0.2);
  sh.quadraticCurveTo(0, -0.2, -L / 2 + 0.4, 0.2); sh.closePath();
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: beam, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.2, bevelSegments: 2 }), lam({ color: "#5e3b22" }));
  hull.position.z = -beam / 2; hull.castShadow = true; g.add(hull);
  box(g, L - 1.0, 0.08, beam + 0.3, "#3a2416", 0, 1.22, 0); // gunwale
  box(g, L - 1.2, 0.12, beam + 0.36, "#c9a24a", 0, 0.95, 0); // painted stripe
  for (const s of [-1, 1]) put(g, new THREE.PlaneGeometry(0.7, 0.35), basic({ map: eyeTex(), transparent: true }), L / 2 - 0.1, 0.7, s * (beam / 2 + 0.24), { ry: s > 0 ? 0 : Math.PI, cast: false });
  for (let i = 0; i < 12; i++) for (const s of [-1, 1]) { // oars, angled down into the water
    const o = new THREE.Group(); o.position.set(-L / 2 + 1.1 + i * (L - 2.2) / 11, 1.0, s * (beam / 2 + 0.1)); o.rotation.set(s * 1.0, 0, 0); g.add(o);
    cyl(o, 0.03, 0.03, 2.4, "#8a6a42", 0, -1.2, 0, {}, 5);
  }
  cyl(g, 0.07, 0.08, 5.2, "#6b4a2a", 0.2, 3.6, 0, {}, 8); box(g, 0.08, 0.08, 3.6, "#6b4a2a", 0.2, 5.9, 0);
  const sail = put(g, new THREE.PlaneGeometry(3.4, 2.8, 8, 4), lam({ map: sailTex(), side: THREE.DoubleSide }), 0.24, 4.5, 0, { ry: Math.PI / 2 });
  const pos = sail.geometry.attributes.position as THREE.BufferAttribute; for (let i = 0; i < pos.count; i++) pos.setZ(i, 0.35 * Math.cos((pos.getX(i) / 3.4) * Math.PI)); pos.needsUpdate = true;
  return g;
};
export type CoastH = { ships: { g: THREE.Group; y: number; ph: number }[] };
export const buildCoast = (p: THREE.Group, kit: Kit, X: number): CoastH => {
  void kit;
  put(p, new THREE.PlaneGeometry(130, 52), basic({ map: morningSky() }), X, 12, -60, { cast: false });
  skyDome(p, X, morningSky());
  put(p, new THREE.PlaneGeometry(140, 70), basic({ map: rep(sea(), 10, 5), color: new THREE.Color(0.95, 0.95, 0.95) }), X, -0.02, -40, { rx: -Math.PI / 2, cast: false });
  put(p, new THREE.PlaneGeometry(60, 14), lam({ map: rep(sand(), 10, 3) }), X, 0, 0, { rx: -Math.PI / 2, cast: false });
  put(p, new THREE.PlaneGeometry(60, 0.7), basic({ color: new THREE.Color(1.1, 1.1, 1.05), transparent: true, opacity: 0.75 }), X, 0.01, -7.1, { rx: -Math.PI / 2, cast: false }); // surf line
  const r = rng(44);
  for (let i = 0; i < 10; i++) ball(p, 0.14 + r() * 0.2, col("#9a907c"), X + (r() - 0.5) * 18, 0.03, -1 - r() * 5).scale.set(1.2, 0.5, 1);
  const ships: CoastH["ships"] = [];
  const add = (x: number, y: number, z: number, ry: number, s: number) => { const g = ship(p, 9, 1.8); g.position.set(X + x, y, z); g.rotation.y = ry; g.scale.setScalar(s); ships.push({ g, y, ph: r() * 6 }); };
  add(3.2, -0.25, -8.6, 0.5, 1.0); // beached, bow toward the shore
  add(-8, -0.55, -22, -0.2, 1.0); add(9, -0.55, -30, 0.25, 1.0); add(-18, -0.55, -38, 0.1, 1.0);
  box(p, 0.9, 0.06, 3.4, "#7a5636", X + 2.2, 0.35, -5.8, { rx: 0.22, ry: 0.5 }); // gangplank
  return { ships };
};
export const coastUpdate = (h: CoastH, f: number) => { h.ships.forEach((s, i) => { s.g.position.y = s.y + (i ? 0.08 : 0.015) * Math.sin(f / 22 + s.ph); s.g.rotation.z = (i ? 0.02 : 0.004) * Math.sin(f / 30 + s.ph); }); };

// ---------------- war elephant card ----------------
export const drawElephant = (p: Pen, ph: number, trunk: number) => {
  const g = "#8e8a92", gd = "#6e6a74", two = Math.PI * 2; p.ol = 10;
  // far legs
  for (const [x, o] of [[470, 0.5], [930, 0]] as const) { const sw = 26 * Math.sin(two * (ph + o)); p.poly([[x - 44 + sw, 640], [x + 44 + sw, 640], [x + 40 + sw * 1.4, 950], [x - 40 + sw * 1.4, 950]], gd); }
  p.ell(700, 560, 360, 230, g); // body
  // red blanket + gold trim, wooden tower with shields
  p.poly([[520, 360], [880, 350], [930, 600], [480, 610]], "#a3242c"); p.poly([[480, 590], [930, 580], [935, 620], [476, 630]], "#e2b84a", 6);
  p.poly([[560, 170], [860, 170], [870, 360], [550, 360]], "#8a5a34"); for (let i = 0; i < 4; i++) p.stroke([[560 + i * 100, 175], [555 + i * 103, 355]], 6, "#5e3b22");
  p.poly([[540, 150], [880, 150], [880, 186], [540, 186]], "#6b4a2a", 8);
  for (const x of [610, 710, 810]) { p.ell(x, 280, 44, 44, "#c98f3a", 8); p.ell(x, 280, 30, 30, "#2f4f8a", 5); }
  // near legs
  for (const [x, o] of [[520, 0], [880, 0.5]] as const) { const sw = 30 * Math.sin(two * (ph + o)); p.poly([[x - 50 + sw, 640], [x + 50 + sw, 640], [x + 46 + sw * 1.4, 960], [x - 46 + sw * 1.4, 960]], g); p.ell(x + sw * 1.4, 958, 48, 14, "#e8e2d8", 6); }
  p.ell(345, 560, 22, 60, gd, 8); // tail
  // head, trunk (0 hanging .. 1 raised to trumpet), tusk, ear, eye
  const tr = Math.max(0, Math.min(1, trunk));
  const pts: [number, number][] = []; for (let i = 0; i <= 12; i++) { const t = i / 12; const ax = 1130 + 60 * t + 70 * tr * t * t, ay = 470 + 380 * t * (1 - tr) - 330 * tr * t + 40 * tr * Math.sin(t * 3); pts.push([ax, ay]); }
  p.line(pts, g, 70 - 0, true); p.line(pts, g, 70, false);
  p.ell(1080, 420, 140, 130, g);
  p.poly([[1150, 520], [1230, 560], [1260, 520], [1160, 500]], "#f6efe0", 7);
  p.poly([[930, 330], [1060, 300], [1080, 470], [1010, 600], [940, 560]], gd, 9);
  p.dot(1130, 380, 13, INK); p.stroke([[1105, 350], [1150, 345]], 7, INK);
  if (tr > 0.5) p.ell(pts[12][0], pts[12][1], 30, 22, "#5a4e58", 7); // open trunk tip
};
export class Elephant {
  mesh: THREE.Mesh; cv = document.createElement("canvas"); tex: THREE.CanvasTexture; key = "";
  constructor(parent: THREE.Object3D) {
    this.cv.width = 1400; this.cv.height = 1000;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    const g = new THREE.PlaneGeometry(4.2, 3.0); g.translate(0, 1.5 - 0.12, 0);
    this.mesh = new THREE.Mesh(g, cardShade(new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide })));
    this.mesh.layers.set(NOINK); this.mesh.renderOrder = 1; this.mesh.visible = false; this.mesh.castShadow = true; parent.add(this.mesh);
  }
  pose(cam: THREE.Camera, x: number, z: number, s: number, mirror: boolean, ph: number, trunk: number) {
    const k = `${Math.round(((ph % 1) + 1) % 1 * 16)}|${Math.round(trunk * 8)}`;
    if (k !== this.key) { const gg = this.cv.getContext("2d")!; gg.setTransform(1, 0, 0, 1, 0, 0); gg.clearRect(0, 0, 1400, 1000); drawElephant(new Pen(gg), ph, trunk); this.tex.needsUpdate = true; this.key = k; }
    this.mesh.visible = true; this.mesh.position.set(x, 0, z);
    this.mesh.rotation.set(0, Math.atan2(cam.position.x - x, cam.position.z - z), 0); this.mesh.scale.set(mirror ? -s : s, s, s);
  }
}
export type ElephSpec = { x: number; z: number; s?: number; m?: boolean; x1?: number; z1?: number; f0?: number; f1?: number; tr?: number };
export const elephUpdate = (els: Elephant[], specs: ElephSpec[] | undefined, f: number, cam: THREE.Camera, cx: number) => {
  els.forEach((e, i) => {
    const sp = specs?.[i]; if (!sp) { e.mesh.visible = false; return; }
    const f0 = sp.f0 ?? 0, f1 = sp.f1 ?? f0, t = f1 > f0 ? Math.max(0, Math.min(1, (f - f0) / (f1 - f0))) : 0;
    const x = sp.x + ((sp.x1 ?? sp.x) - sp.x) * t, z = sp.z + ((sp.z1 ?? sp.z) - sp.z) * t, walk = f1 > f0 && f > f0 && f < f1;
    const dist = Math.hypot((sp.x1 ?? sp.x) - sp.x, (sp.z1 ?? sp.z) - sp.z) * t;
    const tr = sp.tr !== undefined ? Math.max(0, Math.min(1, 1 - Math.abs(f - sp.tr - 10) / 14)) : 0;
    e.pose(cam, cx + x, z, sp.s ?? 1, !!sp.m, walk ? dist / 2.4 : 0, tr);
  });
};
