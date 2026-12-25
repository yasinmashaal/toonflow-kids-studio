import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';
import { DialogueCaption } from '../components/DialogueCaption';
import { SceneCamera } from '../components/SceneCamera';

export const StudioFoundationDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const backgroundShift = Math.sin(frame / 45) * 18;
  return (
    <SceneCamera durationInFrames={150} fromScale={1} toScale={1.06} fromX={0} toX={-12} easing="ease-in-out">
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, #dff3ff 0%, #f8f1dc 68%, #c9e6c1 68%, #b4d69f 100%)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', background: '#ffe9a8', top: 90, right: 180 + backgroundShift, opacity: 0.9 }} />
        <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: 'absolute' }}>
          <path d="M0 735 Q450 650 900 735 T1920 720 V1080 H0Z" fill="#9bc78a" />
          <path d="M0 850 Q500 780 1000 850 T1920 830 V1080 H0Z" fill="#7eae78" opacity=".65" />
          <g fill="#fff" opacity=".72"><ellipse cx="350" cy="210" rx="120" ry="36" /><ellipse cx="410" cy="195" rx="70" ry="48" /><ellipse cx="1450" cy="290" rx="145" ry="40" /><ellipse cx="1515" cy="270" rx="85" ry="55" /></g>
        </svg>
        <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: 'absolute', overflow: 'visible' }}>
          <Character kind="boy" name="الکس" x={790} scale={0.78} action="wave" />
          <Character kind="girl" name="لوسیا" x={1160} scale={0.78} action="idle" />
        </svg>
        <DialogueCaption speaker="الکس" text="سلام! به دنیای انیمیشن خوش اومدی." startFrame={12} endFrame={145} accentColor="#319b70" fontFamily="Arial, sans-serif" />
      </AbsoluteFill>
    </SceneCamera>
  );
};
