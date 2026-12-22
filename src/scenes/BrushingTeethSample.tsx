import React from 'react';
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';

const VOICE_URL = 'https://www.aidocmaker.com/g0/audio?name=50a696cba5b34ffaac616a5bca5cedd3';

export const BrushingTeethSample: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 900], [1, 1.075]);
  const drift = Math.sin(frame / 90) * 7;
  const sparkle = (Math.sin(frame / 8) + 1) / 2;

  return (
    <AbsoluteFill style={{ backgroundColor: '#d9f0ed', overflow: 'hidden' }}>
      <Audio src={VOICE_URL} volume={1} />
      <Img
        src={staticFile('alex-lucia-reference.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom}) translateY(${drift}px)`,
        }}
      />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(10,35,45,.04), transparent 55%, rgba(10,35,45,.12))' }} />
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {Array.from({ length: 14 }, (_, i) => {
          const x = (i * 173 + 90) % 1920;
          const y = 180 + ((i * 127 + frame * (0.35 + (i % 3) * 0.12)) % 760);
          const r = 5 + (i % 4) * 3;
          return <g key={i} opacity={0.18 + sparkle * 0.22}>
            <circle cx={x} cy={y} r={r} fill="#ffffff" />
            <circle cx={x} cy={y} r={r + 7} fill="none" stroke="#baf4ed" strokeWidth="2" />
          </g>;
        })}
        {frame > 600 && Array.from({ length: 8 }, (_, i) => {
          const x = 690 + i * 75;
          const y = 330 + Math.sin(frame / 12 + i) * 22;
          return <path key={i} d={`M${x} ${y-12} l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4Z`} fill="#fff6ad" opacity={sparkle} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
