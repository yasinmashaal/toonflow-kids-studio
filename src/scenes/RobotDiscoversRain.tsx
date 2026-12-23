import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

const narration = [
  "To us, rain is ordinary. But to a machine that has only ever understood numbers, one tiny drop can become a mystery.",
  "It watches the water trace a path across the glass. Its blue lens widens. A hand rises, slowly, carefully.",
  "The robot touches the cold window. Outside, the city glows beneath the storm. Beside it, a warm cup sends steam into the air.",
  "Perhaps wonder is not something you are born with. Perhaps it begins when you pause, look closer, and discover the world."
];

const Robot: React.FC<{ frame: number; reach: boolean }> = ({ frame, reach }) => {
  const blink = Math.floor(frame / 95) % 7 === 0 && frame % 95 < 5;
  const arm = reach ? interpolate(frame % 240, [0, 120, 240], [0, -38, -18]) : 0;
  return <g transform="translate(560 930)">
    <ellipse cx="0" cy="480" rx="230" ry="38" fill="#071525" opacity=".28"/>
    <path d="M-125 180 Q-150 270 -135 430 L-105 490 L-35 490 L-15 290 L15 290 L35 490 L110 490 L135 430 Q150 270 125 180Z" fill="url(#porcelain)" stroke="#718493" strokeWidth="12"/>
    <path d="M-125 205 L-185 370 L-145 390 L-70 260 M125 205 L185 350 L145 370 L75 260" fill="none" stroke="url(#steel)" strokeWidth="48" strokeLinecap="round"/>
    <path d={`M125 205 L185 ${330+arm} L255 ${280+arm}`} fill="none" stroke="#c8d2d9" strokeWidth="46" strokeLinecap="round"/>
    <circle cx="185" cy={330+arm} r="25" fill="#596b7b"/><circle cx="255" cy={280+arm} r="19" fill="#dce4e9" stroke="#718493" strokeWidth="8"/>
    <rect x="-155" y="-35" width="310" height="245" rx="110" fill="url(#porcelain)" stroke="#718493" strokeWidth="13"/>
    <rect x="-122" y="12" width="244" height="148" rx="70" fill="#152638"/>
    <ellipse cx="0" cy="84" rx="78" ry={blink?8:62} fill="url(#lensGlow)" opacity=".65"/>
    <ellipse cx="0" cy="84" rx="48" ry={blink?5:34} fill="#28d9ef" opacity=".95"/>
    <ellipse cx="0" cy="84" rx="19" ry={blink?3:17} fill="#d8fbff"/>
    <path d="M-65 -20 Q0 -65 65 -20" fill="none" stroke="#fff" strokeWidth="8" opacity=".8"/>
    <circle cx="-105" cy="80" r="13" fill="#43586b"/><circle cx="105" cy="80" r="13" fill="#43586b"/>
    <rect x="-48" y="205" width="96" height="40" rx="18" fill="#667a89"/>
    <path d="M-95 495 L-125 545 L-30 545 L-15 495 M95 495 L125 545 L30 545 L15 495" fill="#667a89"/>
  </g>;
};

