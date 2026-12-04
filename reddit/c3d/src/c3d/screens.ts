// Phone / laptop screen faces painted on a canvas from ScreenSpec (data, no per-shot code).
// Rows arrive on their frame with an ease-out rise + fade (claude-motion: entrances easeOut ~0.3 s, text holds while read).
import type { ScreenSpec } from "./story";

type G = CanvasRenderingContext2D;
const F = (w: number, px: number) => `${w} ${px}px Montserrat, Arial, sans-serif`;
const eo = (t: number) => { t = Math.max(0, Math.min(1, t)); return 1 - Math.pow(1 - t, 3); };
const rr = (g: G, x: number, y: number, w: number, h: number, k: number) => {
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k);
  g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
const heart = (g: G, x: number, y: number, s: number, c = "#e8364a") => {
  g.fillStyle = c; g.beginPath(); g.moveTo(x, y + s * 0.9);
  g.bezierCurveTo(x - s * 1.4, y, x - s * 0.7, y - s * 0.9, x, y - s * 0.25);
  g.bezierCurveTo(x + s * 0.7, y - s * 0.9, x + s * 1.4, y, x, y + s * 0.9); g.fill();
};
const wrap = (g: G, t: string, maxW: number) => {
  const out: string[] = []; let cur = "";
  for (const w of t.split(" ")) { const n = cur ? cur + " " + w : w; if (g.measureText(n).width > maxW && cur) { out.push(cur); cur = w; } else cur = n; }
  if (cur) out.push(cur); return out;
};
/** draws text with a "<3" token rendered as a red heart */
const txt = (g: G, t: string, x: number, y: number, px: number) => {
  const parts = t.split("<3");
  let cx = x; const al = g.textAlign; g.textAlign = "left";
  const total = parts.reduce((s, p) => s + g.measureText(p).width, 0) + (parts.length - 1) * px * 1.1;
  if (al === "center") cx = x - total / 2;
  parts.forEach((p, i) => { g.fillText(p, cx, y); cx += g.measureText(p).width; if (i < parts.length - 1) { heart(g, cx + px * 0.55, y - px * 0.35, px * 0.42); cx += px * 1.1; } });
  g.textAlign = al;
};

export const screenKey = (s: ScreenSpec, f: number) => {
  const vis = s.rows.filter((r) => f >= r.f).length;
  const anim = s.rows.some((r) => f >= r.f && f < r.f + 9);
  const ring = s.ring && f >= s.ring[0] && f < s.ring[1] ? Math.floor(f / 4) % 4 : -1;
  const pr = s.press !== undefined ? (f >= s.press ? 1 : 0) : 0;
  const vid = s.app === "recipe" ? Math.floor(f / 2) : "";
  return `${s.app}|${vis}|${anim ? f : ""}|${ring}|${pr}${vid === "" ? "" : "|" + vid}`;
};

