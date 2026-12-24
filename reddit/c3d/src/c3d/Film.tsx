// "The Cake" 30 s test: flat bean-head cards in a painted 3D world (cartoon-3d-short pipeline; Cake3D 1920x1080 or Short3D 1080x1920, size from the composition).
// Post chain as in the bridge short: ink (own pass) -> lens pre -> lens main -> bloom -> NEUTRAL tone map -> grade, MSAA 4.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, continueRender, delayRender, getInputProps, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback } from "./ink";
import { LensBlur } from "./lensblur";
import { GradeEffect, GRADES } from "./grade";
import { loadKit, Kit } from "./world";
import { World2 as World } from "./generic";
import { STORY, shotOf } from "./story";
import { dofAt, shotAt, flashAt, GRADE_OF, GRADE_BY_NAME, ss, lerp } from "./plan";
import { Captions } from "./Captions";

// tone (2026-12-24, brand stills): false drops the NEUTRAL tone map so a flat brand background keeps its exact sRGB value.
// A story JSON may carry its own "post" defaults (brand stills: no lens / bloom / grade / tone); input props still win.
type PostToggles = { ink: boolean; lens: boolean; bloom: boolean; grade: boolean; tone: boolean; inkdebug: number };
const toggles = (): PostToggles => ({ ink: true, lens: true, bloom: true, grade: true, tone: true, inkdebug: 0, ...((STORY as unknown as { post?: Partial<PostToggles> }).post ?? {}),
  ...((getInputProps() as { post?: Partial<PostToggles> }).post ?? {}) });

const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.5, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
  const mip = b.mipmapBlurPass;
  const setSize = mip.setSize.bind(mip);
  // bloom mip chain at 1080 on the SHORT side (identity at 1920x1080 and at 1080x1920; a --scale still keeps the same look)
  mip.setSize = (w: number, h: number) => { const k = 1080 / Math.max(1, Math.min(w, h)); setSize(Math.round(w * k), Math.round(h * k)); };
  return b;
};

/** story DOF keys (cInf px at 1080 + focus point), eased between keys */
const dofStory = (f: number): { cInf: number; focus: [number, number, number] } => {
  const K = STORY.dof;
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (f >= a.f && f < b.f) { const t = ss((f - a.f) / Math.max(1, b.f - a.f)); return { cInf: lerp(a.c, b.c, t), focus: [lerp(a.at[0], b.at[0], t), lerp(a.at[1], b.at[1], t), lerp(a.at[2], b.at[2], t)] }; } }
  const z = K[K.length - 1]; return { cInf: z.c, focus: z.at };
};
/** dips to a colour at time/place jumps: [start, mid, end, colour, peak] */
const dipAt = (f: number): [number, string] => {
  for (const [a, m, b, c, pk] of STORY.dips) if (f >= a && f < b) return [pk * (f < m ? ss((f - a) / Math.max(1, m - a)) : 1 - ss((f - m) / Math.max(1, b - m))), c];
  return [0, "#000"];
};
/** whip-pan blur 0..1 around a whip cut (4 frames each side, peak on the cut) */
const whipAt = (f: number): number => {
  let w = 0;
  for (const [c] of STORY.whips ?? []) { const d = Math.abs(f + 0.5 - c); if (d < 4.5) w = Math.max(w, 1 - d / 4.5); }
  return w;
};
/** zoom-dissolve scale around a cut: grows into the cut, settles after it */
const zoomAt = (f: number): number => {
  let z = 1;
  for (const [c, n] of STORY.zooms ?? []) { const d = f + 0.5 - c; if (Math.abs(d) < n) z = Math.max(z, 1 + 0.16 * ss(1 - Math.abs(d) / n)); }
  return z;
};
/** round 2 (h04): two-render transitions. Window = n frames centred on the cut (c - n/2 .. c + n/2 - 1).
 *  i = frame index inside the window, p = eased progress (smootherstep of (i + 0.5) / n), q = linear progress. */
type Trans = { kind: "slide" | "xfade"; c: number; n: number; p: number; q: number };
const transAt = (f: number): Trans | null => {
  const look = (list: [number, number][] | undefined, kind: Trans["kind"]): Trans | null => {
    for (const [c, n] of list ?? []) { const a = c - Math.floor(n / 2); if (f >= a && f < a + n) { const q = (f - a + 0.5) / n; return { kind, c, n, p: ss(q), q }; } }
    return null;
  };
  return look(STORY.slides, "slide") ?? look(STORY.xfades, "xfade");
};
/** WWII pack (h05): whip-tilt into a hard cut. Before the cut (n frames) the outgoing picture accelerates DOWN (camera tilts up)
 *  with growing vertical blur; the first 3 frames after the cut settle with a small residual drift + blur (rival pRn f425-437). */
