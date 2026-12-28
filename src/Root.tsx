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
import { AIInBigCompanies } from './scenes/AIInBigCompanies';
import { AIInIPhoneShort } from './scenes/AIInIPhoneShort';
import { ToonFlowPromoShort } from './scenes/ToonFlowPromoShort';
import { Seedance26Short } from './scenes/Seedance26Short';
import { StudioFoundationDemo } from './scenes/StudioFoundationDemo';
import { CharacterActingDemo } from './scenes/CharacterActingDemo';
import { AlignmentDrivenLipSyncDemo } from './scenes/AlignmentDrivenLipSyncDemo';
import { AIForKidsPilot } from './scenes/AIForKidsPilot';
import { AIExpeditionFilm } from './scenes/AIExpeditionFilm';
import { KindergartenDayFilm } from './scenes/KindergartenDayFilm';
import { KindergartenAILesson } from './scenes/KindergartenAILesson';
import { PersianWordPressMasterclass } from './scenes/PersianWordPressMasterclass';

import { Expressive2DShowcase } from './scenes/Expressive2DShowcase';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="WordPressLesson" component={BrushingTeethSample} durationInFrames={5400} fps={30} width={1920} height={1080} />
    <Composition id="RobotDiscoversRain" component={RobotDiscoversRain} durationInFrames={1200} fps={30} width={1080} height={1920} />
    <Composition id="ChatGPTExplainer" component={ChatGPTExplainer} durationInFrames={4800} fps={30} width={1080} height={1920} />
    <Composition id="YouTubeIncomeFilm" component={YouTubeIncomeFilm} durationInFrames={7200} fps={30} width={1920} height={1080} />
    <Composition id="AIWebsiteIncomeShort" component={AIWebsiteIncomeShort} durationInFrames={5400} fps={30} width={1080} height={1920} />
    <Composition id="AIInIPhoneShort" component={AIInIPhoneShort} durationInFrames={3600} fps={30} width={1080} height={1920} />
    <Composition id="ToonFlowPromoShort" component={ToonFlowPromoShort} durationInFrames={1680} fps={30} width={1080} height={1920} />
    <Composition id="AIInBigCompanies" component={AIInBigCompanies} durationInFrames={15180} fps={30} width={1920} height={1080} />
    <Composition id="MedicalAIExplainer" component={MedicalAIExplainer} durationInFrames={15180} fps={30} width={1920} height={1080} />
    <Composition id="AIFutureJobsShort" component={AIFutureJobsShort} durationInFrames={5400} fps={30} width={1080} height={1920} />
    <Composition id="GoogleFlowAnimeShort" component={GoogleFlowAnimeShort} durationInFrames={5400} fps={30} width={1080} height={1920} />
    <Composition id="DinosaurAdventureFilm" component={DinosaurAdventureFilm} durationInFrames={18000} fps={30} width={1920} height={1080} />
    <Composition id="Seedance26Short" component={Seedance26Short} durationInFrames={3600} fps={30} width={1080} height={1920} />
    <Composition id="StudioFoundationDemo" component={StudioFoundationDemo} durationInFrames={150} fps={30} width={1920} height={1080} />
    <Composition id="CharacterActingDemo" component={CharacterActingDemo} durationInFrames={360} fps={30} width={1920} height={1080} />
    <Composition id="AlignmentDrivenLipSyncDemo" component={AlignmentDrivenLipSyncDemo} durationInFrames={180} fps={30} width={1920} height={1080} />
    <Composition id="AIForKidsPilot" component={AIForKidsPilot} durationInFrames={2250} fps={30} width={1920} height={1080} />
    <Composition id="AIExpeditionFilm" component={AIExpeditionFilm} durationInFrames={3600} fps={30} width={1920} height={1080} />
    <Composition id="KindergartenDayFilm" component={KindergartenDayFilm} durationInFrames={2700} fps={30} width={1920} height={1080} />
    <Composition id="KindergartenAILesson" component={KindergartenAILesson} durationInFrames={5400} fps={30} width={1920} height={1080} />
    <Composition id="PersianWordPressMasterclass" component={PersianWordPressMasterclass} durationInFrames={18000} fps={30} width={1920} height={1080} />
    <Composition id="Expressive2DShowcase" component={Expressive2DShowcase} durationInFrames={720} fps={30} width={1080} height={1920} defaultProps={{withAudio:false}} />
  </>
);
