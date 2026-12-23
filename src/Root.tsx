import React from 'react';
import { Composition } from 'remotion';
import { BrushingTeethSample } from './scenes/BrushingTeethSample';
import { RobotDiscoversRain } from './scenes/RobotDiscoversRain';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="WordPressLesson" component={BrushingTeethSample} durationInFrames={5400} fps={30} width={1920} height={1080} />
    <Composition id="RobotDiscoversRain" component={RobotDiscoversRain} durationInFrames={1200} fps={30} width={1080} height={1920} />
  </>
);
