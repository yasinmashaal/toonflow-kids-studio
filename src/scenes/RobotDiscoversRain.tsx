import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

const subtitles = ["To us, rain is ordinary.","But to a curious machine, every drop is a mystery.","Beyond the glass, a whole city is waiting.","A silver trail dances down the window.","Inside, the fire keeps the little room warm.","A quiet cup of coffee sends steam into the light.","The robot reaches out, gently.","Snow drifts beneath the watchful moon.","People hurry home through the shining streets.","Cars glide past, painting the rain with light.","Even a puddle can hold a tiny universe.","The city breathes beneath the winter sky.","Someone is watching from the warmth within.","For the first time, the robot feels wonder.","Maybe magic begins when we stop and look."];

const shots = [
  { place: 'MOONLIT CITY • ESTABLISHING', box: [0,0,1080,1920], scene: 'room' },
  { place: 'WARM LIVING ROOM • SLOW PUSH IN', box: [40,300,1000,1450], scene: 'room' },
  { place: 'OUTSIDE THE GLASS • ROBOT IN SILHOUETTE', box: [430,230,620,930], scene: 'outside' },
  { place: 'ROBOT POV • RAIN AND SNOW ON GLASS', box: [270,300,760,1050], scene: 'window' },
  { place: 'FIREPLACE • AMBER FLAME DETAIL', box: [0,1050,720,780], scene: 'fire' },
  { place: 'COFFEE • STEAM IN FIRELIGHT', box: [540,1080,500,700], scene: 'coffee' },
  { place: 'ROBOT • HAND MEETS THE WINDOW', box: [260,260,760,1150], scene: 'robot' },
  { place: 'MOONLIGHT • SNOW ON THE BALCONY', box: [0,0,1080,1550], scene: 'balcony' },
  { place: 'CITY STREET • CAR LIGHTS THROUGH THE STORM', box: [0,260,1080,1500], scene: 'street' },
  { place: 'PASSING CAR • WET ASPHALT REFLECTION', box: [120,900,900,850], scene: 'car' },
  { place: 'PUDDLE • MOON AND NEON REFLECTION', box: [220,1050,680,720], scene: 'puddle' },
  { place: 'ROOFTOPS • WIDE WINTER CITY', box: [0,100,1080,1600], scene: 'city' },
  { place: 'ROBOT FROM OUTSIDE • THROUGH THE WINDOW', box: [120,200,840,1200], scene: 'outside' },
  { place: 'A QUIET MOMENT • EYE REFLECTION', box: [390,420,430,700], scene: 'eye' },
  { place: 'HOME • FIRELIGHT AND MOONLIGHT', box: [0,0,1080,1920], scene: 'room' }
];

