import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';

const shots = [
  { title: 'A Warm Welcome', narration: 'Welcome to Sunny Steps Kindergarten! Every morning begins with a smile, a friendly hello, and a brand-new adventure.', place: 'room', start: 0, end: 450 },
  { title: 'Building Together', narration: 'Milo has a big idea. He wants to build the tallest tower. But the best towers are built when friends share their ideas and work together.', place: 'blocks', start: 450, end: 900 },
  { title: 'A Little Color and Creativity', narration: 'At the art table, Ava mixes bright colors. Leo paints a sunny garden, while Mia adds flowers, butterflies, and a rainbow.', place: 'art', start: 900, end: 1350 },
  { title: 'Storytime Magic', narration: 'Now it is storytime. Teacher Emma opens a wonderful book. Everyone listens, imagines, and discovers a world inside the pages.', place: 'reading', start: 1350, end: 1800 },
  { title: 'Snack Time and Kindness', narration: 'After washing their hands, the children enjoy a healthy snack. They remember to take turns, say please, and make sure nobody is left out.', place: 'snack', start: 1800, end: 2250 },
  { title: 'Friends Make Every Day Brighter', narration: 'A happy day at kindergarten is full of learning, laughter, and kindness. When we help each other, we all grow together!', place: 'garden', start: 2250, end: 2700 },
];

const palette = {
  ava: { skin:'#f4c6a5', hair:'#5a3429', shirt:'#ef7f75', shorts:'#f5c65e', bow:'#f3b4c7' },
  milo: { skin:'#d99b72', hair:'#3a2a25', shirt:'#49a9a0', shorts:'#4774a8', bow:'#49a9a0' },
  leo: { skin:'#f0c39b', hair:'#b66b32', shirt:'#6e91d2', shorts:'#edb95e', bow:'#6e91d2' },
  mia: { skin:'#b97854', hair:'#242b43', shirt:'#e8a4c5', shorts:'#6cae79', bow:'#e8a4c5' },
  emma: { skin:'#e8b18f', hair:'#6a4538', shirt:'#8a78c9', shorts:'#e5e1f4', bow:'#8a78c9' },
};