const tiltAt = (f: number, h: number): { y: number; b: number } => {
  for (const [c, n] of STORY.tilts ?? []) {
    if (f >= c - n && f < c) { const q = (f - (c - n) + 1) / n, e = q * q * q; return { y: 0.42 * h * e, b: 0.055 * h * q * q }; }
    if (f >= c && f < c + 3) { const k = 1 - (f - c + 1) / 4; return { y: -0.05 * h * k, b: 0.02 * h * k }; }
  }
  return { y: 0, b: 0 };
};
/** light leak (remotion-rules item 2) over [frame, length] windows: warm film-burn glow, screen blend, rises and fades */
const leakAt = (f: number): number => { for (const [a, n] of STORY.leaks ?? []) if (f >= a && f < a + n) return Math.sin(Math.PI * (f - a + 0.5) / n); return 0; };
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();

const useKit = () => {
  const [kit, setKit] = useState<Kit | null>(null);
  const [handle] = useState(() => delayRender("kit"));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};

const Inner: React.FC<{ kit: Kit; fo?: number }> = ({ kit, fo }) => {
  const cf = useCurrentFrame();
  const f = fo ?? cf;
  const { camera, scene, gl } = useThree();
  const world = useMemo(() => new World(kit), [kit]);
  const on = useMemo(toggles, []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, 1),
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  useEffect(() => { gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap; }, [gl]);
  const post = useMemo(() => (
    <EffectComposer multisampling={4}>
      {[
        on.ink ? <primitive key="ink" object={fx.ink} dispose={null} /> : null,
        on.lens ? <primitive key="lp" object={fx.lens.pre} dispose={null} /> : null,
        on.lens ? <primitive key="lm" object={fx.lens.main} dispose={null} /> : null,
        on.bloom ? <primitive key="bl" object={fx.bloom} dispose={null} /> : null,
        on.tone ? <primitive key="tm" object={fx.tone} dispose={null} /> : null,
        on.grade ? <primitive key="gr" object={fx.grade} dispose={null} /> : null,
      ].filter((x): x is React.JSX.Element => x !== null)}
    </EffectComposer>
  ), [fx, on]);
  fx.ink.debug = on.inkdebug;
  const cam = camera as THREE.PerspectiveCamera;
  // round 2: the per-frame world update runs in a priority-0 frame callback, i.e. right before THIS canvas's composer
  // (priority 1) draws. With two canvases on screen (slide / dissolve windows) each one sets the shared light/tone uniforms
  // for its own shot just before its own draw. With one canvas the result is identical to updating during render.
  const step = () => {
    const target = world.update(f, cam, scene);
    noInkFallback(world.root);
    const S = shotOf(f);
    const d = S ? dofStory(f) : dofAt(f);
    cam.getWorldDirection(fwd);
    if (d.focus) fpt.set(...d.focus); else fpt.copy(target);
    fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd));
    fx.lens.cInf = d.cInf;
    const g = S ? GRADE_BY_NAME[S.grade] ?? GRADE_OF[0] : GRADE_OF[shotAt(f).id];
    fx.grade.set(g);
  };
  useFrame(step, 0);
  return (
    <>
      <primitive object={world.root} dispose={null} />
      {post}
    </>
  );
};

const Scene: React.FC<{ kit: Kit; fo?: number; width: number; height: number }> = ({ kit, fo, width, height }) => (
  <ThreeCanvas width={width} height={height} shadows gl={{ antialias: false, stencil: false, preserveDrawingBuffer: true, toneMappingExposure: 1.0 }}
    camera={{ fov: 35, near: 0.05, far: 600 }}>
    <Inner kit={kit} fo={fo} />
  </ThreeCanvas>
);