const Robot: React.FC<{ frame:number; x?:number; y?:number; scale?:number; reach?:boolean }> = ({frame,x=560,y=990,scale=1,reach=false}) => {
 const blink = frame%173<5;
 const arm = reach ? Math.sin(frame/34)*18-28 : 0;
 const idleArm = Math.sin(frame/28)*9;
 const mouthOpen = Math.abs(Math.sin(frame/7.5)) * (reach ? 13 : 7);
 return <g transform={`translate(${x} ${y}) scale(${scale})`}>
  <ellipse cx="0" cy="505" rx="190" ry="27" fill="#030b14" opacity=".55"/>
  <path d="M-112 175 Q-145 270 -120 430 L-86 490 L-25 490 L-12 285 L12 285 L25 490 L88 490 L120 430 Q145 270 112 175Z" fill="url(#ceramic)" stroke="#8195a5" strokeWidth="10"/>
  <path d={`M-108 205 L${-172+idleArm} 360 L${-142+idleArm} 382 L-65 250 M108 205 L166 350 L140 375 L65 250`} fill="none" stroke="url(#metal)" strokeWidth="39" strokeLinecap="round"/>
  <path d={`M108 205 L158 ${320+arm} L218 ${280+arm}`} fill="none" stroke="#dce6eb" strokeWidth="37" strokeLinecap="round"/>
  <circle cx="158" cy={320+arm} r="23" fill="#455b6e" stroke="#aebdc8" strokeWidth="7"/>
  <rect x="-140" y="-35" width="280" height="230" rx="100" fill="url(#ceramic)" stroke="#8397a7" strokeWidth="11"/>
  <rect x="-112" y="12" width="224" height="142" rx="64" fill="#0b2031"/>
  <ellipse cx="0" cy="83" rx="85" ry="72" fill="url(#cyanGlow)" opacity=".55"/>
  <ellipse cx="0" cy="83" rx="43" ry={blink?4:31} fill="#32dff5"/>
  <ellipse cx="0" cy="83" rx="15" ry={blink?2:13} fill="#eaffff"/>
  <path d={`M-27 135 Q0 ${135+mouthOpen} 27 135`} fill="none" stroke="#65eaff" strokeWidth="7" strokeLinecap="round"/>
  <path d="M-58 -20 Q0 -58 58 -20" stroke="#fff" strokeWidth="7" fill="none" opacity=".7"/>
  <circle cx="-94" cy="82" r="11" fill="#506779"/><circle cx="94" cy="82" r="11" fill="#506779"/>
  <rect x="-43" y="194" width="86" height="34" rx="15" fill="#526a7c"/>
  <path d="M-78 220 L-92 360 Q-95 390 -65 400 L-35 405 L-22 285 L22 285 L35 405 L65 400 Q95 390 92 360 L78 220" fill="none" stroke="#71889a" strokeWidth="9" opacity=".8"/>
  <rect x="-58" y="250" width="116" height="100" rx="25" fill="#263e51" stroke="#b8cbd7" strokeWidth="7"/>
  <rect x="-38" y="270" width="76" height="58" rx="13" fill="#102536"/>
  <path d="M-24 298 H24 M0 276 V322" stroke="#43dff5" strokeWidth="5" opacity=".8"/>
  <circle cx="-153" cy="355" r="26" fill="#31485b" stroke="#d4e0e7" strokeWidth="8"/>
  <circle cx="153" cy="355" r="26" fill="#31485b" stroke="#d4e0e7" strokeWidth="8"/>
  <path d="M-110 470 L-80 485 M110 470 L80 485" stroke="#f4fbff" strokeWidth="8" opacity=".8"/>
 </g>;
};

const Human:React.FC<{x:number;y:number;scale?:number;coat?:string;skin?:string;frame:number;walk?:boolean}> = ({x,y,scale=1,coat='#435b72',skin='#d9a77f',frame,walk=false}) => {
 const step=walk?Math.sin(frame/5)*17:0;
 const arm=walk?Math.sin(frame/5)*22:Math.sin(frame/31)*3;
 const blink=frame%149<5;
 const mouth=walk?Math.abs(Math.sin(frame/8))*5:0;
 return <g transform={"translate("+x+" "+y+") scale("+scale+")"}>
  <ellipse cx="0" cy="220" rx="48" ry="12" fill="#050b12" opacity=".45"/>
  <circle cx="0" cy="-92" r="37" fill={skin}/>
  <path d="M-34 -111 Q-38 -151 0 -151 Q40 -145 35 -103 L20 -122 L-18 -124Z" fill="#302b2a"/>
  <path d="M-48 -48 Q0 -72 48 -48 L58 90 L-58 90Z" fill={coat} stroke="#b5c3cb" strokeWidth="4"/>
  <path d={"M-38 85 L-42 "+(170+step)+" L-20 "+(218+step)+" M38 85 L42 "+(170-step)+" L20 "+(218-step)} fill="none" stroke="#263746" strokeWidth="23" strokeLinecap="round"/>
  <path d={`M-43 -35 L${-82+arm} 45 M43 -35 L${82-arm} 45`} stroke={coat} strokeWidth="19" strokeLinecap="round"/>
  <path d="M-43 -44 Q0 -10 43 -44 L30 5 Q0 27 -30 5Z" fill="#d2dce2" opacity=".9"/>
  <path d="M-12 -36 L0 14 L12 -36" fill="#e2ebef" opacity=".65"/>
  <g transform={`scale(1 ${blink?0.08:1})`}><circle cx="-13" cy="-98" r="4.5" fill="#282625"/><circle cx="13" cy="-98" r="4.5" fill="#282625"/></g>
  <path d="M0 -91 L-5 -80 L3 -78" stroke="#9c6e5a" strokeWidth="3" fill="none"/>
  <path d={`M-12 -68 Q0 ${-61+mouth} 12 -68`} stroke="#89574a" strokeWidth="3" fill="none"/>
  <path d="M-37 -115 Q-15 -137 12 -127" stroke="#4a3730" strokeWidth="8" fill="none"/>
  <path d="M-12 -35 L0 65 L12 -35" stroke="#d7e0e5" strokeWidth="4" opacity=".45"/>
  <path d="M-48 -42 L-25 -22 L0 -38 L25 -22 L48 -42" fill="none" stroke="#dbe5ea" strokeWidth="5"/>
  <path d="M-47 8 L-58 68 M47 8 L58 68" stroke="#e8f0f4" strokeWidth="4" opacity=".55"/>
  <path d="M-58 180 Q0 205 58 180" stroke="#8195a5" strokeWidth="6" fill="none"/>
  <circle cx="-158" cy="350" r="9" fill="#43def3"/><circle cx="158" cy="350" r="9" fill="#43def3"/>
 </g>;
};

