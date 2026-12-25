import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CharacterPerformance, PerformanceKeyframe } from '../components/CharacterPerformance';
import { MouthCue } from '../components/Character';

const alexCues: MouthCue[] = [
  { frame: 0, shape: 'closed' }, { frame: 7, shape: 'wide' }, { frame: 13, shape: 'small' },
  { frame: 19, shape: 'round' }, { frame: 26, shape: 'teeth' }, { frame: 33, shape: 'closed' },
  { frame: 41, shape: 'wide' }, { frame: 48, shape: 'small' }, { frame: 55, shape: 'round' },
  { frame: 63, shape: 'closed' }, { frame: 71, shape: 'teeth' }, { frame: 80, shape: 'closed' },
];
const luciaCues: MouthCue[] = [
  { frame: 90, shape: 'closed' }, { frame: 97, shape: 'round' }, { frame: 104, shape: 'wide' },
  { frame: 111, shape: 'small' }, { frame: 119, shape: 'teeth' }, { frame: 127, shape: 'closed' },
  { frame: 135, shape: 'wide' }, { frame: 142, shape: 'round' }, { frame: 150, shape: 'small' },
  { frame: 159, shape: 'closed' }, { frame: 167, shape: 'teeth' }, { frame: 176, shape: 'closed' },
];

const alexPerformance: PerformanceKeyframe[] = [
  { frame: 0, action: 'talk', expression: 'excited', speaking: true, gazeX: 0, mouthCues: alexCues },
  { frame: 90, action: 'idle', expression: 'curious', speaking: false, gazeX: 12 },
  { frame: 180, action: 'reach', expression: 'focused', speaking: false, gazeX: 0, heldProp: 'book', propMotion: 'pickup' },
  { frame: 210, action: 'present', expression: 'happy', speaking: false, gazeX: 0, heldProp: 'book', propMotion: 'hold' },
  { frame: 240, action: 'reach', expression: 'focused', speaking: false, gazeX: 0, heldProp: 'book', propMotion: 'release' },
  { frame: 270, action: 'walk', expression: 'focused', speaking: false, gazeX: 0, heldProp: undefined },
];
const luciaPerformance: PerformanceKeyframe[] = [
  { frame: 0, action: 'idle', expression: 'curious', speaking: false, gazeX: -12 },
  { frame: 90, action: 'talk', expression: 'happy', speaking: true, gazeX: 0, mouthCues: luciaCues },
  { frame: 180, action: 'reach', expression: 'curious', speaking: false, gazeX: 0, heldProp: 'flower', propMotion: 'pickup' },
  { frame: 210, action: 'present', expression: 'excited', speaking: false, gazeX: 0, heldProp: 'flower', propMotion: 'hold' },
  { frame: 240, action: 'reach', expression: 'focused', speaking: false, gazeX: 0, heldProp: 'flower', propMotion: 'release' },
  { frame: 255, action: 'clap', expression: 'excited', speaking: false, gazeX: 0, heldProp: undefined },
  { frame: 210, action: 'wave', expression: 'excited', speaking: false, gazeX: 0, heldProp: undefined },
  { frame: 270, action: 'walk', expression: 'focused', speaking: false, gazeX: 0 },
];

const shotText = [
  { title: 'SHOT 01 • THE INVITATION', line: 'Alex: Hello! Let’s explore and learn together.' },
  { title: 'SHOT 02 • LUCIA HAS AN IDEA', line: 'Lucia: I have an idea. Let’s try it!' },
  { title: 'SHOT 03 • TEAMWORK', line: 'Great teamwork! We did it!' },
  { title: 'SHOT 04 • THE NEXT ADVENTURE', line: 'Let’s move on to our next adventure.' },
];

export const CharacterActingDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const shot = Math.min(3, Math.floor(frame / 90));
  const localFrame = frame - shot * 90;
  const cameraScale = interpolate(localFrame, [0, 45, 90], [1, 1.035, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cameraX = shot === 1 ? interpolate(localFrame, [0, 90], [0, -35]) : shot === 2 ? interpolate(localFrame, [0, 90], [-35, 25]) : 0;
  const background = shot === 2 ? '#f8efd9' : shot === 3 ? '#dcefe4' : '#cfe9ff';

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg,${background} 0%,#f8f2e7 65%,#b5d99e 65%,#8fbd83 100%)`, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: 250, height: 250, borderRadius: '50%', background: '#ffe6a1', top: 90, right: 180, opacity: 0.9 }} />
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <g transform={`translate(${960 + cameraX} 540) scale(${cameraScale}) translate(-960 -540)`}>
          <path d="M0 760 Q450 650 900 735 T1920 720 V1080 H0Z" fill="#9bc78a" />
          <path d="M0 870 Q500 800 1000 860 T1920 840 V1080 H0Z" fill="#78aa72" opacity=".7" />
          <g opacity=".8" fill="#fff"><ellipse cx="350" cy="210" rx="120" ry="36"/><ellipse cx="410" cy="195" rx="70" ry="48"/><ellipse cx="1450" cy="290" rx="145" ry="40"/></g>
          {shot === 2 && <g><path d="M280 720 Q400 500 520 720 M1400 720 Q1520 500 1640 720" stroke="#6eaa78" strokeWidth="28" fill="none"/><circle cx="400" cy="510" r="48" fill="#f3a5bd"/><circle cx="1520" cy="510" r="48" fill="#f4d276"/></g>}
          <CharacterPerformance kind="boy" name="الکس" x={700} y={0} scale={0.78} keyframes={alexPerformance} />
          <CharacterPerformance kind="girl" name="لوسیا" x={1220} y={0} scale={0.78} keyframes={luciaPerformance} />
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 90, right: 90, bottom: 55, borderRadius: 28, padding: '22px 34px', background: 'rgba(255,255,255,.94)', color: '#365575', textAlign: 'center', fontSize: 32, fontWeight: 800, boxShadow: '0 12px 35px rgba(48,75,105,.14)' }}>
        {shotText[shot].line}
      </div>
      <div style={{ position: 'absolute', top: 42, left: 55, padding: '14px 26px', borderRadius: 24, background: 'rgba(255,255,255,.88)', color: '#4d6e91', fontSize: 22, fontWeight: 900 }}>
        TOONFLOW • {shotText[shot].title}
      </div>
      <div style={{ position: 'absolute', top: 45, right: 55, color: '#4d6e91', fontSize: 18, fontWeight: 800 }}>
        {String(Math.floor(frame / 30)).padStart(2, '0')}s / 12s
      </div>
    </AbsoluteFill>
  );
};