export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const kit = useKit();
  const fl = flashAt(f);
  const [dp, dc] = dipAt(f);
  const wb = whipAt(f);
  const zm = zoomAt(f);
  const tr = transAt(f);
  // layer A = the main canvas (always mounted, same tree position); during a window it shows the outgoing shot (held on its
  // last frame after the cut) and layer B (mounted only inside the window) shows the incoming shot (held on its first frame before the cut)
  const foA = tr && f >= tr.c ? tr.c - 1 : undefined;
  const foB = tr ? Math.max(f, tr.c) : undefined;
  let stA: React.CSSProperties = {}, stB: React.CSSProperties = {}, blur = 0;
  if (tr?.kind === "slide") { // content right-to-left: A pushed off to the left, B enters from the right edge
    // h05: stronger motion blur (peak 7 % of the width) + a trailing smear copy (see the filter below), only on the 6 slide frames
    blur = 0.07 * width * Math.sin(Math.PI * tr.p);
    stA = { transform: `translateX(${(-tr.p * width).toFixed(1)}px)` };
    stB = { transform: `translateX(${((1 - tr.p) * width).toFixed(1)}px)` };
  } else if (tr?.kind === "xfade") { // zoom-dissolve: A zooms in through the blend, B fades in on top while settling from 115 %
    stA = { transform: `scale(${(1 + 0.35 * tr.p).toFixed(4)})` };
    stB = { transform: `scale(${(1.15 - 0.15 * tr.p).toFixed(4)})`, opacity: Number(tr.q.toFixed(3)) };
  }
  const fid = (k: string) => `tb${k}${f}`;
  const tl = tiltAt(f, height), lk = leakAt(f);
  return (
    <AbsoluteFill style={{ background: "#20202a", overflow: "hidden" }}>
      {(wb > 0 || blur > 0.5 || tl.b > 0.5) && (
        <svg width="0" height="0" style={{ position: "absolute" }}>
          {wb > 0 && <filter id={`whip${f}`} x="-10%" y="0%" width="120%" height="100%"><feGaussianBlur stdDeviation={`${(wb * wb * 0.06 * width).toFixed(1)} 0`} edgeMode="duplicate" /></filter>}
          {blur > 0.5 && <filter id={fid("s")} x="-10%" y="0%" width="120%" height="100%"><feGaussianBlur in="SourceGraphic" stdDeviation={`${blur.toFixed(1)} 0`} edgeMode="duplicate" result="bl" />
            <feOffset in="bl" dx={(-1.3 * blur).toFixed(1)} dy="0" result="sm" /><feComponentTransfer in="sm" result="sm2"><feFuncA type="linear" slope="0.55" /></feComponentTransfer>
            <feMerge><feMergeNode in="bl" /><feMergeNode in="sm2" /></feMerge></filter>}
          {tl.b > 0.5 && <filter id={fid("t")} x="0%" y="-10%" width="100%" height="120%"><feGaussianBlur stdDeviation={`0 ${tl.b.toFixed(1)}`} edgeMode="duplicate" /></filter>}
        </svg>
      )}
      <AbsoluteFill key="A" style={{ ...(wb > 0 ? { filter: `url(#whip${f})` } : tl.b > 0.5 ? { filter: `url(#${fid("t")})` } : {}),
        ...(zm > 1 ? { transform: `scale(${zm.toFixed(4)})` } : tl.y ? { transform: `translateY(${tl.y.toFixed(1)}px) scale(${(1 + Math.abs(tl.y) / height * 0.25).toFixed(4)})` } : {}) }}>
        <AbsoluteFill style={{ ...stA, ...(blur > 0.5 ? { filter: `url(#${fid("s")})` } : {}) }}>
          {kit ? <Scene kit={kit} fo={foA} width={width} height={height} /> : null}
        </AbsoluteFill>
      </AbsoluteFill>
      {tr && kit ? (
        <AbsoluteFill key="B" style={{ ...stB, ...(blur > 0.5 ? { filter: `url(#${fid("s")})` } : {}) }}>
          <Scene kit={kit} fo={foB} width={width} height={height} />
        </AbsoluteFill>
      ) : null}
      {fl > 0 && <AbsoluteFill style={{ background: "#fff8ea", opacity: fl }} />}
      {lk > 0.01 && <AbsoluteFill style={{ mixBlendMode: "screen", opacity: Number((0.9 * lk).toFixed(3)),
        background: `radial-gradient(ellipse 70% 45% at ${(18 + 30 * lk).toFixed(1)}% ${(30 - 10 * lk).toFixed(1)}%, rgba(255,170,80,0.95), rgba(255,120,60,0.35) 45%, rgba(0,0,0,0) 75%),` +
          `radial-gradient(ellipse 55% 60% at ${(95 - 20 * lk).toFixed(1)}% 78%, rgba(255,215,150,0.8), rgba(255,140,90,0.25) 50%, rgba(0,0,0,0) 80%)` }} />}
      {dp > 0 && <AbsoluteFill style={{ background: dc, opacity: dp }} />}
      {(getInputProps() as { nocap?: boolean }).nocap ? null : <Captions />}
      {(getInputProps() as { noaudio?: boolean }).noaudio ? null : <Audio src={staticFile(STORY.voice)} />}
    </AbsoluteFill>
  );
};
