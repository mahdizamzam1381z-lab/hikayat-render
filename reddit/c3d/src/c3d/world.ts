// The four sets of "The Cake" (party living room, kitchen memory, night dining room, car) built from chunky
// low-poly boxes/cylinders with painted textures + Kenney CC0 plants, two-tone lit (shade.ts), and the acting:
// every character pose is a function of the frame, reactions land 0-3 f before their words.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { staticFile } from "remotion";
import { TONE, CHAR, twoTone } from "./shade";
import { planksHD, rep } from "./paint";
import { CARD_K } from "./cardshade";
import * as D from "./decor";
import { Actor, Flat, NORA, DEREK, TESSA, GUESTS, BABY, drawHand } from "./people";
import { ArmSpec, FrontOpts, Expr } from "./toon";
import { SHOTS, SET_X, shotAt, camAt, ss, ramp, lerp, Light, V3 } from "./plan";
import { ENV } from "./env";

export type Kit = { plant: THREE.Object3D | null };
export const loadKit = async (): Promise<Kit> => {
  try { const ff = new FontFace("Montserrat", `url(${staticFile("Montserrat.ttf")})`, { weight: "100 900" }); await ff.load(); (document.fonts as unknown as { add: (f: FontFace) => void }).add(ff); } catch { /* canvas falls back */ }
  let plant: THREE.Object3D | null = null;
  try { plant = (await new GLTFLoader().loadAsync(staticFile("kenney/plant_bushLarge.glb"))).scene; } catch { plant = null; }
  return { plant };
};

// ---------- materials + primitives ----------
export const lam = (o: THREE.MeshLambertMaterialParameters, lift = 1) => twoTone(new THREE.MeshLambertMaterial(o), lift);
export const phong = (color: string, shin = 40) => twoTone(new THREE.MeshPhongMaterial({ color, specular: "#9a9a9a", shininess: shin }), 0.6);
export const basic = (o: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial({ fog: false, ...o });
const C: Record<string, THREE.Material> = {};
export const col = (c: string) => (C[c] ??= lam({ color: c }));
type MeshOpt = { cast?: boolean; rx?: number; ry?: number; rz?: number };
export const put = (parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[], x: number, y: number, z: number, o: MeshOpt = {}) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0);
  m.castShadow = o.cast ?? true; m.receiveShadow = true;
  parent.add(m); return m;
};
export const box = (p: THREE.Object3D, w: number, h: number, d: number, mat: THREE.Material | THREE.Material[] | string, x: number, y: number, z: number, o: MeshOpt = {}) =>
  put(p, new THREE.BoxGeometry(w, h, d), typeof mat === "string" ? col(mat) : mat, x, y, z, o);
export const cyl = (p: THREE.Object3D, rt: number, rb: number, h: number, mat: THREE.Material | THREE.Material[] | string, x: number, y: number, z: number, o: MeshOpt = {}, seg = 28) =>
  put(p, new THREE.CylinderGeometry(rt, rb, h, seg), typeof mat === "string" ? col(mat) : mat, x, y, z, o);
export const ball = (p: THREE.Object3D, r: number, mat: THREE.Material | string, x: number, y: number, z: number, o: MeshOpt = {}) =>
  put(p, new THREE.SphereGeometry(r, 24, 16), typeof mat === "string" ? col(mat) : mat, x, y, z, o);
export const texLam = (t: THREE.Texture, rx: number, ry: number, color = "#ffffff") => lam({ map: rep(t, rx, ry), color });

/** a window on a wall facing +z (rotY turns it): painted view + white frame, cross bars and sill */
export const windowOn = (p: THREE.Object3D, x: number, y: number, z: number, w: number, h: number, view: THREE.Texture, ry = 0, frame = "#f6f1e6", glow = 1.15) => {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; p.add(g);
  const v = put(g, new THREE.PlaneGeometry(w, h), basic({ map: view, color: new THREE.Color(glow, glow, glow) }), 0, 0, 0.004, { cast: false });
  v.receiveShadow = false;
  const t = 0.08, d = 0.1;
  box(g, w + 2 * t, t, d, frame, 0, h / 2 + t / 2, d / 2, { cast: false }); box(g, w + 2 * t, t, d, frame, 0, -h / 2 - t / 2, d / 2, { cast: false });
  box(g, t, h, d, frame, -w / 2 - t / 2, 0, d / 2, { cast: false }); box(g, t, h, d, frame, w / 2 + t / 2, 0, d / 2, { cast: false });
  box(g, 0.045, h, 0.05, frame, 0, 0, 0.03, { cast: false }); box(g, w, 0.045, 0.05, frame, 0, h * 0.12, 0.03, { cast: false });
  box(g, w + 0.36, 0.06, 0.2, frame, 0, -h / 2 - t - 0.03, 0.1, { cast: false });
  return g;
};
/** room shell: floor, back wall (z0), left/right walls, skirting */
export const shell = (p: THREE.Object3D, cx: number, w: number, z0: number, z1: number, h: number, wall: THREE.Material, floor: THREE.Material, skirt = "#f4eee2", ceil = true) => {
  const d = z1 - z0;
  box(p, w + 1, 0.1, d + 1, floor, cx, -0.05, (z0 + z1) / 2, { cast: false });
  box(p, w, h, 0.12, wall, cx, h / 2, z0 - 0.06, { cast: false });
  box(p, 0.12, h, d, wall, cx - w / 2 - 0.06, h / 2, (z0 + z1) / 2, { cast: false });
  box(p, 0.12, h, d, wall, cx + w / 2 + 0.06, h / 2, (z0 + z1) / 2, { cast: false });
  box(p, w, 0.12, 0.03, skirt, cx, 0.06, z0 + 0.015, { cast: false });
  box(p, 0.03, 0.12, d, skirt, cx - w / 2 + 0.015, 0.06, (z0 + z1) / 2, { cast: false });
  box(p, 0.03, 0.12, d, skirt, cx + w / 2 - 0.015, 0.06, (z0 + z1) / 2, { cast: false });
  if (ceil) box(p, w + 0.4, 0.12, d + 0.4, "#f4eee2", cx, h + 0.06, (z0 + z1) / 2, { cast: false }); // ceiling
};
export const plantOn = (p: THREE.Object3D, kit: Kit, x: number, z: number, s = 1) => {
  cyl(p, 0.2 * s, 0.15 * s, 0.34 * s, "#c2643f", x, 0.17 * s, z);
  if (!kit.plant) { ball(p, 0.36 * s, "#5f9e4a", x, 0.62 * s, z); return; }
  const m = kit.plant.clone(true);
  m.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const n = ((mesh.material as THREE.Material).name || "").toLowerCase();
    mesh.material = col(n.includes("dark") ? "#3f7d3c" : n.includes("wood") || n.includes("trunk") ? "#7a4b2a" : "#62a54d");
    mesh.castShadow = true; mesh.receiveShadow = true;
  });
  m.scale.setScalar(1.1 * s); m.position.set(x, 0.3 * s, z); p.add(m);
};
export const balloon = (p: THREE.Object3D, x: number, y: number, z: number, c: string, tie: V3) => {
  const b = ball(p, 0.19, phong(c, 60), x, y, z); b.scale.set(1, 1.18, 1);
  const knot = cyl(p, 0.025, 0.0, 0.05, c, x, y - 0.245, z, { rx: Math.PI });
  const pts = [new THREE.Vector3(x, y - 0.27, z), new THREE.Vector3((x + tie[0]) / 2 + 0.05, (y + tie[1]) / 2, (z + tie[2]) / 2), new THREE.Vector3(...tie)];
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(pts).getPoints(16)), new THREE.LineBasicMaterial({ color: "#4a3a40" }));
  p.add(line); void knot;
  return b;
};

