// WWI pack (2026-12-05, h04_lawrence "Dorothy Lawrence, 1915"). Twelve library sets (SET 11..22) + generic dress props.
// Every set is built at X = SET_X[i], stage at x -3..3, z -1..-4, camera on the +z side (same convention as field/coast).
//  11 trench        night or day (dress `day: true` swaps the sky). Front wall of sandbags at z -3.2, fire-step (y 0.45) at z -2.95,
//                   duckboards z -0.8..-2.6, wire pickets on the parapet. dress `burst: [[f0, x, z], ...]` = shell burst (earth puffs).
//  12 no_mans_land  mud, craters, two wire belts (z -4, -9), stumps; German parapet at z -16; dress `germans: f0` raises spiked helmets.
//  13 dugout        timber-lined room (back wall z -2.4, h 2.2), bunk, crate table + candle, lantern, sandbag doorway on the right.
//  14 tunnel        clay gallery along -z (x +-0.8, h 1.9), timber sets every 1.2 m, candles in niches; ends in darkness at z -14.
//  15 interrogation chateau room (back wall z -3.6), tall window left, long baize table along x at z -2.2 (top 0.55), map on the wall.
//  16 room          Paris lodging room (back wall z -2.8): bed right (x 1.4, z -1.9) with the uniform laid out, washstand + mirror,
//                   laundry basket with a khaki sleeve, window.
//  17 haystack      night meadow, big moon, haystack at x -0.9 z -3.2, hay mound in front of z -2.0, farm with a lit window far off.
//  18 road          country road along x at z -2 (x -40..40). french (poplars, sunset) or dress `somme: true` (shattered trees,
//                   mud, craters, grey sky, sentry box at x 6). dress `front: true` adds smoke columns on the horizon.
//  19 cafe          Paris terrace: facade + striped awning (x -7..2, z -4.5), round tables, Eiffel Tower far right.
//  20 london        1915 street: shopfronts at z -7, road z -5..-2, pavement, lampposts; dress `bus: [f0, f1]` drives a red B-type bus.
//  21 office        newspaper editor's office (back wall z -2.8), desk at x 0.4 z -1.8, framed front pages; dress `door: [f0, f1]`
//                   shows a foreground door (hinge x -1.55, z -0.75) that swings shut between f0 and f1.
//  22 asylum        rain, brick wall + iron gate at z -4, grim building at z -14; pocket at x +14: barred window in a wall at z -2.0
//                   (opening y 0.95..1.95) with the room behind. Rain always on.
// Generic dress (any WWI set): `bike: {x, z, x1, z1, f0, f1, ry, fall}`, `ins: {k, x, y, z, s, flat, f0, f1}` (insert card:
// paybook, coins, polish, stamp, affidavit, hands, uniform), `hairfall: [f0, x, y, z]`, `bundle: [x0, x1, f0, f1, z]` (laundry bundle).
import * as THREE from "three";
import { Kit, lam, col, box, cyl, ball, put, basic, texLam, windowOn, shell, LP } from "./world";
import { ctex, rep, planksHD, brick, cobbleHD } from "./paint";
import { Flat } from "./people";
import { NOINK } from "./ink";
import { glowCard } from "./sets3";
import * as D from "./decor";
import { ss, clamp01, lerp } from "./plan";

export const WW1_INDEX: Record<string, number> = {
  trench_night: 11, trench_day: 11, no_mans_land: 12, dugout: 13, tunnel: 14, interrogation: 15, room: 16, haystack_night: 17,
  french_road: 18, somme_road: 18, paris_cafe: 19, london_street: 20, news_office: 21, asylum: 22,
};
export const WW1_FIRST = 11, WW1_LAST = 22;

// ---------------- light presets ----------------
LP.trenchNight = { dir: [0.45, 0.7, 0.5], lit: [0.82, 0.9, 1.25], shade: [0.1, 0.12, 0.26], lift: [0.03, 0.04, 0.1], lambert: 0.42, term: 0.2, sat: 0.92, charTint: [0.82, 0.86, 1.0], charShade: 0.74, gain: 0.8, bounce: [0, 0, 0.02] };
LP.trenchDay = { dir: [-0.4, 0.8, 0.45], lit: [1.32, 1.28, 1.18], shade: [0.36, 0.36, 0.42], lift: [0.05, 0.05, 0.08], lambert: 0.32, term: 0.2, sat: 0.82, charTint: [0.96, 0.94, 0.9], charShade: 0.84, gain: 0.96, bounce: [0.01, 0.01, 0] };
LP.candle = { dir: [0.35, 0.55, 0.75], lit: [1.5, 1.05, 0.62], shade: [0.16, 0.12, 0.2], lift: [0.04, 0.03, 0.06], lambert: 0.45, term: 0.15, sat: 1.0, charTint: [1, 0.86, 0.7], charShade: 0.76, gain: 0.86, bounce: [0.04, 0.02, 0] };
LP.chateau = { dir: [-0.7, 0.55, 0.45], lit: [1.42, 1.38, 1.3], shade: [0.34, 0.33, 0.42], lift: [0.05, 0.05, 0.09], lambert: 0.36, term: 0.18, sat: 0.9, charTint: [0.98, 0.96, 0.94], charShade: 0.84, gain: 0.98, bounce: [0.01, 0.01, 0] };
LP.lodging = { dir: [-0.6, 0.6, 0.55], lit: [1.5, 1.32, 1.06], shade: [0.38, 0.33, 0.44], lift: [0.05, 0.05, 0.09], lambert: 0.35, term: 0.15, sat: 1.0, charTint: [1, 0.94, 0.86], charShade: 0.85, gain: 1.0, bounce: [0.02, 0.01, 0] };
LP.moon = { dir: [-0.5, 0.65, 0.55], lit: [0.78, 0.86, 1.22], shade: [0.09, 0.11, 0.25], lift: [0.03, 0.04, 0.1], lambert: 0.42, term: 0.2, sat: 0.92, charTint: [0.8, 0.85, 1.0], charShade: 0.74, gain: 0.8, bounce: [0, 0, 0.02] };
LP.sunset = { dir: [0.8, 0.3, 0.45], lit: [1.72, 1.15, 0.7], shade: [0.3, 0.22, 0.38], lift: [0.06, 0.04, 0.09], lambert: 0.4, term: 0.15, sat: 1.05, charTint: [1, 0.85, 0.7], charShade: 0.8, gain: 1.0, bounce: [0.05, 0.02, 0] };
LP.somme = { dir: [-0.5, 0.75, 0.45], lit: [1.22, 1.2, 1.12], shade: [0.34, 0.34, 0.4], lift: [0.05, 0.05, 0.07], lambert: 0.32, term: 0.2, sat: 0.78, charTint: [0.94, 0.93, 0.9], charShade: 0.83, gain: 0.94, bounce: [0.01, 0.01, 0] };
LP.paris = { dir: [-0.5, 0.75, 0.5], lit: [1.58, 1.5, 1.34], shade: [0.42, 0.43, 0.56], lift: [0.05, 0.06, 0.11], lambert: 0.35, term: 0.2, sat: 1.05, charTint: [1, 0.97, 0.92], charShade: 0.87, gain: 1.03, bounce: [0.02, 0.02, 0] };
LP.london = { dir: [-0.45, 0.8, 0.45], lit: [1.38, 1.36, 1.3], shade: [0.38, 0.4, 0.5], lift: [0.05, 0.06, 0.1], lambert: 0.34, term: 0.2, sat: 0.9, charTint: [0.97, 0.96, 0.95], charShade: 0.85, gain: 0.98, bounce: [0.01, 0.01, 0] };
LP.officeLamp = { dir: [0.5, 0.7, 0.55], lit: [1.5, 1.3, 1.02], shade: [0.34, 0.3, 0.4], lift: [0.05, 0.04, 0.08], lambert: 0.36, term: 0.15, sat: 0.98, charTint: [1, 0.93, 0.85], charShade: 0.84, gain: 0.98, bounce: [0.02, 0.01, 0] };
LP.rain = { dir: [-0.3, 0.8, 0.5], lit: [0.8, 0.86, 1.08], shade: [0.12, 0.14, 0.24], lift: [0.03, 0.04, 0.09], lambert: 0.4, term: 0.2, sat: 0.72, charTint: [0.84, 0.88, 1.0], charShade: 0.76, gain: 0.8, bounce: [0, 0, 0.01] };

