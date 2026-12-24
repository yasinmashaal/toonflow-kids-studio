import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Character, MouthCue } from '../components/Character';

const alexCues: MouthCue[] = [
  { frame: 0, shape: 'closed' }, { frame: 8, shape: 'wide' }, { frame: 14, shape: 'small' },
  { frame: 20, shape: 'round' }, { frame: 27, shape: 'teeth' }, { frame: 34, shape: 'closed' },
  { frame: 42, shape: 'wide' }, { frame: 49, shape: 'small' }, { frame: 56, shape: 'round' },
  { frame: 64, shape: 'closed' }, { frame: 72, shape: 'teeth' }, { frame: 80, shape: 'closed' },
];
const luciaCues: MouthCue[] = [
  { frame: 90, shape: 'closed' }, { frame: 98, shape: 'round' }, { frame: 105, shape: 'wide' },
  { frame: 112, shape: 'small' }, { frame: 120, shape: 'teeth' }, { frame: 128, shape: 'closed' },
  { frame: 136, shape: 'wide' }, { frame: 143, shape: 'round' }, { frame: 151, shape: 'small' },
  { frame: 160, shape: 'closed' }, { frame: 168, shape: 'teeth' }, { frame: 176, shape: 'closed' },
];

export const CharacterActingDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const turn = frame < 90 ? 0 : frame < 180 ? 1 : frame < 270 ? 2 : 3;
  const cameraScale = interpolate(frame, [0, 90, 180, 270, 360], [1, 1.035, 1.02, 1.05, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const alexAction = turn === 2 ? 'celebrate' : turn === 3 ? 'walk' : turn === 0 ? 'talk' : 'idle';
  const luciaAction = turn === 1 ? 'talk' : turn === 2 ? 'wave' : turn === 3 ? 'walk' : 'idle';
  const alexSpeaking = turn === 0;
  const luciaSpeaking = turn === 1;
  const alexExpression = turn === 0 ? 'excited' : turn === 1 ? 'curious' : turn === 2 ? 'happy' : 'focused';
  const luciaExpression = turn === 1 ? 'happy' : turn === 0 ? 'curious' : turn === 2 ? 'excited' : 'focused';

  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#cfe9ff 0%,#f8f2e7 65%,#b5d99e 65%,#8fbd83 100%)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: 250, height: 250, borderRadius: '50%', background: '#ffe6a1', top: 90, right: 180, opacity: 0.9 }} />
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(960 540) scale(${cameraScale}) translate(-960 -540)`}>
          <path d="M0 760 Q450 650 900 735 T1920 720 V1080 H0Z" fill="#9bc78a" />
          <path d="M0 870 Q500 800 1000 860 T1920 840 V1080 H0Z" fill="#78aa72" opacity=".7" />
          <g opacity=".8" fill="#fff"><ellipse cx="350" cy="210" rx="120" ry="36"/><ellipse cx="410" cy="195" rx="70" ry="48"/><ellipse cx="1450" cy="290" rx="145" ry="40"/></g>
          <Character kind="boy" name="الکس" x={700} y={0} scale={0.78} action={alexAction} expression={alexExpression} speaking={alexSpeaking} mouthCues={alexCues} gazeX={turn === 1 ? 12 : 0} />
          <Character kind="girl" name="لوسیا" x={1220} y={0} scale={0.78} action={luciaAction} expression={luciaExpression} speaking={luciaSpeaking} mouthCues={luciaCues} gazeX={turn === 0 ? -12 : 0} />
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 90, right: 90, bottom: 55, borderRadius: 28, padding: '22px 34px', background: 'rgba(255,255,255,.94)', color: '#365575', textAlign: 'center', fontSize: 32, fontWeight: 800, boxShadow: '0 12px 35px rgba(48,75,105,.14)' }}>
        {turn === 0 ? 'Alex: Hello! Let’s explore and learn together.' : turn === 1 ? 'Lucia: I have an idea. Let’s try it!' : turn === 2 ? 'Great teamwork! We did it!' : 'Let’s move on to our next adventure.'}
      </div>
      <div style={{ position: 'absolute', top: 42, left: 55, padding: '14px 26px', borderRadius: 24, background: 'rgba(255,255,255,.88)', color: '#4d6e91', fontSize: 22, fontWeight: 900 }}>
        TOONFLOW • CHARACTER ACTING TEST
      </div>
    </AbsoluteFill>
  );
};
