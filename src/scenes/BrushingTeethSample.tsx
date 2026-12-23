import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';

const VOICE_URL = staticFile('final-audio.mp3');
const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

export const BrushingTeethSample: React.FC = () => {
  const frame = useCurrentFrame() / 2;
  const cameraZoom = interpolate(frame, [0, 145, 290, 430, 620, 760, 899], [1, 1.18, 1.22, 1.02, 1.13, 1.08, 1], clamp);
  const cameraX = interpolate(frame, [0, 145, 290, 430, 620, 760, 899], [0, -235, 260, 0, -70, 120, 0], clamp);
  const cameraY = interpolate(frame, [0, 145, 290, 430, 620, 760, 899], [0, -35, -20, 0, -20, 10, 0], clamp);
  const lightPulse = 0.5 + Math.sin(frame / 28) * 0.12;
  const brushX = Math.sin(frame / 2.8) * 15;
  const brushY = Math.cos(frame / 3.2) * 8;
  const foam = interpolate(frame, [250, 420, 650, 760], [0, 1, 0.9, 0], clamp);
  const stars = interpolate(frame, [620, 680, 850], [0, 1, 0], clamp);
  const shotLabel = frame < 145 ? 'GOOD MORNING!' : frame < 290 ? 'ALEX SHOWS HOW' : frame < 430 ? 'LUCIA HAS A TURN' : frame < 620 ? 'BRUSH EVERY SIDE' : frame < 760 ? 'SPARKLING SMILES' : 'TWICE A DAY!';

  return (
    <AbsoluteFill style={{ backgroundColor: '#f9d6e5', overflow: 'hidden' }}>
      <Audio src={VOICE_URL} volume={1} />
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffeaf2" />
            <stop offset="100%" stopColor="#f2b9d1" />
          </linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbeaf0" />
            <stop offset="100%" stopColor="#eabbd0" />
          </linearGradient>
          <linearGradient id="mirror" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#faffff" />
            <stop offset="100%" stopColor="#f2bfd5" />
          </linearGradient>
          <radialGradient id="glow"><stop offset="0%" stopColor="#fffbd0" stopOpacity=".85"/><stop offset="100%" stopColor="#fffbd0" stopOpacity="0"/></radialGradient>
          <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        <g transform={`translate(960 540) scale(${cameraZoom}) translate(-960 -540) translate(${cameraX} ${cameraY})`}>
          <rect width="1920" height="1080" fill="url(#wall)" />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 220} 0 V790`} stroke="#ffffff" strokeOpacity=".14" strokeWidth="3" />)}
          <rect y="790" width="1920" height="290" fill="url(#floor)" />
          <path d="M0 790 H1920" stroke="#fff" strokeWidth="8" opacity=".55" />
          <ellipse cx="960" cy="790" rx="760" ry="80" fill="#c77f9b" opacity=".15" filter="url(#softShadow)" />

          <rect x="650" y="72" width="620" height="365" rx="52" fill="#eaf9f8" stroke="#ffffff" strokeWidth="22" />
          <rect x="674" y="96" width="572" height="317" rx="35" fill="url(#mirror)" />
          <path d="M710 340 Q900 120 1190 135" fill="none" stroke="#fff" strokeWidth="24" opacity=".35" />
          <circle cx="1195" cy="135" r="13" fill="#fff" opacity=".8" />
          <rect x="805" y="447" width="320" height="18" rx="9" fill="#8bbbc0" />
          <rect x="710" y="464" width="510" height="38" rx="18" fill="#f8ffff" />
          <path d="M825 500 Q960 520 1095 500 L1070 545 Q960 570 850 545Z" fill="#8cc7d0" />
          <ellipse cx="960" cy="520" rx="112" ry="18" fill="#e9ffff" />
          <path d="M910 540 Q960 600 1010 540" fill="none" stroke="#6faab5" strokeWidth="16" strokeLinecap="round" />
          <path d="M960 600 V690" stroke="#75aeb8" strokeWidth="20" strokeLinecap="round" />

          <g opacity=".95">
            <rect x="355" y="570" width="110" height="105" rx="18" fill="#fff" />
            <rect x="370" y="585" width="80" height="75" rx="12" fill="#a5dce0" />
            <path d="M395 590 Q410 560 425 590" stroke="#fff" strokeWidth="8" fill="none" />
            <rect x="1450" y="565" width="110" height="110" rx="18" fill="#fff" />
            <rect x="1465" y="580" width="80" height="80" rx="12" fill="#f5c5d0" />
          </g>

          <g>
            <ellipse cx="575" cy="865" rx="190" ry="32" fill="#5b8491" opacity=".18" />
            <rect x="455" y="670" width="245" height="35" rx="17" fill="#e98fb5" />
            <path d="M485 700 L500 850 M670 700 L650 850" stroke="#c96f94" strokeWidth="22" strokeLinecap="round" />
            <rect x="1160" y="670" width="245" height="35" rx="17" fill="#e98f9d" />
            <path d="M1190 700 L1205 850 M1375 700 L1355 850" stroke="#c96f83" strokeWidth="22" strokeLinecap="round" />
          </g>

          <g transform="translate(560 295) scale(.48)">
            <Character kind="boy" x={0} scale={1} action={frame > 155 && frame < 770 ? 'brush' : frame >= 770 ? 'wave' : 'idle'} />
          </g>
          <g transform="translate(1335 295) scale(.48)">
            <Character kind="girl" x={0} scale={1} action={frame > 290 && frame < 770 ? 'brush' : frame >= 770 ? 'wave' : 'idle'} />
          </g>

          {frame > 135 && frame < 770 && (
            <>
              <g transform={`translate(${650 + brushX} ${505 + brushY}) rotate(-28)`}>
                <rect x="-9" y="-75" width="18" height="132" rx="9" fill="#ffcf58" stroke="#fff" strokeWidth="4" />
                <rect x="-16" y="-91" width="32" height="27" rx="8" fill="#fff" />
                {Array.from({length:5},(_,i)=><path key={i} d={`M${-12+i*6} -88 v18`} stroke="#e88fb5" strokeWidth="3"/>)}
              </g>
              <g transform={`translate(${1425 - brushX*.7} ${500 + brushY}) rotate(24)`} opacity={frame > 285 ? 1 : .15}>
                <rect x="-9" y="-75" width="18" height="132" rx="9" fill="#ec91a3" stroke="#fff" strokeWidth="4" />
                <rect x="-16" y="-91" width="32" height="27" rx="8" fill="#fff" />
                {Array.from({length:5},(_,i)=><path key={i} d={`M${-12+i*6} -88 v18`} stroke="#75c8d0" strokeWidth="3"/>)}
              </g>
            </>
          )}

          {Array.from({length:18},(_,i)=>{
            const x=420+(i*113)%1100;
            const y=520+((i*71+frame*1.6)%310);
            const r=5+(i%4)*4;
            return <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={foam*(.18+(i%3)*.1)} />;
          })}

          {frame > 590 && (
            <g opacity={stars}>
              {Array.from({length:16},(_,i)=>{
                const x=390+(i*137)%1140;
                const y=220+((i*83)%490)+Math.sin(frame/10+i)*13;
                return <path key={i} d={`M${x} ${y-15} l5 11 12 4 -12 5 -5 12 -5 -12 -12 -5 12 -4Z`} fill="#fff5a8" stroke="#fff" strokeWidth="2" />;
              })}
              <circle cx="960" cy="360" r="300" fill="url(#glow)" opacity=".28" />
            </g>
          )}

          <g opacity={interpolate(frame,[590,640,760],[0,1,0],clamp)}>
            <g transform={`translate(840 ${590+Math.sin(frame/8)*10})`}>
              <ellipse cx="0" cy="0" rx="46" ry="39" fill="#a8e7d5" stroke="#fff" strokeWidth="7" />
              <circle cx="-15" cy="-7" r="7" fill="#34495e"/><circle cx="15" cy="-7" r="7" fill="#34495e"/>
              <path d="M-12 12 Q0 25 12 12" stroke="#477f70" strokeWidth="5" fill="none" strokeLinecap="round"/>
              <path d="M-35 -35 l-12 -22 M35 -35 l12 -22" stroke="#a8e7d5" strokeWidth="9" strokeLinecap="round"/>
            </g>
            <g transform={`translate(1080 ${610+Math.sin(frame/7+1)*12})`}>
              <ellipse cx="0" cy="0" rx="42" ry="36" fill="#ffd1a5" stroke="#fff" strokeWidth="7" />
              <circle cx="-13" cy="-6" r="7" fill="#34495e"/><circle cx="13" cy="-6" r="7" fill="#34495e"/>
              <path d="M-11 12 Q0 21 11 12" stroke="#a66c48" strokeWidth="5" fill="none" strokeLinecap="round"/>
              <path d="M-29 -30 l-12 -20 M29 -30 l12 -20" stroke="#ffd1a5" strokeWidth="9" strokeLinecap="round"/>
            </g>
          </g>
        </g>

        <rect width="1920" height="1080" fill="none" stroke="#ffffff" strokeOpacity=".18" strokeWidth="18" />
        <rect x="0" y="0" width="1920" height="130" fill="url(#wall)" opacity=".0" />
        <g opacity=".9">
          <rect x="72" y="62" width="390" height="72" rx="36" fill="#ffffff" fillOpacity=".76" />
          <text x="267" y="108" textAnchor="middle" fontSize="29" fontWeight="800" letterSpacing="3" fill="#a94d78">{shotLabel}</text>
        </g>
        <rect x="0" y="1010" width="1920" height="70" fill="#8d4668" opacity=".08" />
        <path d={`M0 1010 H${1920*lightPulse}`} stroke="#fff4ba" strokeWidth="7" opacity=".7" />
      </svg>
    </AbsoluteFill>
  );
};