const City:React.FC<{f:number}> = ({f}) => <g>
 <rect width="1080" height="1920" fill="url(#nightSky)"/>
 <circle cx="850" cy="300" r="158" fill="#e6f0ff" opacity=".13" filter="url(#soft)"/>
 <circle cx="850" cy="300" r="91" fill="#f3f0df"/>
 <circle cx="885" cy="272" r="88" fill="#172c48"/>
 {Array.from({length:24},(_,i)=><g key={i}>
  <path d={`M${i*48-15} 1080 V${500+(i%6)*75} l28 -34 l28 34 V1080Z`} fill={i%2?'#142b43':'#1b3853'}/>
  {Array.from({length:7},(_,j)=><rect key={j} x={i*48+3} y={560+(i%6)*75+j*53} width="12" height="23" rx="2" fill={['#ffd18a','#7ad9ef','#ffb46e'][(i+j)%3]} opacity={.35+((i+j)%4)*.12}/>)}
 </g>)}
 <path d="M0 1080 Q250 1000 500 1090 T1080 1040 V1920 H0Z" fill="#101d2e"/>
 <g opacity=".8">
  <path d="M85 1090 V810 M75 815 L85 770 L95 815" stroke="#344b5c" strokeWidth="13" fill="none"/>
  <path d="M85 770 Q45 745 35 785 Q80 800 85 770 Q95 735 135 750 Q120 795 85 770" fill="#d5b17a" opacity=".7" filter="url(#glow)"/>
  <path d="M980 1100 V850 M970 855 L980 810 L990 855" stroke="#344b5c" strokeWidth="13" fill="none"/>
  <path d="M980 810 Q940 785 930 825 Q975 840 980 810 Q990 775 1030 790 Q1015 835 980 810" fill="#d5b17a" opacity=".65" filter="url(#glow)"/>
 </g>
 {Array.from({length:10},(_,i)=><g key={i} transform={"translate("+(i*122-20)+" 1040)"} opacity=".8"><path d="M0 0 V250" stroke="#172a2c" strokeWidth="18"/><circle cx="-24" cy="-25" r="62" fill="#193c3b"/><circle cx="28" cy="-55" r="76" fill="#214b43"/><circle cx="5" cy="-100" r="48" fill="#2a5948"/></g>)}
 {Array.from({length:24},(_,i)=><g key={i} opacity=".7"><path d={`M${(i*97+f*2)%1200-60} 1250 l-10 48`} stroke="#bfe7ff" strokeWidth="3"/><path d={`M${(i*131+f*1.3)%1200-60} 1400 l-7 32`} stroke="#f4fbff" strokeWidth="2"/></g>)}
 <Car x={140+((f*1.5)%820)} y={1510} scale={.85} color="#b8d5e8" light/>
 <Car x={790-((f*1.1)%600)} y={1640} scale={1.05} color="#9d3945" light/>
</g>;

