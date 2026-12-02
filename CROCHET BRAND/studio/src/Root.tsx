import React from "react";
import { Composition } from "remotion";
import { REEL_FRAMES, Reel } from "./Reel";

export const RemotionRoot: React.FC = () => (
  <Composition id="Reel" component={Reel} width={1080} height={1920} fps={30} durationInFrames={REEL_FRAMES} />
);
