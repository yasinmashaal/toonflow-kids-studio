import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';

const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const captions = [
  { start: 0, end: 175, who: 'ALEX', text: "Hi, friends! Today we're learning how to brush our teeth." },
  { start: 175, end: 355, who: 'ALEX', text: 'Use just a tiny, pea-sized dot of toothpaste.' },
  { start: 355, end: 535, who: 'ALEX', text: 'Brush the outside, then the inside of every tooth.' },
  { start: 535, end: 720, who: 'LUCIA', text: 'Hold your toothbrush softly and use little circles.' },
  { start: 720, end: 910, who: 'LUCIA', text: "Don't forget your back teeth and the gumline!" },
  { start: 910, end: 1120, who: 'LUCIA', text: 'When you finish, spit, then rinse your toothbrush.' },
  { start: 1120, end: 1370, who: 'ALEX & LUCIA', text: 'Great job! Brush gently for two minutes, twice a day.' },
  { start: 1370, end: 1800, who: 'ALEX & LUCIA', text: 'Keep smiling, little stars!' },
];

export const BrushingTeethSample: React.FC = () => {
  const frame = useCurrentFrame();
  const cameraZoom = interpolate(frame, [0, 360, 720, 1080, 1440, 1800], [1, 1.08, 1.14, 1.08, 1.12, 1], clamp);
  const cameraX = interpolate(frame, [0, 360, 720, 1080, 1440, 1800], [0, -85, 95, 0, -45, 0], clamp);
  const cameraY = interpolate(frame, [0, 360, 720, 1080, 1440, 1800], [0, -12, -18, 0, -10, 0], clamp);
  const active = captions.find(c => frame >= c.start && frame < c.end) ?? captions[captions.length - 1];
  const isAlex = active.who === 'ALEX';
  const isLucia = active.who === 'LUCIA';
  const brushing = frame > 160 && frame < 1120;
  const foam = interpolate(frame, [260, 440, 1040, 1190], [0, 1, 1, 0], clamp);
  const sparkle = interpolate(frame, [1120, 1240, 1800], [0, 1, 0.65], clamp);
  const pulse = 0.5 + Math.sin(frame / 22) * 0.12;
  const label = frame < 360 ? 'HELLO, LITTLE STARS!' : frame < 720 ? 'ALEX SHOWS US' : frame < 1120 ? 'LUCIA SHOWS US' : frame < 1440 ? 'CLEAN & SHINY!' : 'BRUSH TWICE A DAY!';

  return (
    <AbsoluteFill style={{ backgroundColor: '#f9d6e5', overflow: 'hidden' }}>
      <Audio src={staticFile('final-audio.mp3')} volume={1} />
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fff1f7"/><stop offset="100%" stopColor="#f4c4d9"/></linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fff7fa"/><stop offset="100%" stopColor="#e9b9cf"/></linearGradient>
          <linearGradient id="mirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#faffff"/><stop offset="100%" stopColor="#d7f4f3"/></linearGradient>
          <radialGradient id="glow"><stop offset="0%" stopColor="#fffbd0" stopOpacity=".9"/><stop offset="100%" stopColor="#fffbd0" stopOpacity="0"/></radialGradient>
          <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
        </defs>
        <g transform={`translate(960 540) scale(${cameraZoom}) translate(-960 -540) translate(${cameraX} ${cameraY})`}>
          <rect width="1920" height="1080" fill="url(#wall)"/>
          {Array.from({length:10},(_,i)=><path key={i} d={`M${i*220} 0 V790`} stroke="#fff" strokeOpacity=".2" strokeWidth="3"/>)}
          <rect y="790" width="1920" height="290" fill="url(#floor)"/>
          <path d="M0 790 H1920" stroke="#fff" strokeWidth="8" opacity=".65"/>
          <ellipse cx="960" cy="820" rx="760" ry="70" fill="#b86d91" opacity=".16" filter="url(#shadow)"/>
          <rect x="650" y="72" width="620" height="365" rx="52" fill="#d8f1ef" stroke="#fff" strokeWidth="22"/>
          <rect x="674" y="96" width="572" height="317" rx="35" fill="url(#mirror)"/>
          <path d="M710 340 Q900 120 1190 135" fill="none" stroke="#fff" strokeWidth="24" opacity=".45"/>
          <rect x="805" y="447" width="320" height="18" rx="9" fill="#8bbbc0"/>
          <rect x="710" y="464" width="510" height="38" rx="18" fill="#f8ffff"/>
          <path d="M825 500 Q960 520 1095 500 L1070 545 Q960 570 850 545Z" fill="#8cc7d0"/>
          <ellipse cx="960" cy="520" rx="112" ry="18" fill="#e9ffff"/>
          <path d="M910 540 Q960 600 1010 540" fill="none" stroke="#6faab5" strokeWidth="16" strokeLinecap="round"/>
          <path d="M960 600 V690" stroke="#75aeb8" strokeWidth="20" strokeLinecap="round"/>
          <g><rect x="355" y="570" width="110" height="105" rx="18" fill="#fff"/><rect x="370" y="585" width="80" height="75" rx="12" fill="#a5dce0"/><rect x="1450" y="565" width="110" height="110" rx="18" fill="#fff"/><rect x="1465" y="580" width="80" height="80" rx="12" fill="#f5c5d0"/></g>
          <g>
            <ellipse cx="575" cy="865" rx="190" ry="32" fill="#5b8491" opacity=".18"/>
            <rect x="455" y="670" width="245" height="35" rx="17" fill="#e98fb5"/><path d="M485 700 L500 850 M670 700 L650 850" stroke="#c96f94" strokeWidth="22" strokeLinecap="round"/>
            <rect x="1160" y="670" width="245" height="35" rx="17" fill="#e98f9d"/><path d="M1190 700 L1205 850 M1375 700 L1355 850" stroke="#c96f83" strokeWidth="22" strokeLinecap="round"/>
          </g>
          <g transform="translate(560 295) scale(.48)"><Character kind="boy" x={0} scale={1} action={brushing ? 'brush' : frame > 1370 ? 'wave' : 'idle'}/></g>
          <g transform="translate(1335 295) scale(.48)"><Character kind="girl" x={0} scale={1} action={brushing ? 'brush' : frame > 1370 ? 'wave' : 'idle'}/></g>
          {brushing && <g>
            <g transform={`translate(${650+Math.sin(frame/7)*15} ${505+Math.cos(frame/8)*8}) rotate(-28)`}><rect x="-9" y="-75" width="18" height="132" rx="9" fill="#ffcf58" stroke="#fff" strokeWidth="4"/><rect x="-16" y="-91" width="32" height="27" rx="8" fill="#fff"/></g>
            <g transform={`translate(${1425-Math.sin(frame/7)*11} ${500+Math.cos(frame/8)*8}) rotate(24)`} opacity={frame>700?1:.18}><rect x="-9" y="-75" width="18" height="132" rx="9" fill="#ec91a3" stroke="#fff" strokeWidth="4"/><rect x="-16" y="-91" width="32" height="27" rx="8" fill="#fff"/></g>
          </g>}
          {Array.from({length:24},(_,i)=>{const x=390+(i*83)%1150;const y=520+((i*71+frame*1.1)%300);return <circle key={i} cx={x} cy={y} r={5+(i%4)*3} fill="#fff" opacity={foam*(.2+(i%3)*.1)}/>;})}
          <g opacity={sparkle}>{Array.from({length:22},(_,i)=>{const x=350+(i*137)%1220;const y=170+((i*83)%500)+Math.sin(frame/12+i)*14;return <path key={i} d={`M${x} ${y-15} l5 11 12 4 -12 5 -5 12 -5 -12 -12 -5 12 -4Z`} fill="#fff5a8" stroke="#fff" strokeWidth="2"/>;})}<circle cx="960" cy="390" r="310" fill="url(#glow)" opacity=".25"/></g>
        </g>
        <g opacity=".95"><rect x="72" y="55" width="440" height="78" rx="39" fill="#fff" fillOpacity=".82"/><text x="292" y="105" textAnchor="middle" fontSize="29" fontWeight="800" letterSpacing="2" fill="#a94d78">{label}</text></g>
        <g><rect x="170" y="875" width="1580" height="150" rx="38" fill="#fff" fillOpacity=".91" stroke="#f3a9c8" strokeWidth="5"/>
          <rect x="205" y="895" width="240" height="42" rx="21" fill={isAlex?'#d7f2e7':isLucia?'#ffe1eb':'#f6e5b4'}/>
          <text x="325" y="924" textAnchor="middle" fontSize="23" fontWeight="800" fill="#7d4965">{active.who}</text>
          <text x="960" y="982" textAnchor="middle" fontSize="36" fontWeight="700" fill="#65445a">{active.text}</text>
        </g>
        <path d={`M0 1060 H${1920*pulse}`} stroke="#fff" strokeWidth="7" opacity=".7"/>
      </svg>
    </AbsoluteFill>
  );
};
