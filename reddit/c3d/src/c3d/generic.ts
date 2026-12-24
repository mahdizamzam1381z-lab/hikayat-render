// Data-driven engine on top of the approved test world: every frame >= STORY.legacyEnd is played from the story JSON.
// Reusable: sets (party, kitchen, night, car, apt, bakery), cast library, arm/pose presets, acting rules, screens.
// Acting rules baked in (see docs/C3D_ENGINE.md): faces never snap (blink + squash/overshoot take on every expression
// change), eyes lead the head by 3 f, arms go pose-to-pose with a backOut settle, breathing + head drift per actor with
// its own phase (no twinning), walks advance the stroll phase by distance (no skating) with eased starts/stops.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { World, Kit, LP, lam, col, box, cyl, ball, put, texLam, windowOn, shell, plantOn, phong, basic, lidAt } from "./world";
import { Actor, Flat, SAM, PRIYA, KAPOOR, WALTER, drawHand } from "./people";
import { ArmSpec, Expr, FrontOpts, Hold } from "./toon";
import { planksHD, rep, ctex } from "./paint";
import * as D from "./decor";
import { SET_X, camFrom, ss, clamp01, lerp } from "./plan";
import { STORY, shotOf, ActorSpec, ActorKey, PropSpec, V3 } from "./story";
import { drawPhone, drawLaptop, screenKey } from "./screens";
import { TONE, CHAR } from "./shade";
import { CARD_K } from "./cardshade";
import { buildBedroom, buildCabin, cabinNight, partyRedress, setWeddingBanner, coffeeBox, drawSlide, glowCard, BedroomH, CabinH, PartyH } from "./sets3";
import { LINDA, VANESSA, PYRRHUS, hoplite, roman } from "./people";
import { buildField, fieldUpdate, buildCoast, coastUpdate, Elephant, elephUpdate, FieldH, CoastH, ElephSpec } from "./sets_hist";
import { buildWW1, updateWW1, WW1_INDEX, WW1H } from "./sets_ww1";
import { buildWW2, updateWW2, WW2_INDEX, WW2H } from "./sets_ww2";
import { buildC6, updateC6, C6_INDEX, C6H, addC6Cast } from "./sets_c6"; // h06 carrots pack (SET 32..39)
import { CARD_TIP, PIL_CIV, PIL_PRIS, PIL_SUIT, prisoner, guard, GESTAPO, underground, warsawer, SERAF, secpol, judge, MARIA } from "./people";
import { DOROTHY, MASCOT, ME, ME_BROWN, DOROTHY_SOL, DOROTHY_KHAKI, DOROTHY_SHIRT, DOROTHY_OLD, tommy, tommyCap, MEDIC, OFFICER_WW1, SERGEANT, DUNN, MP, gendarme, EDITOR, general, newsboy, londoner } from "./people";

export const SET_INDEX: Record<string, number> = { party: 0, kitchen: 1, night: 2, car: 3, apt: 4, bakery: 5, driveway: 6, bedroom: 7, cabin: 8, field: 9, coast: 10, ...WW1_INDEX, ...WW2_INDEX, ...C6_INDEX };