export const drawPhone = (g: G, W: number, H: number, s: ScreenSpec, f: number) => {
  const u = W / 540;
  if (s.app === "lock") { drawLock(g, W, H, s, f, u); return; }
  if (s.app === "profile") { drawProfile(g, W, H, s, f, u); return; }
  if (s.app === "duo") { drawDuo(g, W, H, s, f, u); return; }
  if (s.app === "recipe") { drawRecipe(g, W, H, s, f, u); return; }
  const bg = s.app === "call" ? "#1f2740" : "#f7f5f2";
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.textBaseline = "alphabetic";
  // status bar
  g.fillStyle = s.app === "call" ? "#e8ecf5" : "#2b2d38"; g.font = F(700, 26 * u); g.textAlign = "left"; g.fillText("9:41", 34 * u, 52 * u);
  g.fillRect(W - 92 * u, 32 * u, 50 * u, 22 * u);
  if (s.app === "call") {
    const ringing = s.ring && f >= s.ring[0] && f < s.ring[1];
    const pulse = ringing ? 0.5 + 0.5 * Math.sin(f * 0.5) : 0;
    g.fillStyle = `rgba(120,200,140,${0.25 + 0.35 * pulse})`; g.beginPath(); g.arc(W / 2, 330 * u, (150 + 26 * pulse) * u, 0, 7); g.fill();
    if (s.accent) { // ep02: caller avatar with a short crop in the accent colour (e.g. the husband)
      g.fillStyle = "#d8e0ee"; g.beginPath(); g.arc(W / 2, 330 * u, 120 * u, 0, 7); g.fill();
      g.fillStyle = "#f5d2b0"; g.beginPath(); g.arc(W / 2, 345 * u, 82 * u, 0, 7); g.fill();
      g.fillStyle = s.accent; g.beginPath(); g.ellipse(W / 2, 290 * u, 86 * u, 44 * u, 0, Math.PI, 2 * Math.PI); g.fill();
    } else {
    g.fillStyle = "#f3d27a"; g.beginPath(); g.arc(W / 2, 330 * u, 120 * u, 0, 7); g.fill(); // avatar: blonde bob
    g.fillStyle = "#ffe4cc"; g.beginPath(); g.arc(W / 2, 350 * u, 84 * u, 0, 7); g.fill();
    g.fillStyle = "#f3d27a"; g.beginPath(); g.ellipse(W / 2, 290 * u, 92 * u, 50 * u, 0, Math.PI, 2 * Math.PI); g.fill();
    }
    g.fillStyle = "#ffffff"; g.textAlign = "center"; g.font = F(800, 64 * u); txt(g, s.title ?? "", W / 2, 580 * u, 64 * u);
    g.font = F(600, 30 * u); g.fillStyle = "#b9c3dc"; g.fillText(s.sub ?? "incoming call", W / 2, 630 * u);
    for (const [cx, c] of [[W * 0.27, "#e2453c"], [W * 0.73, "#3fbf6a"]] as const) {
      const bob = ringing && c === "#3fbf6a" ? 10 * u * Math.sin(f * 0.9) : 0;
      g.fillStyle = c; g.beginPath(); g.arc(cx, 900 * u + bob, 62 * u, 0, 7); g.fill();
      g.strokeStyle = "#fff"; g.lineWidth = 10 * u; g.lineCap = "round"; g.beginPath(); g.arc(cx, 912 * u + bob, 26 * u, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
    }
    return;
  }
  // header with avatar + name
  g.fillStyle = "#ffffff"; g.fillRect(0, 70 * u, W, 150 * u);
  g.fillStyle = "#e9e4dc"; g.fillRect(0, 218 * u, W, 3 * u);
  g.fillStyle = "#f3d27a"; g.beginPath(); g.arc(80 * u, 145 * u, 46 * u, 0, 7); g.fill();
  g.fillStyle = "#ffe4cc"; g.beginPath(); g.arc(80 * u, 154 * u, 32 * u, 0, 7); g.fill();
  g.fillStyle = "#2b2d38"; g.textAlign = "left"; g.font = F(800, 46 * u); txt(g, s.title ?? "", 146 * u, 160 * u, 46 * u);
  if (s.sub) { g.font = F(600, 24 * u); g.fillStyle = "#8a8f9c"; g.fillText(s.sub, 148 * u, 196 * u); }
  let y = 270 * u;
  for (const r of s.rows) {
    if (f < r.f) continue;
    const t = eo((f - r.f) / 8); g.globalAlpha = t; const dy = (1 - t) * 30 * u;
    if (r.s === "in" || r.s === "out") {
      g.font = F(600, 30 * u); const lines = wrap(g, r.t, 330 * u); const bw = Math.max(...lines.map((l) => g.measureText(l).width)) + 44 * u, bh = lines.length * 40 * u + 30 * u;
      const bx = r.s === "in" ? 26 * u : W - 26 * u - bw;
      g.fillStyle = r.s === "in" ? "#e6e8ee" : "#3f8cff"; rr(g, bx, y + dy, bw, bh, 26 * u); g.fill();
      g.fillStyle = r.s === "in" ? "#22242c" : "#ffffff"; g.textAlign = "left";
      lines.forEach((l, i) => txt(g, l, bx + 22 * u, y + dy + 48 * u + i * 40 * u, 30 * u));
      y += bh + 22 * u;
    } else if (r.s === "btn") {
      const pressed = s.press !== undefined && f >= s.press;
      g.fillStyle = pressed ? "#8f1f19" : "#e2453c"; rr(g, 40 * u, y + dy + 20 * u, W - 80 * u, 104 * u, 52 * u); g.fill();
      g.fillStyle = "#fff"; g.textAlign = "center"; g.font = F(800, 40 * u); g.fillText(r.t, W / 2, y + dy + 86 * u); y += 150 * u;
    } else if (r.s === "note") {
      g.fillStyle = "#e2453c"; g.textAlign = "center"; g.font = F(800, 36 * u); txt(g, r.t, W / 2, y + dy + 50 * u, 36 * u); y += 80 * u;
    } else {
      g.fillStyle = "#4a4e5a"; g.textAlign = "left"; g.font = F(600, 30 * u); txt(g, r.t, 40 * u, y + dy + 40 * u, 30 * u); y += 60 * u;
    }
    g.globalAlpha = 1;
  }
};

export const drawLaptop = (g: G, W0: number, H0: number, s: ScreenSpec, f: number) => {
  // big type for an ECU insert: lay out on a 1/1.35 virtual page, no sidebar (readable at 1080p)
  const k = 1.35, W = W0 / k, H = H0 / k, u = 1;
  g.save(); g.setTransform(k, 0, 0, k, 0, 0);
  g.fillStyle = "#f4f2ee"; g.fillRect(0, 0, W, H);
  g.fillStyle = s.accent ?? "#d9a12e"; g.fillRect(0, 0, W, 70 * u);
  g.fillStyle = "#fff"; g.font = F(800, 34 * u); g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillText(s.title ?? "Inbox", 36 * u, 47 * u);
  let y = 100 * u; const x0 = 44 * u;
  for (const r of s.rows) {
    if (f < r.f) continue;
    const t = eo((f - r.f) / 8); g.globalAlpha = t; const dy = (1 - t) * 26 * u;
    if (r.s === "subj") { g.fillStyle = "#22242c"; g.font = F(800, 50 * u); for (const l of wrap(g, r.t, W - x0 - 60 * u)) { txt(g, l, x0, y + dy + 50 * u, 50 * u); y += 62 * u; } y += 14 * u; }
    else if (r.s === "from") { g.fillStyle = "#6b6f7c"; g.font = F(600, 30 * u); txt(g, r.t, x0, y + dy + 34 * u, 30 * u); y += 58 * u; }
    else if (r.s === "hl") { g.fillStyle = "#ffe08a"; rr(g, x0 - 14 * u, y + dy, W - 2 * x0 + 28 * u, 62 * u, 12 * u); g.fill(); g.fillStyle = "#22242c"; g.font = F(800, 36 * u); txt(g, r.t, x0, y + dy + 44 * u, 36 * u); y += 78 * u; }
    else if (r.s === "item") { g.fillStyle = "#d9a12e"; g.beginPath(); g.arc(x0 + 12 * u, y + dy + 30 * u, 10 * u, 0, 7); g.fill(); g.fillStyle = "#22242c"; g.font = F(700, 38 * u); txt(g, r.t, x0 + 40 * u, y + dy + 44 * u, 38 * u); y += 60 * u; }
    else if (r.s === "ok") { g.fillStyle = "#3fbf6a"; rr(g, x0, y + dy, 560 * u, 92 * u, 46 * u); g.fill(); g.fillStyle = "#fff"; g.font = F(800, 42 * u); g.textAlign = "center"; txt(g, r.t, x0 + 280 * u, y + dy + 60 * u, 42 * u); g.textAlign = "left"; y += 120 * u; }
    else { g.fillStyle = "#3a3d48"; g.font = F(500, 34 * u); for (const l of wrap(g, r.t, W - x0 - 60 * u)) { txt(g, l, x0, y + dy + 40 * u, 34 * u); y += 50 * u; } y += 10 * u; }
    g.globalAlpha = 1;
  }
  g.restore();
};

/** lock screen (story 3, 2026-12-04): wallpaper, big clock (title), date (sub), notification cards. Row t = "Sender|text";
 *  s = "in" message card, "miss" missed-call card (red). Newest card on top, cards slide down as new ones arrive. */
const drawLock = (g: G, W: number, H: number, s: ScreenSpec, f: number, u: number) => {
  const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#2a3a6e"); bg.addColorStop(0.55, "#5b4a8a"); bg.addColorStop(1, "#c77a8a");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(255,255,255,0.08)"; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(W * (0.2 + 0.18 * i), H * (0.75 - 0.08 * i), (90 + 30 * i) * u, 0, 7); g.fill(); }
  g.textBaseline = "alphabetic"; g.textAlign = "center"; g.fillStyle = "#ffffff";
  g.font = F(600, 30 * u); g.fillText(s.sub ?? "", W / 2, 150 * u);
  g.font = F(300, 150 * u); g.fillText(s.title ?? "", W / 2, 300 * u);
  const vis = s.rows.filter((r) => f >= r.f).reverse();
  let y = 360 * u;
  for (const r of vis) {
    const t = eo((f - r.f) / 8); g.globalAlpha = t; const dy = (1 - t) * -30 * u;
    const [who, msg] = r.t.includes("|") ? r.t.split("|") : ["", r.t];
    g.font = F(600, 28 * u); const lines = wrap(g, msg, W - 120 * u).slice(0, 3); const bh = (74 + lines.length * 36) * u;
    g.fillStyle = "rgba(245,245,250,0.88)"; rr(g, 24 * u, y + dy, W - 48 * u, bh, 28 * u); g.fill();
    g.fillStyle = r.s === "miss" ? "#e2453c" : "#3fbf6a"; rr(g, 44 * u, y + dy + 20 * u, 34 * u, 34 * u, 9 * u); g.fill();
    g.textAlign = "left"; g.fillStyle = "#22242c"; g.font = F(800, 28 * u); g.fillText(who, 92 * u, y + dy + 47 * u);
    g.fillStyle = "#7a7f8c"; g.font = F(600, 22 * u); g.textAlign = "right"; g.fillText("now", W - 48 * u, y + dy + 47 * u); g.textAlign = "left";
    g.fillStyle = r.s === "miss" ? "#c0353a" : "#33363f"; g.font = F(600, 28 * u);
    lines.forEach((l, i) => txt(g, l, 48 * u, y + dy + (90 + i * 36) * u, 28 * u));
    y += bh + 14 * u; g.globalAlpha = 1;
    if (y > H - 120 * u) break;
  }
};

// ---------------- ep02 screens (2026-12-04) ----------------
/** tiny cartoon person for in-screen photos: head + hair + shoulders. hair styles: short, curly, long */
const mini = (g: G, x: number, y: number, r: number, skin: string, hair: string, top: string, style = "short", back = false) => {
  g.fillStyle = top; rr(g, x - r * 1.45, y + r * 0.85, r * 2.9, r * 2.2, r * 0.8); g.fill();
  if (style === "long" || style === "curly") { g.fillStyle = hair; g.beginPath(); g.ellipse(x, y + r * 0.35, r * 1.2, r * 1.35, 0, 0, 7); g.fill(); }
  if (!back) { g.fillStyle = skin; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.fillStyle = hair;
  if (back) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = skin; g.fillRect(x - r * 0.35, y + r * 0.75, r * 0.7, r * 0.3); }
  else if (style === "curly") { for (let i = 0; i < 7; i++) { const a = Math.PI * (1.05 + i * 0.15); g.beginPath(); g.arc(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.9, r * 0.36, 0, 7); g.fill(); } }
  else { g.beginPath(); g.ellipse(x, y - r * 0.45, r * 1.02, r * 0.6, 0, Math.PI, 2 * Math.PI); g.fill(); }
  if (!back) { g.fillStyle = "#2b2228"; g.beginPath(); g.arc(x - r * 0.33, y + r * 0.05, r * 0.09, 0, 7); g.arc(x + r * 0.33, y + r * 0.05, r * 0.09, 0, 7); g.fill();
    g.strokeStyle = "#8a3a3a"; g.lineWidth = r * 0.08; g.beginPath(); g.arc(x, y + r * 0.3, r * 0.3, 0.2, Math.PI - 0.2); g.stroke(); }
};
/** the "dinner photo": warm restaurant table, him with an arm around her (engagement ring sparkle), two kids blurred */
const dinnerPhoto = (g: G, x: number, y: number, w: number, h: number) => {
  g.save(); rr(g, x, y, w, h, 14); g.clip();
  const bg = g.createLinearGradient(x, y, x, y + h); bg.addColorStop(0, "#6b3b2a"); bg.addColorStop(1, "#c9874e"); g.fillStyle = bg; g.fillRect(x, y, w, h);
  for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(255,214,140,0.35)"; g.beginPath(); g.arc(x + w * (0.1 + 0.16 * i), y + h * 0.16, w * 0.05, 0, 7); g.fill(); }
  const r = w * 0.085;
  g.save(); g.filter = "blur(6px)"; mini(g, x + w * 0.12, y + h * 0.5, r * 0.8, "#f1cfb0", "#4a3426", "#4fb3d9"); mini(g, x + w * 0.88, y + h * 0.5, r * 0.8, "#f1cfb0", "#3a2a20", "#7bc96f", "long"); g.restore();
  mini(g, x + w * 0.38, y + h * 0.42, r, "#f5d2b0", "#2b221f", "#6fa8dc", "short");
  mini(g, x + w * 0.62, y + h * 0.44, r, "#e0ac82", "#2a1a14", "#8e2c48", "curly");
  g.strokeStyle = "#6fa8dc"; g.lineWidth = r * 0.5; g.lineCap = "round"; g.beginPath(); g.moveTo(x + w * 0.44, y + h * 0.62); g.quadraticCurveTo(x + w * 0.55, y + h * 0.5, x + w * 0.72, y + h * 0.56); g.stroke();
  g.fillStyle = "#f5d2b0"; g.beginPath(); g.arc(x + w * 0.72, y + h * 0.56, r * 0.28, 0, 7); g.fill();
  g.fillStyle = "#e0ac82"; g.beginPath(); g.arc(x + w * 0.6, y + h * 0.76, r * 0.26, 0, 7); g.fill();
  g.fillStyle = "#fff6c8"; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr2 = i % 2 ? r * 0.08 : r * 0.24; g.lineTo(x + w * 0.6 + Math.cos(a) * rr2, y + h * 0.74 + Math.sin(a) * rr2); } g.fill();
  g.fillStyle = "#f4efe6"; g.fillRect(x, y + h * 0.8, w, h * 0.2); g.fillStyle = "#e5ddd0"; g.fillRect(x, y + h * 0.8, w, h * 0.02);
  for (const px of [0.3, 0.5, 0.7]) { g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(x + w * px, y + h * 0.9, w * 0.08, h * 0.035, 0, 0, 7); g.fill(); }
  g.restore();
};
const avatar = (g: G, x: number, y: number, r: number, kind: string) => {
  g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip();
  if (kind === "sunset") { const s = g.createLinearGradient(x, y - r, x, y + r); s.addColorStop(0, "#f6a04d"); s.addColorStop(1, "#e2453c"); g.fillStyle = s; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    g.fillStyle = "#ffe08a"; g.beginPath(); g.arc(x, y + r * 0.25, r * 0.45, 0, 7); g.fill(); g.fillStyle = "#3f5a8c"; g.fillRect(x - r, y + r * 0.3, 2 * r, r); }
  else if (kind === "dog") { g.fillStyle = "#9ad0e8"; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.fillStyle = "#c98a4a"; g.beginPath(); g.ellipse(x, y + r * 0.2, r * 0.6, r * 0.55, 0, 0, 7); g.fill();
    g.fillStyle = "#7a4a2a"; g.beginPath(); g.ellipse(x - r * 0.55, y, r * 0.2, r * 0.42, 0.3, 0, 7); g.ellipse(x + r * 0.55, y, r * 0.2, r * 0.42, -0.3, 0, 7); g.fill();
    g.fillStyle = "#22242c"; g.beginPath(); g.arc(x - r * 0.2, y + r * 0.08, r * 0.08, 0, 7); g.arc(x + r * 0.2, y + r * 0.08, r * 0.08, 0, 7); g.arc(x, y + r * 0.35, r * 0.12, 0, 7); g.fill(); }
  else if (kind === "her") { g.fillStyle = "#f4d9c4"; g.fillRect(x - r, y - r, 2 * r, 2 * r); mini(g, x, y - r * 0.05, r * 0.5, "#e0ac82", "#2a1a14", "#8e2c48", "curly"); }
  else { g.fillStyle = "#d8e0ee"; g.fillRect(x - r, y - r, 2 * r, 2 * r); mini(g, x, y - r * 0.05, r * 0.5, "#f5d2b0", "#2b221f", "#6fa8dc", "short"); }
  g.restore();
};
/** social profile + newest photo post. title = name, sub = profile line. rows: s "photo" (t = caption) draws the dinner
 *  photo post, "stat" a grey line, "toast" a dark "Screenshot saved" pill at the bottom (the latest one wins) */
