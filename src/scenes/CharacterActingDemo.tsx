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
  { frame: 90, action: 'idle', expression: 'curious', speaking: false, gazeX: 28 },
  { frame: 180, action: 'reach', expression: 'focused', speaking: false, gazeX: 48 },
  { frame: 210, action: 'present', expression: 'happy', speaking: false, gazeX: 48 },
  { frame: 240, action: 'wave', expression: 'excited', speaking: false, gazeX: 48 },
  { frame: 270, action: 'clap', expression: 'excited', speaking: false, gazeX: 0 },
  { frame: 300, action: 'walk', expression: 'focused', speaking: false, gazeX: 0 },
];
const luciaPerformance: PerformanceKeyframe[] = [
  { frame: 0, action: 'idle', expression: 'curious', speaking: false, gazeX: -12 },
  { frame: 90, action: 'talk', expression: 'happy', speaking: true, gazeX: 0, mouthCues: luciaCues },
  { frame: 180, action: 'think', expression: 'curious', speaking: false, gazeX: -48 },
  { frame: 210, action: 'reach', expression: 'focused', speaking: false, gazeX: -48 },
  { frame: 240, action: 'reach', expression: 'focused', speaking: false, gazeX: -48 },
  { frame: 270, action: 'present', expression: 'excited', speaking: false, gazeX: 0 },
  { frame: 300, action: 'clap', expression: 'excited', speaking: false, gazeX: 0 },
  { frame: 330, action: 'walk', expression: 'focused', speaking: false, gazeX: 0 },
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
          {frame >= 180 && frame < 300 && (() => {
            const handoffX = frame < 225
              ? interpolate(frame, [180, 225], [790, 960], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : interpolate(frame, [225, 270], [960, 1120], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const handoffY = frame < 225
              ? interpolate(frame, [180, 202, 225], [445, 390, 410], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : interpolate(frame, [225, 247, 270], [410, 390, 445], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const tilt = interpolate(frame, [180, 225, 270], [-10, 8, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <g transform={"translate(" + handoffX + " " + handoffY + ") rotate(" + tilt + ")"} filter="drop-shadow(0 9px 5px rgba(45,55,70,.18))">
              <path d="M-48 -34 Q-23 -47 0 -34 V34 Q-24 20 -48 34Z" fill="#f3cf72" stroke="#a77c43" strokeWidth="4" />
              <path d="M0 -34 Q24 -47 48 -34 V34 Q24 20 0 34Z" fill="#f8dfa0" stroke="#a77c43" strokeWidth="4" />
              <path d="M0 -34 V34" stroke="#fff4d5" strokeWidth="4" />
              <path d="M-34 -18 Q-20 -24 -8 -18 M9 -18 Q22 -24 35 -18" stroke="#c28c4c" strokeWidth="3" fill="none" />
            </g>;
          })()}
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