// ---------- arm presets (elbow e, hand h in head-heights from the shoulder, x outward) ----------
export const ARMS: Record<string, ArmSpec> = {
  rest: { e: [0.13, 0.45], h: [0.07, 0.86] },
  hip: { e: [0.44, 0.3], h: [0.22, 0.56] },
  fold: { e: [0.2, 0.44], h: [0.02, 0.64], front: true },
  phoneLook: { e: [0.3, 0.5], h: [-0.06, 0.38], front: true, hold: "phone" },
  phoneEar: { e: [0.46, 0.16], h: [0.2, -0.36], hold: "phone", ang: -20 },
  wave: { e: [0.38, -0.02], h: [0.32, -0.46] },
  cheer: { e: [0.36, -0.22], h: [0.3, -0.74] },
  shrug: { e: [0.44, 0.3], h: [0.66, 0.1] },
  point: { e: [0.42, 0.08], h: [0.78, -0.02] },
  offer: { e: [0.36, 0.34], h: [0.62, 0.22], front: true },
  carry: { e: [0.3, 0.42], h: [0.16, 0.34], front: true },
  carry2: { e: [0.3, 0.4], h: [0.2, 0.36], front: true },
  open: { e: [0.52, 0.02], h: [0.86, -0.16] },
  hug: { e: [0.4, 0.22], h: [0.06, 0.28], front: true },
  thumbs: { e: [0.38, 0.22], h: [0.36, -0.16] },
  raise: { e: [0.3, -0.02], h: [0.26, -0.56] },
  chin: { e: [0.3, 0.42], h: [0.05, 0.06], front: true },
  type: { e: [0.28, 0.46], h: [0.22, 0.6], front: true },
  pipe: { e: [0.34, 0.34], h: [0.34, 0.3], front: true, hold: "piping", ang: 12 },
  hold: { e: [0.3, 0.42], h: [0.2, 0.32], front: true },
  show: { e: [0.36, 0.12], h: [0.36, -0.12], front: true },
  stir: { e: [0.42, 0.18], h: [0.62, -0.04], hold: "ladle", ang: -14 },
  reach: { e: [0.4, 0.3], h: [0.7, 0.36], front: true },
  heart: { e: [0.3, 0.4], h: [-0.02, 0.24], front: true },
  flex: { e: [0.52, 0.12], h: [0.4, -0.3] },
  tray: { e: [0.36, 0.4], h: [0.48, 0.3], front: true },
};
const backOut = (t: number) => { t = clamp01(t); const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const L2 = (a: [number, number], b: [number, number], t: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const armOf = (v: string | ArmSpec | null | undefined): ArmSpec | undefined => (v == null ? undefined : typeof v === "string" ? ARMS[v] : v);

// ---------- new light presets ----------
LP.apt = { dir: [-0.6, 0.62, 0.55], lit: [1.55, 1.34, 1.08], shade: [0.42, 0.38, 0.52], lift: [0.05, 0.05, 0.1], lambert: 0.35, term: 0.15, sat: 1.02, charTint: [1, 0.94, 0.88], charShade: 0.85, gain: 1.02, bounce: [0.02, 0.01, 0] };
LP.bakery = { dir: [-0.45, 0.8, 0.5], lit: [1.52, 1.46, 1.32], shade: [0.48, 0.45, 0.56], lift: [0.05, 0.06, 0.1], lambert: 0.35, term: 0.2, sat: 1.06, charTint: [1, 0.97, 0.93], charShade: 0.87, gain: 1.04, bounce: [0, 0, 0] };
LP.bakeryNight = { dir: [-0.3, 0.85, 0.5], lit: [0.86, 0.7, 0.54], shade: [0.13, 0.14, 0.3], lift: [0.03, 0.04, 0.11], lambert: 0.4, term: 0.2, sat: 1.0, charTint: [0.92, 0.84, 0.9], charShade: 0.78, gain: 0.78, bounce: [0, 0, 0] };
LP.kitchenNight = { ...LP.night, lit: [0.92, 0.74, 0.56], gain: 0.8 };
LP.insert = { ...LP.bakery, lambert: 0.3 };
// story 2 (2026-12-03): exterior night under a yard light, 3 am regrade (bedNight) for the night set, dim garage
LP.yard = { dir: [0.5, 0.75, 0.35], lit: [0.8, 0.78, 0.98], shade: [0.06, 0.07, 0.17], lift: [0.02, 0.03, 0.08], lambert: 0.45, term: 0.2, sat: 0.95, charTint: [0.8, 0.8, 0.96], charShade: 0.74, gain: 0.76, bounce: [0, 0, 0] };
LP.bedNight = { dir: [-0.2, 0.6, 0.75], lit: [0.48, 0.52, 0.8], shade: [0.05, 0.06, 0.15], lift: [0.02, 0.03, 0.08], lambert: 0.45, term: 0.2, sat: 0.92, charTint: [0.7, 0.78, 1.0], charShade: 0.7, gain: 0.62, bounce: [0, 0, 0] };
LP.garage = { dir: [-0.2, 0.9, 0.4], lit: [0.92, 0.9, 0.82], shade: [0.16, 0.17, 0.26], lift: [0.03, 0.04, 0.09], lambert: 0.4, term: 0.2, sat: 0.9, charTint: [0.9, 0.9, 0.9], charShade: 0.78, gain: 0.82, bounce: [0, 0, 0] };
// story 3 (2026-12-04): soft morning bedroom, cool hospital white
LP.morning = { dir: [0.55, 0.6, 0.6], lit: [1.45, 1.32, 1.12], shade: [0.4, 0.38, 0.52], lift: [0.05, 0.05, 0.1], lambert: 0.35, term: 0.18, sat: 1.0, charTint: [1, 0.95, 0.9], charShade: 0.85, gain: 1.0, bounce: [0.02, 0.01, 0] };
// history pack (2026-12-04): low warm battlefield dusk, bright Mediterranean morning
LP.dusk = { dir: [0.75, 0.32, 0.45], lit: [1.7, 1.18, 0.72], shade: [0.3, 0.22, 0.38], lift: [0.06, 0.04, 0.09], lambert: 0.4, term: 0.15, sat: 1.04, charTint: [1, 0.86, 0.72], charShade: 0.8, gain: 1.0, bounce: [0.05, 0.02, 0] };
LP.seaday = { dir: [-0.5, 0.75, 0.5], lit: [1.6, 1.52, 1.36], shade: [0.42, 0.44, 0.58], lift: [0.05, 0.06, 0.11], lambert: 0.35, term: 0.2, sat: 1.08, charTint: [1, 0.97, 0.92], charShade: 0.87, gain: 1.04, bounce: [0.02, 0.02, 0] };
LP.hospital = { dir: [0.2, 0.9, 0.5], lit: [1.38, 1.42, 1.44], shade: [0.42, 0.46, 0.54], lift: [0.05, 0.06, 0.1], lambert: 0.32, term: 0.2, sat: 0.9, charTint: [0.97, 0.98, 1.0], charShade: 0.86, gain: 0.98, bounce: [0, 0, 0] };

// ---------- painted textures for the new sets ----------
const logoBox = () => ctex("logoBox", 512, 512, (g) => {
  g.fillStyle = "#fbf7f0"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#d9a12e"; g.fillRect(0, 190, 512, 132);
  g.fillStyle = "#ffffff"; g.font = "900 78px Montserrat, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("NORA'S", 256, 258);
  g.fillStyle = "#8a5a2a"; g.font = "800 40px Montserrat, Arial, sans-serif"; g.fillText("BAKERY", 256, 380);
});
const signTex = (t: string) => ctex("sign_" + t, 512, 256, (g) => {
  g.fillStyle = t === "OPEN" ? "#3f8f5a" : "#c0353a"; g.fillRect(0, 0, 512, 256); g.strokeStyle = "#fff4d6"; g.lineWidth = 12; g.strokeRect(14, 14, 484, 228);
  g.fillStyle = "#fff4d6"; g.font = `900 ${t.length > 6 ? 66 : 110}px Montserrat, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  const ws = t.split(" "); if (ws.length > 1) { g.fillText(ws[0], 256, 92); g.fillText(ws.slice(1).join(" "), 256, 172); } else g.fillText(t, 256, 132);
});
const cork = () => ctex("cork", 512, 512, (g, r) => { g.fillStyle = "#c89a62"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "#b5844f" : "#d8ad78"; g.fillRect(r() * 512, r() * 512, 3, 3); } });
const tilesWarm = () => ctex("tilesWarm", 1024, 1024, (g) => {
  g.fillStyle = "#f6efe3"; g.fillRect(0, 0, 1024, 1024); g.strokeStyle = "#d9cdb8"; g.lineWidth = 6;
  for (let y = 0; y <= 1024; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
  for (let y = 0; y < 1024; y += 128) for (let x = (y / 128) % 2 ? 128 : 0; x <= 1024; x += 256) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); }
});


// ---------- story 2 textures (2026-12-03) ----------
const nightSky = () => ctex("nightSky2", 2048, 1024, (g, r) => {
  const s = g.createLinearGradient(0, 0, 0, 1024); s.addColorStop(0, "#060a1e"); s.addColorStop(0.55, "#141d44"); s.addColorStop(1, "#24305e");
  g.fillStyle = s; g.fillRect(0, 0, 2048, 1024);
  g.fillStyle = "#fff6d0"; for (let i = 0; i < 260; i++) { g.globalAlpha = 0.3 + 0.7 * r(); g.beginPath(); g.arc(r() * 2048, r() * 640, 1 + 2.2 * r(), 0, 7); g.fill(); }
  g.globalAlpha = 1; g.fillStyle = "#fff3c4"; g.beginPath(); g.arc(1500, 230, 60, 0, 7); g.fill(); g.fillStyle = "#0a1028"; g.beginPath(); g.arc(1528, 212, 54, 0, 7); g.fill();
  g.fillStyle = "#0b1026"; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(i * 72, 900, 80 + 50 * r(), Math.PI, 0); g.fill(); } g.fillRect(0, 900, 2048, 124);
});
const gravel = () => ctex("gravel2", 512, 512, (g, r) => { g.fillStyle = "#5e5750"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2600; i++) { g.fillStyle = ["#4a443e", "#726a60", "#837a6e", "#3e3934"][i % 4]; g.fillRect(r() * 512, r() * 512, 3 + 3 * r(), 3 + 2 * r()); } });
const siding = () => ctex("siding2", 512, 512, (g) => { g.fillStyle = "#e9e4d8"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#c9c2b2"; for (let y = 0; y < 512; y += 32) g.fillRect(0, y, 512, 4); });
const markBox = () => ctex("markBox2", 512, 400, (g) => {
  g.fillStyle = "#c9a06a"; g.fillRect(0, 0, 512, 400); g.fillStyle = "#b08850"; g.fillRect(236, 0, 40, 400);
  g.fillStyle = "#1e1e24"; g.font = "900 120px 'Permanent Marker', Montserrat, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MARK", 256, 210);
});
let _glow: THREE.CanvasTexture | null = null;
const glowMat = (a = 0.6) => {
  if (!_glow) { const c = document.createElement("canvas"); c.width = c.height = 256; const gg = c.getContext("2d")!, gr = gg.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, "rgba(255,200,120,1)"); gr.addColorStop(1, "rgba(255,200,120,0)"); gg.fillStyle = gr; gg.fillRect(0, 0, 256, 256); _glow = new THREE.CanvasTexture(c); _glow.colorSpace = THREE.SRGBColorSpace; }
  return new THREE.MeshBasicMaterial({ map: _glow, transparent: true, opacity: a, depthWrite: false, blending: THREE.AdditiveBlending });
};

export class World2 extends World {
  cast: Record<string, Actor> = {};
  phone = new THREE.Group(); phoneCv = document.createElement("canvas"); phoneTex: THREE.CanvasTexture; phoneKey = "";
  laptop = new THREE.Group(); lapCv = document.createElement("canvas"); lapTex: THREE.CanvasTexture; lapKey = "";
  hand2!: Flat; slips!: Flat; sign!: THREE.Mesh; bow = new THREE.Group(); partyBoxes = new THREE.Group();
  curSet = 0; envMax = 1; curDress: Record<string, unknown> | null = null;
  bedH!: BedroomH; cabH!: CabinH; partyH!: PartyH; clock: THREE.Mesh | null = null; logoMeshes: THREE.Mesh[] = []; lbMat!: THREE.Material; coffeeMat!: THREE.Material;
  drvCar: THREE.Group | null = null; xmas = new THREE.Group();
  fieldH!: FieldH; coastH!: CoastH; elephs: Elephant[] = []; ww1!: WW1H; ww2!: WW2H; c6!: C6H;
  slide!: THREE.Group; slideCv = document.createElement("canvas"); slideTex!: THREE.CanvasTexture; slideN = -1;

  constructor(kit: Kit) {
    super(kit);
    for (let i = 4; i < 40; i++) { const g = new THREE.Group(); this.sets.push(g); this.root.add(g); }
    this.partyH = partyRedress(this.sets[0], kit, new Set(this.guests.flatMap((g) => [g.mesh, g.blob]))); // before the story-1 party boxes are added to set 0
    this.buildApt(this.sets[4], kit);
    this.buildBakery(this.sets[5], kit);
    this.buildDriveway(this.sets[6], kit);
    this.bedH = buildBedroom(this.sets[7], kit, SET_X[7]);
    this.cabH = buildCabin(this.sets[8], kit, SET_X[8]);
    this.fieldH = buildField(this.sets[9], kit, SET_X[9]);
    this.coastH = buildCoast(this.sets[10], kit, SET_X[10]);
    this.ww1 = buildWW1(this.sets, kit, SET_X, this.root); // WWI pack: sets 11..22 (h04_lawrence)
    this.ww2 = buildWW2(this.sets, kit, SET_X); // WWII pack: sets 23..31 (h05_pilecki)
    this.c6 = buildC6(this.sets, kit, SET_X, this.root); // h06 carrots pack: sets 32..39 (after WW2: chains the insert hook)
    for (let i = 0; i < 3; i++) this.elephs.push(new Elephant(this.root));
    this.redressHandles();
    const A = this.root;
    this.cast = { nora: this.nora, derek: this.derek, tessa: this.tessa, baby: this.baby,
      sam: new Actor(A, SAM, 7), priya: new Actor(A, PRIYA, 8), kapoor: new Actor(A, KAPOOR, 9), walter: new Actor(A, WALTER, 4), linda: new Actor(A, LINDA, 10), vanessa: new Actor(A, VANESSA, 11), pyrrhus: new Actor(A, PYRRHUS, 21) };
    for (let i = 0; i < 12; i++) this.cast["h" + i] = new Actor(A, hoplite(i), 30 + i); // history pack: Epirote hoplites h0..h11
    for (let i = 0; i < 6; i++) this.cast["r" + i] = new Actor(A, roman(i), 50 + i);   // Roman legionaries r0..r5
    // WWI pack (h04_lawrence, 2026-12-05): Dorothy in five looks, Tommies t0..t7 (+ caps tc0/tc1), medic, officer, sergeant,
    // sapper Tom Dunn, MPs mp0/mp1, gendarmes ge0/ge1, editor, generals gen0..gen5 + staff officers so0..so5, newsboys nb0/nb1, Londoners ld0..ld3
    Object.assign(this.cast, { mascot: new Actor(A, MASCOT, 71), me: new Actor(A, ME, 71), meBrown: new Actor(A, ME_BROWN, 71), dorothy: new Actor(A, DOROTHY, 61), dsol: new Actor(A, DOROTHY_SOL, 61), dkhaki: new Actor(A, DOROTHY_KHAKI, 61), dshirt: new Actor(A, DOROTHY_SHIRT, 61), dshirt2: new Actor(A, { ...DOROTHY_SHIRT, hairStyle: "short" }, 61),
      dold: new Actor(A, DOROTHY_OLD, 61), medic: new Actor(A, MEDIC, 62), officer: new Actor(A, OFFICER_WW1, 63), sergeant: new Actor(A, SERGEANT, 64), dunn: new Actor(A, DUNN, 65),
      mp0: new Actor(A, MP, 66), mp1: new Actor(A, { ...MP, moustache: undefined, skin: "#e0ac82" }, 67), ge0: new Actor(A, gendarme(0), 68), ge1: new Actor(A, gendarme(1), 69), editor: new Actor(A, EDITOR, 70) });
    for (let i = 0; i < 8; i++) this.cast["t" + i] = new Actor(A, tommy(i), 71 + i);
    for (let i = 0; i < 2; i++) this.cast["tc" + i] = new Actor(A, tommyCap(i), 71 + i);
    for (let i = 0; i < 6; i++) { this.cast["gen" + i] = new Actor(A, general(i), 80 + i); this.cast["so" + i] = new Actor(A, general(i + 3, true), 86 + i); }
    for (let i = 0; i < 2; i++) this.cast["nb" + i] = new Actor(A, newsboy(i), 92 + i);
    for (let i = 0; i < 4; i++) this.cast["ld" + i] = new Actor(A, londoner(i), 94 + i);
    // WWII pack (h05_pilecki, 2026-12-06): Pilecki x3 looks, prisoners pr0..pr13, guards gd0..gd5, camp Gestapo man, underground ug0..ug2,
    // Warsaw civilians wc0..wc3, the real Serafinski, security police sp0..sp2, judges jd0..jd2, Maria
    Object.assign(this.cast, { pciv: new Actor(A, PIL_CIV, 101), ppris: new Actor(A, PIL_PRIS, 101), psuit: new Actor(A, PIL_SUIT, 101), gestapo: new Actor(A, GESTAPO, 102), seraf: new Actor(A, SERAF, 103), maria: new Actor(A, MARIA, 104) });
    for (let i = 0; i < 14; i++) this.cast["pr" + i] = new Actor(A, prisoner(i), 110 + i);
    for (let i = 0; i < 6; i++) this.cast["gd" + i] = new Actor(A, guard(i), 130 + i);
    for (let i = 0; i < 3; i++) { this.cast["ug" + i] = new Actor(A, underground(i), 140 + i); this.cast["sp" + i] = new Actor(A, secpol(i), 145 + i); this.cast["jd" + i] = new Actor(A, judge(i), 150 + i); }
    for (let i = 0; i < 4; i++) this.cast["wc" + i] = new Actor(A, warsawer(i), 155 + i);
    addC6Cast(this.cast, A); // h06 carrots cast (cun, rop, mum40, dad40, boy40, girl40, spy0/1, warden, farmer, kidc, parent, kidnow, official)
    this.guests.forEach((g, i) => (this.cast["g" + i] = g));
    // phone + laptop with live screens
    this.phoneCv.width = 540; this.phoneCv.height = 1080; this.phoneTex = new THREE.CanvasTexture(this.phoneCv); this.phoneTex.colorSpace = THREE.SRGBColorSpace; this.phoneTex.anisotropy = 8;
    put(this.phone, new THREE.BoxGeometry(0.078, 0.158, 0.009), phong("#2b2d38", 60), 0, 0, 0);
    put(this.phone, new THREE.PlaneGeometry(0.07, 0.146), new THREE.MeshBasicMaterial({ map: this.phoneTex, color: new THREE.Color(1.05, 1.05, 1.05) }), 0, 0, 0.0047, { cast: false });
    this.lapCv.width = 1280; this.lapCv.height = 800; this.lapTex = new THREE.CanvasTexture(this.lapCv); this.lapTex.colorSpace = THREE.SRGBColorSpace; this.lapTex.anisotropy = 8;
    put(this.laptop, new THREE.BoxGeometry(0.34, 0.014, 0.23), phong("#b9c0c8", 50), 0, 0.007, 0);
    const lid = new THREE.Group(); lid.position.set(0, 0.014, -0.115); lid.rotation.x = -0.28; this.laptop.add(lid);
    put(lid, new THREE.BoxGeometry(0.34, 0.22, 0.01), phong("#b9c0c8", 50), 0, 0.11, -0.005);
    put(lid, new THREE.PlaneGeometry(0.31, 0.194), new THREE.MeshBasicMaterial({ map: this.lapTex, color: new THREE.Color(1.08, 1.08, 1.08) }), 0, 0.112, 0.0006, { cast: false });
    this.phone.visible = this.laptop.visible = false;
    this.hand2 = new Flat(A, 500, 900, 0.24, 0.432, true);
    A.add(this.phone, this.laptop);
    // party dressing for the second party (stacked bakery boxes + macaron tray on the dessert table)
    const lb = lam({ map: logoBox() });
    [[0.35, 0.0], [0.62, 0.08], [0.48, 0.06]].forEach(([dx, dz], i) => box(this.partyBoxes, 0.26, 0.12, 0.26, [col("#fbf7f0"), col("#fbf7f0"), col("#fbf7f0"), col("#fbf7f0"), lb, col("#fbf7f0")], 1.0 + dx + 0.9, 0.91 + (i === 2 ? 0.12 : 0), -1.9 + dz));
    box(this.partyBoxes, 0.5, 0.02, 0.3, "#f7f1e8", 0.25, 0.86, -1.72);
    const mc = ["#ff8fb1", "#8fd3ff", "#b9f0a0", "#ffe08a", "#d9b3ff"];
    for (let i = 0; i < 10; i++) { const m = cyl(this.partyBoxes, 0.032, 0.032, 0.03, mc[i % 5], 0.06 + (i % 5) * 0.09, 0.885, -1.78 + Math.floor(i / 5) * 0.11); m.castShadow = false; }
    this.sets[0].add(this.partyBoxes); this.partyBoxes.visible = false;
    // ep02 (2026-12-04) party re-dress `xmas: true`: a decorated tree with lights in the left corner + a garland (plain living room at Christmas)
    { const t = this.xmas, tx = -2.7, tz = -2.45;
      cyl(t, 0.07, 0.09, 0.3, "#5a3a24", tx, 0.15, tz); cyl(t, 0.32, 0.26, 0.16, "#b8342c", tx, 0.08, tz);
      [[0.95, 0.9, 0.75], [0.75, 0.8, 1.3], [0.52, 0.7, 1.8], [0.3, 0.55, 2.22]].forEach(([r, h, y]) => put(t, new THREE.ConeGeometry(r, h, 10), col("#2f6b3a"), tx, y, tz));
      put(t, new THREE.OctahedronGeometry(0.11), basic({ color: new THREE.Color(3.0, 2.5, 1.0) }), tx, 2.55, tz, { cast: false });
      const bc = ["#e2453c", "#f6b93b", "#4fb3d9", "#f4f1ea"];
      for (let i = 0; i < 26; i++) { const y = 0.55 + (i / 26) * 1.75, r = 0.92 - (y - 0.4) * 0.42, a = i * 2.4;
        ball(t, 0.045, col(bc[i % 4]), tx + Math.cos(a) * r * 0.9, y, tz + Math.sin(a) * r * 0.9 + 0.05, { cast: false }); }
      for (let i = 0; i < 40; i++) { const y = 0.5 + (i / 40) * 1.85, r = 0.95 - (y - 0.4) * 0.43, a = i * 1.1 + 0.6;
        ball(t, 0.022, basic({ color: new THREE.Color(3.2, 2.6, 1.3) }), tx + Math.cos(a) * r * 0.95, y, tz + Math.sin(a) * r * 0.95 + 0.06, { cast: false }); }
      put(t, new THREE.PlaneGeometry(2.6, 2.6), glowMat(0.3), tx, 1.3, tz + 0.7, { cast: false });
      for (const [gx, gz, gc] of [[-2.25, -1.85, "#e2453c"], [-3.0, -1.8, "#4fb3d9"], [-2.6, -1.65, "#f6b93b"]] as const) {
        box(t, 0.3, 0.22, 0.3, gc, gx, 0.11, gz, { ry: 0.3 }); box(t, 0.32, 0.04, 0.06, "#f4f1ea", gx, 0.23, gz, { ry: 0.3, cast: false }); }
      for (let i = 0; i <= 18; i++) { const u = i / 18; ball(t, 0.03, basic({ color: new THREE.Color(...(i % 3 === 0 ? [3, 0.6, 0.5] : i % 3 === 1 ? [3, 2.5, 1.2] : [0.8, 2.2, 3])) }), -1.6 + u * 3.6, 2.8 - 0.22 * Math.sin(Math.PI * u), -3.1, { cast: false }); }
      this.sets[0].add(t); t.visible = false; }
  }

  // ======================= new sets =======================
  buildApt(p: THREE.Group, kit: Kit) {
    const X = SET_X[4];
    shell(p, X, 8, -2.8, 3.5, 3.0, texLam(D.wallParty(), 8, 3, "#ffd2bd"), texLam(planksHD(), 3.5, 3.5, "#c99a74"));
    put(p, new THREE.CircleGeometry(1.5, 48), lam({ map: D.rug() }), X, 0.006, -1.4, { rx: -Math.PI / 2, cast: false });
    windowOn(p, X - 2.2, 1.65, -2.8, 1.2, 1.3, D.windowView("street"));
    for (const s of [-1, 1]) box(p, 0.3, 2.0, 0.06, texLam(D.curtain("#7bc96f"), 1, 1), X - 2.2 + s * 0.82, 1.75, -2.7, { cast: false });
    const sofa = lam({ map: rep(D.fabric("#c9614a"), 2, 1) }), cush = lam({ map: rep(D.fabric("#f2c46b"), 1, 1) });
    box(p, 2.2, 0.42, 0.9, sofa, X, 0.25, -2.2); box(p, 2.2, 0.62, 0.22, sofa, X, 0.72, -2.6);
    for (const s of [-1, 1]) box(p, 0.22, 0.6, 0.9, sofa, X + s * 1.12, 0.34, -2.2);
    box(p, 0.9, 0.12, 0.62, cush, X - 0.47, 0.52, -2.15); box(p, 0.9, 0.12, 0.62, cush, X + 0.47, 0.52, -2.15);
    box(p, 0.5, 0.36, 0.12, lam({ map: rep(D.fabric("#4fb3d9"), 1, 1) }), X - 0.85, 0.75, -2.42, { rz: 0.2 }); // throw pillow
    // folded blanket (she sleeps here)
    box(p, 0.6, 0.08, 0.45, "#e9e2f5", X + 0.78, 0.62, -2.1, { ry: 0.15 });
    // coffee table + tea + tissues
    box(p, 1.1, 0.05, 0.6, "#a8743f", X, 0.42, -1.15); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(p, 0.05, 0.4, 0.05, "#7a4b2a", X + sx * 0.48, 0.2, -1.15 + sz * 0.24);
    cyl(p, 0.045, 0.04, 0.09, "#e8604c", X + 0.25, 0.49, -1.1); box(p, 0.2, 0.09, 0.12, "#8fd3ff", X - 0.3, 0.49, -1.2);
    // the suitcase she arrived with
    box(p, 0.46, 0.66, 0.22, "#8a5a3a", X + 1.55, 0.35, -1.95, { ry: -0.3 }); box(p, 0.16, 0.05, 0.05, "#3a2a24", X + 1.55, 0.71, -1.95, { ry: -0.3 });
    // floor lamp, bookshelf, frames, plant
    cyl(p, 0.02, 0.02, 1.5, "#3a2c28", X + 2.4, 0.75, -2.4); cyl(p, 0.18, 0.28, 0.32, "#fbe6b5", X + 2.4, 1.58, -2.4); cyl(p, 0.2, 0.2, 0.03, "#3a2c28", X + 2.4, 0.015, -2.4);
    box(p, 1.0, 1.9, 0.32, "#d8c3a0", X + 3.3, 0.95, -2.6);
    const bc = ["#ef5a5a", "#4fb3d9", "#f6b93b", "#7bc96f", "#b37fe0", "#3f5a8c"];
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) box(p, 0.1, 0.28 - (i % 3) * 0.03, 0.22, bc[(i + r) % 6], X + 2.92 + i * 0.13, 0.32 + r * 0.45, -2.55, { cast: false });
    for (const [x, y, c] of [[X - 0.6, 1.75, "#7bc96f"], [X + 0.5, 1.8, "#f6b93b"]] as const) { box(p, 0.5, 0.4, 0.04, "#6b4a3a", x, y, -2.77, { cast: false }); box(p, 0.4, 0.3, 0.02, c, x, y, -2.75, { cast: false }); }
    plantOn(p, kit, X - 3.3, -2.3, 1); plantOn(p, kit, X - 1.4, -2.45, 0.7);
  }

  buildBakery(p: THREE.Group, kit: Kit) {
    const X = SET_X[5];
    shell(p, X, 9, -3.0, 3.5, 3.2, texLam(tilesWarm(), 9, 3.2), texLam(D.checker(), 7, 5, "#ffd8cf"));
    // back counter with cabinets, worktop, mixer, jars
    const cab = lam({ map: D.cabinets("#e8c9a0") });
    box(p, 5.2, 0.86, 0.62, cab, X - 0.6, 0.43, -2.68); box(p, 5.3, 0.06, 0.68, "#fbf7f0", X - 0.6, 0.89, -2.66);
    box(p, 0.3, 0.4, 0.3, "#ef8fa8", X - 1.0, 1.12, -2.7); cyl(p, 0.12, 0.09, 0.16, "#dfe4ea", X - 1.0, 1.0, -2.6);
    [-2.2, -2.0, -1.8].forEach((x, i) => { cyl(p, 0.07, 0.07, 0.2, phong("#e9f6fa", 80), X + x, 1.02, -2.72); cyl(p, 0.072, 0.072, 0.03, ["#d9a12e", "#ef5a5a", "#7bc96f"][i], X + x, 1.14, -2.72); });
    // shelves with stacked logo boxes + cake domes
    const lb = lam({ map: logoBox() }), wb = col("#fbf7f0");
    for (const y of [1.7, 2.25]) box(p, 2.6, 0.04, 0.32, "#c08a5a", X - 0.6, y, -2.84, { cast: false });
    for (let i = 0; i < 5; i++) box(p, 0.3, 0.16, 0.26, [wb, wb, wb, wb, lb, wb], X - 1.7 + i * 0.34, 1.8, -2.82);
    for (let i = 0; i < 3; i++) { cyl(p, 0.13, 0.13, 0.03, "#f6efe0", X - 1.2 + i * 0.6, 2.28, -2.82); ball(p, 0.11, ["#ff8fb1", "#f2c46b", "#b37fe0"][i], X - 1.2 + i * 0.6, 2.33, -2.82); }
    // ovens (old) + the brand-new oven (shiny, bow on dress)
    box(p, 0.8, 1.7, 0.66, [col("#b9c0c8"), col("#b9c0c8"), col("#d0d5db"), col("#b9c0c8"), lam({ map: D.stoveFront() }), col("#b9c0c8")], X + 2.3, 0.85, -2.62);
    const ov = new THREE.Group(); p.add(ov);
    box(ov, 0.86, 1.8, 0.7, [phong("#e9eef3", 90), phong("#e9eef3", 90), phong("#f6f9fb", 90), phong("#e9eef3", 90), lam({ map: D.stoveFront(), color: "#f4f7fa" }), phong("#e9eef3", 90)], X + 3.3, 0.9, -2.6);
    this.bow.position.set(X + 3.3, 1.2, -2.24); p.add(this.bow);
    box(this.bow, 0.9, 0.08, 0.02, "#e2453c", 0, 0, 0, { cast: false }); box(this.bow, 0.08, 1.8, 0.02, "#e2453c", 0, -0.3, 0, { cast: false });
    for (const s of [-1, 1]) { const l = ball(this.bow, 0.11, "#e2453c", s * 0.12, 0.05, 0.03); l.scale.set(1.3, 0.8, 0.5); }
    ball(this.bow, 0.05, "#c0353a", 0, 0.05, 0.05);
    // order-slip corkboard (slips painted per frame from the dress data)
    box(p, 1.3, 0.85, 0.03, lam({ map: cork() }), X - 1.9, 1.62 + 0.4, -2.98, { cast: false });
    this.slips = new Flat(p, 512, 340, 1.22, 0.8, true);
    this.slips.mesh.position.set(X - 1.9, 2.02, -2.955);
    // door with window + hanging sign on the left of the back wall
    box(p, 1.0, 2.15, 0.06, "#5f8f7a", X - 3.6, 1.075, -2.97, { cast: false });
    put(p, new THREE.PlaneGeometry(0.7, 0.8), basic({ map: D.windowView("street"), color: new THREE.Color(1.15, 1.15, 1.15) }), X - 3.6, 1.45, -2.935, { cast: false });
    this.sign = put(p, new THREE.PlaneGeometry(0.5, 0.25), basic({ map: signTex("OPEN") }), X - 3.6, 1.45, -2.9, { cast: false });
    windowOn(p, X - 2.4, 2.3, -3.0, 0.7, 0.5, D.windowView("street"));
    // the island (front counter) with cake stand, cupcake tray
    box(p, 2.8, 0.88, 0.8, lam({ map: rep(D.cabinets("#7fb3a8"), 2, 1) }), X, 0.44, -1.0); box(p, 2.9, 0.06, 0.86, "#fbf7f0", X, 0.91, -1.0);
    cyl(p, 0.05, 0.08, 0.12, "#fbf7f0", X - 0.95, 1.0, -1.05); cyl(p, 0.22, 0.22, 0.02, "#fbf7f0", X - 0.95, 1.07, -1.05);
    cyl(p, 0.17, 0.17, 0.16, lam({ map: rep(D.frosting("#f6b7c8"), 2, 1) }), X - 0.95, 1.16, -1.05); cyl(p, 0.12, 0.12, 0.1, "#fbf7f0", X - 0.95, 1.29, -1.05);
    const cup = ["#ff8fb1", "#8fd3ff", "#ffe08a", "#b9f0a0", "#d9b3ff"];
    for (let i = 0; i < 8; i++) { const x = X - 0.25 + (i % 4) * 0.1, z = -0.92 - Math.floor(i / 4) * 0.1; cyl(p, 0.04, 0.03, 0.045, "#4fb3d9", x, 0.965, z); ball(p, 0.042, cup[i % 5], x, 1.0, z); }
    // pendant lamps
    for (const x of [-0.9, 0.9]) { cyl(p, 0.008, 0.008, 0.6, "#3a2c28", X + x, 2.9, -1.0); cyl(p, 0.06, 0.22, 0.2, phong("#d9a12e", 50), X + x, 2.5, -1.0); ball(p, 0.06, basic({ color: new THREE.Color(2.2, 1.9, 1.3) }), X + x, 2.4, -1.0, { cast: false }); }
    plantOn(p, kit, X + 4.0, -2.3, 0.9);
  }

  /** handles for the re-dressable bits of library sets (story 3, 2026-12-04); all default to the original look */
  redressHandles() {
    const cf = D.clockFace(11, 20);
    this.sets[2].traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && (m.material as THREE.MeshBasicMaterial).map === cf) this.clock = m; });
    const lbT = logoBox();
    this.sets[5].traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && Array.isArray(m.material) && (m.material[4] as THREE.MeshLambertMaterial)?.map === lbT) { this.logoMeshes.push(m); this.lbMat = m.material[4]; } });
    this.coffeeMat = lam({ map: coffeeBox() });
    // projector screen on the night dining-room wall (between the window curtains and the moon print), in front of the curtain plane
    const X = SET_X[2]; this.slide = new THREE.Group(); this.sets[2].add(this.slide);
    this.slideCv.width = 1024; this.slideCv.height = 640; this.slideTex = new THREE.CanvasTexture(this.slideCv); this.slideTex.colorSpace = THREE.SRGBColorSpace; this.slideTex.anisotropy = 8;
    box(this.slide, 1.58, 0.06, 0.08, "#2b2d38", X + 0.3, 2.3, -2.86, { cast: false });
    put(this.slide, new THREE.PlaneGeometry(1.5, 0.94), basic({ map: this.slideTex, color: new THREE.Color(1.15, 1.15, 1.15) }), X + 0.3, 1.78, -2.87, { cast: false });
    put(this.slide, new THREE.PlaneGeometry(2.3, 1.7), glowCard(0.22, "190,210,255"), X + 0.3, 1.78, -2.85, { cast: false });
    this.slide.visible = false;
  }

  // ======================= story 2 sets (2026-12-03) =======================
  /** farmhouse driveway at night: lit house on the left, gravel drive along x, a car parked at the far end under a yard
   *  light with two silhouettes inside; a separate dim garage interior (boxes labelled MARK) at X + 24 in the same set */
  buildDriveway(p: THREE.Group, kit: Kit) {
    const X = SET_X[6];
    put(p, new THREE.PlaneGeometry(96, 40), basic({ map: nightSky() }), X, 9, -30, { cast: false });
    box(p, 36, 0.1, 30, "#1f2e22", X, -0.05, -6, { cast: false }); // lawn
    box(p, 26, 0.012, 2.6, texLam(gravel(), 10, 1), X - 1, 0.006, -1.8, { cast: false }); // the long gravel drive
    // farmhouse (left)
    const hx = X - 8.6;
    box(p, 5, 3.2, 5, lam({ map: rep(siding(), 3, 2), color: "#cfc8b8" }), hx, 1.6, -4.0);
    put(p, new THREE.ConeGeometry(3.75, 1.6, 4), col("#3a3442"), hx, 4.0, -4.0, { ry: Math.PI / 4 });
    for (const wx of [-1.4, 1.3]) {
      put(p, new THREE.PlaneGeometry(0.9, 1.0), basic({ color: new THREE.Color(2.1, 1.55, 0.8) }), hx + wx, 1.75, -1.485, { cast: false });
      box(p, 1.05, 0.08, 0.08, "#f2ece0", hx + wx, 2.29, -1.46, { cast: false }); box(p, 1.05, 0.08, 0.08, "#f2ece0", hx + wx, 1.21, -1.46, { cast: false });
      box(p, 0.05, 1.0, 0.05, "#f2ece0", hx + wx, 1.75, -1.47, { cast: false });
    }
    box(p, 0.9, 2.0, 0.06, "#5a3a3a", hx + 0.0, 1.0, -1.47, { cast: false });
    box(p, 2.4, 0.12, 1.2, "#6b6258", hx, 0.06, -0.9, { cast: false }); // porch step
    ball(p, 0.07, basic({ color: new THREE.Color(4, 3, 1.5) }), hx + 0.65, 2.25, -1.42, { cast: false });
    put(p, new THREE.PlaneGeometry(1.4, 1.4), glowMat(), hx + 0.65, 2.25, -1.38, { cast: false });
    // hedges + trees + fence along the back of the lawn
    for (let i = 0; i < 16; i++) { const b = ball(p, 0.7 + 0.25 * Math.sin(i * 2.3), "#1d3320", X - 14 + i * 1.9, 0.45, -7.5 - 0.6 * Math.sin(i)); b.scale.set(1.2, 0.85, 1); }
    for (let i = 0; i < 7; i++) { put(p, new THREE.ConeGeometry(1.1, 3.6, 7), col("#16281a"), X - 12 + i * 4.3, 2.0, -11 - (i % 2) * 2); cyl(p, 0.12, 0.14, 0.6, "#2a201a", X - 12 + i * 4.3, 0.3, -11 - (i % 2) * 2); }
    for (let i = 0; i < 22; i++) box(p, 0.08, 0.9, 0.08, "#4a4038", X - 10 + i * 1.0, 0.45, -0.1, { cast: false });
    box(p, 22, 0.06, 0.05, "#4a4038", X + 0.5, 0.8, -0.1, { cast: false }); box(p, 22, 0.06, 0.05, "#4a4038", X + 0.5, 0.45, -0.1, { cast: false });
    // yard light behind the car + its pool on the gravel
    const lx = X + 6.6, lz = -4.4;
    cyl(p, 0.06, 0.08, 4.2, "#2e2c33", lx, 2.1, lz); box(p, 0.9, 0.06, 0.06, "#2e2c33", lx - 0.4, 4.15, lz);
    cyl(p, 0.08, 0.28, 0.2, "#2e2c33", lx - 0.8, 4.05, lz); ball(p, 0.12, basic({ color: new THREE.Color(4.5, 3.6, 1.8) }), lx - 0.8, 3.95, lz, { cast: false });
    put(p, new THREE.PlaneGeometry(4.2, 4.2), glowMat(), lx - 0.8, 3.9, lz + 0.1, { cast: false });
    put(p, new THREE.CircleGeometry(3.2, 40), glowMat(0.35), lx - 1.4, 0.015, -2.6, { rx: -Math.PI / 2, cast: false });
    // ep02 (2026-12-04): the parked car + its two silhouettes live in one group so a story can hide them (dress `car: false`)
    const cg = new THREE.Group(); p.add(cg); this.drvCar = cg;
    // the car (long axis along x), near-side windows translucent so the two silhouettes read against the glow
    const cx = X + 5.0, cz = -2.6, paint = phong("#6e2a36", 70);
    put(cg, new RoundedBoxGeometry(4.2, 0.62, 1.75, 3, 0.12), paint, cx, 0.58, cz);
    box(cg, 2.1, 0.08, 1.55, paint, cx - 0.15, 1.5, cz);
    for (const px of [-1.15, -0.15, 0.85]) for (const s of [-1, 1]) box(cg, 0.08, 0.6, 0.08, paint, cx + px, 1.18, cz + s * 0.74);
    for (const wx of [-1.4, 1.4]) for (const s of [-1, 1]) cyl(cg, 0.34, 0.34, 0.24, "#141418", cx + wx, 0.34, cz + s * 0.82, { rx: Math.PI / 2 });
    put(cg, new THREE.PlaneGeometry(2.0, 0.56), new THREE.MeshBasicMaterial({ color: "#2a3552", transparent: true, opacity: 0.2, depthWrite: false }), cx - 0.15, 1.18, cz + 0.79, { cast: false });
    for (const s of [-1, 1]) box(cg, 0.04, 0.1, 0.3, basic({ color: new THREE.Color(s < 0 ? 2.2 : 1.6, s < 0 ? 0.25 : 1.5, s < 0 ? 0.2 : 1.2) }), cx + s * 2.11, 0.7, cz + 0.55, { cast: false });
    put(cg, new THREE.PlaneGeometry(2.0, 0.56), basic({ color: new THREE.Color(1.75, 1.2, 0.66) }), cx - 0.15, 1.18, cz - 0.72, { cast: false }); // warm far-side window (yard light) behind them
    put(cg, new THREE.PlaneGeometry(2.6, 1.2), glowMat(0.45), cx - 0.15, 1.2, cz - 0.6, { cast: false });
    // two silhouettes leaning into each other (the kiss), seen through the side window
    const sil = col("#0b0b12");
    // 2026-12-04 fix: heads touching (the kiss reads), necks, her bob vs his short crop, shoulders against a brighter window
    for (const [sx, lean, her] of [[-0.25, 0.35, false], [0.22, -0.35, true]] as const) {
      const hx = cx - 0.15 + sx + lean * 0.3;
      const hd = ball(cg, 0.145, sil, hx, 1.27, cz - 0.05, { cast: false }); hd.scale.set(0.92, 1.08, 1); hd.rotation.z = lean * 0.5;
      if (her) { const bob = ball(cg, 0.16, sil, hx + 0.03, 1.22, cz - 0.05, { cast: false }); bob.scale.set(1.0, 0.75, 0.9); }
      else { ball(cg, 0.05, sil, hx - 0.13, 1.22, cz - 0.05, { cast: false }).scale.set(0.6, 1, 1); } // ear
      cyl(cg, 0.055, 0.06, 0.16, sil, hx - lean * 0.08, 1.11, cz - 0.05, { rz: lean * 0.5, cast: false });
      const sh = put(cg, new THREE.CapsuleGeometry(0.17, 0.26, 6, 12), sil, cx - 0.15 + sx + lean * 0.08, 0.98, cz - 0.05, { rz: Math.PI / 2 + lean * 0.5, cast: false }); sh.scale.set(1, 1, 0.8);
    }
    // ---- garage interior (separate pocket at X + 24): dim tube light, MARK boxes
    const gx = X + 24;
    shell(p, gx, 7, -3.0, 3.5, 3.0, texLam(D.wallKitchen(), 7, 3, "#a8a59c"), col("#7d7a74"), "#8a877f");
    box(p, 1.2, 0.04, 0.08, basic({ color: new THREE.Color(2.4, 2.4, 2.1) }), gx, 2.9, -1.0, { cast: false });
    box(p, 2.4, 0.04, 0.5, "#6b5a46", gx + 2.2, 1.6, -2.7, { cast: false }); box(p, 2.4, 0.04, 0.5, "#6b5a46", gx + 2.2, 0.9, -2.7, { cast: false });
    cyl(p, 0.2, 0.2, 0.5, "#3f6a8c", gx + 1.6, 1.87, -2.7); box(p, 0.5, 0.3, 0.35, "#b9442c", gx + 2.6, 1.77, -2.7);
    const mb = lam({ map: markBox() }), cb = col("#c9a06a");
    let n = 0;
    for (const [bx, bz, rows] of [[-2.6, -2.5, 3], [-2.0, -2.5, 3], [-1.4, -2.5, 2], [-0.8, -2.55, 3], [-2.6, -1.9, 2], [-2.0, -1.9, 1], [0.4, -2.55, 2]] as const)
      for (let r = 0; r < rows; r++) box(p, 0.56, 0.42, 0.5, [cb, cb, cb, cb, mb, cb], gx + bx + 0.03 * Math.sin(n), 0.21 + r * 0.43, bz, { ry: 0.04 * Math.sin(n++ * 1.7) });
    box(p, 0.5, 0.36, 0.42, [cb, cb, cb, cb, mb, cb], gx + 1.4, 0.18, -1.2, { ry: 0.3 }); // open box with documents
    box(p, 0.4, 0.02, 0.3, "#f4f1e8", gx + 1.4, 0.37, -1.2, { ry: 0.3, cast: false });
    plantOn(p, kit, gx + 3.1, -1.0, 0.6);
  }

  // ======================= per frame =======================
  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const S = shotOf(f);
    this.phone.visible = this.laptop.visible = false; this.hand2.mesh.visible = false; this.partyBoxes.visible = false;
    for (const k of ["sam", "priya", "kapoor", "walter"]) this.cast[k].hide();
    if (!S) return super.update(f, cam, scene);
    const si = SET_INDEX[S.set]; this.curSet = si;
    this.sets.forEach((g, i) => (g.visible = i === si));
    const c = camFrom(S.cams, f, STORY.kicks);
    cam.position.set(...c.p); cam.fov = c.fov; cam.up.set(0, 1, 0);
    const tgt = new THREE.Vector3(...c.l); cam.lookAt(tgt); cam.rotateZ((c.roll * Math.PI) / 180);
    const big = si >= 23; // WWII pack: aerial cameras over 90 m sets
    cam.near = big ? 0.05 : 0.025; cam.far = big ? 220 : 80; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    CARD_TIP.on = !!(STORY as unknown as { tipCards?: boolean }).tipCards; CARD_TIP.max = (S as unknown as { tipMax?: number }).tipMax ?? 1.25;
    const L = LP[S.light] ?? LP.party, cx = SET_X[si];
    const dir = new THREE.Vector3(...L.dir).normalize();
    this.sun.target.position.set(cx, 0.8, 0); this.sun.position.copy(this.sun.target.position).addScaledVector(dir, 20);
    const sc = this.sun.shadow.camera, ext = big && [23, 25, 28, 29].includes(si) ? 34 : 7; sc.left = sc.bottom = -ext; sc.right = sc.top = ext; sc.near = 1; sc.far = big ? 120 : 45; sc.updateProjectionMatrix();
    if (big) { this.sun.target.position.set(cx + (c.l[0] - cx) * 0.8, 0.8, c.l[2] * 0.8); this.sun.position.copy(this.sun.target.position).addScaledVector(dir, 50); }
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.02;
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = 0.86; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...L.bounce); TONE.uSat.value = L.sat;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = 0.07; CHAR.uBodyGrad.value = 0.2; CHAR.uSideTint.value.set(0.9, 0.88, 0.98);
    CARD_K.uGain.value = L.gain;
    scene.fog = null; scene.background = null;
    this.flames.forEach((m, i) => { const k = 1 + 0.12 * Math.sin(f * 0.9 + i * 2.1) + 0.06 * Math.sin(f * 2.3 + i); m.scale.set(k, 1.7 * k, k); });
    for (const a of Object.values(this.cast)) a.hide();
    this.steam.mesh.visible = false; this.hand.mesh.visible = false; this.sparks.mesh.visible = false;
    const used = new Set(S.actors.map((a) => a.who));
    this.curDress = S.dress ?? null;
    if (S.crowd) this.crowd(f, cam, used);
    for (const a of S.actors) this.act(a, f, cam, cx);
    for (const pr of S.props ?? []) this.prop(pr, f, cam, cx);
    this.dress(S.dress ?? {}, f);
    const dd = (S.dress ?? {}) as Record<string, unknown>;
    if (si === 9) fieldUpdate(this.fieldH, f, cam, dd.smoke !== false, (dd.ranks as number) ?? 0);
    if (si === 10) coastUpdate(this.coastH, f);
    elephUpdate(this.elephs, dd.eleph as ElephSpec[] | undefined, f, cam, cx);
    if (si >= 23) updateWW2(this.ww2, si, f, cam, dd, cx);
    updateC6(this.c6, si, f, cam, dd, cx, this.sun); // h06 pack (returns at once outside SET 32..39)
    updateWW1(this.ww1, si, f, cam, dd, cx); // WWI pack set animation + generic dress props (bike, insert card, hair, bundle)
    if ((S.dress as Record<string, unknown> | undefined)?.bare) { // branding cut-outs: characters only on flat green
      const keep = new Set<THREE.Object3D>(); for (const a of Object.values(this.cast)) { keep.add((a as any).mesh); }
      for (const st of this.sets) for (const c of st.children) if (!keep.has(c) && !(c as THREE.Light).isLight) c.visible = false;
      // brand pack (2026-12-24): bareBg = solid brand colour instead of the key magenta; a hex string, or [r, g, b] LINEAR values
      // pre-compensated for the NEUTRAL tone map + grade (tools/pfp.py solves them) so the final pixel lands on the exact brand hex
      const bb = (S.dress as Record<string, unknown>).bareBg;
      scene.background = Array.isArray(bb) ? new THREE.Color().setRGB(bb[0], bb[1], bb[2], THREE.LinearSRGBColorSpace) : new THREE.Color(typeof bb === "string" ? bb : "#ff00ff");
    }
    return tgt;
  }

  /** background guests + birthday boy at the party, idling with their own phases */
  crowd(f: number, cam: THREE.PerspectiveCamera, used: Set<string>) {
    const S = this.sun;
    if (!used.has("baby") && !this.curDress?.party) this.baby.pose(cam, S, { x: 2.0, y: 0.5, z: -1.16, scale: 0.72, blob: false }, { mode: "sit", expr: f % 90 < 50 ? "smile_closed" : "laugh", facing: -1, blink: lidAt(f, 6),
      armL: { e: [0.3, 0.2], h: [0.35, -0.1 + 0.08 * Math.sin(f / 5)] }, armR: { e: [0.3, 0.2], h: [0.35, -0.12 + 0.08 * Math.cos(f / 5)] } });
    const gp = ((this.curDress?.crowdAt as [number, number, -1 | 1][]) ?? [[-2.4, -1.3, 1], [-3.1, -0.85, 1], [-1.15, -2.5, 1], [-1.85, -2.45, 1]]);
    this.guests.forEach((g, i) => {
      if (used.has("g" + i)) return;
      const [x, z, fc] = gp[i], chat = Math.sin(f / 9 + i * 1.7) > 0.2;
      g.pose(cam, S, { x, z, sy: 1 + 0.006 * Math.sin(f / 21 + i * 2.3) }, { mode: "stand", expr: chat ? "grin" : "smile", facing: fc, look: fc * 0.5, blink: lidAt(f, 10 + i), headTilt: 2 * Math.sin(f / 17 + i),
        armR: i === 0 ? { e: [0.3, 0.42], h: [0.2, 0.3], front: true, hold: "glass" } : undefined, talk: chat ? 0.25 + 0.25 * Math.abs(Math.sin(f * 0.7 + i)) : 0 });
    });
  }

  /** one actor from its pose keys */
  act(spec: ActorSpec, f: number, cam: THREE.PerspectiveCamera, cx: number) {
    const A = this.cast[spec.who]; if (!A) return;
    if (A.mesh.parent !== this.root && this.curSet !== 0) { this.root.add(A.mesh); this.root.add(A.blob); } // a party guest cast outside the party set (story 3)
    const ks = spec.keys; if (!ks.length) return;
    // cumulative state at every key
    const st: ActorKey[] = []; let acc: ActorKey = { f: ks[0].f };
    for (const k of ks) { acc = { ...acc, ...k }; st.push(acc); }
    let i = 0; for (let j = 0; j < ks.length; j++) if (f >= ks[j].f) i = j;
    const cur = st[i];
    if (cur.hide) return;
    const seed = A.seed;
    // ---- position: glide/walk between consecutive position keys
    let x = cur.x ?? 0, z = cur.z ?? 0, walking = false, phase = 0, dirX = 0;
    const nxt = ks[i + 1];
    if (nxt && nxt.walk && (nxt.x !== undefined || nxt.z !== undefined) && f >= ks[i].f) {
      const a = st[i], b = st[i + 1], t = clamp01((f - a.f) / Math.max(1, b.f - a.f)), e = ss(t);
      const ax = a.x ?? 0, az = a.z ?? 0, bx = b.x ?? ax, bz = b.z ?? az;
      x = lerp(ax, bx, e); z = lerp(az, bz, e);
      const dist = Math.hypot(bx - ax, bz - az) * e;
      walking = t > 0 && t < 1 && !b.ride; phase = dist / 1.3;
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
      dirX = (bx - ax) * right.x + (bz - az) * right.z;
    }
    // ---- expression changes -> blink + take (squash then overshoot)
    let sy = 1 + 0.007 * Math.sin(f / 23 + seed * 1.7);
    const swaps: number[] = [];
    for (let j = 1; j < st.length; j++) if (st[j].expr !== st[j - 1].expr) {
      swaps.push(st[j].f);
      const d = f - st[j].f, k = ks[j].take ?? (st[j].expr === "shock" || st[j].expr === "panic" ? 1.4 : 0.7);
      if (d >= -3 && d <= 0) sy -= 0.03 * k * (d + 3) / 3;
      else if (d > 0 && d <= 10) sy += -0.03 * k * Math.max(0, 1 - d / 3) + 0.02 * k * Math.sin((Math.PI * d) / 10);
    }
    // ---- eyes lead: look switches 3 f before its key
    let look = cur.look ?? 0;
    if (nxt && nxt.look !== undefined && f >= nxt.f - 3) look = nxt.look;
    // ---- arms: pose-to-pose with a backOut settle over 7 f
    const arm = (side: "armL" | "armR", hk: "holdL" | "holdR"): ArmSpec | undefined => {
      let j = i; while (j > 0 && ks[j][side] === undefined && ks[j][hk] === undefined) j--;
      const target = armOf(st[j][side]); if (!target) return undefined;
      const hold = st[j][hk] !== undefined ? (st[j][hk] ?? undefined) : target.hold;
      const prev = j > 0 ? armOf(st[j - 1][side]) : undefined;
      const t = (f - st[j].f) / 7;
      const idle: [number, number] = [0.008 * Math.sin(f / 19 + seed + (side === "armL" ? 1 : 0)), 0.01 * Math.sin(f / 27 + seed * 2.1 + (side === "armL" ? 2 : 0))];
      let e = target.e, h = target.h;
      if (prev && t < 1) { const b = backOut(t); e = L2(prev.e, target.e, b); h = L2(prev.h, target.h, b); }
      const hp = prev && t < 0.4 ? (st[j - 1][hk] !== undefined ? st[j - 1][hk] ?? undefined : prev.hold) : hold;
      return { ...target, e, h: [h[0] + idle[0], h[1] + idle[1]], hold: hp as Hold | undefined };
    };
    const talkW = spec.talk?.some(([a, b]) => f >= a && f <= b) ? Math.min(1, Math.pow(STORY.env[f] ?? 0, 0.8)) : 0;
    let lean = cur.lean ?? 0, tiltK = cur.tilt ?? 0, yK = cur.y ?? 0;
    if (nxt && nxt.tw && i + 1 < st.length) { // tween lean / tilt toward the next key (collapse, slump)
      const t = ss((f - st[i].f) / Math.max(1, st[i + 1].f - st[i].f)); lean = lerp(lean, st[i + 1].lean ?? lean, t); tiltK = lerp(tiltK, st[i + 1].tilt ?? tiltK, t); yK = lerp(yK, st[i + 1].y ?? yK, t);
    }
    const o: FrontOpts = {
      mode: walking ? "stroll" : (cur.mode ?? "stand"), phase, expr: (cur.expr ?? "soft") as Expr,
      facing: walking ? (dirX > 0 ? 1 : -1) : (cur.facing ?? 0), look, blink: lidAt(f, seed, swaps), talk: talkW,
      headTilt: tiltK + 1.3 * Math.sin(f / 31 + seed * 0.9), armL: arm("armL", "holdL"), armR: arm("armR", "holdR"), cross: cur.cross,
    };
    A.pose(cam, this.sun, { x: cx + x, y: yK, z, scale: cur.scale ?? 1, blob: spec.blob ?? (cur.mode !== "sit"), sy, lean }, o);
  }

  prop(pr: PropSpec, f: number, cam: THREE.PerspectiveCamera, cx: number) {
    let pos = pr.pos, rot = pr.rot ?? [0, 0, 0];
    if (pr.path?.length) {
      const ps = pr.path; let j = 0; for (let k = 0; k < ps.length; k++) if (f >= ps[k].f) j = k;
      const a = ps[j], b = ps[Math.min(ps.length - 1, j + 1)], t = b === a ? 0 : ss((f - a.f) / Math.max(1, b.f - a.f));
      pos = [lerp(a.pos[0], b.pos[0], t), lerp(a.pos[1], b.pos[1], t), lerp(a.pos[2], b.pos[2], t)] as V3;
      const ar = a.rot ?? rot, br = b.rot ?? ar; rot = [lerp(ar[0], br[0], t), lerp(ar[1], br[1], t), lerp(ar[2], br[2], t)] as V3;
    }
    const P = new THREE.Vector3(cx + pos[0], pos[1], pos[2]), R = new THREE.Euler(...rot.map((d) => (d * Math.PI) / 180) as [number, number, number]);
    if (pr.kind === "phone" || pr.kind === "laptop") {
      const g = pr.kind === "phone" ? this.phone : this.laptop;
      g.visible = true; g.position.copy(P); g.rotation.copy(R); g.scale.setScalar(pr.scale ?? 1);
      const s = pr.screen;
      if (s && s.ring && f >= s.ring[0] && f < s.ring[1] && f % 20 < 10) { g.rotateZ(0.05 * Math.sin(f * 2.6)); g.position.x += 0.002 * Math.sin(f * 3.1); }
      if (s) {
        const key = screenKey(s, f);
        if (pr.kind === "phone" && key !== this.phoneKey) { drawPhone(this.phoneCv.getContext("2d")!, 540, 1080, s, f); this.phoneTex.needsUpdate = true; this.phoneKey = key; }
        if (pr.kind === "laptop" && key !== this.lapKey) { drawLaptop(this.lapCv.getContext("2d")!, 1280, 800, s, f); this.lapTex.needsUpdate = true; this.lapKey = key; }
      }
    } else if (pr.kind === "hand") {
      const pinch = pr.pinch ?? 0;
      this.hand2.draw(`h${Math.round(pinch * 8)}`, (p) => drawHand(p, pinch));
      const m = this.hand2.mesh; m.visible = true; m.quaternion.copy(cam.quaternion); m.rotateZ(((pr.ang ?? 0) * Math.PI) / 180);
      m.position.copy(P); m.scale.setScalar(pr.scale ?? 1);
    }
  }

  dress(d: Record<string, unknown>, f: number) {
    // ---- story 3 re-dress (2026-12-04)
    const pm = d.party as string | undefined;
    for (const o of this.partyH.bday) o.visible = !pm;
    for (const o of this.partyH.table) o.visible = pm !== "plain";
    this.partyH.wed.visible = pm === "wedding"; this.partyH.plain.visible = pm === "plain";
    if (pm === "wedding") setWeddingBanner(this.partyH, (d.banner as string) ?? "JUST MARRIED");
    if (this.clock) { const [h, mi] = (d.clock as [number, number]) ?? [11, 20]; const t = D.clockFace(h, mi), mm = this.clock.material as THREE.MeshBasicMaterial; if (mm.map !== t) { mm.map = t; mm.needsUpdate = true; } }
    for (const m of this.logoMeshes) (m.material as THREE.Material[])[4] = d.cafe ? this.coffeeMat : this.lbMat;
    const sl = d.slide as [number, number][] | undefined;
    this.slide.visible = !!sl;
    if (sl) { let n = sl[0][1]; for (const [k, v] of sl) if (f >= k) n = v; if (n !== this.slideN) { drawSlide(this.slideCv.getContext("2d")!, 1024, 640, n); this.slideTex.needsUpdate = true; this.slideN = n; } }
    this.bedH.hosp.visible = !!d.hospital; this.bedH.home.visible = !d.hospital; this.bedH.sleeper.visible = !!d.sleeper;
    cabinNight(this.cabH, !!d.night);
    this.bow.visible = !!d.bow;
    if (this.drvCar) this.drvCar.visible = d.car !== false; // ep02: hide the parked car + silhouettes
    this.xmas.visible = !!d.xmas;
    this.partyBoxes.visible = !!d.partyBoxes;
    const slips = d.slips as [number, number][] | undefined;
    if (slips) {
      let n = 0; for (const [k, v] of slips) if (f >= k) n = v;
      this.slips.draw("s" + n, (_p, g) => {
        let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
        for (let i = 0; i < n; i++) {
          const x = 30 + r() * 400, y = 20 + r() * 230, a = (r() - 0.5) * 0.5;
          g.save(); g.translate(x + 40, y + 45); g.rotate(a); g.fillStyle = ["#fffbe8", "#ffe9f0", "#eaf6ff"][i % 3]; g.fillRect(-40, -45, 80, 90);
          g.fillStyle = "#c9a26a"; for (let l = 0; l < 4; l++) g.fillRect(-28, -26 + l * 16, 50 - (l % 2) * 18, 5);
          g.fillStyle = "#e2453c"; g.beginPath(); g.arc(0, -40, 6, 0, 7); g.fill(); g.restore();
        }
      });
      this.slips.mesh.visible = true;
    } else this.slips.mesh.visible = false;
    const sg = d.sign as [number, string][] | undefined;
    let t = "OPEN"; if (sg) for (const [k, v] of sg) if (f >= k) t = v;
    const m = this.sign.material as THREE.MeshBasicMaterial;
    if (m.map !== signTex(t)) { m.map = signTex(t); m.needsUpdate = true; }
    // a flip: the sign squashes through zero width over 6 f around the change
    let sx = 1; if (sg) for (const [k] of sg) { const dd = Math.abs(f - k); if (dd < 4) sx = Math.max(0.05, dd / 4); }
    this.sign.scale.set(sx, 1, 1);
  }
}
void ball; void cyl;
