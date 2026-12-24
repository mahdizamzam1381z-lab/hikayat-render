// Story data contract (one JSON per story, written by tools/author.py). The engine only interprets it:
// sets, light, grade, camera keys, actors with pose keys, props/screens, dips, DOF, captions, lip-sync envelope.
import { getInputProps } from "remotion";
import story1 from "../../story/story1.json";
import story2 from "../../story/story2.json";
import story3 from "../../story/story3.json";
import lineup from "../../story/lineup.json";
import ep02_story1 from "../../story/ep02_story1.json";
import ep02_story2 from "../../story/ep02_story2.json";
import ep02_story3 from "../../story/ep02_story3.json";
import s00_test from "../../story/s00_test.json"; // Short3D vertical engine test (2026-12-04)
import s01_style from "../../story/s01_style.json"; // Short3D Squire-pace style test, silent (2026-12-04)
import h03_pyrrhus10 from "../../story/h03_pyrrhus10.json"; // history Short: Pyrrhus, first 10 s (2026-12-04)
import brand from "../../story/brand.json"; // channel avatar + banner stills (2026-12-05)
import h04_lawrence from "../../story/h04_lawrence.json"; // history Short: Dorothy Lawrence 1915, full 73 s (2026-12-05)
import cover_h04 from "../../story/cover_h04.json"; // h04 cover candidates (2026-12-06)
import h05_pilecki from "../../story/h05_pilecki.json"; // history Short: Witold Pilecki, Auschwitz 1940-43 (2026-12-06)
import h06_carrots from "../../story/h06_carrots.json"; // history Short: WWII carrots myth + A.I. radar (2026-12-07)
import pfp from "../../story/pfp.json"; // AnimCode Instagram profile picture stills, Square3D (2026-12-24)
import type { ArmSpec, Expr, Hold } from "./toon";

export type V3 = [number, number, number];
export type CamKey = { f: number; p: V3; l: V3; fov: number; roll?: number; lin?: boolean };
export type ActorKey = {
  f: number; x?: number; z?: number; y?: number; walk?: boolean; expr?: Expr; facing?: -1 | 0 | 1; look?: number; tilt?: number;
  armL?: string | ArmSpec | null; armR?: string | ArmSpec | null; holdL?: Hold | null; holdR?: Hold | null; cross?: boolean;
  mode?: "stand" | "sit"; lean?: number; scale?: number; hide?: boolean; take?: number;
  /** WWI pack: ride = keep mode (sit on a bicycle) while a walk key moves the actor; tw = tween lean/tilt from the previous key */
  ride?: boolean; tw?: boolean;
};
export type ActorSpec = { who: string; keys: ActorKey[]; talk?: [number, number][]; blob?: boolean };
export type ScreenRow = { f: number; t: string; s: string };
export type ScreenSpec = { app: string; title?: string; sub?: string; rows: ScreenRow[]; ring?: [number, number]; press?: number; accent?: string };
export type PropSpec = { kind: "phone" | "laptop" | "hand" | "box"; pos: V3; rot?: V3; scale?: number; screen?: ScreenSpec;
  path?: { f: number; pos: V3; rot?: V3 }[]; pinch?: number; ang?: number };
export type Shot = {
  id: string; a: number; b: number; set: string; light: string; grade: string;
  cams: CamKey[]; actors: ActorSpec[]; props?: PropSpec[]; crowd?: boolean; dress?: Record<string, unknown>;
};
export type Story = {
  fps: number; frames: number; voice: string; legacyEnd: number; shots: Shot[];
  dof: { f: number; c: number; at: V3 }[]; dips: [number, number, number, string, number][]; kicks: [number, number][];
  phrases: { w: [string, number, number][] }[]; env: number[];
  /** whip-pan cuts: [cut frame, direction +1 right / -1 left]; horizontal motion blur peaks on the cut */
  whips?: [number, number][];
  /** zoom-dissolves (WWI pack): [cut frame, half-length in frames]; the picture scales up into the cut and settles after it (pair with a dip) */
  zooms?: [number, number][];
  /** round 2 (h04, 2026-12-06), rival-measured 2D transitions drawn from TWO scene renders during the window:
   *  slides = whip-slide [cut frame, window frames]: new shot enters from the right, old pushed off left, horizontal blur, ease-in-out;
   *  xfades = zoom-dissolve [cut frame, window frames]: real cross-fade while the outgoing picture zooms in and the incoming settles. */
  slides?: [number, number][];
  /** vertical captions: set false to switch off the loop caption (first word in the last 6 frames) */
  vertical_loop?: boolean;
  xfades?: [number, number][];
  /** WWII pack (h05, 2026-12-06): whip-TILT into a hard cut [cut frame, frames before the cut]: the outgoing picture is flung
   *  DOWN (= camera tilts up) with vertical motion blur and the cut lands on the blurriest frame (rival pRn f434) */
  tilts?: [number, number][];
  /** light leak washed over these [frame, length] windows (time jumps; remotion-rules item 2) */
  leaks?: [number, number][];
  /** tip actor cards toward high / overhead cameras (people.ts CARD_TIP) */
  tipCards?: boolean;
};
// story is chosen by the input prop {"story":"story2"|"story3"} (default story1, so story 1 renders exactly as before).
// Each story JSON names its own voice in public/: story1 voice.wav (= voice_story1.wav), story2 voice_story2.wav, story3 voice_story3.wav
// ep02 (2026-12-04): {"story":"ep02_story1"|"ep02_story2"|"ep02_story3"}, voices public/voice_ep02_storyN.wav
const STORIES: Record<string, unknown> = { story1, story2, story3, lineup, ep02_story1, ep02_story2, ep02_story3, s00_test, s01_style, h03_pyrrhus10, h04_lawrence, brand, cover_h04, h05_pilecki, h06_carrots, pfp };
const KEY = String((getInputProps() as { story?: string }).story ?? "story1");
export const STORY = (STORIES[KEY] ?? story1) as unknown as Story;
export const shotOf = (f: number): Shot | null => {
  if (f < STORY.legacyEnd) return null;
  for (const s of STORY.shots) if (f >= s.a && f < s.b) return s;
  return STORY.shots[STORY.shots.length - 1];
};