// ---------- light presets (two-tone world + card uniforms) ----------
export type LP = { dir: V3; lit: V3; shade: V3; lift: V3; lambert: number; term: number; sat: number; charTint: V3; charShade: number; gain: number; bounce: V3 };
export const LP: Record<string, LP> = {
  party: { dir: [-0.45, 0.8, 0.55], lit: [1.5, 1.44, 1.3], shade: [0.46, 0.43, 0.54], lift: [0.05, 0.06, 0.11], lambert: 0.35, term: 0.2, sat: 1.06, charTint: [1, 0.96, 0.93], charShade: 0.86, gain: 1.03, bounce: [0, 0, 0] },
  memory: { dir: [-0.75, 0.42, 0.5], lit: [1.62, 1.08, 0.62], shade: [0.34, 0.25, 0.4], lift: [0.06, 0.04, 0.1], lambert: 0.35, term: 0.1, sat: 1.0, charTint: [1, 0.84, 0.66], charShade: 0.84, gain: 1.0, bounce: [0.04, 0.02, 0] },
  night: { dir: [-0.3, 0.85, 0.45], lit: [1.05, 0.8, 0.56], shade: [0.14, 0.16, 0.32], lift: [0.03, 0.04, 0.12], lambert: 0.4, term: 0.2, sat: 1.0, charTint: [0.92, 0.82, 0.86], charShade: 0.78, gain: 0.82, bounce: [0, 0, 0] },
  car: { dir: [-0.6, 0.7, -0.2], lit: [1.72, 1.64, 1.5], shade: [0.7, 0.67, 0.75], lift: [0.05, 0.06, 0.11], lambert: 0.3, term: 0.2, sat: 1.04, charTint: [1, 0.97, 0.94], charShade: 0.88, gain: 1.05, bounce: [0, 0, 0] },
};

// ---------- life: blinks ----------
export const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
export const LID = [0.5, 1, 1, 0.5];
export const lidAt = (f: number, i: number, swaps: number[] = []) => {
  for (const sf of swaps) { const k = f - sf + 2; if (k >= 0 && k < 4) return LID[k]; }
  let s = Math.round(-60 * hh(i, 9));
  for (let n = 0; s <= f && n < 600; n++) { const k = f - s; if (k >= 0 && k < 4) return LID[k]; s += Math.round(18 + 50 * hh(i * 31 + n, 13)); }
  return 0;
};
export const pick = <T,>(f: number, keys: [number, T][]): T => { let v = keys[0][1]; for (const [k, x] of keys) if (f >= k) v = x; return v; };

export class World {
  root = new THREE.Group();
  sets: THREE.Group[] = [];
  sun = new THREE.DirectionalLight("#ffffff", 3);
  amb = new THREE.AmbientLight("#ffffff", 0);
  nora: Actor; derek: Actor; tessa: Actor; baby: Actor; guests: Actor[];
  steam: Flat; hand: Flat; receipt: THREE.Mesh; sparks: Flat;
  flames: THREE.Mesh[] = [];
  tgt = new THREE.Vector3();