const Child: React.FC<{id:keyof typeof palette;x:number;y:number;s?:number;frame:number;pose?:'wave'|'build'|'paint'|'read'|'clap'|'sit'|'cheer'|'offer'|'walk';look?:number}> = ({id,x,y,s=1,frame,pose='wave',look=0}) => {
  const p=palette[id];
  const phase=frame/7+x/83;
  const bob=Math.sin(phase)*(pose==='sit'?1.5:3.2);
  const step=Math.sin(frame/5+x/47);
  const working=pose==='build'||pose==='paint'||pose==='offer';
  const armA=pose==='cheer'?-58+Math.sin(frame/6)*5:pose==='wave'?-42+Math.sin(frame/5)*17:pose==='clap'?-26+Math.sin(frame/3.2)*13:pose==='read'?-18:pose==='paint'?-8+Math.sin(frame/4)*9:pose==='build'?12+Math.sin(frame/6)*8:pose==='offer'?-20+Math.sin(frame/8)*4:pose==='sit'?8:0;
  const armB=pose==='cheer'?-50+Math.sin(frame/6+1)*5:pose==='wave'?8:pose==='clap'?-26-Math.sin(frame/3.2)*13:pose==='read'?-18:pose==='paint'?-14+Math.sin(frame/4+1)*8:pose==='build'?8-Math.sin(frame/6)*8:pose==='offer'?30:pose==='sit'?8:0;
  const blink=(frame+Math.round(x))%181>175?0.12:1;
  const mouth=pose==='cheer'||pose==='wave'?'M-14 3 Q0 22 14 3':pose==='read'?'M-8 4 Q0 10 8 4':pose==='offer'?'M-12 3 Q0 17 12 3':'M-12 4 Q0 14 12 4';
  const legSwing=pose==='walk'?step*17:pose==='cheer'?Math.sin(frame/8)*3:0;
  return <g transform={`translate(${x} ${y+bob}) scale(${s})`}>
    <ellipse cx="0" cy="410" rx="66" ry="12" fill="#43536b" opacity=".16"/>
    <g transform={`rotate(${-legSwing} -24 300)`}><path d="M-25 292 L-31 365 L-50 390 L-5 390 L-1 315" fill={p.skin} stroke="#8d6657" strokeWidth="2"/><path d="M-55 380 Q-25 367 -4 386 L-7 402 L-65 402 Q-72 390 -55 380Z" fill="#fff" stroke="#71839a" strokeWidth="3"/></g>
    <g transform={`rotate(${legSwing} 24 300)`}><path d="M25 292 L31 365 L50 390 L5 390 L1 315" fill={p.skin} stroke="#8d6657" strokeWidth="2"/><path d="M10 386 Q35 367 57 380 Q72 390 64 402 L7 402Z" fill="#fff" stroke="#71839a" strokeWidth="3"/></g>
    <path d="M-67 160 Q0 140 67 160 L59 300 Q0 322 -59 300Z" fill={p.shirt} stroke="#754f50" strokeWidth="4"/>
    <path d="M-59 290 Q0 306 59 290 L55 340 Q0 355 -55 340Z" fill={p.shorts} stroke="#754f50" strokeWidth="4"/>
    <path d="M-58 175 Q-96 205 -75 260 L-56 254 L-35 206 M58 175 Q96 205 75 260 L56 254 L35 206" fill="none" stroke={p.skin} strokeWidth="22" strokeLinecap="round"/>
    <g transform={`rotate(${armA} -55 180)`}><path d="M-58 170 Q-88 190 -77 248" fill="none" stroke={p.shirt} strokeWidth="24" strokeLinecap="round"/><path d="M-77 242 L-82 260" stroke={p.skin} strokeWidth="20" strokeLinecap="round"/><path d="M-91 252 l-8 -12 m8 12 l-1 -17 m1 17 l8 -14" stroke={p.skin} strokeWidth="5" strokeLinecap="round"/></g>
    <g transform={`rotate(${armB} 58 180)`}><path d="M58 170 Q88 190 77 248" fill="none" stroke={p.shirt} strokeWidth="24" strokeLinecap="round"/><path d="M77 242 L82 260" stroke={p.skin} strokeWidth="20" strokeLinecap="round"/><path d="M69 252 l-8 -12 m8 12 l-1 -17 m1 17 l8 -14" stroke={p.skin} strokeWidth="5" strokeLinecap="round"/></g>
    <g transform={`translate(0 100) rotate(${Math.sin(phase/2)*1.5})`}>
      <ellipse cx="0" cy="0" rx="73" ry="79" fill={p.skin} stroke="#8d6657" strokeWidth="3"/>
      <path d={id==='milo'?'M-72 -12 Q-90 -95 -20 -86 Q15 -112 61 -70 Q84 -35 67 5 Q35 -35 0 -30 Q-38 -5 -72 -12Z':id==='leo'?'M-72 -8 Q-83 -92 -20 -88 Q25 -110 65 -62 L72 3 Q35 -38 5 -28 Q-35 -5 -72 -8Z':id==='mia'?'M-75 0 Q-95 -100 -20 -96 Q40 -120 75 -60 L78 70 Q52 38 62 8 Q20 -25 -5 -15 Q-40 8 -75 0Z':id==='emma'?'M-78 4 Q-96 -102 -24 -102 Q38 -126 78 -58 L82 90 Q55 70 62 12 Q22 -25 -6 -15 Q-42 8 -78 4Z':'M-75 0 Q-90 -98 -20 -92 Q35 -120 70 -60 L74 10 Q35 -35 0 -26 Q-40 0 -75 0Z'} fill={p.hair}/>
      {id==='ava'&&<path d="M46 -72 Q82 -100 82 -65 Q70 -43 50 -50" fill={p.bow}/>}
      {id==='mia'&&<g fill={p.bow}><circle cx="-55" cy="-78" r="17"/><circle cx="-28" cy="-78" r="17"/><circle cx="-42" cy="-78" r="8" fill="#ffd46a"/></g>}
      {id==='emma'&&<path d="M-65 -70 Q-92 -18 -76 50" fill="none" stroke="#4b302b" strokeWidth="13" strokeLinecap="round"/>}
      <g transform={`scale(1 ${blink})`}><ellipse cx="-27" cy="4" rx="10" ry="14" fill="#fff"/><ellipse cx="27" cy="4" rx="10" ry="14" fill="#fff"/><circle cx={-25+look} cy="7" r="6" fill="#3b342f"/><circle cx={29+look} cy="7" r="6" fill="#3b342f"/><circle cx="-27" cy="0" r="2.5" fill="#fff"/><circle cx="27" cy="0" r="2.5" fill="#fff"/></g>
      <path d={mouth} stroke="#874e4c" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <ellipse cx="-47" cy="35" rx="12" ry="6" fill="#ed9991" opacity=".55"/><ellipse cx="47" cy="35" rx="12" ry="6" fill="#ed9991" opacity=".55"/>
    </g>
    <path d="M-18 159 Q0 174 18 159" fill="none" stroke="#fff" strokeWidth="5" opacity=".8"/>
    {working&&<path d="M-8 220 Q0 230 8 220" stroke="#fff" strokeWidth="5" fill="none" opacity=".55"/>}
  </g>;
};

