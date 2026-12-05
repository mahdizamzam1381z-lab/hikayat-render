// Our cast for "The Cake" as lit, camera-facing cards (yaw-only billboards with cardShade, on the NOINK layer) plus a
// soft multiply contact blob. Each actor owns one canvas and redraws it only when its drawing key changes.
import * as THREE from "three";
import { Pen, bodyFront, bodySide, Outfit, FrontOpts, SideOpts, fxContact, INK } from "./toon";
import { cardShade, blobMaterial, CARD_K } from "./cardshade";
import { NOINK } from "./ink";

export const SU = 0.00216; // metres per design unit (1000 units = 2.16 m)
const BODY = (() => { const g = new THREE.PlaneGeometry(600 * SU, 1000 * SU); g.translate(0, (975 - 500) * SU, 0); return g; })();
const blank = (() => { const c = document.createElement("canvas"); c.width = c.height = 2; return new THREE.CanvasTexture(c); })();

// ---------- our cast (fixed designs) ----------
export const NORA: Outfit = { jacket: "#d9a12e", inner: "#f6efe0", style: "cardigan", pants: "#3f5a8c", boots: "#7a4a32", hat: "hair", hair: "#7a4a2a", hairStyle: "ponytail", skin: "#ffe0c4", buttons: "#f4e6c0" };
export const DEREK: Outfit = { jacket: "#263a63", inner: "#6fa8dc", style: "blazer", pants: "#4b4f5c", boots: "#3a2a24", hat: "hair", hair: "#2b221f", hairStyle: "short", skin: "#f5d2b0" };
export const TESSA: Outfit = { jacket: "#d8343f", dress: "#d8343f", pants: "#d8343f", boots: "#5a1e28", hat: "hair", hair: "#f3d27a", hairStyle: "bob", skin: "#ffe4cc" };
export const GUESTS: Outfit[] = [
  { jacket: "#5d7a3a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#3a2a20", skin: "#c99067", party: "#4fb3d9" },
  { jacket: "#b37fe0", dress: "#8a5fc0", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1f1a1a", hairStyle: "bob", skin: "#f5c9a0", party: "#ef5a5a" },
  { jacket: "#e0874a", pants: "#2f5f6a", boots: "#4a3426", hat: "hair", hair: "#9a6a3a", skin: "#ecd0b6", moustache: "#6a4a2a" },
  { jacket: "#3f9a9a", pants: "#3b3f52", boots: "#3a2a24", hat: "hair", hair: "#d8b46a", hairStyle: "ponytail", skin: "#ffe2c2", party: "#f6b93b" },
];
// cast library v2 (fixed designs from docs/reddit_cast.md, adapted to the card style; never change between stories)
export const SAM: Outfit = { jacket: "#3f7a4a", inner: "#e9dcc0", style: "blazer", pants: "#c8b48a", boots: "#5a3b2a", hat: "hair", hair: "#1f1a1a", hairStyle: "curly", beard: "#2a201c", skin: "#d9a27a" };
export const PRIYA: Outfit = { jacket: "#7b4fb3", pants: "#3f5a8c", boots: "#3a2a24", hat: "hair", hair: "#17121a", hairStyle: "bun", skin: "#c98b5e" };
export const KAPOOR: Outfit = { jacket: "#2f8f8a", inner: "#f2e6d0", style: "cardigan", pants: "#5a4a6a", boots: "#3a2a24", hat: "hair", hair: "#cfcfd6", hairStyle: "curly", glasses: true, skin: "#b97a52", build: "stout", buttons: "#f2e6d0" };
export const WALTER: Outfit = { jacket: "#8a5a3a", inner: "#f2e6d0", style: "cardigan", pants: "#4b4f5c", boots: "#3a2a24", hat: "hair", hair: "#d6d6dc", hairStyle: "bald", moustache: "#cfcfd6", glasses: true, skin: "#f0c8a6", build: "stout", buttons: "#e9dcc0" };
export const BABY: Outfit = { jacket: "#7ec8f2", pants: "#f4f1ea", boots: "#f4f1ea", hat: "hair", hair: "#c98a4a", build: "kid", skin: "#ffe6cf", party: "#f6b93b" };
// story 3 "The Lock Screen" (2026-12-04): the one new character. MOM archetype variant b (Brooke's mom Linda): pink cardigan,
// silver bob, glasses, fair skin, so she reads apart from Mrs Kapoor in a two-shot. Fixed design from now on; voice Gacrux.
export const LINDA: Outfit = { jacket: "#e58fae", inner: "#f6efe6", style: "cardigan", pants: "#6a5a7a", boots: "#3a2a24", hat: "hair", hair: "#e3e3ea", hairStyle: "bob", glasses: true, skin: "#f6d6bc", build: "stout", buttons: "#f6efe6" };
// ep02 "My husband's secret second family" (2026-12-04, owner-approved): the one new character for the episode. OTHER WOMAN
// archetype (Vanessa / Marisol / Sabrina): dark-brown curly hair, wine blazer over a cream top, charcoal trousers, warm medium
// skin. Existing Outfit fields only. Fixed design from now on; voice Despina (docs/reddit_cast.md).
export const VANESSA: Outfit = { jacket: "#8e2c48", inner: "#f3e6d6", style: "blazer", pants: "#2f2f38", boots: "#2a1a1a", hat: "hair", hair: "#2a1a14", hairStyle: "curly", skin: "#e0ac82" };

const q = (v: number) => Math.round(v * 100) / 100;
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? q(v) : v));
/** canvas size for a card seen at distance d (sized for 1920 x 1080 at fov ~30) */
const tier = (d: number): [number, number, number] =>
  d < 1.6 ? [1440, 2400, 2.4] : d < 3.2 ? [960, 1600, 1.6] : d < 6.5 ? [600, 1000, 1.0] : [360, 600, 0.6];

