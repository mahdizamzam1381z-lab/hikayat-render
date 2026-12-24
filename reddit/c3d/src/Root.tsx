import React from "react";
import { Composition } from "remotion";
import { Film } from "./c3d/Film";
import { STORY } from "./c3d/story";
import { PfpPreview } from "./PfpPreview";
// Cake3D = landscape long videos (1920x1080, unchanged). Short3D = vertical Shorts (1080x1920, SHORTS_GUIDE.md section 5).
// Both play the story chosen by the input prop {"story": ...}; Film/Captions read the size from useVideoConfig().
export const Root: React.FC = () => (
  <>
    <Composition id="Cake3D" component={Film} durationInFrames={STORY.frames} fps={30} width={1920} height={1080} />
    <Composition id="Short3D" component={Film} durationInFrames={STORY.frames} fps={30} width={1080} height={1920} />
    {/* brand stills (2026-12-24): square profile picture + a DOM-only sheet of circle-crop previews at real size */}
    <Composition id="Square3D" component={Film} durationInFrames={STORY.frames} fps={30} width={1080} height={1080} />
    <Composition id="PfpPreview" component={PfpPreview} durationInFrames={1} fps={30} width={1400} height={760} defaultProps={{ files: [] as string[] }} />
  </>
);
