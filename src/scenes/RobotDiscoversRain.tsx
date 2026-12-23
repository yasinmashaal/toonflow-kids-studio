import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

const shots = [
  { place: 'APARTMENT • WIDE ESTABLISHING', camera: '0 0 1080 1920', location: 0 },
  { place: 'LIVING ROOM • LOW ANGLE', camera: '0 280 1080 1500', location: 0 },
  { place: 'WINDOW • EXTREME CLOSE-UP', camera: '520 250 520 850', location: 0 },
  { place: 'ROBOT • OVER THE SHOULDER', camera: '280 380 720 1280', location: 0 },
  { place: 'COFFEE TABLE • INSERT', camera: '560 1120 480 700', location: 0 },
  { place: 'BALCONY • SIDE PROFILE', camera: '0 120 1080 1600', location: 1 },
  { place: 'BALCONY • LOOKING OUT', camera: '0 0 1080 1500', location: 1 },
  { place: 'STAIRWELL • HIGH ANGLE', camera: '80 180 900 1500', location: 2 },
  { place: 'BUILDING ENTRANCE • TRACKING', camera: '0 350 1080 1500', location: 3 },
  { place: 'RAINY STREET • WIDE', camera: '0 0 1080 1920', location: 3 },
  { place: 'STREET • PUDDLE REFLECTION', camera: '250 950 700 850', location: 3 },
  { place: 'ROOFTOP • SILHOUETTE', camera: '0 120 1080 1650', location: 4 },
  { place: 'CITY SKYLINE • CLOSE DETAIL', camera: '350 180 650 1050', location: 4 },
  { place: 'WINDOW • EMOTIONAL CLOSE-UP', camera: '300 220 650 1150', location: 0 },
  { place: 'APARTMENT • FINAL WIDE', camera: '0 0 1080 1920', location: 0 }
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

const City: React.FC<{ frame: number }> = ({frame}) => <g>
  <rect width="1080" height="1920" fill="url(#sky)"/>
  {Array.from({length:18},(_,i)=><g key={i}>
    <rect x={i*66-15} y={650+(i%5)*62} width="58" height={650-(i%5)*35} fill={i%2?'#172d43':'#203a53'}/>
    {Array.from({length:5},(_,j)=><rect key={j} x={i*66-3} y={700+(i%5)*62+j*48} width="10" height="18" fill="#ffc477" opacity={.22+((i+j)%3)*.13}/>)}
  </g>)}
  <path d="M0 1280 Q260 1190 520 1280 T1080 1260 V1920 H0Z" fill="#101d2b"/>
  {Array.from({length:40},(_,i)=><path key={i} d={`M${(i*173+frame*1.6)%1080} ${(i*127+frame*7)%1500} l-13 35`} stroke="#c4e7fb" strokeWidth="3" opacity=".42"/>)}
</g>;

export const RobotDiscoversRain: React.FC = () => {
  const f = useCurrentFrame();
  const shotIndex = Math.min(14, Math.floor(f / 80));
  const shot = shots[shotIndex];
  const local = f % 80;
  const fade = interpolate(local,[0,8,72,80],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const rain = Array.from({length:48},(_,i)=>({x:(i*173+f*1.6)%1080,y:(i*127+f*7)%1500}));
  return <AbsoluteFill style={{backgroundColor:'#091827',fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
    <Audio src={staticFile('robot-narration.wav')} volume={1}/>
    <svg width="100%" height="100%" viewBox={shot.camera} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#091a30"/><stop offset=".48" stopColor="#294765"/><stop offset="1" stopColor="#70849a"/></linearGradient>
        <linearGradient id="porcelain" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff"/><stop offset=".32" stopColor="#dce5eb"/><stop offset=".7" stopColor="#aab9c5"/><stop offset="1" stopColor="#f4f6f7"/></linearGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#394d60"/><stop offset=".28" stopColor="#d9e3e9"/><stop offset=".52" stopColor="#8295a4"/><stop offset=".78" stopColor="#eef3f6"/><stop offset="1" stopColor="#53697b"/></linearGradient>
        <radialGradient id="lensGlow"><stop offset="0" stopColor="#e4ffff"/><stop offset=".25" stopColor="#54edff"/><stop offset=".65" stopColor="#12aeca" stopOpacity=".9"/><stop offset="1" stopColor="#12aeca" stopOpacity="0"/></radialGradient>
        <linearGradient id="lamp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc477" stopOpacity=".65"/><stop offset="1" stopColor="#ffc477" stopOpacity="0"/></linearGradient>
        <filter id="blur"><feGaussianBlur stdDeviation="25"/></filter>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .12"/></feComponentTransfer></filter>
      </defs>
      {shot.location===3 || shot.location===4 ? <City frame={f}/> : <rect width="1080" height="1920" fill="#101d2b"/>}
      {shot.location===0 && <>
        <rect x="70" y="180" width="940" height="1120" rx="34" fill="#25394b" stroke="#667e91" strokeWidth="18"/>
        <rect x="100" y="210" width="880" height="1060" rx="18" fill="url(#sky)"/>
        <path d="M100 900 Q300 760 460 900 T980 850 V1270 H100Z" fill="#182c40"/>
        {Array.from({length:16},(_,i)=><g key={i}><rect x={120+i*55} y={870+(i%4)*48} width="30" height={360-(i%4)*45} fill="#213a52"/><rect x={126+i*55} y={910+(i%4)*48} width="8" height="22" fill="#ffc477" opacity=".65"/></g>)}
        <rect x="520" y="210" width="16" height="1060" fill="#6c8293"/><rect x="100" y="740" width="880" height="15" fill="#6c8293"/>
        <rect x="0" y="1300" width="1080" height="620" fill="#172333"/>
        <ellipse cx="330" cy="1640" rx="280" ry="80" fill="url(#lamp)"/>
        <path d="M185 1190 Q250 1100 315 1190Z" fill="#ffc477"/>
        <g transform="translate(760 1500)"><ellipse cx="0" cy="130" rx="110" ry="22" fill="#050d16" opacity=".5"/><path d="M-65 0 H65 L50 110 Q0 145 -50 110Z" fill="#e9e5dd" stroke="#aab4bd" strokeWidth="8"/><path d="M65 20 Q140 5 120 75 Q110 115 52 95" fill="none" stroke="#e9e5dd" strokeWidth="18"/><path d="M-20 -15 Q-55 -70 -15 -105 M15 -15 Q-15 -85 28 -125" fill="none" stroke="#fff" strokeWidth="7" opacity=".55"/></g>
      </>}
      {shot.location===1 && <>
        <rect width="1080" height="1920" fill="url(#sky)"/>
        <rect x="0" y="1180" width="1080" height="740" fill="#24394b"/>
        <path d="M80 0 V1920 M1000 0 V1920" stroke="#b7c8d5" strokeWidth="28"/>
        <path d="M80 1180 L1000 1180" stroke="#d7e1e8" strokeWidth="24"/>
        <path d="M120 1240 L960 1240" stroke="#536f85" strokeWidth="18"/>
        {rain.map((p,i)=><path key={i} d={`M${p.x} ${p.y} l-13 35`} stroke="#c4e7fb" strokeWidth="3" opacity=".45"/>)}
        <Robot frame={f} reach={true}/>
      </>}
      {shot.location===2 && <>
        <rect width="1080" height="1920" fill="#182638"/>
        {Array.from({length:9},(_,i)=><g key={i}><path d={`M0 ${i*220+120} H1080`} stroke="#536b7d" strokeWidth="14"/><path d={`M160 ${i*220+120} L390 ${i*220-80}`} stroke="#344b60" strokeWidth="22"/></g>)}
        <rect x="700" y="120" width="250" height="1500" fill="#243d52"/><Robot frame={f} reach={false}/>
      </>}
      {(shot.location===3 || shot.location===4) && <>
        <path d="M0 1510 L1080 1430 V1920 H0Z" fill="#111b27"/>
        <path d="M0 1600 Q250 1530 520 1610 T1080 1570" fill="none" stroke="#91b9d1" strokeWidth="8" opacity=".45"/>
        {shot.location===4 && <path d="M0 1150 H1080 M150 1150 V1920 M930 1150 V1920" stroke="#8098a9" strokeWidth="18" opacity=".7"/>}
        <Robot frame={f} reach={shot.location===4}/>
      </>}
      {shot.location===0 && <Robot frame={f} reach={shotIndex>=2}/>}
      {rain.map((p,i)=><path key={i} d={`M${p.x} ${p.y} l-13 35`} stroke="#c4e7fb" strokeWidth="3" opacity=".32"/>)}
      <rect width="1080" height="1920" filter="url(#grain)" opacity=".16" pointerEvents="none"/>
      <rect x="38" y="42" width="1004" height="72" rx="20" fill="#07121f" opacity=".5"/>
      <text x="540" y="88" textAnchor="middle" fill="#e8f3fb" fontSize="24" letterSpacing="4">{shot.place}</text>
      <rect x="80" y="1790" width="920" height="82" rx="22" fill="#07121f" opacity=".65"/>
      <text x="540" y="1843" textAnchor="middle" fill="#f3f6fa" fontSize="27" opacity={fade}>THE ROBOT WHO DISCOVERED RAIN</text>
    </svg>
  </AbsoluteFill>;
};