const sun = new THREE.Vector3(), right = new THREE.Vector3(), tmp = new THREE.Vector3();

export class Actor {
  mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial; blob: THREE.Mesh;
  cv = document.createElement("canvas"); tex: THREE.CanvasTexture; key = "";
  constructor(parent: THREE.Object3D, public o: Outfit, public seed: number) {
    this.cv.width = 4; this.cv.height = 4;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.mat = cardShade(new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide }));
    this.mesh = new THREE.Mesh(BODY, this.mat);
    this.mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); const w = rt ? rt.width : r.domElement.width, h = rt ? rt.height : r.domElement.height; CARD_K.uPx.value = Math.min(w, h) / 1080; };
    this.mesh.receiveShadow = true; this.mesh.renderOrder = 1; this.mesh.layers.set(NOINK); this.mesh.visible = false;
    const bt = new THREE.CanvasTexture((() => { const c = document.createElement("canvas"); c.width = c.height = 128; fxContact(new Pen(c.getContext("2d")!), "#6f6070"); return c; })());
    bt.colorSpace = THREE.SRGBColorSpace; bt.generateMipmaps = false; bt.minFilter = THREE.LinearFilter;
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.5), blobMaterial(bt));
    this.blob.rotation.x = -Math.PI / 2; this.blob.renderOrder = 0.5; this.blob.layers.set(NOINK); this.blob.visible = false;
    parent.add(this.mesh, this.blob);
    void blank;
  }
  hide() { this.mesh.visible = false; this.blob.visible = false; }
  /** canvas angle the scene's key light comes from, in 45-degree steps */
  private light2D(cam: THREE.PerspectiveCamera, light: THREE.DirectionalLight, mirror: boolean) {
    sun.copy(light.position).sub(light.target.position).normalize();
    right.set(1, 0, 0).applyQuaternion(cam.quaternion);
    const sx = sun.dot(right) * (mirror ? -1 : 1), sy = -sun.y;
    return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
  }
  /** pose: front view (fo) or side view (so, facing screen-right unless mirror) at floor point (x, y, z) */
  pose(cam: THREE.PerspectiveCamera, light: THREE.DirectionalLight, at: { x: number; y?: number; z: number; mirror?: boolean; scale?: number; blob?: boolean; sy?: number; lean?: number },
    fo: FrontOpts | null, so: SideOpts | null = null) {
    const y = at.y ?? 0, sc = at.scale ?? 1, mirror = !!at.mirror;
    const d = cam.position.distanceTo(tmp.set(at.x, y + 1.3 * sc, at.z)) / sc;
    const [w, h, k] = tier(d);
    const lt = this.light2D(cam, light, mirror);
    const side = !!so;
    const opts = side ? { ...so!, light: lt, seed: this.seed } : { ...fo!, light: lt, seed: this.seed };
    const key = `${w}|${side ? "S" : "F"}|${fkey(opts)}`;
    if (key !== this.key) {
      if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; this.tex.dispose(); this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; this.mat.map = this.tex; }
      const g = this.cv.getContext("2d")!;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.setTransform(k, 0, 0, k, 0, 0);
      if (side) bodySide(new Pen(g), this.o, opts as SideOpts); else bodyFront(new Pen(g), this.o, opts as FrontOpts);
      this.tex.needsUpdate = true; this.key = key;
    }
    this.mesh.visible = true;
    this.mesh.position.set(at.x, y, at.z);
    this.mesh.rotation.set(0, Math.atan2(cam.position.x - at.x, cam.position.z - at.z), ((at.lean ?? 0) * Math.PI) / 180, "YXZ");
    this.mesh.scale.set(mirror ? -sc : sc, sc * (at.sy ?? 1), sc);
    this.blob.visible = at.blob !== false;
    this.blob.position.set(at.x, y + 0.004, at.z);
    this.blob.scale.set(sc, sc, 1);
  }
}