// ---------------- textures ----------------
const mud = () => ctex("ww1Mud", 1024, 1024, (g, r) => {
  g.fillStyle = "#5a4632"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 90; i++) { g.fillStyle = r() < 0.5 ? "rgba(70,52,36,0.5)" : "rgba(110,88,60,0.35)"; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 30 + 90 * r(), 14 + 40 * r(), r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 18; i++) { const x = r() * 1024, y = r() * 1024; g.fillStyle = "rgba(120,130,140,0.55)"; g.beginPath(); g.ellipse(x, y, 30 + 40 * r(), 10 + 12 * r(), 0, 0, 7); g.fill(); g.fillStyle = "rgba(200,210,220,0.35)"; g.fillRect(x - 14, y - 3, 22, 3); }
  for (let i = 0; i < 2500; i++) { g.fillStyle = ["#4a3a28", "#6a543a", "#3e3022"][i % 3]; g.fillRect(r() * 1024, r() * 1024, 3, 3); }
});
const sandbags = (key: string, base: string) => ctex(key, 1024, 512, (g, r) => {
  g.fillStyle = "#3a3024"; g.fillRect(0, 0, 1024, 512);
  const bh = 64, bw = 150;
  for (let row = 0; row < 8; row++) for (let i = -1; i < 8; i++) {
    const x = i * bw + (row % 2) * (bw / 2) + (r() - 0.5) * 10, y = row * bh;
    const k = 0.85 + 0.25 * r();
    const c = new THREE.Color(base).multiplyScalar(k);
    g.fillStyle = `#${c.getHexString()}`; g.beginPath(); g.roundRect(x + 3, y + 3, bw - 6, bh - 6, 22); g.fill();
    g.strokeStyle = "rgba(40,30,20,0.6)"; g.lineWidth = 4; g.stroke();
    g.strokeStyle = "rgba(60,45,30,0.5)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 20, y + 18); g.quadraticCurveTo(x + bw / 2, y + 26, x + bw - 20, y + 16); g.stroke();
    g.fillStyle = "rgba(255,245,220,0.12)"; g.fillRect(x + 18, y + 8, bw - 50, 6);
  }
});
const clay = () => ctex("ww1Clay", 512, 512, (g, r) => {
  g.fillStyle = "#7a5a3a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) { g.fillStyle = r() < 0.5 ? "rgba(60,40,24,0.35)" : "rgba(150,110,70,0.25)"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 20 + 50 * r(), 10 + 20 * r(), r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "#5e4228" : "#94704a"; g.fillRect(r() * 512, r() * 512, 2, 4); }
});
const skyTex = (kind: "night" | "grey" | "sunset" | "day" | "rain" | "moon") => ctex("ww1Sky_" + kind, 2048, 1024, (g, r) => {
  const stops: Record<string, string[]> = {
    night: ["#060a1c", "#121a3c", "#26305a"], moon: ["#070c22", "#162048", "#2c3a6a"], grey: ["#8a8a8c", "#a9a39a", "#c9bfae"],
    sunset: ["#3a2c5e", "#d9734a", "#f7c46a"], day: ["#5f97d6", "#a8cdee", "#e9e2d0"], rain: ["#1e2430", "#2e3644", "#424a58"],
  };
  const s = g.createLinearGradient(0, 0, 0, 1024); const st = stops[kind];
  s.addColorStop(0, st[0]); s.addColorStop(0.6, st[1]); s.addColorStop(1, st[2]); g.fillStyle = s; g.fillRect(0, 0, 2048, 1024);
  if (kind === "night" || kind === "moon") {
    g.fillStyle = "#fff6d0"; for (let i = 0; i < 240; i++) { g.globalAlpha = 0.3 + 0.7 * r(); g.beginPath(); g.arc(r() * 2048, r() * 620, 1 + 2 * r(), 0, 7); g.fill(); }
    g.globalAlpha = 1;
    if (kind === "moon") { const gr = g.createRadialGradient(1300, 260, 60, 1300, 260, 300); gr.addColorStop(0, "rgba(220,230,255,0.5)"); gr.addColorStop(1, "rgba(220,230,255,0)"); g.fillStyle = gr; g.fillRect(900, 0, 800, 600); g.fillStyle = "#fbf4dc"; g.beginPath(); g.arc(1300, 260, 92, 0, 7); g.fill(); g.fillStyle = "rgba(200,190,160,0.5)"; for (const [x, y, rr] of [[1270, 240, 18], [1330, 290, 12], [1310, 220, 9]]) { g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); } }
    else { for (const x of [380, 1220, 1760]) { const gr = g.createRadialGradient(x, 900, 0, x, 900, 260); gr.addColorStop(0, "rgba(255,170,90,0.45)"); gr.addColorStop(1, "rgba(255,170,90,0)"); g.fillStyle = gr; g.fillRect(x - 260, 640, 520, 384); } }
    g.fillStyle = kind === "moon" ? "#0e1430" : "#0a0f24"; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(i * 72, 940, 70 + 50 * r(), Math.PI, 0); g.fill(); } g.fillRect(0, 940, 2048, 84);
  } else if (kind === "sunset") {
    const sg = g.createRadialGradient(1500, 800, 40, 1500, 800, 420); sg.addColorStop(0, "rgba(255,240,190,1)"); sg.addColorStop(0.2, "rgba(255,210,130,0.8)"); sg.addColorStop(1, "rgba(255,190,110,0)"); g.fillStyle = sg; g.fillRect(1000, 380, 1048, 644);
    g.fillStyle = "rgba(255,220,200,0.5)"; for (let i = 0; i < 6; i++) { const y = 200 + r() * 400, x = r() * 2048; g.beginPath(); g.ellipse(x, y, 160 + 120 * r(), 16, 0, 0, 7); g.fill(); }
    g.fillStyle = "#5a3a4a"; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(i * 82, 960, 60 + 40 * r(), Math.PI, 0); g.fill(); } g.fillRect(0, 960, 2048, 64);
  } else if (kind === "day") {
    g.fillStyle = "rgba(255,255,255,0.9)"; for (let c = 0; c < 8; c++) { const cx = r() * 2048, cy = 120 + r() * 380; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(cx + k * 44 - 110, cy + 12 * Math.sin(k * 1.7), 40 + 30 * r(), 0, 7); g.fill(); } }
  } else { // grey / rain: heavy cloud banks + smoke
    for (let i = 0; i < 40; i++) { g.fillStyle = kind === "rain" ? `rgba(20,24,32,${0.2 + 0.2 * r()})` : `rgba(${110 + 40 * r()},${105 + 35 * r()},${100 + 30 * r()},0.45)`; g.beginPath(); g.ellipse(r() * 2048, r() * 700, 180 + 200 * r(), 50 + 60 * r(), 0, 0, 7); g.fill(); }
    if (kind === "grey") for (const [cx, w] of [[300, 110], [900, 80], [1500, 130]] as const) for (let i = 0; i < 22; i++) { const y = 900 - i * 30, x = cx + Math.sin(i * 0.5) * 24 + i * 5, rr = w * (0.4 + i * 0.05); g.fillStyle = `rgba(70,64,60,${0.45 - i * 0.017})`; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); }
    g.fillStyle = kind === "rain" ? "#151a22" : "#5a5248"; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(i * 72, 950, 60 + 40 * r(), Math.PI, 0); g.fill(); } g.fillRect(0, 950, 2048, 74);
  }
});
const hay = () => ctex("ww1Hay", 512, 512, (g, r) => {
  g.fillStyle = "#c9a24a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1600; i++) { const x = r() * 512, y = r() * 512, a = (r() - 0.5) * 1.2; g.strokeStyle = ["#e0bc62", "#a8822e", "#d9b058", "#8e6a28"][i % 4]; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(a) * 18, y + Math.cos(a) * 18); g.stroke(); }
});
const field = (key: string, a: string, b: string) => ctex(key, 1024, 1024, (g, r) => {
  g.fillStyle = a; g.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 1024; y += 64) { g.fillStyle = b; g.globalAlpha = 0.35; g.fillRect(0, y, 1024, 22); }
  g.globalAlpha = 1; for (let i = 0; i < 3000; i++) { g.fillStyle = r() < 0.5 ? b : "rgba(0,0,0,0.12)"; g.fillRect(r() * 1024, r() * 1024, 2, 5); }
});
const dirtRoad = () => ctex("ww1Road", 1024, 512, (g, r) => {
  g.fillStyle = "#b39a72"; g.fillRect(0, 0, 1024, 512);
  for (const y of [150, 360]) { g.fillStyle = "rgba(120,96,64,0.5)"; g.fillRect(0, y, 1024, 40); }
  for (let i = 0; i < 2600; i++) { g.fillStyle = ["#a08860", "#c4ad84", "#8e7652"][i % 3]; g.fillRect(r() * 1024, r() * 512, 3, 3); }
});
const wallpaper = () => ctex("ww1Paper", 512, 512, (g, r) => {
  g.fillStyle = "#c9b48e"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 128) { g.fillStyle = "rgba(255,245,220,0.35)"; g.fillRect(x + 50, 0, 28, 512); }
  for (let x = 0; x < 512; x += 64) for (let y = 0; y < 512; y += 96) { g.fillStyle = "#9a6a5a"; g.beginPath(); g.arc(x + 32 + ((y / 96) % 2) * 32, y + 48, 8, 0, 7); g.fill(); g.fillStyle = "#6a8a5a"; g.beginPath(); g.ellipse(x + 44 + ((y / 96) % 2) * 32, y + 54, 7, 3, 0.6, 0, 7); g.fill(); }
  for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(90,60,40,0.06)"; g.beginPath(); g.arc(r() * 512, r() * 512, 60 + 50 * r(), 0, 7); g.fill(); }
});
const wainscot = () => ctex("ww1Wains", 1024, 1024, (g) => {
  g.fillStyle = "#e3d8c2"; g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = "#7a5634"; g.fillRect(0, 620, 1024, 404);
  for (let x = 0; x < 1024; x += 256) { g.strokeStyle = "#5a3e24"; g.lineWidth = 10; g.strokeRect(x + 30, 660, 196, 320); }
  g.fillStyle = "#5a3e24"; g.fillRect(0, 600, 1024, 24); g.fillStyle = "#c9bca2"; g.fillRect(0, 40, 1024, 16);
  for (let x = 0; x < 1024; x += 256) { g.strokeStyle = "rgba(160,140,110,0.6)"; g.lineWidth = 6; g.strokeRect(x + 40, 110, 176, 420); }
});
const stoneGrey = () => ctex("ww1Stone", 512, 512, (g, r) => {
  g.fillStyle = "#6a6a70"; g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 8; row++) for (let i = -1; i < 5; i++) { const x = i * 128 + (row % 2) * 64, y = row * 64; const k = 0.85 + 0.25 * r(); const c = new THREE.Color("#8a8a92").multiplyScalar(k); g.fillStyle = `#${c.getHexString()}`; g.fillRect(x + 3, y + 3, 122, 58); }
  for (let i = 0; i < 20; i++) { g.fillStyle = "rgba(30,40,40,0.12)"; g.fillRect(r() * 512, r() * 512, 6, 60 + 80 * r()); }
});
const map = () => ctex("ww1Map", 1024, 768, (g, r) => {
  g.fillStyle = "#efe2c0"; g.fillRect(0, 0, 1024, 768); g.strokeStyle = "#5a4a3a"; g.lineWidth = 14; g.strokeRect(7, 7, 1010, 754);
  g.strokeStyle = "#8aa6c0"; g.lineWidth = 10; g.beginPath(); g.moveTo(60, 500); g.bezierCurveTo(300, 420, 600, 560, 960, 380); g.stroke();
  g.strokeStyle = "#c0282c"; g.lineWidth = 8; g.setLineDash([24, 12]); g.beginPath(); g.moveTo(520, 60); for (let y = 60; y < 720; y += 40) g.lineTo(520 + 30 * Math.sin(y / 60) + (r() - 0.5) * 10, y); g.stroke(); g.setLineDash([]);
  g.fillStyle = "#3a2a20"; g.font = "800 46px Montserrat, Arial, sans-serif"; g.fillText("SOMME", 600, 330); g.fillText("ALBERT", 300, 600);
  for (let i = 0; i < 14; i++) { g.fillStyle = "#6a8a5a"; g.beginPath(); g.arc(r() * 1024, r() * 768, 12, 0, 7); g.fill(); }
});
const frontPage = (title: string, head: string) => ctex("ww1FP" + title, 512, 700, (g, r) => {
  g.fillStyle = "#efe8d6"; g.fillRect(0, 0, 512, 700); g.fillStyle = "#1e1a18"; g.textAlign = "center";
  g.font = "900 54px Georgia, serif"; g.fillText(title, 256, 70); g.fillRect(20, 90, 472, 5);
  g.font = "900 46px Montserrat, Arial, sans-serif"; head.split("|").forEach((l, i) => g.fillText(l, 256, 160 + i * 52));
  for (let c = 0; c < 3; c++) for (let l = 0; l < 22; l++) { g.fillStyle = "rgba(40,36,32,0.55)"; g.fillRect(28 + c * 158, 290 + l * 17, 130 - (r() < 0.2 ? 40 : 0), 7); }
});
const shopfront = () => ctex("ww1Shops", 2048, 1024, (g, r) => {
  const names = ["TEA ROOMS", "TOBACCONIST", "PRINTERS", "CHEMIST", "OUTFITTERS"];
  const walls = ["#8a4a3a", "#5a4a3a", "#3f5a4a", "#6a4a5a", "#4a4a5a"];
  for (let i = 0; i < 5; i++) {
    const x = i * 410; g.fillStyle = walls[i]; g.fillRect(x, 0, 410, 1024);
    g.fillStyle = "rgba(0,0,0,0.2)"; for (let y = 0; y < 560; y += 22) g.fillRect(x, y, 410, 3);
    for (let k = 0; k < 3; k++) { g.fillStyle = "#e9e2d0"; g.fillRect(x + 40 + k * 120, 80, 90, 150); g.fillStyle = "#7a9ab8"; g.fillRect(x + 48 + k * 120, 88, 74, 134); g.fillStyle = "#e9e2d0"; g.fillRect(x + 82 + k * 120, 88, 6, 134); g.fillRect(x + 48 + k * 120, 150, 74, 6); }
    for (let k = 0; k < 3; k++) { g.fillStyle = "#e9e2d0"; g.fillRect(x + 40 + k * 120, 300, 90, 150); g.fillStyle = "#6a8aa8"; g.fillRect(x + 48 + k * 120, 308, 74, 134); }
    g.fillStyle = "#1e2a22"; g.fillRect(x + 10, 560, 390, 80); g.fillStyle = "#e9c46a"; g.font = "800 44px Georgia, serif"; g.textAlign = "center"; g.fillText(names[i], x + 205, 616);
    g.fillStyle = "#2a2420"; g.fillRect(x + 10, 640, 390, 384); g.fillStyle = "#c9b48a"; g.fillRect(x + 30, 660, 230, 300); g.fillStyle = "#8aa0b0"; g.fillRect(x + 40, 670, 210, 280);
    g.fillStyle = "#3a2a20"; g.fillRect(x + 290, 680, 90, 344); g.fillStyle = "#d9b25a"; g.beginPath(); g.arc(x + 365, 860, 7, 0, 7); g.fill();
    for (let k = 0; k < 7; k++) { g.fillStyle = ["#c0282c", "#e9c46a", "#4a7a5a", "#f4efe4"][k % 4]; g.fillRect(x + 50 + k * 28, 900 - 20 * r(), 22, 40); }
  }
});
const cafeFacade = () => ctex("ww1Cafe", 2048, 1024, (g) => {
  g.fillStyle = "#e6d6b4"; g.fillRect(0, 0, 2048, 1024);
  g.fillStyle = "rgba(160,130,90,0.35)"; for (let y = 0; y < 1024; y += 64) g.fillRect(0, y, 2048, 4);
  for (let k = 0; k < 6; k++) { const x = 90 + k * 330; g.fillStyle = "#f4efe4"; g.fillRect(x - 10, 60, 200, 300); g.fillStyle = "#6f8fae"; g.fillRect(x, 70, 180, 280); g.fillStyle = "#3f6a4a"; g.fillRect(x - 60, 70, 50, 280); g.fillRect(x + 190, 70, 50, 280); g.fillStyle = "#2a2420"; g.fillRect(x - 20, 360, 220, 16); for (let b = 0; b < 8; b++) g.fillRect(x - 10 + b * 28, 376, 6, 50); }
  g.fillStyle = "#2a3a2e"; g.fillRect(0, 520, 2048, 110); g.fillStyle = "#f2d27a"; g.font = "900 84px Georgia, serif"; g.textAlign = "center"; g.fillText("CAFÉ DU COMMERCE", 1024, 605);
  for (let k = 0; k < 5; k++) { const x = 80 + k * 400; g.fillStyle = "#3a2a20"; g.fillRect(x, 650, 320, 374); g.fillStyle = "#c9a26a"; g.fillRect(x + 20, 670, 280, 330); g.fillStyle = "#e8d9a8"; g.fillRect(x + 30, 680, 260, 200); }
});
const awning = () => ctex("ww1Awning", 512, 256, (g) => { for (let x = 0; x < 512; x += 64) { g.fillStyle = (x / 64) % 2 ? "#f4efe4" : "#b8322e"; g.fillRect(x, 0, 64, 256); } g.fillStyle = "rgba(0,0,0,0.15)"; g.fillRect(0, 220, 512, 36); });
const eiffel = () => ctex("ww1Eiffel", 512, 1024, (g) => {
  g.clearRect(0, 0, 512, 1024); g.strokeStyle = "#6a6a7a"; g.fillStyle = "#6a6a7a"; g.lineWidth = 10;
  const L = (y: number) => 30 + 220 * Math.pow(1 - y / 1024, 0.18) * 0 + 226 * Math.pow((y - 40) / 984, 2.2);
  g.beginPath(); for (let y = 40; y <= 1010; y += 10) g.lineTo(256 - L(y), y); for (let y = 1010; y >= 40; y -= 10) g.lineTo(256 + L(y), y); g.closePath(); g.fill();
  g.globalCompositeOperation = "destination-out"; g.beginPath(); g.ellipse(256, 1024, 120, 170, 0, Math.PI, 0); g.fill();
  for (let y = 300; y < 900; y += 46) { g.lineWidth = 6; g.beginPath(); g.moveTo(256 - L(y) * 0.6, y); g.lineTo(256 + L(y + 40) * 0.6, y + 40); g.stroke(); g.beginPath(); g.moveTo(256 + L(y) * 0.6, y); g.lineTo(256 - L(y + 40) * 0.6, y + 40); g.stroke(); }
  g.globalCompositeOperation = "source-over"; g.fillStyle = "#5a5a6a"; g.fillRect(256 - L(620) - 10, 610, 2 * L(620) + 20, 20); g.fillRect(256 - L(340) - 8, 330, 2 * L(340) + 16, 16); g.fillRect(250, 0, 12, 50);
});
const rainTex = () => ctex("ww1Rain", 512, 512, (g, r) => { g.clearRect(0, 0, 512, 512); g.strokeStyle = "rgba(210,225,255,0.55)"; g.lineWidth = 2; for (let i = 0; i < 260; i++) { const x = r() * 512, y = r() * 512, l = 20 + 30 * r(); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + l); g.stroke(); } });
const roofsView = () => D.windowView("street");

