import React from "react";
import { Composition } from "remotion";
import { Film } from "./c3d/Film";
import { STORY } from "./c3d/story";
// Cake3D = landscape long videos (1920x1080, unchanged). Short3D = vertical Shorts (1080x1920, SHORTS_GUIDE.md section 5).
// Both play the story chosen by the input prop {"story": ...}; Film/Captions read the size from useVideoConfig().
export const Root: React.FC = () => (
  <>
    <Composition id="Cake3D" component={Film} durationInFrames={STORY.frames} fps={30} width={1920} height={1080} />
    <Composition id="Short3D" component={Film} durationInFrames={STORY.frames} fps={30} width={1080} height={1920} />
  </>
);