const Car:React.FC<{x:number;y:number;scale:number;color:string;light?:boolean}> = ({x,y,scale,color,light}) => <g transform={`translate(${x} ${y}) scale(${scale})`}>
 <ellipse cx="0" cy="70" rx="170" ry="24" fill="#06101b" opacity=".8"/>
 <path d="M-145 12 L-105 -48 Q-80 -85 -25 -88 H60 Q100 -82 128 -32 L155 10 Q170 20 165 54 H-160 Q-175 35 -145 12Z" fill={color} stroke="#d2e0e9" strokeWidth="5"/>
 <path d="M-82 -48 Q-62 -72 -25 -72 H53 Q83 -70 105 -30 H-103Z" fill="#19384e" stroke="#9bc5db" strokeWidth="4"/>
 <circle cx="-98" cy="55" r="29" fill="#101923" stroke="#a8bac7" strokeWidth="8"/><circle cx="105" cy="55" r="29" fill="#101923" stroke="#a8bac7" strokeWidth="8"/>
 <path d="M140 5 l30 10 v20 h-28Z" fill={light?'#fff2bb':'#ff5362'} filter="url(#glow)"/>
 <path d="M-145 5 l-30 10 v20 h28Z" fill="#ff5864"/>
</g>;

const Weather:React.FC<{f:number; amount?:number}> = ({f,amount=85}) => <g>
 {Array.from({length:amount},(_,i)=>{
  const x=(i*137+f*(i%2?1.1:.48))%1120-20;
  const y=(i*89+f*(i%3?5.5:2.2))%1940;
  const snow=i%4===0;
  return snow ? <circle key={i} cx={x} cy={y} r={2+(i%3)} fill="#f5fbff" opacity=".82"/> :
   <path key={i} d={`M${x} ${y} l-9 29`} stroke="#c5e9ff" strokeWidth={i%3===0?3:2} opacity=".54"/>;
 })}
</g>;