// ---------------- primitives ----------------
let _puff: THREE.CanvasTexture | null = null;
const puffMat = (c: string, a: number) => {
  if (!_puff) { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const gg = cv.getContext("2d")!; let s = 11; const rr = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 9; i++) { const x = 128 + (rr() - 0.5) * 90, y = 128 + (rr() - 0.5) * 70, rad = 50 + 30 * rr(), gr = gg.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, "rgba(255,255,255,0.75)"); gr.addColorStop(1, "rgba(255,255,255,0)"); gg.fillStyle = gr; gg.fillRect(0, 0, 256, 256); }
    _puff = new THREE.CanvasTexture(cv); _puff.colorSpace = THREE.SRGBColorSpace; }
  return new THREE.MeshBasicMaterial({ map: _puff, color: new THREE.Color(c), transparent: true, opacity: a, depthWrite: false, fog: false });
};
const sky = (p: THREE.Object3D, X: number, t: THREE.Texture, z = -46, w = 140, h = 56, y = 12) => {
  const m = put(p, new THREE.PlaneGeometry(w, h), basic({ map: t }), X, y, z, { cast: false }); m.receiveShadow = false; return m;
};
const wirePost = (p: THREE.Object3D, x: number, y: number, z: number, h = 0.9) => cyl(p, 0.025, 0.03, h, "#4a3a2a", x, y + h / 2, z, { rz: (Math.sin(x * 7) * 0.15) }, 6);
const wireRun = (p: THREE.Object3D, x0: number, x1: number, y: number, z: number, n: number) => {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= n * 8; i++) { const t = i / (n * 8), a = t * n * Math.PI * 2; pts.push(new THREE.Vector3(lerp(x0, x1, t), y + 0.25 * Math.sin(a), z + 0.18 * Math.cos(a))); }
  const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: "#2a2420" })); p.add(l);
  for (let k = 0; k <= n; k++) wirePost(p, lerp(x0, x1, k / n), y - 0.45, z, 0.95);
};
const sandbagRow = (p: THREE.Object3D, x0: number, x1: number, y: number, z: number, c = "#b9a578") => {
  for (let x = x0, i = 0; x < x1; x += 0.56, i++) { const b = put(p, new THREE.CapsuleGeometry(0.13, 0.32, 4, 10), col(i % 3 ? c : "#a8946a"), x + 0.28, y, z + 0.03 * Math.sin(i * 2.1), { rz: Math.PI / 2 }); b.scale.set(1, 1, 0.75); }
};
const stump = (p0: THREE.Object3D, x: number, z: number, h: number, s = 1) => {
  const p = new THREE.Group(); p.position.set(x, 0, z); p0.add(p);
  cyl(p, 0.09 * s, 0.16 * s, h, "#3a2e26", 0, h / 2, 0, {}, 8);
  for (let k = 0; k < 3; k++) { const br = cyl(p, 0.02 * s, 0.04 * s, 0.6 * s, "#3a2e26", 0, h * (0.55 + 0.15 * k), 0, { rz: (k % 2 ? 1 : -1) * (0.7 + 0.2 * k), ry: k * 2 }, 6); br.position.x += (k % 2 ? -0.18 : 0.18) * s; }
  put(p, new THREE.ConeGeometry(0.1 * s, 0.25 * s, 6), col("#4a3a2e"), 0.02, h + 0.1 * s, 0, { rz: 0.4 });
  return p;
};
const crater = (p: THREE.Object3D, x: number, z: number, r: number) => {
  put(p, new THREE.CircleGeometry(r, 24), col("#3a2c1e"), x, 0.012, z, { rx: -Math.PI / 2, cast: false });
  put(p, new THREE.CircleGeometry(r * 0.55, 20), lam({ color: "#5f6a72" }), x, 0.016, z, { rx: -Math.PI / 2, cast: false });
  const t = put(p, new THREE.TorusGeometry(r, r * 0.22, 6, 24), col("#6a543a"), x, 0.02, z, { rx: -Math.PI / 2 }); t.scale.set(1, 1, 0.5);
};
const poplar = (p: THREE.Object3D, x: number, z: number, h: number, c = "#3f5a2e") => {
  cyl(p, 0.07, 0.11, h * 0.3, "#4a3a2a", x, h * 0.15, z, {}, 7);
  const b = ball(p, 0.55, col(c), x, h * 0.6, z); b.scale.set(1, h / 1.5, 1);
};
const lampPost = (p: THREE.Object3D, x: number, z: number) => {
  cyl(p, 0.05, 0.07, 3.2, "#1e2420", x, 1.6, z, {}, 8); box(p, 0.3, 0.36, 0.3, "#1e2420", x, 3.35, z);
  put(p, new THREE.BoxGeometry(0.22, 0.26, 0.22), basic({ color: new THREE.Color(1.6, 1.4, 0.9) }), x, 3.35, z, { cast: false });
  put(p, new THREE.ConeGeometry(0.26, 0.2, 4), col("#1e2420"), x, 3.62, z, { ry: Math.PI / 4 });
};
const chair = (p: THREE.Object3D, x: number, z: number, c = "#6b4a2a", ry = 0) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g);
  box(g, 0.42, 0.04, 0.42, c, 0, 0.45, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(g, 0.02, 0.02, 0.45, c, sx * 0.18, 0.225, sz * 0.18, {}, 6);
  box(g, 0.42, 0.42, 0.04, c, 0, 0.68, -0.2); return g;
};
const candleAt = (p: THREE.Object3D, x: number, y: number, z: number, glows: THREE.Mesh[]) => {
  cyl(p, 0.025, 0.025, 0.12, "#f4ecd6", x, y + 0.06, z, {}, 8);
  const fl = ball(p, 0.02, basic({ color: new THREE.Color(3.2, 2.4, 1.0) }), x, y + 0.15, z, { cast: false }); fl.scale.set(0.7, 1.4, 0.7);
  const gl = put(p, new THREE.PlaneGeometry(0.9, 0.9), glowCard(0.5, "255,190,110"), x, y + 0.15, z + 0.02, { cast: false }); gl.layers.set(NOINK);
  glows.push(gl, fl);
};
export const makeBike = () => {
  const g = new THREE.Group();
  const frame = "#2a2a30";
  for (const s of [-1, 1]) { const w = put(g, new THREE.TorusGeometry(0.32, 0.025, 6, 28), col("#1a1a1e"), s * 0.52, 0.34, 0); w.castShadow = true;
    for (let k = 0; k < 4; k++) cyl(g, 0.005, 0.005, 0.62, "#9a9aa4", s * 0.52, 0.34, 0, { rz: (k * Math.PI) / 4 }, 4); }
  const bar = (x0: number, y0: number, x1: number, y1: number, r = 0.018) => { const L = Math.hypot(x1 - x0, y1 - y0); cyl(g, r, r, L, frame, (x0 + x1) / 2, (y0 + y1) / 2, 0, { rz: Math.atan2(x0 - x1, y1 - y0) }, 6); };
  bar(-0.52, 0.34, -0.08, 0.36); bar(-0.08, 0.36, 0.38, 0.72); bar(-0.08, 0.36, -0.15, 0.78); bar(-0.15, 0.74, 0.38, 0.72); bar(0.52, 0.34, 0.38, 0.86); bar(-0.52, 0.34, -0.15, 0.76);
  box(g, 0.2, 0.05, 0.1, "#4a2e1e", -0.17, 0.81, 0); cyl(g, 0.015, 0.015, 0.46, frame, 0.38, 0.88, 0, { rx: Math.PI / 2 }, 6);
  box(g, 0.26, 0.14, 0.2, "#7a5a3a", 0.5, 0.82, 0); // front basket
  return g;
};