const Window: React.FC<{frame:number}> = ({frame}) => <g>
  <rect x="95" y="95" width="430" height="300" rx="24" fill="#fff" stroke="#c7a77e" strokeWidth="18"/>
  <rect x="115" y="115" width="390" height="260" rx="10" fill="#9bd8f0"/>
  <circle cx="420" cy="180" r="48" fill="#ffd76e"/>
  <path d="M115 315 Q190 245 270 320 T505 300 V375 H115Z" fill="#8bc68c"/>
  <path d="M310 115 V375 M115 250 H505" stroke="#fff" strokeWidth="14"/>
  {Array.from({length:6},(_,i)=><path key={i} d={`M${145+i*55} 340 q-8 -45 15 -65 q20 24 8 65`} fill="#5eaa72"/>)}
</g>;

const Room: React.FC<{frame:number;place:string}> = ({frame,place}) => {
 const wall=place==='garden'?'#b9e8d0':place==='art'?'#f8e9c9':'#ffe8c8';
 return <g>
  <defs>
   <linearGradient id="warmWall" x1="0" y1="0" x2="0" y2="1"><stop stopColor={wall}/><stop offset="1" stopColor="#fff5df"/></linearGradient>
   <linearGradient id="woodFloor" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e9b879"/><stop offset="1" stopColor="#c98d5b"/></linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(#warmWall)"/>
  <path d="M0 780 H1920 V1080 H0Z" fill="url(#woodFloor)"/>
  {Array.from({length:12},(_,i)=><path key={i} d={`M${i*170} 780 l-60 300`} stroke="#a66e4b" strokeWidth="4" opacity=".25"/>)}
  <Window frame={frame}/>
  <rect x="680" y="85" width="1120" height="430" rx="26" fill="#fffaf0" stroke="#dfbd91" strokeWidth="10"/>
  <path d="M720 475 Q960 390 1760 475" stroke="#f0d7b2" strokeWidth="6" fill="none"/>
  {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${790+i*105} 320)`}><path d="M0 0 q-30 -55 0 -70 q30 15 0 70" fill={['#f5a66f','#e9c65e','#8fc6a2'][i%3]}/><circle cy="-72" r="13" fill="#f3c75e"/></g>)}
  <rect x="90" y="720" width="390" height="55" rx="20" fill="#9b745d"/><path d="M125 775 V865 M435 775 V865" stroke="#9b745d" strokeWidth="24"/>
  <rect x="1440" y="710" width="380" height="70" rx="18" fill="#9b745d"/><path d="M1480 780 V880 M1780 780 V880" stroke="#9b745d" strokeWidth="24"/>
  {Array.from({length:8},(_,i)=><circle key={i} cx={100+i*230} cy={40+(i%2)*30} r="7" fill="#fff" opacity=".6"/>)}
 </g>;
};


const RoomDetails: React.FC<{place:string}> = ({place}) => <g>
  {place==='room'||place==='blocks'?<g>
    <rect x="80" y="455" width="300" height="210" rx="20" fill="#f7d99e" stroke="#c99c68" strokeWidth="9"/>
    <rect x="105" y="480" width="250" height="160" rx="12" fill="#fff5dd"/>
    <path d="M130 605 Q180 520 230 580 T330 545" stroke="#77b88a" strokeWidth="13" fill="none"/>
    <circle cx="235" cy="530" r="25" fill="#f1c55f"/>
    <rect x="1530" y="520" width="260" height="180" rx="18" fill="#a9c8e8" stroke="#7896ba" strokeWidth="9"/>
    {[0,1,2].map(i=><g key={i}><rect x={1550+i*75} y="550" width="58" height="125" rx="8" fill={['#e78d78','#e7c35f','#79b69a'][i]}/><circle cx={1579+i*75} cy="575" r="12" fill="#fff" opacity=".55"/></g>)}
    <path d="M900 540 q0 -95 85 -95 q85 0 85 95" stroke="#e7b66e" strokeWidth="15" fill="none"/>
  </g>:null}
  {place==='art'?<g>
    <rect x="120" y="470" width="360" height="205" rx="22" fill="#fff5e3" stroke="#d8b98f" strokeWidth="10"/>
    <path d="M160 625 Q220 520 280 605 T440 560" stroke="#79b88a" strokeWidth="13" fill="none"/>
    <circle cx="285" cy="540" r="26" fill="#f2c65f"/><path d="M220 570 l-25 -30 m25 30 l30 -35" stroke="#e98a83" strokeWidth="12" strokeLinecap="round"/>
    <rect x="1460" y="455" width="300" height="210" rx="20" fill="#f6d8e6" stroke="#d49bb4" strokeWidth="9"/>
    <path d="M1500 610 q45 -90 90 0 q45 -90 90 0" fill="none" stroke="#8dbd94" strokeWidth="14"/>
  </g>:null}
  {place==='reading'?<g>
    <rect x="90" y="480" width="360" height="250" rx="22" fill="#c9956d" stroke="#986c50" strokeWidth="9"/>
    {[0,1,2].map(i=><g key={i}><rect x={115+i*100} y="515" width="68" height="75" rx="8" fill={['#e77d72','#7ba8d8','#e6c05e'][i]}/><rect x={115+i*100} y="610" width="68" height="75" rx="8" fill={['#79b78e','#b18bc7','#e8a36f'][i]}/></g>)}
    <circle cx="1680" cy="260" r="65" fill="#fff6dc" stroke="#c99d70" strokeWidth="10"/><path d="M1680 260 v-38 M1680 260 l32 22" stroke="#8c735f" strokeWidth="9" strokeLinecap="round"/>
  </g>:null}
  {place==='snack'?<g>
    <rect x="110" y="500" width="310" height="185" rx="22" fill="#d9e8c9" stroke="#a2bc8c" strokeWidth="9"/>
    <path d="M160 625 q55 -105 110 0 q55 -105 110 0" fill="none" stroke="#80b58c" strokeWidth="14"/>
    <circle cx="260" cy="545" r="25" fill="#f2c65f"/>
    <rect x="1490" y="490" width="300" height="195" rx="22" fill="#f5d6b7" stroke="#d1a17c" strokeWidth="9"/>
    <path d="M1540 620 q40 -75 80 0 q40 -75 80 0" fill="none" stroke="#e48c76" strokeWidth="12"/>
  </g>:null}
</g>;

const Blocks: React.FC<{frame:number}> = ({frame}) => <g>
 {Array.from({length:7},(_,i)=><g key={i} transform={`translate(${780+(i%2)*120} ${690-Math.floor(i/2)*95+Math.sin(frame/12+i)*0.6})`}><rect x="-58" y="-75" width="116" height="75" rx="10" fill={['#f08b72','#6db8a2','#f4c65f','#7c9fdb'][i%4]} stroke="#fff4dd" strokeWidth="7"/><circle cy="-37" r="18" fill="#fff" opacity=".35"/></g>)}
 <rect x="650" y="820" width="620" height="26" rx="13" fill="#bd895b"/>
</g>;

const Art: React.FC<{frame:number}> = ({frame}) => <g>
 <rect x="670" y="610" width="600" height="230" rx="30" fill="#e4a66f" stroke="#b97b52" strokeWidth="10"/>
 <path d="M720 665 Q960 635 1220 665" stroke="#fff0d6" strokeWidth="12" fill="none"/>
 {Array.from({length:5},(_,i)=><g key={i} transform={`translate(${760+i*105} 590)`}><path d="M0 0 L${Math.sin(frame/12+i)*2} -115" stroke={['#e96e67','#5e9fdb','#72b58b','#e6b94e','#a783c8'][i]} strokeWidth="18" strokeLinecap="round"/><path d="M-10 -110 l10 -25 l10 25Z" fill="#f4d18c"/></g>)}
 <rect x="835" y="700" width="250" height="110" rx="12" fill="#fff8e9" stroke="#d7c6a7" strokeWidth="6"/>
 <path d="M860 785 Q930 700 980 770 Q1020 720 1060 785" fill="none" stroke="#75b58c" strokeWidth="10"/>
 <circle cx="930" cy="740" r="20" fill="#f5c45d"/><path d="M930 720 v-20 m-18 20 l-12 -14 m48 14 l12 -14" stroke="#f5c45d" strokeWidth="6"/>
</g>;

const Reading: React.FC<{frame:number}> = ({frame}) => <g>
 <path d="M0 690 Q960 590 1920 690 V1080 H0Z" fill="#b9d8bd"/>
 <rect x="710" y="570" width="500" height="260" rx="35" fill="#8b6caa"/>
 <path d="M760 620 Q960 580 960 650 V780 Q850 730 760 780Z" fill="#fff4d8" stroke="#d9bd88" strokeWidth="5"/>
 <path d="M960 650 Q1060 580 1160 620 V780 Q1060 730 960 780Z" fill="#fff4d8" stroke="#d9bd88" strokeWidth="5"/>
 <path d="M825 700 q45 -50 85 0 M1005 700 q45 -50 85 0" stroke="#e99b73" strokeWidth="10" fill="none"/>
 <circle cx="960" cy="450" r="75" fill="#ffe09a" opacity=".4"/>
</g>;

const Garden: React.FC<{frame:number}> = ({frame}) => <g>
 <rect width="1920" height="1080" fill="#bfe7f4"/>
 <circle cx="1580" cy="170" r="85" fill="#ffd46f"/>
 <path d="M0 640 Q450 520 900 640 T1920 610 V1080 H0Z" fill="#88c88d"/>
 <path d="M0 790 Q500 670 1050 790 T1920 750 V1080 H0Z" fill="#62ad79"/>
 {Array.from({length:12},(_,i)=><g key={i} transform={`translate(${90+i*155} ${690+(i%3)*65})`}><path d="M0 0 q-25 -65 0 -90 q25 25 0 90" fill="#398e63"/><circle cy="-95" r="19" fill={['#f7a4aa','#f3d16f','#fff0d4'][i%3]}/></g>)}
 <path d="M0 580 Q500 490 920 585 T1920 560" stroke="#fff" strokeWidth="8" opacity=".6" fill="none"/>
</g>;

export const KindergartenDayFilm: React.FC = () => {
 const f=useCurrentFrame();
 const shot=shots.find(s=>f>=s.start&&f<s.end)??shots[5];
 const local=f-shot.start;
 const progress=(f/2700)*100;
 const place=shot.place;
 const handoffPhase=(local%150)/150;
 const handoffX=650+handoffPhase*270;
 const handoffY=585-Math.sin(handoffPhase*Math.PI)*42;
 const kids=place==='garden'?
  <><Child id="ava" x={520} y={390} s={.92} frame={f} pose="cheer"/><Child id="milo" x={850} y={385} s={.94} frame={f} pose="clap"/><Child id="leo" x={1170} y={395} s={.9} frame={f} pose="cheer"/><Child id="mia" x={1450} y={390} s={.94} frame={f} pose="wave"/></>:
  place==='blocks'?
  <><Child id="ava" x={560} y={330} s={.9} frame={f} pose="offer" look={3}/><Child id="milo" x={1010} y={330} s={.92} frame={f} pose="build" look={-3}/><Child id="leo" x={1390} y={330} s={.86} frame={f} pose="clap"/><Child id="mia" x={1640} y={330} s={.84} frame={f} pose="cheer"/><g transform={`translate(${handoffX} ${handoffY}) rotate(${handoffPhase*360})`}><rect x="-34" y="-30" width="68" height="60" rx="9" fill="#f3c65e" stroke="#fff4dd" strokeWidth="8"/><circle cx="0" cy="0" r="13" fill="#fff" opacity=".35"/></g></>:
  place==='reading'?
  <><Child id="emma" x={960} y={310} s={.82} frame={f} pose="read"/><Child id="ava" x={520} y={430} s={.76} frame={f} pose="sit"/><Child id="milo" x={790} y={430} s={.76} frame={f} pose="sit"/><Child id="leo" x={1160} y={430} s={.76} frame={f} pose="sit"/><Child id="mia" x={1420} y={430} s={.76} frame={f} pose="sit"/></>:
  place==='art'?
  <><Child id="ava" x={620} y={340} s={.85} frame={f} pose="paint"/><Child id="leo" x={1350} y={340} s={.85} frame={f} pose="paint"/><Art frame={f}/></>:
  place==='snack'?
  <><Child id="ava" x={590} y={330} s={.8} frame={f} pose="sit"/><Child id="milo" x={900} y={330} s={.8} frame={f} pose="sit"/><Child id="mia" x={1220} y={330} s={.8} frame={f} pose="sit"/><Child id="emma" x={1510} y={300} s={.7} frame={f} pose="wave"/></>:
  <><Child id="ava" x={520} y={330} s={.88} frame={f} pose="wave"/><Child id="milo" x={900} y={330} s={.9} frame={f} pose="build"/><Child id="leo" x={1320} y={330} s={.88} frame={f} pose="clap"/><Child id="mia" x={1580} y={330} s={.86} frame={f} pose="wave"/></>;
 return <AbsoluteFill style={{background:'#fff0d8',fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
  <Audio src={staticFile('kindergarten-narration.mp3')} volume={1}/>
  <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:'absolute',inset:0}}>
   <g>
    {place==='garden'?<Garden frame={f}/>:<Room frame={f} place={place}/>}
    {place!=='garden'&&<RoomDetails place={place}/>}
    {place==='blocks'&&<Blocks frame={f}/>}
    {place==='reading'&&<Reading frame={f}/>}
    {kids}
    {place==='snack'&&<g><rect x="560" y="700" width="850" height="38" rx="18" fill="#bd8c61"/><path d="M600 738 V850 M1370 738 V850" stroke="#9b745d" strokeWidth="26"/>{[700,930,1160].map((x,i)=><g key={i}><ellipse cx={x} cy="680" rx="90" ry="22" fill="#fff4d8" stroke="#c9aa83" strokeWidth="6"/><circle cx={x-30} cy="670" r="17" fill="#e8896d"/><circle cx={x+10} cy="664" r="18" fill="#f0c75c"/><circle cx={x+42} cy="676" r="14" fill="#79b58a"/></g>)}</g>}
   </g>
  </svg>
  <div style={{position:'absolute',top:34,left:50,right:50,display:'flex',justifyContent:'space-between',alignItems:'center',color:'#70513f',fontSize:22,fontWeight:900}}>
   <span style={{padding:'13px 22px',borderRadius:18,background:'rgba(255,250,238,.88)',border:'2px solid rgba(180,137,94,.35)'}}>TOONFLOW • SUNNY STEPS</span>
   <span style={{padding:'13px 22px',borderRadius:18,background:'rgba(255,250,238,.88)',border:'2px solid rgba(180,137,94,.35)'}}>A KINDERGARTEN DAY</span>
  </div>
  <div style={{position:'absolute',top:132,left:180,right:180,textAlign:'center',color:'#754e43',fontSize:48,fontWeight:900,textShadow:'0 2px 0 #fff'}}>{shot.title}</div>
  <div style={{position:'absolute',bottom:46,left:140,right:140,padding:'20px 34px',borderRadius:28,background:'rgba(255,250,239,.94)',border:'3px solid rgba(193,145,98,.5)',boxShadow:'0 15px 40px rgba(100,70,40,.16)',textAlign:'center',color:'#604b43',fontSize:30,fontWeight:800,lineHeight:1.45,minHeight:108,display:'flex',alignItems:'center',justifyContent:'center'}}>{shot.narration}</div>
  <div style={{position:'absolute',bottom:18,left:140,right:140,height:7,borderRadius:99,background:'rgba(125,94,69,.18)',overflow:'hidden'}}><div style={{width:`${progress}%`,height:'100%',background:'#e98b73'}}/></div>
 </AbsoluteFill>;
};
