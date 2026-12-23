import React from 'react';
import { Composition } from 'remotion';
import { BrushingTeethSample } from './scenes/BrushingTeethSample';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="BrushingTeethSample"
    component={BrushingTeethSample}
    durationInFrames={1800}
    fps={30}
    width={1920}
    height={1080}
  />
);