type Puff = { m: THREE.Mesh; x: number; y: number; z: number; s: number; v: number; ph: number };
const makePuffs = (p: THREE.Object3D, n: number, c: string, X: number, xs: number, z0: number, zs: number, seed = 3): Puff[] => {
  let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const out: Puff[] = [];
  for (let i = 0; i < n; i++) { const m = put(p, new THREE.PlaneGeometry(1, 1), puffMat(c, 0.4), 0, 0, 0, { cast: false }); m.layers.set(NOINK); m.renderOrder = 3;
    out.push({ m, x: X + (r() - 0.5) * xs, y: 0.4 + r() * 1.5, z: z0 - r() * zs, s: 2.5 + r() * 4, v: 0.006 + r() * 0.008, ph: r() * 6 }); }
  return out;
};
const drift = (ps: Puff[], f: number, cam: THREE.Camera, on: boolean, k = 0.4) => {
  for (const q of ps) { q.m.visible = on; if (!on) continue; const t = (f * q.v + q.ph) % 3;
    q.m.position.set(q.x + 0.3 * Math.sin(f / 40 + q.ph), q.y + t * 1.6, q.z); q.m.quaternion.copy(cam.quaternion);
    const sc = q.s * (0.8 + 0.3 * t); q.m.scale.set(sc, sc, 1); (q.m.material as THREE.MeshBasicMaterial).opacity = k * Math.min(1, t * 2) * Math.max(0, 1 - t / 3); }
};