/** flat drawn card (hand, steam, sparkles): one canvas, redrawn on key change; lit (cardShade) or unlit */
export class Flat {
  mesh: THREE.Mesh; cv = document.createElement("canvas"); tex: THREE.CanvasTexture; key = "";
  constructor(parent: THREE.Object3D, public cw: number, public ch: number, public wm: number, public hm: number, lit = true, soft = false) {
    this.cv.width = cw; this.cv.height = ch;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    const m = lit ? cardShade(new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide }))
      : new THREE.MeshBasicMaterial({ map: this.tex, transparent: soft, alphaTest: soft ? 0 : 0.5, depthWrite: !soft, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(wm, hm), m);
    this.mesh.layers.set(NOINK); this.mesh.visible = false; this.mesh.renderOrder = soft ? 2 : 1;
    parent.add(this.mesh);
  }
  draw(key: string, fn: (p: Pen, g: CanvasRenderingContext2D) => void) {
    if (key === this.key) return;
    const g = this.cv.getContext("2d")!;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cw, this.ch);
    fn(new Pen(g), g); this.tex.needsUpdate = true; this.key = key;
  }
}

/** the reaching hand (Nora's, mustard cardigan cuff), pointing down the canvas; fingers 0 open .. 1 pinched */
export const drawHand = (p: Pen, pinch: number) => {
  const sleeve = "#d9a12e", skin = "#ffe0c4";
  p.ol = 9;
  p.poly([[150, 0], [350, 0], [340, 430], [160, 430]], sleeve);
  p.poly([[140, 400], [360, 400], [366, 470], [134, 470]], "#c38c22");
  const cx = 250, cy = 600;
  p.ell(cx, cy, 120, 135, skin);
  const fy = cy + 110;
  for (let i = 0; i < 4; i++) {
    const x = cx - 84 + i * 56, len = 120 - Math.abs(i - 1.5) * 18 - pinch * 40;
    p.line([[x, fy - 40], [x + (cx - x) * 0.25 * pinch, fy + len]], skin, 34);
  }
  p.line([[cx + 112, cy - 10], [cx + 160 - 60 * pinch, cy + 90 + 20 * pinch]], skin, 36);
  p.ell(cx, cy, 120, 135, skin, 0);
  p.stroke([[cx - 40, cy - 40], [cx + 10, cy - 50]], 6, "#e5b896");
  void INK;
};

// ---------- history pack (2026-12-04, Squire-style Shorts; first story: Pyrrhus of Epirus) ----------
// PYRRHUS: bronze muscle cuirass, crimson cape, Thracian helmet with a tall white crest, dark beard. Fixed design from now on.
export const PYRRHUS: Outfit = { jacket: "#d4a24a", pants: "#7a2a2a", boots: "#6b4a2a", hat: "helm_greek", crest: "#f4efe4", cape: "#a3242c", beard: "#5a3a26", skin: "#e9b98e", armor: true };
/** Epirote hoplite v: bronze cuirass, coloured crest, round shield with a star, spear */
export const hoplite = (v = 0): Outfit => ({
  jacket: ["#c9963f", "#bf8a3a", "#d1a04c"][v % 3], pants: "#6a3a2a", boots: "#5a3b2a", hat: "helm_greek", crest: ["#2a2430", "#a3242c", "#f4efe4"][v % 3],
  skin: ["#e9b98e", "#d9a27a", "#c98b5e", "#f0c8a6"][v % 4], shield: "round", shieldCol: ["#2f4f8a", "#7a2230", "#2f6a4a"][v % 3], emblem: "#f0d27a", spear: true, armor: true,
  beard: v % 2 ? "#2a201c" : undefined,
});
/** Roman legionary v (Republic, 3rd c. BC): red tunic, bronze Montefortino helmet with a short plume, oval-topped scutum, spear */
export const roman = (v = 0): Outfit => ({
  jacket: "#b8322e", pants: "#5a3a2a", boots: "#4a3020", hat: "helm_roman", crest: v % 2 ? "#1f1a1a" : "#a3242c",
  skin: ["#e0ac82", "#d9a27a", "#f0c8a6"][v % 3], shield: "scutum", shieldCol: "#a8282c", emblem: "#f0d27a", spear: true,
});