const LivingRoom:React.FC<{f:number; showRobot?:boolean}> = ({f,showRobot=true}) => <g>
 <rect width="1080" height="1920" fill="url(#wall)"/>
 <path d="M0 1390 H1080 V1920 H0Z" fill="#342b2a"/>
 <path d="M0 1420 Q540 1320 1080 1420 V1920 H0Z" fill="#49352f"/>
 <ellipse cx="535" cy="1650" rx="460" ry="140" fill="#9a6250" opacity=".17"/>
 {/* window and moonlit winter view */}
 <rect x="90" y="170" width="900" height="1040" rx="18" fill="#152c44" stroke="#70594c" strokeWidth="34"/>
 <rect x="125" y="205" width="830" height="970" fill="url(#nightSky)"/>
 <g clipPath="url(#windowView)"><City f={f}/><Weather f={f} amount={95}/></g>
 <rect x="530" y="205" width="17" height="970" fill="#8a7567"/><rect x="125" y="700" width="830" height="18" fill="#8a7567"/>
 <g opacity=".32" fill="none" stroke="#d8efff" strokeWidth="5"><path d="M205 245 Q185 360 215 470 T220 650"/><path d="M370 260 Q345 390 375 510 T380 670"/><path d="M690 235 Q665 350 700 480 T705 650"/><path d="M850 250 Q830 370 855 490 T860 670"/></g>
 {/* sofa */}
 <path d="M115 1290 Q115 1190 235 1190 H835 Q960 1190 965 1300 L940 1510 H140Z" fill="#74534a" stroke="#b1846b" strokeWidth="16"/>
 <rect x="155" y="1220" width="770" height="220" rx="70" fill="#9b7160"/>
 <path d="M540 1240 V1420 M165 1320 H920" stroke="#704c43" strokeWidth="12" opacity=".7"/>
 <rect x="195" y="1225" width="210" height="125" rx="36" fill="#c18d70" transform="rotate(-8 195 1225)"/>
 <rect x="675" y="1225" width="205" height="130" rx="36" fill="#536b78" transform="rotate(8 675 1225)"/>
 {/* fireplace */}
 <rect x="55" y="1500" width="300" height="320" rx="12" fill="#4a3732" stroke="#b58a6b" strokeWidth="18"/>
 <rect x="90" y="1540" width="230" height="245" fill="#101b25"/>
 <path d="M140 1765 Q100 1660 180 1580 Q190 1660 230 1620 Q290 1690 255 1765Z" fill="#ff8b38" filter="url(#glow)"/>
 <path d="M175 1765 Q150 1690 210 1640 Q210 1710 245 1765Z" fill="#ffe2a0"/>
 {/* TV */}
 <rect x="745" y="1490" width="280" height="175" rx="16" fill="#080f18" stroke="#6d625a" strokeWidth="15"/>
 <rect x="765" y="1510" width="240" height="135" rx="6" fill="#142d43"/>
 <path d="M820 1595 Q880 1530 950 1595" stroke="#68b8d5" strokeWidth="5" fill="none" opacity=".5"/>
 <rect x="865" y="1665" width="45" height="42" fill="#65554a"/>
 <g transform="translate(70 1280)"><path d="M0 130 Q-55 45 -20 -10 Q35 25 0 130 M0 130 Q55 30 88 0 Q100 75 0 130 M0 130 Q-5 25 35 -55 Q75 25 0 130" fill="#426d55" stroke="#7ea77c" strokeWidth="5"/><path d="M-38 130 H45 L34 230 H-28Z" fill="#9b6650"/></g>
 <g transform="translate(1000 1260)"><path d="M0 145 Q-65 60 -30 0 Q25 35 0 145 M0 145 Q60 40 95 5 Q110 85 0 145" fill="#527e5d" stroke="#9bbd8c" strokeWidth="5"/><path d="M-38 145 H48 L36 240 H-28Z" fill="#b27c58"/></g>
 {/* lamp */}
 <path d="M440 1110 V1370" stroke="#493b35" strokeWidth="18"/><path d="M370 1125 Q440 1000 510 1125Z" fill="#e6b77d"/><ellipse cx="440" cy="1160" rx="140" ry="170" fill="#ffc77d" opacity=".12" filter="url(#soft)"/>
 {/* side table and coffee */}
 <rect x="420" y="1570" width="240" height="26" rx="12" fill="#95694f"/><path d="M450 1595 V1745 M630 1595 V1745" stroke="#65483a" strokeWidth="15"/>
 <g transform="translate(550 1510)"><path d="M-38 0 H38 L30 62 Q0 83 -30 62Z" fill="#f0e5d7" stroke="#b6a99b" strokeWidth="5"/><path d="M38 10 Q85 0 75 37 Q68 57 34 50" fill="none" stroke="#f0e5d7" strokeWidth="10"/><path d="M-12 -10 Q-40 -60 -5 -85 M10 -10 Q-5 -54 25 -90" stroke="#fff" strokeWidth="5" opacity=".7" fill="none"/></g>
 <Human x={285} y={1300} scale={.57} coat="#8a5148" skin="#c98e6c" frame={f}/>
 <Human x={815} y={1300} scale={.57} coat="#415d78" skin="#e0b28c" frame={f}/>
 {showRobot && <Robot frame={f} x={555} y={1100} scale={.73} reach={true}/>}
</g>;