const drawProfile = (g: G, W: number, H: number, s: ScreenSpec, f: number, u: number) => {
  g.fillStyle = "#f7f5f2"; g.fillRect(0, 0, W, H); g.textBaseline = "alphabetic";
  g.fillStyle = "#2b2d38"; g.font = F(700, 26 * u); g.textAlign = "left"; g.fillText("9:41", 34 * u, 52 * u); g.fillRect(W - 92 * u, 32 * u, 50 * u, 22 * u);
  g.fillStyle = "#3f6ad8"; g.fillRect(0, 70 * u, W, 150 * u);
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(100 * u, 230 * u, 78 * u, 0, 7); g.fill(); avatar(g, 100 * u, 230 * u, 70 * u, "him");
  g.fillStyle = "#22242c"; g.font = F(800, 42 * u); txt(g, s.title ?? "", 196 * u, 268 * u, 42 * u);
  if (s.sub) { g.font = F(600, 24 * u); g.fillStyle = "#6b6f7c"; g.fillText(s.sub, 198 * u, 302 * u); }
  let y = 340 * u; let toast: string | null = null;
  for (const r of s.rows) {
    if (f < r.f) continue;
    const t = eo((f - r.f) / 8), dy = (1 - t) * 30 * u;
    if (r.s === "toast") { toast = r.t; continue; }
    g.globalAlpha = t;
    if (r.s === "photo") {
      g.fillStyle = "#ffffff"; rr(g, 18 * u, y + dy, W - 36 * u, 560 * u, 18 * u); g.fill();
      avatar(g, 56 * u, y + dy + 44 * u, 24 * u, "him"); g.fillStyle = "#22242c"; g.font = F(800, 24 * u); g.fillText(s.title ?? "", 92 * u, y + dy + 42 * u);
      g.fillStyle = "#8a8f9c"; g.font = F(600, 20 * u); g.fillText("Just now", 92 * u, y + dy + 66 * u);
      g.font = F(600, 24 * u); g.fillStyle = "#33363f"; wrap(g, r.t, W - 90 * u).slice(0, 2).forEach((l, i) => txt(g, l, 36 * u, y + dy + 104 * u + i * 30 * u, 24 * u));
      dinnerPhoto(g, 30 * u, y + dy + 150 * u, W - 60 * u, 340 * u);
      heart(g, 50 * u, y + dy + 520 * u, 14 * u); g.fillStyle = "#6b6f7c"; g.font = F(700, 22 * u); g.fillText("214", 72 * u, y + dy + 528 * u);
      y += 580 * u;
    } else { g.fillStyle = "#6b6f7c"; g.font = F(600, 26 * u); txt(g, r.t, 36 * u, y + dy + 34 * u, 26 * u); y += 50 * u; }
    g.globalAlpha = 1;
  }
  if (toast) { g.fillStyle = "rgba(30,32,40,0.92)"; rr(g, 60 * u, H - 170 * u, W - 120 * u, 86 * u, 43 * u); g.fill();
    g.fillStyle = "#7be08f"; g.beginPath(); g.arc(112 * u, H - 127 * u, 18 * u, 0, 7); g.fill();
    g.fillStyle = "#ffffff"; g.font = F(800, 30 * u); g.textAlign = "left"; txt(g, toast, 146 * u, H - 116 * u, 30 * u); }
};
/** two profiles side by side (one man, two accounts). rows: t = "Name|avatar|line" (avatar sunset / dog / him / her), one card per row */
const drawDuo = (g: G, W: number, H: number, s: ScreenSpec, f: number, u: number) => {
  g.fillStyle = "#eef0f5"; g.fillRect(0, 0, W, H); g.textBaseline = "alphabetic";
  g.fillStyle = "#2b2d38"; g.font = F(700, 26 * u); g.textAlign = "left"; g.fillText("9:41", 34 * u, 52 * u); g.fillRect(W - 92 * u, 32 * u, 50 * u, 22 * u);
  g.fillStyle = "#22242c"; g.font = F(800, 34 * u); g.textAlign = "center"; g.fillText(s.title ?? "Search results", W / 2, 140 * u);
  const cw = (W - 54 * u) / 2;
  s.rows.forEach((r, i) => {
    if (f < r.f || i > 1) return;
    const t = eo((f - r.f) / 8), dy = (1 - t) * 30 * u, x = 18 * u + i * (cw + 18 * u), y = 200 * u + dy;
    const [name, av, line] = r.t.split("|");
    g.globalAlpha = t; g.fillStyle = "#ffffff"; rr(g, x, y, cw, 640 * u, 22 * u); g.fill();
    g.fillStyle = i ? "#7bc96f" : "#f6a04d"; rr(g, x, y, cw, 130 * u, 22 * u); g.fill(); g.fillRect(x, y + 100 * u, cw, 30 * u);
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x + cw / 2, y + 150 * u, 86 * u, 0, 7); g.fill(); avatar(g, x + cw / 2, y + 150 * u, 78 * u, av ?? "him");
    g.fillStyle = "#22242c"; g.textAlign = "center"; g.font = F(800, 32 * u);
    const nm = (name ?? "").split(" "); txt(g, nm[0] ?? "", x + cw / 2, y + 290 * u, 32 * u); txt(g, nm.slice(1).join(" "), x + cw / 2, y + 330 * u, 32 * u);
    g.fillStyle = "#6b6f7c"; g.font = F(600, 22 * u); wrap(g, line ?? "", cw - 30 * u).slice(0, 3).forEach((l, k) => g.fillText(l, x + cw / 2, y + 380 * u + k * 30 * u));
    g.fillStyle = "#3f8cff"; rr(g, x + 24 * u, y + 540 * u, cw - 48 * u, 64 * u, 32 * u); g.fill(); g.fillStyle = "#ffffff"; g.font = F(800, 26 * u); g.fillText("Profile", x + cw / 2, y + 581 * u);
    g.globalAlpha = 1; g.textAlign = "left";
  });
  // the shared middle name, highlighted once both cards are up
  if (s.sub && s.rows.length > 1 && f >= s.rows[1].f + 10) { g.fillStyle = "#ffe08a"; rr(g, 40 * u, 880 * u, W - 80 * u, 90 * u, 18 * u); g.fill();
    g.fillStyle = "#22242c"; g.font = F(800, 30 * u); g.textAlign = "center"; txt(g, s.sub, W / 2, 936 * u, 30 * u); g.textAlign = "left"; }
};
/** a stranger's cooking video: she cooks at the front, a man eats at the table behind her, his back to the camera, fork in
 *  a fist. title = channel name. rows: s "cap" caption over the video (latest wins), "zoom" pushes the picture in on his
 *  hand + fork, "cmt" comments under the player */