  constructor(kit: Kit) {
    for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.set(0, 0, 0); this.sets.push(g); this.root.add(g); }
    this.buildParty(this.sets[0], kit);
    this.buildKitchen(this.sets[1], kit);
    this.buildNight(this.sets[2]);
    this.buildCar(this.sets[3]);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.radius = 3;
    this.root.add(this.sun, this.sun.target, this.amb);
    const A = this.root;
    this.nora = new Actor(A, NORA, 2); this.derek = new Actor(A, DEREK, 3); this.tessa = new Actor(A, TESSA, 5);
    this.baby = new Actor(A, BABY, 6);
    this.guests = GUESTS.map((o, i) => new Actor(this.sets[0], o, 10 + i));
    this.steam = new Flat(this.sets[1], 256, 512, 0.32, 0.64, false, true);
    this.hand = new Flat(this.sets[3], 500, 900, 0.24, 0.432, true);
    this.sparks = new Flat(this.sets[1], 512, 512, 0.9, 0.9, false);
    const rt = D.receipt();
    this.receipt = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.28), new THREE.MeshBasicMaterial({ map: rt, side: THREE.DoubleSide, color: new THREE.Color(1.02, 1.02, 1.0) }));
    this.receipt.castShadow = true; this.sets[3].add(this.receipt);
  }

  // ======================= sets =======================
  buildParty(p: THREE.Group, kit: Kit) {
    const floor = texLam(planksHD(), 4, 4, "#e9c9a0"), wall = texLam(D.wallParty(), 10, 4.8);
    shell(p, 0, 10, -3.2, 4.5, 4.8, wall, floor, "#f4eee2", false);
    put(p, new THREE.CircleGeometry(1.7, 48), lam({ map: D.rug(), transparent: false, alphaTest: 0.5 }), -0.1, 0.006, -0.5, { rx: -Math.PI / 2, cast: false });
    windowOn(p, -2.6, 1.6, -3.2, 1.3, 1.45, D.windowView("day"));
    windowOn(p, 2.2, 1.6, -3.2, 1.3, 1.45, D.windowView("day"));
    for (const wx of [-2.6, 2.2]) for (const s of [-1, 1]) box(p, 0.32, 2.1, 0.06, texLam(D.curtain("#f08a7a"), 1, 1), wx + s * 0.9, 1.75, -3.08, { cast: false });
    // banner + bunting
    put(p, new THREE.PlaneGeometry(3.8, 0.48), basic({ map: D.banner(), alphaTest: 0.5, side: THREE.DoubleSide, color: new THREE.Color(1.05, 1.05, 1.05) }), 0.2, 2.62, -3.12, { cast: false });
    const bc = ["#ef5a5a", "#f6b93b", "#4fb3d9", "#7bc96f", "#b37fe0"];
    for (const [x0, x1, z] of [[-4.9, -1.75, -3.1], [2.6, 4.9, -3.1]] as const) for (let i = 0; i <= 9; i++) {
      const t = i / 9, x = lerp(x0, x1, t), y = 2.85 - 0.18 * Math.sin(Math.PI * t);
      const tri = new THREE.Shape(); tri.moveTo(-0.11, 0); tri.lineTo(0.11, 0); tri.lineTo(0, -0.24); tri.closePath();
      put(p, new THREE.ShapeGeometry(tri), lam({ color: bc[i % 5], side: THREE.DoubleSide }), x, y, z, { cast: false });
    }
    // dessert table + the monster cake
    const tx = 1.0, tz = -1.9;
    box(p, 2.5, 0.06, 0.95, "#f7f1e8", tx, 0.82, tz);
    box(p, 2.54, 0.5, 0.99, lam({ map: rep(D.frosting("#f6b7c8"), 3, 1) }), tx, 0.55, tz);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(p, 0.06, 0.3, 0.06, "#e9dccb", tx + sx * 1.15, 0.15, tz + sz * 0.4);
    this.cake(p, tx, 0.85, tz);
    const cup = ["#ff8fb1", "#8fd3ff", "#ffe08a", "#b9f0a0", "#d9b3ff"];
    [[-0.85, 0.15], [-0.65, 0.3], [-0.55, 0.05], [0.6, 0.2], [0.78, 0.0], [0.9, 0.28]].forEach(([dx, dz], i) => {
      cyl(p, 0.05, 0.038, 0.055, "#f7f1e8", tx + dx, 0.88, tz + dz); ball(p, 0.052, cup[i % 5], tx + dx, 0.93, tz + dz);
    });
    for (let i = 0; i < 5; i++) cyl(p, 0.12, 0.12, 0.012, "#ffffff", tx - 0.95, 0.86 + i * 0.014, tz - 0.25); // plate stack
    // balloons + the gold "1"
    const bcol = ["#ef5a5a", "#4fb3d9", "#f6b93b", "#b37fe0", "#7bc96f", "#ff8fb1"];
    [[-0.3, 2.15, -2.3], [0.0, 2.45, -2.5], [0.35, 2.2, -2.2], [2.1, 2.3, -2.4], [2.4, 2.05, -2.1], [-4.2, 2.2, -2.6], [-3.85, 2.45, -2.8], [4.3, 2.4, -1.2]].forEach(([x, y, z], i) =>
      balloon(p, x, y, z, bcol[i % 6], [x < 0.5 && x > -1 ? tx - 1.2 : x > 3 ? 4.3 : x < -3 ? -4.0 : tx + 1.2, 0.86, x > 3 ? -1.2 : tz]));
    const one = new THREE.Shape();
    one.moveTo(0, 0); one.lineTo(0.13, 0); one.lineTo(0.13, 0.62); one.lineTo(0.03, 0.62); one.lineTo(-0.1, 0.5); one.lineTo(-0.06, 0.45); one.lineTo(0, 0.5); one.closePath();
    const og = new THREE.ExtrudeGeometry(one, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 3 });
    put(p, og, phong("#f2c14e", 80), -1.45, 1.75, -2.75, { rz: 0.06 });
    // sofa, side table + lamp, gifts, picture frames, plant, high chair
    const sofa = lam({ map: rep(D.fabric("#3f7fa6"), 2, 1) });
    box(p, 2.2, 0.42, 0.9, sofa, -3.4, 0.25, -2.3); box(p, 2.2, 0.62, 0.22, sofa, -3.4, 0.72, -2.72);
    for (const s of [-1, 1]) box(p, 0.22, 0.6, 0.9, sofa, -3.4 + s * 1.12, 0.34, -2.3);
    box(p, 0.9, 0.14, 0.62, lam({ map: rep(D.fabric("#f2c46b"), 1, 1) }), -3.85, 0.53, -2.25); box(p, 0.9, 0.14, 0.62, lam({ map: rep(D.fabric("#f2c46b"), 1, 1) }), -2.95, 0.53, -2.25);
    cyl(p, 0.28, 0.28, 0.6, "#8a5a3a", 4.2, 0.3, -2.75); cyl(p, 0.04, 0.04, 0.5, "#3a2c28", 4.2, 0.85, -2.75); cyl(p, 0.14, 0.24, 0.3, "#fbe6b5", 4.2, 1.2, -2.75);
    [[2.05, -1.25, 0.34, "#4fb3d9"], [2.4, -1.5, 0.28, "#ef5a5a"], [2.25, -1.0, 0.22, "#7bc96f"]].forEach(([x, z, s, c]) => {
      const b = box(p, s as number, s as number, s as number, c as string, x as number, (s as number) / 2, z as number, { ry: 0.3 });
      box(b, (s as number) * 1.02, (s as number) * 1.02, 0.05, "#fff4c9", 0, 0, 0, { cast: false });
    });
    for (const [x, y, c] of [[-0.8, 1.9, "#f2c46b"], [3.9, 1.75, "#ef5a5a"]] as const) { box(p, 0.55, 0.42, 0.04, "#6b4a3a", x, y, -3.17, { cast: false }); box(p, 0.45, 0.32, 0.02, c, x, y, -3.15, { cast: false }); }
    plantOn(p, kit, -4.5, -2.9, 1); plantOn(p, kit, 4.55, -0.2, 0.9);
    // high chair for the birthday boy
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(p, 0.04, 0.6, 0.04, "#f4eee2", 2.0 + sx * 0.17, 0.3, -1.2 + sz * 0.15, { rx: sz * 0.08, rz: sx * -0.08 });
    box(p, 0.4, 0.05, 0.36, "#f4eee2", 2.0, 0.6, -1.2); box(p, 0.4, 0.42, 0.04, "#f4eee2", 2.0, 0.83, -1.37);
    box(p, 0.46, 0.04, 0.2, "#f7b2c8", 2.0, 0.84, -0.98);
  }

  cake(p: THREE.Object3D, x: number, y: number, z: number) {
    const white = col("#fbf7f0");
    cyl(p, 0.06, 0.09, 0.12, white, x, y + 0.06, z); cyl(p, 0.36, 0.36, 0.04, white, x, y + 0.14, z);
    const top1 = col("#7fd16e"), purple = col("#9a5fd0");
    const t1 = cyl(p, 0.3, 0.31, 0.26, [lam({ map: rep(D.cakeFur(false), 2, 1) }), top1, top1], x, y + 0.29, z);
    t1.rotation.y = 0.4;
    const t2 = cyl(p, 0.21, 0.22, 0.22, [lam({ map: D.cakeFur(true) }), top1, top1], x, y + 0.53, z); t2.rotation.y = -Math.PI / 2;
    const ty = y + 0.53;
    for (const s of [-1, 1]) {
      ball(p, 0.068, white, x + s * 0.085, ty + 0.06, z + 0.17);
      ball(p, 0.032, col("#1c1420"), x + s * 0.075, ty + 0.05, z + 0.232);
      cyl(p, 0.0, 0.045, 0.15, col("#f4e6c0"), x + s * 0.12, ty + 0.17, z, { rz: -s * 0.45 });
      ball(p, 0.05, purple, x + s * 0.2, ty + 0.02, z + 0.08);
    }
    cyl(p, 0.016, 0.016, 0.12, col("#4fb3d9"), x + 0.0, ty + 0.17, z - 0.02);
    const fl = ball(p, 0.022, basic({ color: new THREE.Color(5.5, 3.2, 1.1) }), x, ty + 0.255, z - 0.02, { cast: false }); fl.scale.set(1, 1.6, 1);
    this.flames.push(fl);
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; ball(p, 0.035, col(["#ff8fb1", "#ffe08a", "#8fd3ff"][i % 3]), x + Math.sin(a) * 0.31, y + 0.42, z + Math.cos(a) * 0.31); }
  }

  buildKitchen(p: THREE.Group, kit: Kit) {
    const X = SET_X[1];
    shell(p, X, 8, -2.5, 3.5, 3.0, texLam(D.wallKitchen(), 8, 3), texLam(D.checker(), 6.6, 5));
    // counter run along the back wall, backsplash, upper cabinets
    const cab = lam({ map: D.cabinets("#7fb3a8") });
    box(p, 3.4, 0.86, 0.62, cab, X - 0.2, 0.43, -2.18); box(p, 3.5, 0.06, 0.68, "#efe6d6", X - 0.2, 0.89, -2.16);
    box(p, 3.4, 0.62, 0.02, texLam(D.tiles(), 5.6, 1), X - 0.2, 1.23, -2.49, { cast: false });
    box(p, 3.0, 0.7, 0.36, lam({ map: rep(D.cabinets("#7fb3a8"), 1, 1) }), X + 0.1, 2.2, -2.32, { cast: false });
    windowOn(p, X - 1.45, 1.6, -2.5, 0.95, 0.85, D.windowView("golden"), 0, "#f6f1e6", 1.35);
    // stove + pot, sink, fridge, door to the hall, little table
    box(p, 0.7, 0.88, 0.64, lam({ map: D.stoveFront() }), X - 0.95 + 0.45 - 0.05, 0.44, -2.17);
    cyl(p, 0.16, 0.15, 0.17, phong("#c9473f", 50), X - 0.42, 1.0, -2.0);
    cyl(p, 0.17, 0.17, 0.02, col("#a6362f"), X - 0.42, 1.09, -2.0);
    box(p, 0.5, 0.03, 0.4, "#b9c0c8", X + 0.6, 0.915, -2.15);
    cyl(p, 0.02, 0.02, 0.3, "#b9c0c8", X + 0.6, 1.07, -2.37);
    const fr = lam({ map: D.fridgeFront() });
    box(p, 0.8, 1.95, 0.7, [col("#bcd8e2"), col("#bcd8e2"), col("#e2f0f4"), col("#bcd8e2"), fr, col("#bcd8e2")], X - 2.55, 0.975, -1.95);
    put(p, new THREE.PlaneGeometry(0.34, 0.27), basic({ map: D.weddingPhoto(NORA, DEREK), color: new THREE.Color(1.03, 1.03, 1.03) }), X - 2.55, 1.35, -1.595, { cast: false, rz: -0.05 });
    ball(p, 0.022, "#ef5a5a", X - 2.55, 1.47, -1.59, { cast: false });
    // doorway in the back wall at x + 2.4: dark hall plane + frame
    put(p, new THREE.PlaneGeometry(1.0, 2.1), basic({ map: D.hallway(), color: new THREE.Color(0.9, 0.9, 0.9) }), X + 2.4, 1.05, -2.43, { cast: false });
    for (const s of [-1, 1]) box(p, 0.1, 2.2, 0.12, "#f6f1e6", X + 2.4 + s * 0.55, 1.1, -2.42, { cast: false });
    box(p, 1.2, 0.1, 0.12, "#f6f1e6", X + 2.4, 2.2, -2.42, { cast: false });
    box(p, 1.2, 0.05, 0.75, "#c08a5a", X + 3.0, 0.76, 0.6); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(p, 0.05, 0.74, 0.05, "#8a5a3a", X + 3.0 + sx * 0.52, 0.37, 0.6 + sz * 0.3);
    plantOn(p, kit, X - 3.6, -2.1, 0.8);
    cyl(p, 0.09, 0.09, 0.03, "#ffffff", X - 0.2, 0.93, -2.1); // dish on the counter
  }

  buildNight(p: THREE.Group) {
    const X = SET_X[2];
    shell(p, X, 7, -3.0, 3.0, 3.0, texLam(D.wallNight(), 7, 3), texLam(planksHD(), 3, 3, "#b08a6a"));
    windowOn(p, X - 1.4, 1.65, -3.0, 1.1, 1.3, D.windowView("night"), 0, "#d9d2e6", 1.0);
    for (const s of [-1, 1]) box(p, 0.3, 2.1, 0.06, texLam(D.curtain("#4a3f7a"), 1, 1), X - 1.4 + s * 0.78, 1.8, -2.9, { cast: false });
    put(p, new THREE.CircleGeometry(0.17, 40), basic({ map: D.clockFace(11, 20), color: new THREE.Color(0.95, 0.95, 0.95) }), X + 1.5, 2.05, -2.92, { cast: false });
    box(p, 1.1, 0.75, 0.04, "#c9a86a", X + 1.6, 1.25, -2.96, { cast: false }); box(p, 0.96, 0.61, 0.02, "#5b6fb0", X + 1.6, 1.25, -2.94, { cast: false }); ball(p, 0.09, basic({ color: "#f6e7b0" }), X + 1.8, 1.38, -2.93, { cast: false }); // framed moon print
    // table set for two, white cloth to the floor (hides Nora's legs), two chairs
    const tz = -1.25;
    box(p, 1.7, 0.05, 0.95, "#f7f3ea", X, 0.76, tz); box(p, 1.74, 0.62, 0.99, col("#efe7d8"), X, 0.44, tz);
    for (const [sx, empty] of [[-0.5, false], [0.5, true]] as const) {
      cyl(p, 0.14, 0.14, 0.012, "#ffffff", X + sx, 0.79, tz + 0.05); cyl(p, 0.1, 0.1, 0.014, "#e9edf5", X + sx, 0.8, tz + 0.05);
      box(p, 0.02, 0.008, 0.16, "#cfd5dc", X + sx - 0.19, 0.79, tz + 0.05); box(p, 0.02, 0.008, 0.16, "#cfd5dc", X + sx + 0.19, 0.79, tz + 0.05);
      cyl(p, 0.03, 0.022, 0.12, phong("#cfe8f2", 90), X + sx + 0.16, 0.85, tz - 0.15);
      void empty;
    }
    // chairs behind the table (backs visible)
    for (const sx of [-0.5, 0.5]) { box(p, 0.46, 0.05, 0.44, "#7a4a32", X + sx, 0.47, tz - 0.62); box(p, 0.46, 0.62, 0.05, "#7a4a32", X + sx, 0.9, tz - 0.85); for (const s of [-1, 1]) box(p, 0.05, 0.5, 0.05, "#5a3424", X + sx + s * 0.2, 0.22, tz - 0.62); }
    for (const sx of [-0.12, 0.12]) {
      cyl(p, 0.035, 0.045, 0.05, "#d8c08a", X + sx, 0.8, tz - 0.05);
      cyl(p, 0.022, 0.022, 0.2, "#fbf3df", X + sx, 0.92, tz - 0.05);
      const f = ball(p, 0.018, basic({ color: new THREE.Color(7, 4.2, 1.4) }), X + sx, 1.05, tz - 0.05, { cast: false }); f.scale.set(1, 1.8, 1);
      this.flames.push(f);
    }
    // warm pool of light around the candles (soft additive card)
    const glow = document.createElement("canvas"); glow.width = glow.height = 256;
    const gg = glow.getContext("2d")!, gr = gg.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, "rgba(255,190,110,0.55)"); gr.addColorStop(1, "rgba(255,190,110,0)"); gg.fillStyle = gr; gg.fillRect(0, 0, 256, 256);
    const gt = new THREE.CanvasTexture(glow); gt.colorSpace = THREE.SRGBColorSpace;
    put(p, new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ map: gt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), X, 1.0, tz - 0.02, { cast: false });
  }

  buildCar(p: THREE.Group) {
    const X = SET_X[3];
    box(p, 3, 0.04, 3, lam({ map: rep(D.floorMat(), 3, 3) }), X + 0.2, -0.02, 0, { cast: false });
    box(p, 3.2, 0.05, 3.2, "#e6e1d6", X + 0.2, 1.6, 0, { cast: false }); // headliner
    const cloth = lam({ color: "#9c6440" }), cloth2 = lam({ map: D.seatCloth() }), plastic = col("#3a3c46");
    // driver seat: cushion, base, rails, back, headrest, belt buckle
    put(p, new RoundedBoxGeometry(0.54, 0.16, 0.58, 4, 0.06), cloth2, X, 0.38, 0, { rx: -0.06 });
    for (const s of [-1, 1]) put(p, new RoundedBoxGeometry(0.09, 0.1, 0.56, 3, 0.04), cloth, X + s * 0.26, 0.47, 0, { rx: -0.06 }); // side bolsters
    box(p, 0.42, 0.2, 0.36, plastic, X, 0.2, 0.06);
    for (const s of [-1, 1]) box(p, 0.04, 0.04, 0.8, "#6b6e78", X + s * 0.2, 0.03, 0.0);
    put(p, new RoundedBoxGeometry(0.54, 0.74, 0.15, 4, 0.06), cloth2, X, 0.82, 0.33, { rx: -0.2 });
    put(p, new RoundedBoxGeometry(0.3, 0.2, 0.12, 4, 0.05), cloth, X, 1.3, 0.43, { rx: -0.2 });
    for (const s of [-1, 1]) cyl(p, 0.012, 0.012, 0.1, "#9aa0aa", X + s * 0.08, 1.17, 0.42, { rx: -0.2 });
    box(p, 0.05, 0.12, 0.05, "#1d1e24", X + 0.3, 0.5, 0.2);
    box(p, 0.06, 0.95, 0.012, "#24252c", X - 0.24, 0.85, 0.42, { rz: 0.5, rx: -0.2 }); // belt strap
    // centre console + armrest + gear lever
    box(p, 0.24, 0.3, 1.2, plastic, X + 0.55, 0.15, -0.3); box(p, 0.24, 0.12, 0.4, cloth, X + 0.55, 0.42, 0.25);
    cyl(p, 0.015, 0.015, 0.2, "#1d1e24", X + 0.55, 0.42, -0.45); ball(p, 0.04, "#1d1e24", X + 0.55, 0.53, -0.45);
    // dashboard, instrument hood, steering wheel + column, windshield
    box(p, 2.2, 0.36, 0.45, col("#4a4e5a"), X + 0.3, 0.78, -0.95, { cast: false });
    box(p, 0.45, 0.08, 0.2, plastic, X, 1.0, -0.85);
    put(p, new THREE.TorusGeometry(0.19, 0.026, 12, 40), col("#24252c"), X, 0.86, -0.6, { rx: -0.45 });
    box(p, 0.05, 0.05, 0.32, plastic, X, 0.8, -0.72, { rx: -0.45 }); box(p, 0.3, 0.03, 0.03, plastic, X, 0.86, -0.6, { rx: -0.45 });
    put(p, new THREE.PlaneGeometry(2.4, 0.75), basic({ map: D.windowView("street"), color: new THREE.Color(1.25, 1.25, 1.25) }), X + 0.3, 1.25, -1.15, { rx: -0.6, cast: false });
    box(p, 0.3, 0.05, 0.2, "#d9d4ca", X + 0.2, 1.48, -0.95, { cast: false });
    // driver door: panel, armrest, handle, window with the street outside, pillar
    const door = col("#8d93a3");
    box(p, 0.06, 0.78, 1.8, door, X - 0.42, 0.45, -0.05, { cast: false });
    box(p, 0.12, 0.06, 0.6, "#6d7488", X - 0.36, 0.62, -0.05, { cast: false }); box(p, 0.03, 0.04, 0.14, "#b9c0c8", X - 0.38, 0.74, -0.35);
    put(p, new THREE.PlaneGeometry(1.5, 0.56), basic({ map: D.windowView("street"), color: new THREE.Color(1.3, 1.3, 1.3) }), X - 0.445, 1.14, -0.05, { ry: Math.PI / 2, cast: false });
    box(p, 0.08, 0.05, 1.7, "#3b3f4a", X - 0.42, 0.86, -0.05, { cast: false }); box(p, 0.08, 0.05, 1.6, "#3b3f4a", X - 0.42, 1.43, -0.05, { cast: false });
    box(p, 0.08, 0.62, 0.1, "#3b3f4a", X - 0.42, 1.14, 0.75, { cast: false }); box(p, 0.08, 0.7, 0.12, "#3b3f4a", X - 0.4, 1.2, -0.92, { rx: 0.55, cast: false });
    // a few crumbs of real life on the mat
    box(p, 0.05, 0.004, 0.03, "#e8e2d0", X + 0.3, 0.004, -0.42, { cast: false, ry: 0.5 });
  }

  // ======================= per frame =======================
  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const shot = shotAt(f), id = shot.id;
    this.sets.forEach((g, i) => (g.visible = i === shot.set));
    // camera
    const c = camAt(f);
    cam.position.set(...c.p); cam.fov = c.fov; cam.up.set(0, 1, 0);
    this.tgt.set(...c.l); cam.lookAt(this.tgt);
    cam.rotateZ((c.roll * Math.PI) / 180);
    cam.near = id === 5 ? 0.03 : 0.06; cam.far = 80; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    // light rig (world direction fixed per set), two-tone + card uniforms
    const L = LP[shot.light], cx = SET_X[shot.set];
    const dir = new THREE.Vector3(...L.dir).normalize();
    this.sun.target.position.set(cx, 0.8, 0); this.sun.position.copy(this.sun.target.position).addScaledVector(dir, 20);
    const sc = this.sun.shadow.camera; sc.left = sc.bottom = -7; sc.right = sc.top = 7; sc.near = 1; sc.far = 45; sc.updateProjectionMatrix();
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.02;
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = 0.86; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...L.bounce); TONE.uSat.value = L.sat;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = 0.07; CHAR.uBodyGrad.value = 0.2; CHAR.uSideTint.value.set(0.9, 0.88, 0.98);
    CARD_K.uGain.value = L.gain;
    scene.fog = null; scene.background = null;
    // flames flicker
    this.flames.forEach((m, i) => { const k = 1 + 0.12 * Math.sin(f * 0.9 + i * 2.1) + 0.06 * Math.sin(f * 2.3 + i); m.scale.set(k, 1.7 * k, k); });
    // hide everyone, then pose whoever is on this set
    for (const a of [this.nora, this.derek, this.tessa, this.baby, ...this.guests]) a.hide();
    this.steam.mesh.visible = false; this.hand.mesh.visible = false; this.sparks.mesh.visible = false;
    if (shot.set === 0) this.actParty(f, cam);
    else if (shot.set === 1) this.actKitchen(f, cam);
    else if (shot.set === 2) this.actNight(f, cam);
    else this.actCar(f, cam);
    return this.tgt.clone();
  }

  actParty(f: number, cam: THREE.PerspectiveCamera) {
    const S = this.sun;
    // ---- Nora: frozen with the cake knife; shock on "ex-husband" (f102 -> lands f100), held 1.2 s; never smiles here
    const knifeArm: ArmSpec = { e: [0.32, 0.4], h: [0.36 + 0.006 * Math.sin(f * 2.7) * (f >= 100 && f < 140 ? 1 : 0.2), 0.08], front: true, hold: "knife", ang: 8 };
    let nExpr: Expr = "frozen", nFacing: -1 | 0 | 1 = 1, nLook = 0.5, nTilt = 0;
    if (f >= 100 && f < 136) { nExpr = "shock"; nTilt = -2; }
    else if (f >= 136 && f < 216) { nExpr = "stern"; nLook = 0.2; }
    else if (f >= 216) { nExpr = f >= 326 && f < 372 ? "stern" : "thoughtful"; nLook = f >= 326 && f < 372 ? 1 : 0.3; }
    const nLid = f >= 100 && f < 136 ? 0 : lidAt(f, 2, [136]);
    this.nora.pose(cam, S, { x: -0.6, z: -0.6 }, { mode: "stand", expr: nExpr, facing: nFacing, look: nLook, blink: nLid, headTilt: nTilt, armR: knifeArm, armL: { e: [0.12, 0.45], h: [0.06, 0.86] } });
    // ---- Derek: soft smile, lip-synced to his line (0-95), toasts on "Hired by him" (f284 -> 281)
    const talk = f < 95 ? Math.min(1, Math.pow(ENV[f] ?? 0, 0.8)) : 0;
    const toast = ss(ramp(f, 281, 290)) * (1 - ss(ramp(f, 318, 330)));
    const glass: ArmSpec = { e: [0.32, 0.42 - 0.2 * toast], h: [0.22 + 0.1 * toast, 0.36 - 0.6 * toast], front: true, hold: "glass" };
    const dExpr: Expr = f < 95 ? "smile" : toast > 0.3 ? "grin" : "smile";
    this.derek.pose(cam, S, { x: 0.35, z: -0.95 }, { mode: "stand", expr: dExpr, facing: -1, look: -0.6, blink: lidAt(f, 3, [57]), talk, headTilt: f < 95 ? 2 * Math.sin(f / 14) : 0, armL: glass });
    // ---- Tessa: corner, arms folded, watching; tiny finger wave on "woman" (f330 -> 327)
    const wave = f >= 327 && f < 368;
    const tExpr: Expr = wave ? "smile" : "smug";
    this.tessa.pose(cam, S, { x: 3.6, z: -2.5 }, wave
      ? { mode: "stand", expr: tExpr, facing: -1, look: -0.4, blink: lidAt(f, 5, [327]), armR: { e: [0.38, -0.02], h: [0.32 + 0.05 * Math.sin((f - 327) * 0.7), -0.44] }, armL: { e: [0.15, 0.45], h: [-0.1, 0.62], front: true } }
      : { mode: "stand", expr: tExpr, facing: -1, look: -0.5, blink: lidAt(f, 5), cross: true });
    // ---- birthday boy in the high chair + guests chatting
    this.baby.pose(cam, S, { x: 2.0, y: 0.5, z: -1.16, scale: 0.72, blob: false }, { mode: "sit", expr: f % 90 < 50 ? "smile_closed" : "laugh", facing: -1, blink: lidAt(f, 6), armL: { e: [0.3, 0.2], h: [0.35, -0.1 + 0.08 * Math.sin(f / 5)] }, armR: { e: [0.3, 0.2], h: [0.35, -0.12 + 0.08 * Math.cos(f / 5)] } });
    const gp: [number, number, -1 | 1][] = [[-2.4, -1.3, 1], [-3.1, -0.85, 1], [-1.15, -2.5, 1], [-1.85, -2.45, 1]];
    this.guests.forEach((g, i) => {
      const [x, z, fc] = gp[i];
      const chat = Math.sin(f / 9 + i * 1.7) > 0.2;
      g.pose(cam, S, { x, z }, { mode: "stand", expr: chat ? "grin" : "smile", facing: fc, look: fc * 0.5, blink: lidAt(f, 10 + i), headTilt: 2 * Math.sin(f / 17 + i),
        armR: i === 0 ? { e: [0.3, 0.42], h: [0.2, 0.3], front: true, hold: "glass" } : undefined, talk: chat ? 0.25 + 0.25 * Math.abs(Math.sin(f * 0.7 + i)) : 0 });
    });
  }

  actKitchen(f: number, cam: THREE.PerspectiveCamera) {
    const S = this.sun, X = SET_X[1];
    // ---- Nora: stirring soup (happy), turns to Derek, cooked / cleaned / cheered / offers the bowl, smile fades
    const stir = { e: [0.42, 0.14], h: [0.66 + 0.05 * Math.sin(f * 0.35), -0.1 + 0.03 * Math.cos(f * 0.35)], hold: "ladle", ang: -14 } as ArmSpec;
    const rest: ArmSpec = { e: [0.14, 0.44], h: [0.08, 0.86] };
    let o: FrontOpts = { mode: "stand", expr: "smile_closed", facing: -1, look: -0.4, armL: stir, armR: rest };
    if (f >= 481 && f < 545) o = { ...o, expr: "hopeful", facing: 1, look: 0.8, armL: { e: [0.34, 0.3], h: [0.48, 0.12], hold: "ladle" } };
    if (f >= 545 && f < 569) o = { ...o, expr: "grin", facing: 1, look: 0.6, armL: { e: [0.3, 0.08], h: [0.22, -0.32], hold: "ladle", ang: 10 } }; // "cooked" f554
    if (f >= 569 && f < 592) o = { ...o, expr: "smile_closed", facing: 0, look: 0, armL: rest, armR: { e: [0.36, 0.38], h: [0.28 + 0.12 * Math.sin((f - 569) * 0.55), 0.6], front: true, hold: "towel" } }; // "cleaned" f578
    const cheer = f >= 592 && f < 619;
    if (cheer) o = { ...o, expr: "laugh", facing: 1, look: 0.6, armL: { e: [0.36, -0.22], h: [0.3, -0.72] }, armR: { e: [0.36, -0.22], h: [0.3, -0.72 + 0.05 * Math.sin(f)] } }; // "cheered" f601
    if (f >= 619) {
      const down = ss(ramp(f, 690, 712));
      o = { ...o, expr: f >= 701 ? "sad" : f >= 684 ? "worried" : "hopeful", facing: f >= 676 ? -1 : 1, look: f >= 676 ? -0.8 : 0.8, armL: rest,
        armR: { e: [0.42, 0.36 + 0.08 * down], h: [lerp(0.78, 0.45, down), lerp(0.28, 0.55, down)], front: true, hold: "bowl" } };
    }
    const hop = cheer ? 0.05 * Math.abs(Math.sin((f - 592) * 0.5)) : 0;
    this.nora.pose(cam, S, { x: X + 0.08, y: hop, z: -1.55 }, { ...o, blink: lidAt(f, 2, [481, 545, 676, 701]) });
    // steam over the pot; bigger puff on "cooked"
    const puff = f >= 545 && f < 575 ? 1.6 : 1;
    this.steam.draw(`s${Math.floor(f / 3) % 8}|${puff}`, (_p, g) => {
      g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineCap = "round"; g.lineWidth = 16 * puff;
      for (let k = 0; k < 3; k++) { g.beginPath(); const ph = (Math.floor(f / 3) % 8) * 0.8 + k * 2; for (let y = 500; y > 60; y -= 20) g.lineTo(128 + (k - 1) * 50 + 22 * Math.sin(y / 50 + ph), y); g.stroke(); }
    });
    this.steam.mesh.visible = true; this.steam.mesh.position.set(X - 0.42, 1.42, -2.0); this.steam.mesh.quaternion.copy(cam.quaternion);
    // little stars when she cheers
    if (cheer) {
      this.sparks.draw(`k${Math.floor((f - 592) / 3)}`, (p) => { const t = (f - 592) / 27; for (let k = 0; k < 6; k++) { const a = k * 1.05 + t, r = 120 + 90 * t; const x = 256 + Math.cos(a) * r, y = 256 + Math.sin(a) * r * 0.7; p.ol = 6; p.poly([[x, y - 26], [x + 8, y - 8], [x + 26, y], [x + 8, y + 8], [x, y + 26], [x - 8, y + 8], [x - 26, y], [x - 8, y - 8]], ["#ffe08a", "#ff8fb1", "#8fd3ff"][k % 3]); } });
      this.sparks.mesh.visible = true; this.sparks.mesh.position.set(X + 0.08, 1.55, -1.5); this.sparks.mesh.quaternion.copy(cam.quaternion);
    }
    // ---- Derek: enters from the hall on "His business" (f482 -> f479) texting, stands, smirks at his phone, walks past her
    if (f >= 479) {
      const phone: ArmSpec = { e: [0.3, 0.5], h: [-0.08 + 0.01 * Math.sin(f * 1.3), 0.4], front: true, hold: "phone" };
      const lazy: ArmSpec = { e: [0.12, 0.45], h: [0.06, 0.86] };
      if (f < 528) {
        const t = ss(ramp(f, 479, 528)), x = lerp(X + 2.4, X + 1.15, t), z = lerp(-2.55, -1.0, t);
        this.derek.pose(cam, S, { x, z }, { mode: "stroll", phase: (f - 479) / 22, expr: "neutral", facing: -1, look: 0, blink: lidAt(f, 3), armR: phone, armL: lazy });
      } else if (f < 664) {
        const smirk = f >= 606 && f < 640;
        this.derek.pose(cam, S, { x: X + 1.15, z: -1.0 }, { mode: "stand", expr: smirk ? "smile" : "neutral", facing: f >= 599 ? 1 : 0, look: f >= 599 ? 0.7 : 0, blink: lidAt(f, 3, [599]), armR: phone, armL: lazy, headTilt: smirk ? -3 : 0 });
      } else {
        const v = 1.4 / 30, x = X + 1.15 - v * Math.max(0, f - 664) * ss(ramp(f, 664, 672)), z = -0.75;
        this.derek.pose(cam, S, { x, z: lerp(-1.0, z, ss(ramp(f, 664, 676))), mirror: true }, null, { mode: "march", phase: (X + 1.15 - x) / 1.04, stride: 0.65, stomp: 0.6, expr: "neutral", blink: lidAt(f, 3), hold: "phone" });
      }
    }
  }

  actNight(f: number, cam: THREE.PerspectiveCamera) {
    const X = SET_X[2];
    const fold: ArmSpec = { e: [0.2, 0.44], h: [0.02, 0.64], front: true };
    const expr: Expr = f >= 763 ? "hopeful" : f >= 748 ? "thoughtful" : "sad";
    this.nora.pose(cam, this.sun, { x: X - 0.5, y: 0.47, z: -1.82, blob: false }, { mode: "sit", expr, facing: f < 748 ? 1 : 0, look: f < 748 ? 0.9 : 0, blink: lidAt(f, 2, [748, 763]), armL: fold, armR: fold, headTilt: f < 748 ? 4 : 1 });
  }

  actCar(f: number, cam: THREE.PerspectiveCamera) {
    const X = SET_X[3];
    // hand reaches under the seat (f789-806), finds it on "found" (f805 -> 803), lifts it on "hotel" (f814 -> 811)
    const floorR = new THREE.Vector3(X + 0.13, 0.012, -0.3), held = new THREE.Vector3(X + 0.45, 0.58, -0.16);
    const reach = ss(ramp(f, 789, 804)), lift = ss(ramp(f, 811, 830));
    const start = new THREE.Vector3(X + 0.72, 0.95, -0.3), under = new THREE.Vector3(X + 0.17, 0.09, -0.37);
    const palm = start.clone().lerp(under, reach).lerp(held.clone().add(new THREE.Vector3(0.02, -0.12, 0.01)), lift);
    const pinch = ss(ramp(f, 803, 809));
    this.hand.draw(`h${Math.round(pinch * 8)}`, (p) => drawHand(p, pinch));
    // orient: face the lens, fingers pointing away from the arm's root (upper right of the frame)
    const root = new THREE.Vector3(X + 0.9, 1.25, -0.2).lerp(new THREE.Vector3(X + 0.9, 0.5, 0.2), lift);
    const a = palm.clone().project(cam), b = root.clone().project(cam);
    const ang = Math.atan2((a.y - b.y) / 1, (a.x - b.x) * (16 / 9)) + Math.PI / 2;
    const m = this.hand.mesh;
    m.visible = true; m.quaternion.copy(cam.quaternion); m.rotateZ(ang);
    // palm (canvas 250, 600 of 500 x 900) sits at the palm point
    m.position.copy(palm).add(new THREE.Vector3(0, (600 - 450) / 900 * 0.432, 0).applyQuaternion(m.quaternion));
    // receipt: lying half under the seat, then in the fingers, turning to face the lens
    const r = this.receipt;
    if (f < 809) { r.position.copy(floorR); r.rotation.set(-Math.PI / 2, 0, 0.5); }
    else {
      const t = lift;
      r.position.copy(floorR.clone().lerp(held, t)).add(new THREE.Vector3(0, 0.02 * Math.sin(f * 0.21) * t, 0));
      const qa = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0.5)), qb = cam.quaternion.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -0.05)));
      r.quaternion.copy(qa.slerp(qb, t));
    }
  }
}
void SHOTS;