export const RobotDiscoversRain:React.FC = () => {
 const f=useCurrentFrame();
 const index=Math.min(14,Math.floor(f/80));
 const shot=shots[index];
 const local=f%80;
 const fade=interpolate(local,[0,8,72,80],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const [x,y,w,h]=shot.box;
 const zoom=1+0.065*Math.sin((local/80)*Math.PI);
 const panX=Math.sin(local/80*Math.PI*2)*w*.018;
 const panY=Math.cos(local/80*Math.PI*2)*h*.012;
 const vw=w/zoom, vh=h/zoom;
 const vx=x+(w-vw)/2+panX, vy=y+(h-vh)/2+panY;
 return <AbsoluteFill style={{backgroundColor:'#071321',fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
  <Audio src={staticFile('robot-narration.wav')} volume={1}/>
  <svg width="100%" height="100%" viewBox={`${vx} ${vy} ${vw} ${vh}`} preserveAspectRatio="xMidYMid slice">
   <defs>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#08182d"/><stop offset=".58" stopColor="#233e5b"/><stop offset="1" stopColor="#536a80"/></linearGradient>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#302c35"/><stop offset=".55" stopColor="#57443e"/><stop offset="1" stopColor="#1c2936"/></linearGradient>
    <linearGradient id="ceramic" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff"/><stop offset=".5" stopColor="#d7e1e8"/><stop offset="1" stopColor="#899eae"/></linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#33495d"/><stop offset=".5" stopColor="#e5edf2"/><stop offset="1" stopColor="#536b7d"/></linearGradient>
    <radialGradient id="cyanGlow"><stop offset="0" stopColor="#f1ffff"/><stop offset=".3" stopColor="#5cecff"/><stop offset="1" stopColor="#00b8e4" stopOpacity="0"/></radialGradient>
    <clipPath id="windowView"><rect x="125" y="205" width="830" height="970"/></clipPath>
    <filter id="soft"><feGaussianBlur stdDeviation="22"/></filter>
    <filter id="glow"><feGaussianBlur stdDeviation="13"/></filter>
    <radialGradient id="vignette"><stop offset=".48" stopColor="#06101b" stopOpacity="0"/><stop offset="1" stopColor="#020711" stopOpacity=".56"/></radialGradient>
    <linearGradient id="grade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6c98a" stopOpacity=".055"/><stop offset=".5" stopColor="#ffffff" stopOpacity="0"/><stop offset="1" stopColor="#72bde8" stopOpacity=".08"/></linearGradient>
   </defs>
   {shot.scene==='room' && <LivingRoom f={f}/>}
   {shot.scene==='outside' && <g>
    <City f={f}/>
    <rect x="85" y="180" width="910" height="1260" fill="#182d42" stroke="#b4a08b" strokeWidth="30"/>
    <rect x="120" y="215" width="840" height="1190" fill="#0c1d30" opacity=".35"/>
    <rect x="535" y="215" width="15" height="1190" fill="#b9a58f"/><rect x="120" y="800" width="840" height="16" fill="#b9a58f"/>
    <Robot frame={f} x={555} y={1010} scale={.7}/>
    <Weather f={f} amount={90}/>
    <path d="M120 210 Q260 470 120 760 M960 220 Q820 500 960 780" stroke="#d8f0ff" strokeWidth="9" opacity=".16" fill="none"/>
   </g>}
   {shot.scene==='window' && <g>
    <rect width="1080" height="1920" fill="url(#nightSky)"/><City f={f}/>
    <Weather f={f} amount={120}/>
    {Array.from({length:13},(_,i)=><path key={i} d={`M${100+i*72} 250 q-18 130 10 230 q-20 100 8 190`} stroke="#c7edff" strokeWidth="5" opacity=".28" fill="none"/>)}
    <circle cx="780" cy="420" r="190" fill="#d7efff" opacity=".07" filter="url(#soft)"/>
   </g>}
   {shot.scene==='fire' && <g><rect width="1080" height="1920" fill="#2b2223"/><rect x="130" y="380" width="820" height="1150" fill="#44322c" stroke="#b48b6d" strokeWidth="30"/><rect x="200" y="470" width="680" height="970" fill="#0b1118"/><path d="M360 1430 Q220 1040 470 730 Q480 1050 620 920 Q810 1180 700 1430Z" fill="#ff7b32" filter="url(#glow)"/><path d="M470 1430 Q390 1150 560 980 Q570 1210 680 1430Z" fill="#ffe6a3"/><Robot frame={f} x={800} y={1200} scale={.45}/></g>}
   {shot.scene==='coffee' && <g><rect width="1080" height="1920" fill="#30231f"/><ellipse cx="550" cy="1500" rx="420" ry="170" fill="#b47b50" opacity=".25"/><path d="M330 1280 H760 L710 1660 Q550 1770 380 1660Z" fill="#eee5d9" stroke="#b5a99d" strokeWidth="18"/><path d="M760 1330 Q1020 1280 940 1510 Q900 1650 735 1580" fill="none" stroke="#eee5d9" strokeWidth="36"/><ellipse cx="550" cy="1280" rx="215" ry="48" fill="#4b2e22"/><path d="M470 1250 Q390 1050 510 920 M590 1250 Q540 1030 670 900" stroke="#fff" strokeWidth="12" opacity=".55" fill="none"/><circle cx="550" cy="1420" r="330" fill="#ffb66c" opacity=".08" filter="url(#soft)"/></g>}
   {shot.scene==='robot' && <g><LivingRoom f={f} showRobot={false}/><Robot frame={f} x={555} y={1080} scale={1.05} reach/></g>}
   {shot.scene==='balcony' && <g><City f={f}/><rect x="0" y="1320" width="1080" height="600" fill="#253747"/><path d="M70 0 V1920 M1010 0 V1920" stroke="#a8bac8" strokeWidth="24"/><Weather f={f} amount={140}/><Robot frame={f} x={560} y={1150} scale={.72}/></g>}
   {['street','car','puddle','city'].includes(shot.scene) && <g>
    <City f={f}/>
    <path d="M0 1420 Q540 1320 1080 1420 V1920 H0Z" fill="#101925"/>
    <path d="M0 1600 Q260 1530 540 1610 T1080 1570" stroke="#7ab5d2" strokeWidth="12" fill="none" opacity=".45"/>
    <Car x={100+((f*2)%760)} y={1500} scale={shot.scene==='car'?1.5:1} color="#b6c8d6" light/>
    <Car x={800-((f*1.3)%650)} y={1680} scale={.85} color="#812f3d" light/>
    <Weather f={f} amount={100}/>
    {shot.scene==='street' && <g>
      <Human x={190+((f*1.1)%160)} y={1280} scale={.82} coat="#9a4f48" skin="#d9a27c" frame={f} walk/>
      <Human x={520+((f*.8)%130)} y={1330} scale={.7} coat="#536b86" skin="#8d6048" frame={f+22} walk/>
      <Human x={900-((f*.9)%150)} y={1270} scale={.88} coat="#7b7650" skin="#e4b58e" frame={f+11} walk/>
      <Robot frame={f} x={360+Math.sin(f/20)*35} y={1170} scale={.42}/>
      <Robot frame={f+40} x={720+Math.sin(f/23)*30} y={1210} scale={.36}/>
    </g>}
    {shot.scene==='puddle' && <g><ellipse cx="540" cy="1660" rx="400" ry="105" fill="#314e68" opacity=".85"/><ellipse cx="540" cy="1660" rx="300" ry="50" fill="#e9c47d" opacity=".22"/><circle cx="540" cy="1635" r="32" fill="#e8f4ff" opacity=".6"/></g>}
   </g>}
   {shot.scene==='eye' && <g><rect width="1080" height="1920" fill="#091a2b"/><Robot frame={f} x={560} y={950} scale={1.7}/><circle cx="560" cy="1090" r="110" fill="#d8f3ff" opacity=".08" filter="url(#soft)"/><path d="M0 420 Q540 280 1080 420" stroke="#b6dfff" strokeWidth="5" opacity=".2" fill="none"/></g>}
   <rect x="30" y="38" width="1020" height="74" rx="18" fill="#06111e" opacity=".62"/>
   <text x="540" y="86" textAnchor="middle" fill="#f1f7fb" fontSize="22" letterSpacing="3">{shot.place}</text>
   <rect x="105" y="1640" width="870" height="142" rx="22" fill="#06111e" opacity=".82"/>
   <text x="540" y="1700" textAnchor="middle" fill="#ffffff" fontSize="32" fontWeight="600" opacity={fade}>{subtitles[index]}</text>
   <text x="540" y="1750" textAnchor="middle" fill="#b8d7e8" fontSize="17" letterSpacing="2">THE ROBOT WHO DISCOVERED RAIN</text>
   <rect width="1080" height="1920" fill="#020914" opacity={1-fade} pointerEvents="none"/>
   <rect width="1080" height="1920" fill="url(#grade)" pointerEvents="none"/>
   <rect width="1080" height="1920" fill="url(#vignette)" pointerEvents="none"/>
   <path d="M0 260 Q540 180 1080 260" stroke="#e4f2ff" strokeWidth="3" opacity=".045" fill="none"/>
   <rect width="1080" height="1920" fill="#c9d8e5" opacity=".025" pointerEvents="none"/>
  </svg>
 </AbsoluteFill>;
};