const drawRecipe = (g: G, W: number, H: number, s: ScreenSpec, f: number, u: number) => {
  g.fillStyle = "#121318"; g.fillRect(0, 0, W, H); g.textBaseline = "alphabetic";
  g.fillStyle = "#e8ecf5"; g.font = F(700, 26 * u); g.textAlign = "left"; g.fillText("9:41", 34 * u, 52 * u); g.fillRect(W - 92 * u, 32 * u, 50 * u, 22 * u);
  const vx = 0, vy = 90 * u, vw = W, vh = 620 * u;
  const zr = s.rows.find((r) => r.s === "zoom" && f >= r.f); const z = zr ? 1 + 1.4 * eo((f - zr.f) / 24) : 1;
  g.save(); g.beginPath(); g.rect(vx, vy, vw, vh); g.clip();
  const fx = vx + vw * 0.7, fy = vy + vh * 0.46; // zoom centre: his hand + fork
  g.translate(fx, fy); g.scale(z, z); g.translate(-fx, -fy);
  const wall = g.createLinearGradient(0, vy, 0, vy + vh); wall.addColorStop(0, "#f3e3c8"); wall.addColorStop(1, "#e3c9a0"); g.fillStyle = wall; g.fillRect(vx, vy, vw, vh);
  g.fillStyle = "#cfe6f2"; rr(g, vx + vw * 0.08, vy + vh * 0.08, vw * 0.3, vh * 0.3, 8 * u); g.fill(); g.strokeStyle = "#ffffff"; g.lineWidth = 8 * u; g.stroke();
  for (let i = 0; i < 4; i++) { g.fillStyle = ["#e2453c", "#f6b93b", "#7bc96f", "#4fb3d9"][i]; g.beginPath(); g.arc(vx + vw * (0.5 + 0.06 * i), vy + vh * 0.16, 16 * u, 0, 7); g.fill(); }
  // dining table at the back right + the man (from behind), fork in a fist
  g.fillStyle = "#a8743f"; g.fillRect(vx + vw * 0.52, vy + vh * 0.5, vw * 0.46, vh * 0.06);
  mini(g, vx + vw * 0.76, vy + vh * 0.36, 42 * u, "#f5d2b0", "#2b221f", "#6fa8dc", "short", true);
  g.fillStyle = "#f5d2b0"; g.beginPath(); g.arc(fx, fy, 15 * u, 0, 7); g.fill();
  g.strokeStyle = "#cfd3da"; g.lineWidth = 5 * u; g.beginPath(); g.moveTo(fx, fy - 6 * u); g.lineTo(fx - 4 * u, fy - 52 * u); g.stroke();
  for (const k of [-6, 0, 6]) { g.beginPath(); g.moveTo(fx - 4 * u + k * u, fy - 52 * u); g.lineTo(fx - 4 * u + k * u, fy - 66 * u); g.stroke(); }
  // her at the counter in front (cook), stirring
  g.fillStyle = "#6b4a3a"; g.fillRect(vx, vy + vh * 0.78, vw, vh * 0.22); g.fillStyle = "#f4efe6"; g.fillRect(vx, vy + vh * 0.76, vw, vh * 0.04);
  mini(g, vx + vw * 0.3, vy + vh * 0.5, 64 * u, "#e0ac82", "#2a1a14", "#8e2c48", "curly");
  g.fillStyle = "#3a3c46"; g.beginPath(); g.ellipse(vx + vw * 0.42, vy + vh * 0.76, 70 * u, 22 * u, 0, 0, 7); g.fill();
  g.fillStyle = "rgba(255,255,255,0.5)"; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(vx + vw * 0.4 + i * 22 * u, vy + vh * 0.68 - ((f * 1.5 + i * 20) % 50) * u, 12 * u, 0, 7); g.fill(); }
  g.restore();
  // progress bar
  const p = ((f % 600) / 600); g.fillStyle = "#3a3c46"; g.fillRect(0, vy + vh, W, 8 * u); g.fillStyle = "#e2453c"; g.fillRect(0, vy + vh, W * (0.15 + 0.8 * p), 8 * u);
  const cap = s.rows.filter((r) => r.s === "cap" && f >= r.f).pop();
  if (cap) { const t = eo((f - cap.f) / 8); g.globalAlpha = t; g.font = F(800, 32 * u); const ls = wrap(g, cap.t, W - 90 * u).slice(0, 3);
    g.fillStyle = "rgba(0,0,0,0.62)"; rr(g, 26 * u, vy + vh - (40 + ls.length * 42) * u, W - 52 * u, (24 + ls.length * 42) * u, 16 * u); g.fill();
    g.fillStyle = "#ffffff"; g.textAlign = "center"; ls.forEach((l, i) => txt(g, l, W / 2, vy + vh - (ls.length - i) * 42 * u - 14 * u + 32 * u, 32 * u)); g.globalAlpha = 1; g.textAlign = "left"; }
  // channel row + comments
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(60 * u, vy + vh + 70 * u, 32 * u, 0, 7); g.fill(); avatar(g, 60 * u, vy + vh + 70 * u, 30 * u, "her");
  g.fillStyle = "#ffffff"; g.font = F(800, 30 * u); txt(g, s.title ?? "", 108 * u, vy + vh + 66 * u, 30 * u);
  g.fillStyle = "#9aa0aa"; g.font = F(600, 22 * u); g.fillText(s.sub ?? "", 108 * u, vy + vh + 96 * u);
  let y = vy + vh + 150 * u;
  for (const r of s.rows) { if (r.s !== "cmt" || f < r.f) continue; const t = eo((f - r.f) / 8); g.globalAlpha = t; g.fillStyle = "#d6dae2"; g.font = F(600, 24 * u);
    wrap(g, r.t, W - 70 * u).slice(0, 2).forEach((l) => { txt(g, l, 36 * u, y + 30 * u, 24 * u); y += 32 * u; }); y += 16 * u; g.globalAlpha = 1; }
};
