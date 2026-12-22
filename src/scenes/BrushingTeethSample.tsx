import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';

const Bathroom: React.FC = () => {
  const frame = useCurrentFrame();
  const brushing = frame >= 300 && frame < 600;
  const rinse = frame >= 600;
  const bob = Math.sin(frame / 10) * 3;
  const brushAngle = brushing ? Math.sin(frame / 3) * 0.18 : Math.sin(frame / 18) * 0.04;
  const foam = brushing ? interpolate(Math.sin(frame / 7), [-1, 1], [0.35, 0.9]) : 0;
  const sparkle = rinse ? (Math.sin(frame / 8) + 1) / 2 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#d9f0ed' }}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dff5f1" />
            <stop offset="100%" stopColor="#b9dedb" />
          </linearGradient>
          <linearGradient id="sink" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#dce8e7" />
          </linearGradient>
          <pattern id="tiles" width="150" height="90" patternUnits="userSpaceOnUse">
            <rect width="150" height="90" fill="#b9dcda" />
            <path d="M0 0H150V90H0Z" fill="none" stroke="#edf8f5" strokeWidth="7" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#wall)" />
        <rect y="430" width="1920" height="470" fill="url(#tiles)" />
        <rect y="900" width="1920" height="180" fill="#e7dfd1" />
        <path d="M0 900H1920" stroke="#c7bcae" strokeWidth="8" />
        <rect x="45" y="350" width="140" height="340" rx="18" fill="#f7f4ed" />
        <path d="M115 355V685" stroke="#ded8cd" strokeWidth="8" />
        <rect x="1730" y="0" width="190" height="455" fill="#f9fcfb" />
        <path d="M1820 0V455M1730 225H1920" stroke="#d3e2df" strokeWidth="12" />
        <circle cx="960" cy="210" r="205" fill="#a87852" />
        <circle cx="960" cy="210" r="185" fill="#e9f4f1" stroke="#f4e3d1" strokeWidth="16" />
        <path d="M800 240 Q960 90 1120 240" fill="none" stroke="#c8e2de" strokeWidth="8" opacity=".8" />
        {/* Silly mirror monsters */}
        <g transform="translate(870 220)">
          <ellipse cx="0" cy="0" rx="58" ry="48" fill="#a76bc0" />
          {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-38 + i * 19} cy={-37 - Math.sin(i) * 9} r="17" fill="#b987d0" />)}
          <ellipse cx="-18" cy="-5" rx="10" ry="13" fill="white" /><ellipse cx="18" cy="-5" rx="10" ry="13" fill="white" />
          <circle cx="-17" cy="-3" r="5" fill="#302842" /><circle cx="19" cy="-3" r="5" fill="#302842" />
          <path d="M-20 20 Q0 39 22 18" fill="none" stroke="#44264e" strokeWidth="7" strokeLinecap="round" />
        </g>
        <g transform="translate(1045 205)">
          <ellipse cx="0" cy="0" rx="62" ry="50" fill="#f2c84e" />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-42 + i * 17} -38 l-10 -25 l25 14Z`} fill="#f5d76e" />)}
          <ellipse cx="-20" cy="-5" rx="11" ry="14" fill="white" /><ellipse cx="20" cy="-5" rx="11" ry="14" fill="white" />
          <circle cx="-18" cy="-3" r="5" fill="#443b25" /><circle cx="21" cy="-3" r="5" fill="#443b25" />
          <path d="M-23 19 Q0 43 25 17" fill="none" stroke="#76551c" strokeWidth="7" strokeLinecap="round" />
        </g>
        {/* Sink and vanity */}
        <rect x="665" y="735" width="590" height="345" rx="24" fill="#f7f7f2" stroke="#d4dfdc" strokeWidth="8" />
        <path d="M650 640 Q960 575 1270 640 L1240 755 Q960 825 680 755Z" fill="url(#sink)" stroke="#d2dfdc" strokeWidth="10" />
        <ellipse cx="960" cy="678" rx="180" ry="46" fill="#edf6f5" />
        <path d="M960 585V505 Q960 475 988 475 Q1014 475 1014 503V575" fill="none" stroke="#9eaaa8" strokeWidth="24" strokeLinecap="round" />
        <path d="M990 480H1030" stroke="#9eaaa8" strokeWidth="20" strokeLinecap="round" />
        <rect x="1075" y="560" width="70" height="110" rx="15" fill="#8bbac3" />
        <path d="M1110 555V515" stroke="#5d9ca9" strokeWidth="16" strokeLinecap="round" />
        <path d="M700 900H1220" stroke="#d3d9d4" strokeWidth="8" />
        <path d="M960 925V1070M700 925V1070M1220 925V1070" stroke="#e0e5df" strokeWidth="8" />
        <circle cx="930" cy="965" r="10" fill="#a7b3af" /><circle cx="990" cy="965" r="10" fill="#a7b3af" />
        {/* Step stools */}
        <g transform="translate(485 860)">
          <rect x="-160" y="0" width="320" height="55" rx="12" fill="#5b9ab2" />
          <path d="M-130 50V180M130 50V180" stroke="#477f98" strokeWidth="24" />
          <path d="M-150 180H150" stroke="#477f98" strokeWidth="18" />
        </g>
        <g transform="translate(1435 860)">
          <rect x="-160" y="0" width="320" height="55" rx="12" fill="#d88e9c" />
          <path d="M-130 50V180M130 50V180" stroke="#bd7183" strokeWidth="24" />
          <path d="M-150 180H150" stroke="#bd7183" strokeWidth="18" />
        </g>
        {/* Alex and Lucia */}
        <g transform={`translate(0 ${350 + bob})`}>
          <Character kind="boy" name="" x={485} scale={0.65} />
          <Character kind="girl" name="" x={1435} scale={0.65} />
        </g>
        {/* Toothbrushes, animated at their mouths */}
        <g transform={`translate(0 ${bob})`}>
          <g transform={`translate(585 610) rotate(${-18 + brushAngle * 57})`}>
            <rect x="-12" y="-120" width="24" height="135" rx="12" fill="#3195c4" />
            <rect x="-18" y="-145" width="36" height="42" rx="9" fill="#e9f8ff" />
            <path d="M-12 -138H12M-12 -127H12" stroke="#73b9d7" strokeWidth="5" />
          </g>
          <g transform={`translate(1335 610) rotate(${18 - brushAngle * 57})`}>
            <rect x="-12" y="-120" width="24" height="135" rx="12" fill="#e78ba9" />
            <rect x="-18" y="-145" width="36" height="42" rx="9" fill="#fff1f6" />
            <path d="M-12 -138H12M-12 -127H12" stroke="#e9a6bd" strokeWidth="5" />
          </g>
        </g>
        {/* Gentle foam puffs during brushing */}
        {brushing && [0,1,2,3,4,5].map((n) => (
          <circle key={n} cx={650 + n * 15} cy={570 - Math.sin(frame / 5 + n) * 12} r={8 + foam * 9} fill="white" opacity={foam} />
        ))}
        {brushing && [0,1,2,3,4,5].map((n) => (
          <circle key={n} cx={1265 + n * 15} cy={570 - Math.sin(frame / 5 + n + 1) * 12} r={8 + foam * 9} fill="white" opacity={foam} />
        ))}
        {/* Water stream during rinse */}
        {rinse && <g opacity={0.45 + sparkle * 0.4}>
          <path d="M1110 580 Q1095 615 1110 645 Q1125 615 1110 580Z" fill="#74cce8" />
          <path d="M1090 700l-12 20M1130 700l12 20M960 610l-10 18" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        </g>}
        {rinse && Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${760 + i * 35} ${510 + Math.sin(frame / 9 + i) * 18} l8 -12 l8 12 l-8 12Z`} fill="#fff7b2" opacity={sparkle} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const BrushingTeethSample: React.FC = () => <Bathroom />;