// ---------------- insert cards ----------------
const paper = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, c = "#efe4c4") => { g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(x + 10, y + 12, w, h); g.fillStyle = c; g.fillRect(x, y, w, h); g.strokeStyle = "#241726"; g.lineWidth = 8; g.strokeRect(x, y, w, h); };
const hand = (g: CanvasRenderingContext2D, x: number, y: number, ang: number, cuff = "#8a7a4a", skin = "#f2cfae", s = 1) => {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.fillStyle = cuff; g.strokeStyle = "#241726"; g.lineWidth = 9; g.beginPath(); g.roundRect(-70, 120, 140, 260, 20); g.fill(); g.stroke();
  g.fillStyle = skin; g.beginPath(); g.ellipse(0, 70, 78, 90, 0, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(-62 + i * 34, -60 + Math.abs(i - 1.5) * 10, 28, 90, 14); g.fill(); g.stroke(); }
  g.beginPath(); g.roundRect(60, 20, 70, 30, 15); g.fill(); g.stroke(); g.restore();
};
/** WWII pack hook: inserts whose key starts with "w2_" are drawn by sets_ww2.ts (set at build time, avoids an import cycle) */
export const INSERT_EXT: { fn?: (g: CanvasRenderingContext2D, k: string, t: number, f: number) => void } = {};
export const drawInsert = (g: CanvasRenderingContext2D, k: string, t: number, f: number) => {
  if ((k.startsWith("w2_") || k.startsWith("c6_")) && INSERT_EXT.fn) return INSERT_EXT.fn(g, k, t, f);
  g.clearRect(0, 0, 1024, 1024); g.lineJoin = "round";
  const txt = (s: string, x: number, y: number, size: number, c = "#241726", font = "Georgia, serif", w = 800) => { g.fillStyle = c; g.font = `${w} ${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y); };
  if (k === "paybook") { // Army Book 64 open in a gloved hand: name page
    hand(g, 830, 560, -0.5); paper(g, 150, 170, 720, 640, "#e8dcb8");
    g.fillStyle = "#8a7a62"; g.fillRect(500, 170, 8, 640);
    txt("SOLDIER'S", 320, 250, 46); txt("PAY BOOK", 320, 305, 46); txt("ARMY BOOK 64", 320, 370, 30, "#5a4a3a");
    for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(90,74,58,0.5)"; g.fillRect(200, 440 + i * 50, 240, 6); }
    txt("No. 2049", 690, 250, 38, "#5a4a3a"); txt("RANK", 690, 330, 30, "#5a4a3a"); txt("PRIVATE", 690, 380, 58, "#1e2a5a", "'Permanent Marker', Georgia, serif", 900);
    txt("NAME", 690, 470, 30, "#5a4a3a"); txt("DENIS", 690, 535, 70, "#1e2a5a", "'Permanent Marker', Georgia, serif", 900); txt("SMITH", 690, 620, 70, "#1e2a5a", "'Permanent Marker', Georgia, serif", 900);
    txt("1st Bn. BEF", 690, 720, 30, "#5a4a3a");
  } else if (k === "coins") { // open palm, a few coins, no papers
    const sk = "#f2cfae"; g.fillStyle = "#2f3d5c"; g.strokeStyle = "#241726"; g.lineWidth = 10; g.beginPath(); g.roundRect(380, 760, 280, 300, 30); g.fill(); g.stroke();
    g.fillStyle = sk; g.beginPath(); g.ellipse(520, 560, 250, 230, 0, 0, 7); g.fill(); g.stroke();
    for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(330 + i * 92, 200 + Math.abs(i - 1.5) * 26, 76, 220, 38); g.fill(); g.stroke(); }
    g.beginPath(); g.roundRect(700, 430, 220, 80, 40); g.fill(); g.stroke();
    g.strokeStyle = "rgba(180,120,100,0.6)"; g.lineWidth = 6; g.beginPath(); g.arc(520, 600, 150, 3.6, 5.6); g.stroke();
    for (const [x, y, c] of [[460, 560, "#c98a4a"], [570, 610, "#b8b8c0"], [520, 500, "#c98a4a"]] as const) { g.fillStyle = c; g.strokeStyle = "#241726"; g.lineWidth = 8; g.beginPath(); g.ellipse(x, y, 52, 46, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = "rgba(60,40,20,0.5)"; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, 34, 30, 0, 0, 7); g.stroke(); }
  } else if (k === "polish") { // tin of black shoe polish, a finger dips in (t 0..1). Fix 6b: opaque painted background so the card
    // can fill the frame (dress ins.s ~2.1); everything that must read sits in the centre strip x 300..724, y 130..894 that a
    // 9:16 frame sees of the square card.
    const sky = g.createLinearGradient(0, 0, 0, 330); sky.addColorStop(0, "#c9b48e"); sky.addColorStop(1, "#b9a27a"); g.fillStyle = sky; g.fillRect(0, 0, 1024, 330); // wallpaper
    for (let x = 20; x < 1024; x += 96) for (let y = 30; y < 320; y += 110) { g.fillStyle = "#9a6a5a"; g.beginPath(); g.arc(x + ((y / 110) % 2) * 48, y, 9, 0, 7); g.fill(); }
    g.fillStyle = "#6b4a2a"; g.fillRect(0, 330, 1024, 694); // washstand top (wood)
    for (let y = 360; y < 1024; y += 70) { g.fillStyle = "rgba(60,36,18,0.45)"; g.fillRect(0, y, 1024, 5); }
    for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(140,100,60,0.25)"; g.fillRect((i * 173) % 1024, 380 + (i * 71) % 600, 160, 4); }
    g.fillStyle = "#4a3018"; g.fillRect(0, 322, 1024, 14);
    g.lineWidth = 10; g.strokeStyle = "#241726";
    const cx = 512, top = 610, rx = 196, ry = 74, sideH = 92;
    g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(cx + 18, top + sideH + 18, rx + 10, ry, 0, 0, 7); g.fill(); // shadow
    g.fillStyle = "#b8242a"; g.beginPath(); g.moveTo(cx - rx, top); g.lineTo(cx - rx, top + sideH); g.ellipse(cx, top + sideH, rx, ry, 0, Math.PI, 0, true); g.lineTo(cx + rx, top); g.closePath(); g.fill(); g.stroke(); // tin side
    txt("SHOE POLISH", cx, top + sideH + 22, 40, "#f4e6c0", "Montserrat, Arial, sans-serif", 900);
    g.fillStyle = "#d8343a"; g.beginPath(); g.ellipse(cx, top, rx, ry, 0, 0, 7); g.fill(); g.stroke(); // rim
    g.fillStyle = "#141010"; g.beginPath(); g.ellipse(cx, top + 4, rx - 26, ry - 14, 0, 0, 7); g.fill(); // the black polish
    g.fillStyle = "rgba(255,255,255,0.22)"; g.beginPath(); g.ellipse(cx - 60, top - 14, 70, 14, -0.15, 0, 7); g.fill();
    // lid leaning behind the tin, label up
    g.fillStyle = "#c0282c"; g.beginPath(); g.ellipse(395, 470, 118, 104, -0.25, 0, 7); g.fill(); g.stroke();
    g.fillStyle = "#e9c46a"; g.beginPath(); g.ellipse(395, 470, 80, 70, -0.25, 0, 7); g.fill();
    txt("BLACK", 395, 470, 34, "#241726", "Montserrat, Arial, sans-serif", 900);
    // hand from the top right: cream shirt sleeve, fist, index finger pointing down into the polish
    const dip = Math.sin(Math.PI * Math.min(1, t * 1.25)), fy = 250 + 225 * dip; // fist centre y; fingertip = fy + 208
    const fx = 548;
    g.fillStyle = "#efe6d2"; g.beginPath(); g.moveTo(fx + 30, fy - 40); g.lineTo(fx + 150, fy - 60); g.lineTo(fx + 250, fy - 420); g.lineTo(fx + 110, fy - 440); g.closePath(); g.fill(); g.stroke(); // sleeve
    g.fillStyle = "#d9cdb4"; g.beginPath(); g.moveTo(fx + 22, fy - 34); g.lineTo(fx + 156, fy - 58); g.lineTo(fx + 166, fy - 96); g.lineTo(fx + 36, fy - 76); g.closePath(); g.fill(); g.stroke(); // cuff
    const sk = "#f2cfae";
    g.fillStyle = sk; g.beginPath(); g.roundRect(fx - 52, fy + 40, 44, 168, 22); g.fill(); g.stroke(); // index finger
    if (t > 0.42) { g.fillStyle = "#141010"; g.beginPath(); g.roundRect(fx - 50, fy + 150, 40, 56, 20); g.fill(); } // polish on the fingertip
    g.fillStyle = sk; g.beginPath(); g.ellipse(fx + 36, fy + 10, 92, 78, -0.2, 0, 7); g.fill(); g.stroke(); // fist
    g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(fx + 4 + i * 30, fy + 50); g.lineTo(fx + 14 + i * 30, fy + 82); g.stroke(); } // knuckles
    g.lineWidth = 10; g.fillStyle = sk; g.beginPath(); g.roundRect(fx - 46, fy - 34, 74, 40, 20); g.fill(); g.stroke(); // thumb
    if (fy + 208 > top) { // fingertip below the rim line: redraw the front lip over it so the finger goes INTO the tin
      g.lineWidth = 26; g.strokeStyle = "#d8343a"; g.beginPath(); g.ellipse(cx, top, rx - 13, ry - 7, 0, 0.15, Math.PI - 0.15); g.stroke();
      g.lineWidth = 10; g.strokeStyle = "#241726"; g.beginPath(); g.ellipse(cx, top, rx, ry, 0, 0.1, Math.PI - 0.1); g.stroke();
    }
  } else if (k === "stamp") { // rubber stamp slams onto a forged pass at t ~ 0.5
    paper(g, 170, 330, 680, 560, "#efe6cc"); txt("LAISSEZ-PASSER", 510, 420, 54); txt("Pte. DENIS SMITH", 510, 500, 42, "#1e2a5a", "'Permanent Marker', Georgia, serif");
    for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(90,74,58,0.45)"; g.fillRect(230, 570 + i * 44, 520 - (i % 2) * 120, 6); }
    const down = t > 0.5;
    if (down) { g.save(); g.translate(560, 700); g.rotate(-0.15); g.strokeStyle = "rgba(190,30,40,0.9)"; g.lineWidth = 14; g.strokeRect(-170, -70, 340, 140); txt("APPROVED", 0, 0, 62, "rgba(190,30,40,0.9)", "Montserrat, Arial, sans-serif", 900); g.restore(); }
    const sy = down ? 560 - 40 * Math.max(0, 1 - (t - 0.5) * 6) : 120 + 440 * Math.pow(t / 0.5, 3);
    g.fillStyle = "#6b3f24"; g.strokeStyle = "#241726"; g.lineWidth = 10; g.beginPath(); g.ellipse(560, sy - 230, 60, 60, 0, 0, 7); g.fill(); g.stroke();
    g.fillRect(535, sy - 190, 50, 120); g.strokeRect(535, sy - 190, 50, 120); g.fillStyle = "#3a2a20"; g.fillRect(400, sy - 70, 320, 70); g.strokeRect(400, sy - 70, 320, 70);
  } else if (k === "affidavit") { // pen signs at the bottom (t 0..1 = signature progress)
    paper(g, 140, 120, 740, 860, "#f1ead6"); txt("AFFIDAVIT", 510, 200, 60);
    for (let i = 0; i < 11; i++) { g.fillStyle = "rgba(60,50,40,0.5)"; g.fillRect(200, 280 + i * 42, 620 - (i % 3) * 90, 7); }
    g.fillStyle = "#241726"; g.fillRect(200, 860, 360, 5);
    g.strokeStyle = "#1e2a5a"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); const n = Math.floor(40 * t); let px = 210, py = 840;
    for (let i = 0; i <= n; i++) { px = 210 + i * 8.5; py = 840 - 22 * Math.sin(i * 0.9) - 8 * Math.sin(i * 2.3); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
    g.save(); g.translate(px, py); g.rotate(0.5); g.fillStyle = "#2a2430"; g.strokeStyle = "#241726"; g.lineWidth = 7; g.beginPath(); g.roundRect(-14, -330, 28, 320, 12); g.fill(); g.stroke(); g.fillStyle = "#c9a24a"; g.beginPath(); g.moveTo(-12, -12); g.lineTo(12, -12); g.lineTo(0, 16); g.fill(); g.stroke(); g.restore();
    hand(g, px + 140, py - 120, 0.5, "#8a7a4a", "#f2cfae", 0.9);
  } else if (k === "hands") { // two hands trembling (shake by frame)
    const j = (i: number) => 9 * Math.sin(f * 2.7 + i * 1.9);
    hand(g, 360 + j(1), 520 + j(2), -0.25); hand(g, 680 + j(3), 520 + j(4), 0.25);
    g.strokeStyle = "rgba(36,23,38,0.7)"; g.lineWidth = 6; for (const x of [200, 840]) for (let k2 = 0; k2 < 3; k2++) { g.beginPath(); g.arc(x, 360 + k2 * 40, 30 + k2 * 14, x < 500 ? 2.4 : -0.6, x < 500 ? 3.8 : 0.8); g.stroke(); }
  } else if (k === "uniform") { // khaki uniform laid out flat (seen from above)
    const kh = "#8a7a4a", ink = "#241726"; g.lineWidth = 9; g.strokeStyle = ink;
    g.fillStyle = kh; g.beginPath(); g.moveTo(330, 160); g.lineTo(690, 160); g.lineTo(880, 330); g.lineTo(820, 400); g.lineTo(700, 320); g.lineTo(700, 560); g.lineTo(320, 560); g.lineTo(320, 320); g.lineTo(200, 400); g.lineTo(140, 330); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#c9a24a"; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(512, 220 + i * 90, 13, 0, 7); g.fill(); g.stroke(); }
    for (const x of [400, 620]) { g.fillStyle = "#7a6c40"; g.fillRect(x - 50, 260, 100, 70); g.strokeRect(x - 50, 260, 100, 70); }
    g.fillStyle = "#6f6338"; g.beginPath(); g.moveTo(350, 600); g.lineTo(670, 600); g.lineTo(690, 960); g.lineTo(540, 960); g.lineTo(512, 700); g.lineTo(484, 960); g.lineTo(334, 960); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#7a6c42"; for (const x of [130, 880]) { g.beginPath(); g.ellipse(x, 760, 50, 150, x < 500 ? 0.2 : -0.2, 0, 7); g.fill(); g.stroke(); }
    g.fillStyle = "#6f6c48"; g.beginPath(); g.ellipse(160, 140, 110, 90, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(160, 140, 70, 56, 0, 0, 7); g.stroke();
  }
};

export type WW1H = {
  trench: { night: THREE.Mesh; day: THREE.Mesh; flare: THREE.Mesh; burst: Puff[] }; nml: { helmets: THREE.Group; smoke: Puff[] };
  glows: THREE.Mesh[]; road: { fr: THREE.Group; so: THREE.Group; skyF: THREE.Mesh; skyS: THREE.Mesh; smoke: Puff[] };
  bus: THREE.Group; door: THREE.Group; rain: THREE.Mesh[]; rainT: THREE.Texture[];
  bike: THREE.Group; ins: Flat; hair: Flat; bundle: THREE.Group; irChair: THREE.Group;
};

export const buildWW1 = (sets: THREE.Group[], kit: Kit, SX: number[], root: THREE.Object3D): WW1H => {
  void kit;
  const glows: THREE.Mesh[] = [];
  // ======== 11 trench ========
  let p = sets[11], X = SX[11];
  const night = sky(p, X, skyTex("night")), dayS = sky(p, X, skyTex("grey")); dayS.visible = false;
  put(p, new THREE.PlaneGeometry(90, 60), lam({ map: rep(mud(), 12, 8) }), X, 2.3, -33.2, { rx: -Math.PI / 2, cast: false }); // ground above, behind the parapet
  put(p, new THREE.PlaneGeometry(30, 8), lam({ map: rep(mud(), 6, 2) }), X, 0.0, -0.4, { rx: -Math.PI / 2, cast: false }); // trench floor
  const sb = lam({ map: rep(sandbags("ww1SB", "#b9a578"), 6, 2) });
  box(p, 16, 2.3, 0.3, sb, X, 1.15, -3.35, { cast: false }); // front wall (fire bay)
  box(p, 16, 0.45, 0.55, lam({ map: rep(sandbags("ww1SB2", "#a8946a"), 8, 0.5) }), X, 0.225, -2.95); // fire-step
  for (let x = -7.5; x < 7.6; x += 1.5) { box(p, 0.12, 2.4, 0.12, "#5a4430", X + x, 1.2, -3.15); }
  for (let x = -7.6; x < 7.6; x += 0.5) box(p, 0.42, 0.04, 1.6, x % 1 ? "#7a5a3a" : "#6b4e32", X + x + 0.25, 0.03, -1.7, { cast: false }); // duckboards
  sandbagRow(p, X - 8, X + 8, 2.42, -3.3); sandbagRow(p, X - 8, X + 8, 2.66, -3.4, "#a8946a");
  for (const s of [-1, 1]) box(p, 0.4, 2.6, 4.2, sb, X + s * 8.1, 1.3, -1.5); // traverses closing the bay
  // no parados: the vertical cameras sit 3-4.5 m in front of the fire-step (z up to +4.5), a rear wall would block them
  wireRun(p, X - 9, X + 9, 3.15, -5.2, 12); wireRun(p, X - 10, X + 10, 3.1, -8.5, 10);
  for (const [x, z] of [[-4, -12], [3, -15], [8, -11], [-9, -18]] as const) stump(p, X + x, z, 2.2 + Math.abs(x) * 0.08).position.y += 2.3;
  box(p, 0.5, 0.35, 0.35, "#5a4a2a", X - 2.6, 0.62, -2.9); box(p, 0.5, 0.3, 0.35, "#5a4a2a", X + 3.2, 0.6, -2.85); // ammo boxes on the step
  cyl(p, 0.18, 0.18, 0.5, "#4a4a3a", X + 4.6, 0.25, -2.3); // water can
  const ll = new THREE.Group(); ll.position.set(X - 1.2, 1.9, -3.1); p.add(ll); box(ll, 0.12, 0.18, 0.12, "#2a2a24", 0, 0, 0); put(ll, new THREE.BoxGeometry(0.08, 0.12, 0.08), basic({ color: new THREE.Color(2.6, 1.9, 0.9) }), 0, 0, 0.02, { cast: false });
  const lg = put(ll, new THREE.PlaneGeometry(1.3, 1.3), glowCard(0.45, "255,190,110"), 0, 0, 0.1, { cast: false }); lg.layers.set(NOINK); glows.push(lg);
  const flare = put(p, new THREE.PlaneGeometry(9, 9), glowCard(0.8, "255,240,200"), X + 4, 11, -22, { cast: false }); flare.layers.set(NOINK);
  ball(flare, 0.18, basic({ color: new THREE.Color(4, 3.8, 3) }), 0, 0, 0.1, { cast: false });
  const burst = makePuffs(p, 14, "#6a543a", X, 4, -4, 4, 17);
  // ======== 12 no man's land ========
  p = sets[12]; X = SX[12];
  sky(p, X, skyTex("grey"), -60, 160, 60, 14);
  put(p, new THREE.PlaneGeometry(90, 70), lam({ map: rep(mud(), 14, 10) }), X, 0, -25, { rx: -Math.PI / 2, cast: false });
  for (const [x, z, r] of [[-3, -3, 1.4], [2.5, -6, 1.9], [-1, -10, 1.6], [5, -12, 2.2], [-6, -8, 1.8], [1, -14, 1.3], [-4, -15, 1.7], [7, -5, 1.5], [-8, -12, 2]] as const) crater(p, X + x, z, r);
  wireRun(p, X - 14, X + 14, 0.75, -4.2, 16); wireRun(p, X - 14, X + 14, 0.7, -9, 14);
  for (const [x, z, h] of [[-5, -6, 2.2], [3.6, -9.5, 1.6], [-2, -12.5, 2.6], [8, -8, 1.8]] as const) stump(p, X + x, z, h);
  box(p, 34, 1.1, 0.8, lam({ map: rep(sandbags("ww1SBG", "#8a8a6a"), 12, 0.6) }), X, 0.55, -16.4); sandbagRow(p, X - 17, X + 17, 1.2, -16.2, "#8a8a6a");
  const helmets = new THREE.Group(); p.add(helmets);
  // helmet line packed 0.75 m apart (fix 6b) so a vertical MED sees three of them; `germans: f0 | [f0, rise]`
  for (let i = 0; i < 7; i++) { const hx = X - 2.25 + i * 0.75 + 0.08 * Math.sin(i * 3), hg = new THREE.Group(); hg.position.set(hx, 0, -16.7); helmets.add(hg);
    const dome = ball(hg, 0.17, col("#5a5e52"), 0, 0, 0); dome.scale.set(1, 0.85, 1.05); box(hg, 0.36, 0.03, 0.1, "#4a4e44", 0, -0.08, 0.14, { cast: false });
    put(hg, new THREE.ConeGeometry(0.035, 0.16, 6), col("#8a8e80"), 0, 0.2, 0); ball(hg, 0.14, col("#e0ac82"), 0, -0.2, 0.06); } // pickelhaube (cloth-covered) + face below the rim
  sandbagRow(p, X - 10, X + 10, 0.13, 1.2); // our own parapet edge, foreground
  const smoke = makePuffs(p, 16, "#5a544e", X, 30, -8, 14, 23);
  // ======== 13 dugout ========
  p = sets[13]; X = SX[13];
  const pl = texLam(planksHD(), 3, 1.5, "#8a6a4a");
  shell(p, X, 4.6, -2.4, 2.4, 2.2, pl, lam({ map: rep(mud(), 3, 3) }), "#4a3420", false);
  box(p, 5, 0.1, 5, texLam(planksHD(), 3, 3, "#6a4e34"), X, 2.25, 0, { cast: false });
  for (const x of [-1.6, 0, 1.6]) { box(p, 0.16, 0.16, 4.8, "#4a3420", X + x, 2.12, 0); box(p, 0.14, 2.2, 0.14, "#4a3420", X + x, 1.1, -2.32); }
  box(p, 1.8, 0.1, 0.8, "#5a4430", X - 1.3, 0.6, -1.9); box(p, 1.8, 0.1, 0.8, "#5a4430", X - 1.3, 1.4, -1.9); // bunk
  box(p, 1.7, 0.08, 0.7, "#5a6248", X - 1.3, 0.68, -1.9); box(p, 1.7, 0.08, 0.7, "#6a5a48", X - 1.3, 1.48, -1.9);
  for (const sx of [-2.15, -0.45]) box(p, 0.08, 1.5, 0.08, "#4a3420", X + sx, 0.75, -1.55);
  box(p, 0.6, 0.45, 0.45, "#6b5034", X + 0.6, 0.225, -1.9); candleAt(p, X + 0.6, 0.45, -1.9, glows); // crate table + candle
  box(p, 0.5, 0.4, 0.4, "#5a4430", X - 0.2, 0.2, -1.5); // crate stool
  box(p, 1.2, 1.9, 0.5, lam({ map: rep(sandbags("ww1SB", "#b9a578"), 1, 1) }), X + 2.0, 0.95, -0.6); // doorway side
  put(p, new THREE.PlaneGeometry(0.9, 1.8), basic({ color: "#10121c" }), X + 2.28, 0.9, -1.5, { ry: -Math.PI / 2, cast: false });
  { const lt = new THREE.Group(); lt.position.set(X + 0.9, 1.75, -1.5); p.add(lt); box(lt, 0.14, 0.2, 0.14, "#2a2a24", 0, 0, 0); put(lt, new THREE.BoxGeometry(0.09, 0.13, 0.09), basic({ color: new THREE.Color(2.6, 1.8, 0.8) }), 0, 0, 0.03, { cast: false });
    const g2 = put(lt, new THREE.PlaneGeometry(1.6, 1.6), glowCard(0.4, "255,180,100"), 0, 0, 0.1, { cast: false }); g2.layers.set(NOINK); glows.push(g2); }
  box(p, 0.5, 0.35, 0.02, "#e9dcb8", X + 1.2, 1.3, -2.33, { cast: false }); // pinned letter
  // ======== 14 tunnel ========
  p = sets[14]; X = SX[14];
  const cl = lam({ map: rep(clay(), 6, 1.5) });
  box(p, 1.8, 0.1, 18, cl, X, -0.05, -6, { cast: false });
  for (const s of [-1, 1]) box(p, 0.2, 2.0, 18, cl, X + s * 0.9, 1.0, -6, { cast: false });
  box(p, 1.8, 0.2, 18, cl, X, 2.0, -6, { cast: false });
  put(p, new THREE.PlaneGeometry(2, 2.2), basic({ color: "#06060a" }), X, 1, -14.5, { cast: false });
  for (let z = 1.0, i = 0; z > -14; z -= 1.2, i++) { for (const s of [-1, 1]) box(p, 0.14, 1.9, 0.14, "#6a4a2a", X + s * 0.72, 0.95, z); box(p, 1.6, 0.14, 0.16, "#5a3e24", X, 1.86, z);
    if (i % 2 === 0) candleAt(p, X + (i % 4 ? 0.6 : -0.6), 1.1, z + 0.1, glows); }
  for (let z = 0; z > -13; z -= 0.6) box(p, 0.5, 0.03, 0.08, "#4a3420", X, 0.02, z, { cast: false }); // rail sleepers
  for (const s of [-1, 1]) box(p, 0.03, 0.03, 14, "#5a5a60", X + s * 0.2, 0.05, -6, { cast: false });
  box(p, 0.5, 0.35, 0.6, "#5a4430", X + 0.35, 0.18, -3.3); // spoil box / sandbags
  // ======== 15 interrogation ========
  p = sets[15]; X = SX[15];
  shell(p, X, 8, -3.6, 2.4, 3.2, texLam(wainscot(), 4, 1, "#ffffff"), texLam(planksHD(), 4, 4, "#9a6a44"), "#5a3e24");
  windowOn(p, X - 2.9, 1.9, -3.6, 1.1, 1.9, D.windowView("day"));
  for (const s of [-1, 1]) box(p, 0.35, 2.4, 0.06, "#7a2a2a", X - 2.9 + s * 0.8, 1.9, -3.5, { cast: false });
  put(p, new THREE.PlaneGeometry(1.6, 1.2), lam({ map: map() }), X + 1.6, 1.95, -3.53, { cast: false });
  box(p, 0.7, 0.9, 0.04, "#5a3e24", X + 3.2, 2.0, -3.55, { cast: false }); box(p, 0.55, 0.75, 0.02, "#6a6a5a", X + 3.2, 2.0, -3.52, { cast: false }); // portrait
  box(p, 6.4, 0.06, 0.9, "#3f6a4a", X, 0.55, -2.2); // baize table
  for (const sx of [-3, 3]) for (const sz of [-1, 1]) box(p, 0.08, 0.53, 0.08, "#5a3e24", X + sx, 0.265, -2.2 + sz * 0.38);
  box(p, 6.4, 0.12, 0.04, "#5a3e24", X, 0.5, -1.76, { cast: false });
  for (let i = 0; i < 9; i++) box(p, 0.22, 0.01, 0.3, "#efe6cc", X - 2.8 + i * 0.7, 0.585, -2.1 + 0.08 * Math.sin(i), { ry: 0.2 * Math.sin(i * 3), cast: false });
  cyl(p, 0.05, 0.06, 0.08, "#2a2430", X - 1.0, 0.62, -2.3); cyl(p, 0.05, 0.06, 0.08, "#2a2430", X + 1.4, 0.62, -2.3);
  // the witness chair (fix 6b, h04 stills round 1): it stood at z -0.9 turned to the table, so its back hid Dorothy from every
  // camera on the +z side. Now it faces the camera with its back BEHIND her (seat centre z -1.2, back z -1.4); dress
  // `nochair: true` hides it for shots without her (general CU, officers, affidavit insert).
  const irChair = chair(p, X + 0.0, -1.2, "#5a3e24", 0);
  // ======== 16 room ========
  p = sets[16]; X = SX[16];
  shell(p, X, 6, -2.8, 2.4, 2.8, texLam(wallpaper(), 6, 2.8), texLam(planksHD(), 3, 3, "#b88a5a"), "#6a4a2a");
  windowOn(p, X - 2.0, 1.6, -2.8, 0.9, 1.2, roofsView());
  for (const s of [-1, 1]) box(p, 0.25, 1.8, 0.05, "#c9b8a0", X - 2.0 + s * 0.62, 1.65, -2.72, { cast: false });
  { const bx = X + 1.4, bz = -1.9; box(p, 1.1, 0.35, 1.9, "#e9e2d0", bx, 0.45, bz); box(p, 1.1, 0.1, 1.9, "#d9d0bc", bx, 0.66, bz);
    for (const s of [-1, 1]) { box(p, 1.2, 0.05, 0.05, "#2a2a30", bx, 1.0, bz + s * 0.97); for (const sx of [-1, 1]) cyl(p, 0.025, 0.025, s < 0 ? 1.0 : 0.7, "#2a2a30", bx + sx * 0.56, s < 0 ? 0.5 : 0.35, bz + s * 0.97, {}, 6); }
    box(p, 0.7, 0.12, 0.35, "#f4efe4", bx, 0.77, bz - 0.7); }
  box(p, 0.7, 0.8, 0.45, "#7a5634", X - 0.5, 0.4, -2.5); cyl(p, 0.22, 0.14, 0.12, "#f4efe4", X - 0.5, 0.86, -2.45); cyl(p, 0.08, 0.1, 0.24, "#f4efe4", X - 0.75, 0.92, -2.55);
  box(p, 0.64, 0.84, 0.05, "#5a3e24", X - 0.5, 1.55, -2.74, { cast: false });
  put(p, new THREE.PlaneGeometry(0.54, 0.74), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.62, 0.72, 0.82) }), X - 0.5, 1.55, -2.71, { cast: false }); // mirror glass
  put(p, new THREE.PlaneGeometry(0.2, 0.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.9, 0.95, 1.0), transparent: true, opacity: 0.35 }), X - 0.62, 1.6, -2.705, { rz: 0.4, cast: false });
  chair(p, X - 1.3, -1.6, "#6b4a2a", 0.4);
  cyl(p, 0.28, 0.22, 0.35, "#b8945a", X + 0.2, 0.175, -2.4); box(p, 0.4, 0.1, 0.35, "#f4efe4", X + 0.2, 0.36, -2.4); box(p, 0.12, 0.08, 0.45, "#8a7a4a", X + 0.3, 0.4, -2.2, { ry: 0.6, rz: 0.3 }); // laundry basket + khaki sleeve
  // ======== 17 haystack ========
  p = sets[17]; X = SX[17];
  sky(p, X, skyTex("moon"));
  put(p, new THREE.PlaneGeometry(90, 60), lam({ map: rep(field("ww1Stub", "#4a5a32", "#6a6a3a"), 12, 8) }), X, 0, -20, { rx: -Math.PI / 2, cast: false });
  const hm = lam({ map: rep(hay(), 3, 2) });
  cyl(p, 1.6, 1.75, 1.5, hm, X - 0.9, 0.75, -3.4, {}, 20); put(p, new THREE.ConeGeometry(1.75, 1.4, 20), hm, X - 0.9, 2.2, -3.4);
  cyl(p, 1.2, 1.3, 1.1, hm, X + 4.5, 0.55, -7, {}, 16); put(p, new THREE.ConeGeometry(1.3, 1.0, 16), hm, X + 4.5, 1.6, -7);
  { const m = ball(p, 0.9, hm, X + 0.2, 0.0, -1.9); m.scale.set(1.5, 0.45, 0.8); }
  for (let i = 0; i < 9; i++) { const t = ball(p, 0.9 + 0.3 * Math.sin(i), col("#1e2a24"), X - 14 + i * 3.6, 0.8, -16 - (i % 3)); t.scale.set(1, 1.3, 1); }
  box(p, 2.4, 1.6, 1.6, "#2a2a30", X + 9, 0.8, -15); put(p, new THREE.ConeGeometry(1.9, 1.0, 4), col("#1e1e26"), X + 9, 2.1, -15, { ry: Math.PI / 4 });
  put(p, new THREE.PlaneGeometry(0.35, 0.4), basic({ color: new THREE.Color(2.4, 1.7, 0.8) }), X + 8.6, 0.9, -14.18, { cast: false });
  // ======== 18 road (french / somme) ========
  p = sets[18]; X = SX[18];
  const skyF = sky(p, X, skyTex("sunset"), -50, 180), skyS = sky(p, X, skyTex("grey"), -50, 180); skyS.visible = false;
  const fr = new THREE.Group(), so = new THREE.Group(); p.add(fr, so); so.visible = false;
  put(fr, new THREE.PlaneGeometry(120, 60), lam({ map: rep(field("ww1Field", "#8a9a48", "#c9b04a"), 16, 8) }), X, 0, -22, { rx: -Math.PI / 2, cast: false });
  put(so, new THREE.PlaneGeometry(120, 60), lam({ map: rep(mud(), 16, 8) }), X, 0, -22, { rx: -Math.PI / 2, cast: false });
  put(p, new THREE.PlaneGeometry(90, 1.6), lam({ map: rep(dirtRoad(), 30, 1) }), X, 0.01, -2.0, { rx: -Math.PI / 2, cast: false });
  for (let x = -40; x <= 40; x += 3.2) { poplar(fr, X + x, -3.6, 5.5 + 0.6 * Math.sin(x)); poplar(fr, X + x + 1.6, -13, 5 + 0.5 * Math.cos(x), "#4a5a32"); }
  for (let x = -40; x <= 40; x += 3.2) { stump(so, X + x, -3.6, 1.6 + 1.2 * Math.abs(Math.sin(x * 1.3))); if (Math.sin(x) > 0.3) crater(so, X + x + 1.2, -6 - 2 * Math.abs(Math.cos(x)), 1.0); }
  for (let x = -38; x <= 38; x += 5) stump(so, X + x, -12, 2.2);
  { const sbx = X + 6; box(so, 1.0, 2.2, 1.0, "#6a5a3a", sbx, 1.1, -3.1); put(so, new THREE.ConeGeometry(0.85, 0.5, 4), col("#4a3a2a"), sbx, 2.45, -3.1, { ry: Math.PI / 4 }); put(so, new THREE.PlaneGeometry(0.7, 1.7), basic({ color: "#14141a" }), sbx, 0.95, -2.59, { cast: false }); }
  wireRun(so, X - 20, X + 20, 0.6, -8, 20);
  const rsmoke = makePuffs(p, 18, "#4a4448", X, 60, -24, 10, 31); for (const q of rsmoke) { q.s *= 2.2; q.y += 1; }
  // ======== 19 paris cafe ========
  p = sets[19]; X = SX[19];
  sky(p, X, skyTex("day"));
  put(p, new THREE.PlaneGeometry(60, 40), lam({ map: rep(cobbleHD(), 14, 10) }), X, 0, -12, { rx: -Math.PI / 2, cast: false });
  box(p, 9, 5, 0.3, lam({ map: rep(cafeFacade(), 1, 1) }), X - 2.5, 2.5, -4.6, { cast: false });
  box(p, 9, 0.05, 1.4, lam({ map: rep(awning(), 8, 1) }), X - 2.5, 2.6, -3.95, { rx: 0.35 });
  for (let x = -6.6; x <= 1.6; x += 0.5) box(p, 0.5, 0.18, 0.02, (Math.round((x + 6.6) * 2) % 2) ? "#f4efe4" : "#b8322e", X + x, 2.32, -3.28, { cast: false });
  for (const [tx, tz] of [[-1.0, -2.2], [1.4, -2.0], [-3.2, -3.1], [-4.6, -2.0]] as const) { cyl(p, 0.38, 0.38, 0.04, "#efe9dc", X + tx, 0.72, tz); cyl(p, 0.03, 0.05, 0.7, "#2a2a30", X + tx, 0.36, tz, {}, 8); cyl(p, 0.2, 0.2, 0.03, "#2a2a30", X + tx, 0.015, tz);
    cyl(p, 0.04, 0.035, 0.1, "#f4efe4", X + tx + 0.1, 0.79, tz); }
  for (const [cx2, cz2, ry] of [[-1.6, -2.4, 0.6], [-0.4, -2.5, -0.6], [-3.8, -3.3, 0.5], [-5.1, -2.2, 0.8]] as const) chair(p, X + cx2, cz2, "#3a3a40", ry);
  put(p, new THREE.PlaneGeometry(12, 24), basic({ map: eiffel(), transparent: true, color: new THREE.Color(0.85, 0.88, 0.98) }), X + 9, 11.5, -46, { cast: false });
  for (let i = 0; i < 6; i++) { box(p, 5, 6 + 3 * Math.sin(i * 2), 3, ["#d9c9a8", "#c9b898", "#e2d4b4"][i % 3], X + 5 + i * 5.5, 3 + 1.5 * Math.sin(i * 2), -20 - (i % 2) * 6, { cast: false }); }
  lampPost(p, X + 2.6, -2.8); poplar(p, X + 4.2, -5, 5); poplar(p, X + 7.5, -7, 5.5);
  // ======== 20 london ========
  p = sets[20]; X = SX[20];
  sky(p, X, skyTex("grey"), -50, 160);
  put(p, new THREE.PlaneGeometry(80, 3.2), lam({ map: rep(cobbleHD(), 20, 1) }), X, 0.0, -3.6, { rx: -Math.PI / 2, cast: false });
  put(p, new THREE.PlaneGeometry(80, 3), lam({ map: rep(D.tiles(), 40, 2), color: "#b9b4aa" }), X, 0.08, -0.6, { rx: -Math.PI / 2, cast: false });
  box(p, 80, 0.08, 0.2, "#8a8680", X, 0.04, -2.05, { cast: false });
  put(p, new THREE.PlaneGeometry(80, 3), lam({ map: rep(D.tiles(), 40, 2), color: "#b9b4aa" }), X, 0.02, -6.4, { rx: -Math.PI / 2, cast: false });
  box(p, 40, 10, 0.4, lam({ map: rep(shopfront(), 2, 1) }), X, 5, -7.9, { cast: false });
  box(p, 40, 0.4, 0.6, "#3a3434", X, 10.1, -7.8);
  for (let x = -18; x < 18; x += 4.1) { box(p, 0.5, 1.2, 0.5, "#6a4a3a", X + x, 10.8, -7.9); for (let k = 0; k < 3; k++) cyl(p, 0.06, 0.06, 0.4, "#8a5a3a", X + x - 0.15 + k * 0.15, 11.5, -7.9, {}, 6); }
  for (const x of [-6, 0, 6, 12]) lampPost(p, X + x, -1.9);
  { const pl2 = new THREE.Group(); pl2.position.set(X - 1.6, 0, -0.8); p.add(pl2); box(pl2, 0.7, 0.9, 0.04, lam({ map: ctex("ww1Placard", 256, 320, (g) => { g.fillStyle = "#f4efe4"; g.fillRect(0, 0, 256, 320); g.strokeStyle = "#241726"; g.lineWidth = 10; g.strokeRect(5, 5, 246, 310); g.fillStyle = "#c0282c"; g.font = "900 58px Montserrat, Arial"; g.textAlign = "center"; g.fillText("WAR", 128, 110); g.fillStyle = "#241726"; g.font = "900 44px Montserrat, Arial"; g.fillText("LATEST", 128, 180); g.font = "700 30px Georgia"; g.fillText("ARRAS ·", 128, 240); }) }), 0, 0.75, 0, { rx: -0.25 });
    for (const s of [-1, 1]) box(pl2, 0.04, 0.8, 0.04, "#3a2a20", s * 0.3, 0.4, -0.2, { rx: 0.25 }); }
  const bus = new THREE.Group(); p.add(bus);
  { const red = col("#b8241e"); box(bus, 4.2, 1.5, 1.6, red, 0, 1.25, 0); box(bus, 4.2, 0.08, 1.6, "#2a2420", 0, 2.04, 0);
    for (const s of [-1, 1]) for (let k = 0; k < 5; k++) box(bus, 0.6, 0.6, 0.02, "#cfe0ea", -1.6 + k * 0.8, 1.5, s * 0.81, { cast: false });
    box(bus, 4.0, 0.36, 0.02, lam({ map: ctex("ww1BusAd", 512, 64, (g) => { g.fillStyle = "#f2d27a"; g.fillRect(0, 0, 512, 64); g.fillStyle = "#241726"; g.font = "900 40px Montserrat, Arial"; g.textAlign = "center"; g.fillText("GENERAL", 256, 46); }) }), 0, 2.3, 0.81, { cast: false });
    for (const s of [-1, 1]) box(bus, 4.2, 0.36, 0.02, "#b8241e", 0, 2.3, s * 0.8);
    for (let k = 0; k < 6; k++) box(bus, 0.4, 0.3, 1.3, "#5a3a2a", -1.6 + k * 0.64, 2.25, 0);
    for (const s of [-1, 1]) for (const x of [-1.4, 1.4]) cyl(bus, 0.45, 0.45, 0.2, "#1a1a1e", x, 0.45, s * 0.8, { rx: Math.PI / 2 });
    box(bus, 0.5, 0.9, 1.2, "#8a1a16", 2.35, 0.95, 0); box(bus, 0.25, 0.2, 0.3, "#f4efe4", 2.6, 0.9, 0.4); }
  bus.position.set(X - 8, 0, -3.9);
  // ======== 21 office ========
  p = sets[21]; X = SX[21];
  shell(p, X, 6, -2.8, 2.4, 3.0, texLam(wainscot(), 3, 1, "#f2e8d8"), texLam(planksHD(), 3, 3, "#8a5a3a"), "#5a3e24");
  windowOn(p, X + 1.9, 1.75, -2.8, 1.0, 1.3, roofsView());
  [["DAILY POST", "WAR!|BRITAIN|DECLARES"], ["THE TIMES", "MONS|RETREAT"], ["EVENING STAR", "NO WOMEN|AT THE|FRONT"]].forEach(([t, h], i) => {
    box(p, 0.62, 0.84, 0.04, "#3a2a20", X - 2.0 + i * 0.85, 1.9, -2.76, { cast: false }); put(p, new THREE.PlaneGeometry(0.52, 0.72), lam({ map: frontPage(t, h) }), X - 2.0 + i * 0.85, 1.9, -2.73, { cast: false }); });
  box(p, 1.9, 0.08, 0.9, "#5a3a24", X + 0.4, 0.62, -1.8); box(p, 1.9, 0.58, 0.85, "#6b4a2a", X + 0.4, 0.3, -1.8);
  for (let i = 0; i < 5; i++) box(p, 0.3, 0.04 + i * 0.01, 0.4, "#efe6cc", X - 0.2 + (i % 2) * 0.05, 0.68 + i * 0.03, -1.7, { ry: 0.1 * i, cast: false });
  box(p, 0.36, 0.22, 0.3, "#2a2a30", X + 0.95, 0.77, -1.85); cyl(p, 0.04, 0.05, 0.06, "#1a1a2a", X + 0.5, 0.69, -1.6);
  { const lmp = new THREE.Group(); lmp.position.set(X + 1.2, 0.66, -2.05); p.add(lmp); cyl(lmp, 0.02, 0.02, 0.35, "#c9a24a", 0, 0.17, 0, {}, 6); put(lmp, new THREE.CylinderGeometry(0.06, 0.14, 0.12, 12, 1, true), lam({ color: "#2f6a4a", side: THREE.DoubleSide }), 0, 0.38, 0);
    const lg2 = put(lmp, new THREE.PlaneGeometry(1.1, 1.1), glowCard(0.35, "255,210,140"), 0, 0.3, 0.1, { cast: false }); lg2.layers.set(NOINK); }
  chair(p, X + 0.4, -2.45, "#4a2e1e", 0);
  const door = new THREE.Group(); door.position.set(X - 1.55, 0, -0.75); p.add(door); door.visible = false;
  { const leaf = new THREE.Group(); leaf.name = "leaf"; door.add(leaf);
    box(leaf, 0.95, 2.2, 0.05, "#5a3a24", 0.475, 1.1, 0); put(leaf, new THREE.PlaneGeometry(0.6, 0.7), lam({ map: ctex("ww1DoorGlass", 256, 300, (g) => { g.fillStyle = "#d8e2e0"; g.fillRect(0, 0, 256, 300); g.fillStyle = "#241726"; g.font = "800 40px Georgia"; g.textAlign = "center"; g.fillText("EDITOR", 128, 160); }) }), 0.475, 1.55, 0.03, { cast: false });
    ball(leaf, 0.04, "#d9b25a", 0.85, 1.05, 0.05); box(leaf, 0.75, 0.5, 0.02, "#6b4a2a", 0.475, 0.55, 0.03, { cast: false }); }
  box(door, 0.1, 2.3, 0.12, "#4a2e1e", -0.05, 1.15, 0); box(door, 0.1, 2.3, 0.12, "#4a2e1e", 1.0, 1.15, 0); box(door, 1.15, 0.12, 0.12, "#4a2e1e", 0.475, 2.3, 0);
  // ======== 22 asylum ========
  p = sets[22]; X = SX[22];
  sky(p, X, skyTex("rain"), -50, 180);
  put(p, new THREE.PlaneGeometry(80, 60), lam({ map: rep(cobbleHD(), 20, 14), color: "#7a8090" }), X, 0, -20, { rx: -Math.PI / 2, cast: false });
  const bk = lam({ map: rep(brick(), 10, 1.2), color: "#9a8a8a" });
  for (const s of [-1, 1]) { box(p, 14, 2.6, 0.4, bk, X + s * 8.6, 1.3, -4.2); box(p, 0.7, 3.4, 0.7, lam({ map: rep(stoneGrey(), 1, 3) }), X + s * 1.6, 1.7, -4.2); ball(p, 0.32, col("#6a6a70"), X + s * 1.6, 3.6, -4.2); }
  for (let i = 0; i <= 14; i++) { const x = X - 1.25 + i * (2.5 / 14); cyl(p, 0.02, 0.02, 2.7, "#1a1a20", x, 1.35, -4.2, {}, 6); put(p, new THREE.ConeGeometry(0.04, 0.12, 5), col("#1a1a20"), x, 2.76, -4.2); }
  for (const y of [0.4, 2.2]) box(p, 2.5, 0.06, 0.04, "#1a1a20", X, y, -4.2);
  box(p, 1.6, 0.03, 10, "#6a6a72", X, 0.015, -9.2, { cast: false });
  const st = lam({ map: rep(stoneGrey(), 8, 3) });
  box(p, 18, 7, 1, st, X, 3.5, -14.6); put(p, new THREE.ConeGeometry(11, 2.2, 4, 1), col("#2a2a32"), X, 8.0, -14.6, { ry: Math.PI / 4 });
  box(p, 3, 9.5, 2, st, X, 4.75, -14.2); put(p, new THREE.ConeGeometry(2.3, 2.2, 4), col("#2a2a32"), X, 10.6, -14.2, { ry: Math.PI / 4 });
  for (let r = 0; r < 2; r++) for (let i = -3; i <= 3; i++) { if (i === 0) continue; const wx = X + i * 2.4, wy = 2.0 + r * 2.8, lit = (i + r) % 4 === 1;
    put(p, new THREE.PlaneGeometry(0.9, 1.3), basic({ color: lit ? new THREE.Color(1.6, 1.2, 0.6) : new THREE.Color(0.08, 0.09, 0.12) }), wx, wy, -14.08, { cast: false });
    for (let b = -1; b <= 1; b++) box(p, 0.04, 1.3, 0.04, "#14141a", wx + b * 0.25, wy, -14.05, { cast: false }); }
  box(p, 1.4, 2.4, 0.1, "#2a1e1a", X, 1.2, -13.1);
  for (const [x, z] of [[-5, -8], [5.5, -9], [-9, -11]] as const) stump(p, X + x, z, 4.2, 1.6);
  // pocket: barred window at x +14
  { const wx = X + 14, z = -2.0, ow = 0.9, y0 = 0.95, y1 = 1.95;
    box(p, (8 - ow) / 2, 4, 0.4, st, wx - ow / 2 - (8 - ow) / 4, 2, z); box(p, (8 - ow) / 2, 4, 0.4, st, wx + ow / 2 + (8 - ow) / 4, 2, z);
    box(p, ow, y0, 0.4, st, wx, y0 / 2, z); box(p, ow, 4 - y1, 0.4, st, wx, y1 + (4 - y1) / 2, z);
    box(p, ow + 0.3, 0.1, 0.55, "#5a5a62", wx, y0 - 0.02, z + 0.05);
    for (let b = 0; b < 5; b++) cyl(p, 0.022, 0.022, y1 - y0, "#1a1a20", wx - 0.36 + b * 0.18, (y0 + y1) / 2, z + 0.22, {}, 6);
    box(p, ow, 0.04, 0.04, "#1a1a20", wx, y0 + 0.5, z + 0.22);
    put(p, new THREE.PlaneGeometry(4, 4), lam({ color: "#3a3a46" }), wx, 2, -3.6, { cast: false });
    box(p, 0.5, 1.2, 0.05, "#5a4a3a", wx + 0.9, 1.0, -3.55, { cast: false }); }
  const rainT: THREE.Texture[] = [], rainM: THREE.Mesh[] = [];
  for (const [z, w, k] of [[-0.8, 14, 3], [-6, 40, 6], [-12, 60, 9]] as const) { const t = rep(rainTex(), k, k / 2); rainT.push(t);
    const m = put(p, new THREE.PlaneGeometry(w, 12), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0.6, fog: false }), X + 4, 5, z, { cast: false }); m.layers.set(NOINK); m.renderOrder = 4; rainM.push(m); }
  // ======== generic props ========
  const bike = makeBike(); bike.visible = false; root.add(bike);
  const ins = new Flat(root, 1024, 1024, 0.5, 0.5, true); ins.mesh.visible = false;
  const hair = new Flat(root, 256, 256, 0.3, 0.3, true); hair.draw("h", (_p, g) => { g.strokeStyle = "#6b4528"; g.lineWidth = 7; g.lineCap = "round"; for (let i = 0; i < 9; i++) { g.beginPath(); const x = 40 + i * 22; g.moveTo(x, 30 + (i % 3) * 30); g.quadraticCurveTo(x + 20, 120, x - 6, 200 - (i % 2) * 30); g.stroke(); } });
  const bundle = new THREE.Group(); bundle.visible = false; root.add(bundle);
  { const b = ball(bundle, 0.2, col("#f0ebe0"), 0, 0.14, 0); b.scale.set(1.4, 0.7, 1); box(bundle, 0.1, 0.06, 0.32, "#8a7a4a", 0.2, 0.17, 0.08, { ry: 0.5 }); box(bundle, 0.04, 0.3, 0.06, "#c9b48a", 0, 0.14, 0, { cast: false }); }
  return { trench: { night, day: dayS, flare, burst }, nml: { helmets, smoke }, glows, road: { fr, so, skyF, skyS, smoke: rsmoke }, bus, door, rain: rainM, rainT, bike, ins, hair, bundle, irChair };
};

type Dress = Record<string, unknown>;
export const updateWW1 = (h: WW1H, si: number, f: number, cam: THREE.Camera, d: Dress, cx: number) => {
  // flicker every candle / lantern glow
  h.glows.forEach((m, i) => { const k = 1 + 0.1 * Math.sin(f * 0.9 + i * 2.1) + 0.05 * Math.sin(f * 2.3 + i); m.scale.setScalar(k); });
  if (si === 11) {
    const day = !!d.day; h.trench.night.visible = !day; h.trench.day.visible = day;
    h.trench.flare.visible = !day; (h.trench.flare.material as THREE.MeshBasicMaterial).opacity = 0.55 + 0.25 * Math.sin(f / 5);
    h.trench.flare.position.y = 11 - ((f % 240) / 240) * 3;
    const bs = (d.burst as [number, number, number][] | undefined) ?? [];
    h.trench.burst.forEach((q, i) => {
      const b = bs[i % Math.max(1, bs.length)]; if (!b) { q.m.visible = false; return; }
      const t = (f - b[0]) / 22; if (t < 0 || t > 1) { q.m.visible = false; return; }
      q.m.visible = true; const a = (i / h.trench.burst.length) * Math.PI * 2;
      q.m.position.set(cx + b[1] + Math.cos(a) * 1.2 * t, 2.3 + 3.2 * Math.sin(Math.PI * Math.min(1, t * 1.4)) * (0.6 + 0.4 * Math.sin(i * 3)), b[2] + Math.sin(a) * 0.6 * t);
      q.m.quaternion.copy(cam.quaternion); const s = 1.2 + 3 * t; q.m.scale.set(s, s, 1); (q.m.material as THREE.MeshBasicMaterial).opacity = 0.75 * (1 - t);
    });
  }
  if (si === 12) {
    const gd = d.germans as number | [number, number] | undefined;
    const g0 = Array.isArray(gd) ? gd[0] : gd, rise = Array.isArray(gd) ? gd[1] : 0.32;
    const up = g0 === undefined ? 0 : ss((f - g0) / 6);
    h.nml.helmets.children.forEach((c, i) => { c.position.y = 1.0 + rise * up * (0.8 + 0.2 * Math.sin(i * 2)) + 0.01 * Math.sin(f / 6 + i); });
    drift(h.nml.smoke, f, cam, true, 0.35);
  }
  if (si === 15) h.irChair.visible = false; // round 2 (owner 2026-12-05 16:00): no witness chair at all, Dorothy STANDS before the table
  if (si === 18) {
    const so = !!d.somme; h.road.fr.visible = !so; h.road.so.visible = so; h.road.skyF.visible = !so; h.road.skyS.visible = so;
    drift(h.road.smoke, f, cam, !!d.front || so, 0.45);
  }
  if (si === 20) { const b = d.bus as [number, number] | undefined; h.bus.visible = !!b; if (b) h.bus.position.x = cx - 9 + 18 * clamp01((f - b[0]) / Math.max(1, b[1] - b[0])); }
  if (si === 21) { const dr = d.door as [number, number] | undefined; h.door.visible = !!dr; if (dr) { const leaf = h.door.getObjectByName("leaf")!; const t = clamp01((f - dr[0]) / Math.max(1, dr[1] - dr[0])); leaf.rotation.y = -1.55 * (1 - t * t); } }
  if (si === 22) h.rainT.forEach((t, i) => { t.offset.set(0.02 * f * (i + 1) * 0.1, (f * (0.06 + 0.02 * i)) % 1); });
  // ---- generic props
  const bk = d.bike as { x: number; z: number; x1?: number; z1?: number; f0?: number; f1?: number; ry?: number; fall?: number } | undefined;
  h.bike.visible = !!bk;
  if (bk) {
    const f0 = bk.f0 ?? 0, f1 = bk.f1 ?? f0, t = f1 > f0 ? ss((f - f0) / (f1 - f0)) : 0;
    h.bike.position.set(cx + lerp(bk.x, bk.x1 ?? bk.x, t), 0, lerp(bk.z, bk.z1 ?? bk.z, t)); h.bike.rotation.set(0, bk.ry ?? 0, 0);
    if (bk.fall !== undefined) h.bike.rotation.x = -1.35 * Math.pow(clamp01((f - bk.fall) / 8), 2);
  }
  const ins = d.ins as { k: string; x: number; y: number; z: number; s?: number; flat?: boolean; f0?: number; f1?: number } | undefined;
  h.ins.mesh.visible = !!ins;
  if (ins) {
    const t = ins.f1 !== undefined ? clamp01((f - (ins.f0 ?? 0)) / Math.max(1, ins.f1 - (ins.f0 ?? 0))) : 0;
    const key = `${ins.k}|${Math.round(t * 40)}|${ins.k === "hands" ? f : 0}`;
    h.ins.draw(key, (_p, g) => drawInsert(g, ins.k, t, f));
    const m = h.ins.mesh; m.position.set(cx + ins.x, ins.y, ins.z); m.scale.setScalar(ins.s ?? 1);
    if (ins.flat) m.rotation.set(-Math.PI / 2, 0, 0); else m.quaternion.copy(cam.quaternion);
  }
  const hf = d.hairfall as [number, number, number, number] | undefined;
  h.hair.mesh.visible = !!hf && f >= hf[0];
  if (hf && f >= hf[0]) { const t = (f - hf[0]) / 30; h.hair.mesh.position.set(cx + hf[1] + 0.05 * Math.sin(f / 4), hf[2] - 0.7 * t, hf[3]); h.hair.mesh.quaternion.copy(cam.quaternion); h.hair.mesh.rotateZ(0.3 * Math.sin(f / 5)); }
  const bu = d.bundle as [number, number, number, number, number] | undefined;
  h.bundle.visible = !!bu;
  if (bu) h.bundle.position.set(cx + lerp(bu[0], bu[1], ss((f - bu[2]) / Math.max(1, bu[3] - bu[2]))), 0, bu[4]);
};
