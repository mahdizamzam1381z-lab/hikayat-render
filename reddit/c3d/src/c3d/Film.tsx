// "The Cake" 30 s test: flat bean-head cards in a painted 3D world (cartoon-3d-short pipeline; Cake3D 1920x1080 or Short3D 1080x1920, size from the composition).
// Post chain as in the bridge short: ink (own pass) -> lens pre -> lens main -> bloom -> NEUTRAL tone map -> grade, MSAA 4.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, continueRender, delayRender, getInputProps, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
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

type PostToggles = { ink: boolean; lens: boolean; bloom: boolean; grade: boolean; inkdebug: number };
const toggles = (): PostToggles => ({ ink: true, lens: true, bloom: true, grade: true, inkdebug: 0, ...((getInputProps() as { post?: Partial<PostToggles> }).post ?? {}) });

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
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();

const useKit = () => {
  const [kit, setKit] = useState<Kit | null>(null);
  const [handle] = useState(() => delayRender("kit"));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};

const Inner: React.FC<{ kit: Kit }> = ({ kit }) => {
  const f = useCurrentFrame();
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
        <primitive key="tm" object={fx.tone} dispose={null} />,
        on.grade ? <primitive key="gr" object={fx.grade} dispose={null} /> : null,
      ].filter((x): x is React.JSX.Element => x !== null)}
    </EffectComposer>
  ), [fx, on]);
  fx.ink.debug = on.inkdebug;
  const cam = camera as THREE.PerspectiveCamera;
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
  return (
    <>
      <primitive object={world.root} dispose={null} />
      {post}
    </>
  );
};

export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const kit = useKit();
  const fl = flashAt(f);
  const [dp, dc] = dipAt(f);
  const wb = whipAt(f);
  const zm = zoomAt(f);
  return (
    <AbsoluteFill style={{ background: "#20202a" }}>
      {wb > 0 && (
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter id={`whip${f}`} x="-10%" y="0%" width="120%" height="100%"><feGaussianBlur stdDeviation={`${(wb * wb * 0.06 * width).toFixed(1)} 0`} edgeMode="duplicate" /></filter>
        </svg>
      )}
      <AbsoluteFill style={{ ...(wb > 0 ? { filter: `url(#whip${f})` } : {}), ...(zm > 1 ? { transform: `scale(${zm.toFixed(4)})` } : {}) }}>
      {kit ? (
        <ThreeCanvas width={width} height={height} shadows gl={{ antialias: false, stencil: false, preserveDrawingBuffer: true, toneMappingExposure: 1.0 }}
          camera={{ fov: 35, near: 0.05, far: 600 }}>
          <Inner kit={kit} />
        </ThreeCanvas>
      ) : null}
      </AbsoluteFill>
      {fl > 0 && <AbsoluteFill style={{ background: "#fff8ea", opacity: fl }} />}
      {dp > 0 && <AbsoluteFill style={{ background: dc, opacity: dp }} />}
      {(getInputProps() as { nocap?: boolean }).nocap ? null : <Captions />}
      {(getInputProps() as { noaudio?: boolean }).noaudio ? null : <Audio src={staticFile(STORY.voice)} />}
    </AbsoluteFill>
  );
};
