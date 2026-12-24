import React from 'react';
import { Composition } from 'remotion';
import { BrushingTeethSample } from './scenes/BrushingTeethSample';
import { RobotDiscoversRain } from './scenes/RobotDiscoversRain';
import { ChatGPTExplainer } from './scenes/ChatGPTExplainer';
import { YouTubeIncomeFilm } from './scenes/YouTubeIncomeFilm';
import { DinosaurAdventureFilm } from './scenes/DinosaurAdventureFilm';
import { GoogleFlowAnimeShort } from './scenes/GoogleFlowAnimeShort';
import { AIWebsiteIncomeShort } from './scenes/AIWebsiteIncomeShort';
import { AIFutureJobsShort } from './scenes/AIFutureJobsShort';
import { MedicalAIExplainer } from './scenes/MedicalAIExplainer';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="WordPressLesson" component={BrushingTeethSample} durationInFrames={5400} fps={30} width={1920} height={1080} />
    <Composition id="RobotDiscoversRain" component={RobotDiscoversRain} durationInFrames={1200} fps={30} width={1080} height={1920} />
    <Composition id="ChatGPTExplainer" component={ChatGPTExplainer} durationInFrames={4800} fps={30} width={1080} height={1920} />
    <Composition id="YouTubeIncomeFilm" component={YouTubeIncomeFilm} durationInFrames={7200} fps={30} width={1920} height={1080} />
    <Composition id="AIWebsiteIncomeShort" component={AIWebsiteIncomeShort} durationInFrames={5400} fps={30} width={1080} height={1920} />
    <Composition id="MedicalAIExplainer" component={MedicalAIExplainer} durationInFrames={16215} fps={30} width={1920} height={1080} />
    <Composition id="AIFutureJobsShort" component={AIFutureJobsShort} durationInFrames={5400} fps={30} width={1080} height={1920} />
    <Composition id="GoogleFlowAnimeShort" component={GoogleFlowAnimeShort} durationInFrames={5400} fps={30} width={1080} height={1920} />
    <Composition id="DinosaurAdventureFilm" component={DinosaurAdventureFilm} durationInFrames={18000} fps={30} width={1920} height={1080} />
  </>
);