export const RobotDiscoversRain: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / 30;
  const stage = Math.min(3, Math.floor(sec / 10));
  const rain = Array.from({length:42},(_,i)=>({x:(i*173+f*1.6)%1080,y:(i*127+f*7)%1500}));
  const titles = ["A QUIET EVENING","A SMALL MYSTERY","A HUMAN MOMENT","THE DISCOVERY"];
  const lines = [
    "To us, rain is ordinary. But to a machine that has only ever understood numbers, one tiny drop can become a mystery.",
    "It watches the water trace a path across the glass. Its blue lens widens. A hand rises, slowly, carefully.",
    "The robot touches the cold window. Outside, the city glows beneath the storm. Beside it, a warm cup sends steam into the air.",
    "Perhaps wonder is not something you are born with. Perhaps it begins when you pause, look closer, and discover the world."
  ];
  const shot = Math.min(14, Math.floor(f / 80));
  // Fifteen deliberate camera setups across the apartment, window, tabletop and city-facing views.
  const cameraViews = [
    "0 0 1080 1920", "80 180 900 1600", "120 250 760 1350",
    "390 300 560 1000", "610 360 420 750", "420 40 620 1100",
    "0 500 1080 1920", "560 900 480 850", "650 1080 360 640",
    "180 650 720 1280", "300 220 650 1155", "0 300 1080 1920",
    "470 520 520 925", "90 700 900 1600", "0 0 1080 1920"
  ];
  const camera = { viewBox: cameraViews[shot] };
  const fade = interpolate(f % 300, [0,18,282,300],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{backgroundColor:'#091827',fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
    <Audio src={staticFile('robot-narration.wav')} volume={1}/>
    <svg width="100%" height="100%" viewBox={camera.viewBox}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#091a30"/><stop offset=".48" stopColor="#294765"/><stop offset="1" stopColor="#70849a"/></linearGradient>
        <linearGradient id="porcelain" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset=".32" stopColor="#dce5eb"/><stop offset=".7" stopColor="#aab9c5"/><stop offset="1" stopColor="#f4f6f7"/></linearGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#394d60"/><stop offset=".28" stopColor="#d9e3e9"/><stop offset=".52" stopColor="#8295a4"/><stop offset=".78" stopColor="#eef3f6"/><stop offset="1" stopColor="#53697b"/></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c6e7fa" stopOpacity=".15"/><stop offset=".5" stopColor="#9cc8e7" stopOpacity=".02"/><stop offset="1" stopColor="#d9f1ff" stopOpacity=".18"/></linearGradient>
        <radialGradient id="lensGlow"><stop offset="0" stopColor="#e4ffff"/><stop offset=".25" stopColor="#54edff"/><stop offset=".65" stopColor="#12aeca" stopOpacity=".9"/><stop offset="1" stopColor="#12aeca" stopOpacity="0"/></radialGradient>
        <linearGradient id="lamp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc477" stopOpacity=".55"/><stop offset="1" stopColor="#ffc477" stopOpacity="0"/></linearGradient>
        <filter id="blur"><feGaussianBlur stdDeviation="30"/></filter>
        <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
        <filter id="filmGrain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .13"/></feComponentTransfer></filter>
        <filter id="glassBlur"><feGaussianBlur stdDeviation="2.5"/></filter>
      </defs>
      <rect width="1080" height="1920" fill="#101d2b"/>
      <rect x="70" y="180" width="940" height="1120" rx="34" fill="#25394b" stroke="#667e91" strokeWidth="18"/>
      <rect x="100" y="210" width="880" height="1060" rx="18" fill="url(#sky)"/>
      <rect x="100" y="210" width="880" height="1060" rx="18" fill="url(#glass)"/>
      <path d="M100 900 Q300 760 460 900 T980 850 V1270 H100Z" fill="#182c40"/>
      {Array.from({length:16},(_,i)=><g key={i}><rect x={120+i*55} y={870+(i%4)*48} width="30" height={360-(i%4)*45} fill="#213a52"/><rect x={126+i*55} y={910+(i%4)*48} width="8" height="22" fill="#f2bc78" opacity=".7"/></g>)}
      <rect x="520" y="210" width="16" height="1060" fill="#6c8293"/><rect x="100" y="740" width="880" height="15" fill="#6c8293"/>
      {rain.map((p,i)=><path key={i} d={`M${p.x} ${p.y} l-13 35`} stroke="#b8d9ef" strokeWidth="3" opacity=".4"/> )}
      <path d={`M790 430 Q${790+Math.sin(f/20)*16} 510 770 580 Q750 640 790 690`} fill="none" stroke="#d8f3ff" strokeWidth="8" strokeLinecap="round" opacity=".9"/>
      <path d="M165 250 L360 250 L230 690 L165 760Z" fill="#e6f5ff" opacity=".055" filter="url(#glassBlur)"/>
      <path d="M905 270 L940 270 L820 620" fill="none" stroke="#e8f7ff" strokeWidth="5" opacity=".18"/>
      <path d="M520 220 V1260" stroke="#d9efff" strokeWidth="3" opacity=".12"/>
      <circle cx="790" cy="570" r="38" fill="#b7eaff" opacity=".13" filter="url(#blur)"/>
      <rect x="0" y="1300" width="1080" height="620" fill="#172333"/>
      <path d="M0 1300 Q250 1260 520 1320 T1080 1300" fill="none" stroke="#40556a" strokeWidth="8"/>
      <ellipse cx="330" cy="1640" rx="280" ry="80" fill="url(#lamp)"/>
      <path d="M190 1390 L250 1280 L310 1390" fill="none" stroke="#c58b54" strokeWidth="18"/><path d="M250 1280 L250 1190" stroke="#c58b54" strokeWidth="14"/>
      <path d="M185 1190 Q250 1100 315 1190Z" fill="#ffc477"/>
      <g transform="translate(760 1500)">
        <ellipse cx="0" cy="130" rx="110" ry="22" fill="#050d16" opacity=".5"/>
        <path d="M-65 0 H65 L50 110 Q0 145 -50 110Z" fill="#e9e5dd" stroke="#aab4bd" strokeWidth="8"/>
        <path d="M65 20 Q140 5 120 75 Q110 115 52 95" fill="none" stroke="#e9e5dd" strokeWidth="18"/>
        <path d={`M-20 -15 Q-55 -70 -15 -105 M15 -15 Q-15 -85 28 -125`} fill="none" stroke="#fff" strokeWidth="7" opacity=".55"/>
      </g>
      <g transform={stage===0?'translate(0 0)':stage===1?'translate(-35 0)':stage===2?'translate(-70 0)':'translate(-90 0)'}>
        <Robot frame={f} reach={stage>=1}/>
      </g>
      <rect x="0" y="0" width="1080" height="1920" filter="url(#filmGrain)" opacity=".19" pointerEvents="none"/>
      <text x="540" y="120" textAnchor="middle" fill="#d9e8f4" fontSize="28" letterSpacing="9">A SHORT SCI-FI FILM</text>
      <text x="540" y="1740" textAnchor="middle" fill="#fff" fontSize="44" fontWeight="700" letterSpacing="3" opacity={fade}>{titles[stage]}</text>
      <rect x="80" y="1780" width="920" height="110" rx="24" fill="#07121f" opacity=".84"/>
      <text x="540" y="1824" textAnchor="middle" fill="#f3f6fa" fontSize="27" fontWeight="500" opacity={fade}>
        <tspan x="540" dy="0">{lines[stage].slice(0,54)}</tspan>
        <tspan x="540" dy="38">{lines[stage].slice(54,108)}</tspan>
      </text>
    </svg>
  </AbsoluteFill>;
};
