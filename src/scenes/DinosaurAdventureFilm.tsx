import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

const chapters = [
 {id:'MUSEUM',title:'A MYSTERY IN THE MUSEUM',tag:'THE DISCOVERY',subtitle:'One glowing fossil. One impossible journey.',sky:'#6aa7d8',land:'#d7a66e',accent:'#ffe28a',species:'FOSSIL'},
 {id:'VALLEY',title:'WELCOME TO THE LOST WORLD',tag:'THE JOURNEY BEGINS',subtitle:'A world of giants stretches beyond the horizon.',sky:'#70c7ed',land:'#3e9568',accent:'#fff0a8',species:'BRACHIO'},
 {id:'GIANTS',title:'THE GENTLE GIANTS',tag:'MEET THE HERBIVORES',subtitle:'Some of the largest dinosaurs lived on plants.',sky:'#a4d8e7',land:'#4e9b64',accent:'#d9f6b2',species:'BRACHIO'},
 {id:'RAPTORS',title:'FOOTSTEPS IN THE FERNS',tag:'A CLOSE CALL',subtitle:'Fast hunters move through the undergrowth.',sky:'#547e9a',land:'#235b4d',accent:'#ffc77e',species:'RAPTOR'},
 {id:'SPARK',title:'A FRIEND CALLED SPARK',tag:'A LITTLE TRICERATOPS',subtitle:'Courage can begin with a small act of kindness.',sky:'#f4bd86',land:'#4c9365',accent:'#ffe5a7',species:'TRICERATOPS'},
 {id:'NEST',title:'THE MISSING EGG',tag:'A DELICATE RESCUE',subtitle:'Every life matters in this ancient valley.',sky:'#80b9c9',land:'#397d59',accent:'#ffe4a0',species:'EGG'},
 {id:'TITAN',title:'TITAN, THE TYRANT KING',tag:'A GIANT APPEARS',subtitle:'The greatest predator is not always the villain.',sky:'#7b8fa8',land:'#3c5f4e',accent:'#ffd18a',species:'REX'},
 {id:'VOLCANO',title:'WHEN THE EARTH TREMBLES',tag:'THE GREAT ESCAPE',subtitle:'The herd must find a safer path.',sky:'#e68b68',land:'#514a4a',accent:'#ffd08a',species:'REX'},
 {id:'SUNSET',title:'THE LAST GOLDEN SUNSET',tag:'A MOMENT TO REMEMBER',subtitle:'A family is reunited beneath the ancient sky.',sky:'#f39a72',land:'#527b55',accent:'#ffe8a6',species:'TRICERATOPS'},
 {id:'RETURN',title:'A SECRET FROM THE PAST',tag:'BACK TO THE MUSEUM',subtitle:'The smallest clue can hold the biggest adventure.',sky:'#617ca7',land:'#4b6176',accent:'#b9f4ff',species:'FOSSIL'}
];

const Dino:React.FC<{type:string;x:number;y:number;s:number;phase:number}> = ({type,x,y,s,phase}) => {
 const bob=Math.sin(phase*.045)*5;
 if(type==='FOSSIL') return <g transform={'translate('+x+' '+(y+bob)+') scale('+s+')'} fill="none" stroke="#d7c6a4" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"><path d="M-120 40 Q-80 -25 -25 -20 Q25 -15 45 20 L95 30 M-20 -18 L-45 -85 M5 -10 L25 -82 M40 12 L75 -55 M-90 22 L-115 100 M65 25 L105 92 M-80 25 L-50 90 M-120 40 L-165 5"/><circle cx="95" cy="27" r="20" strokeWidth="8"/><path d="M85 20 l18 12 M-35 -80 l-18 -14 M12 -78 l20 -12"/></g>;
 if(type==='BRACHIO') return <g transform={'translate('+x+' '+(y+bob)+') scale('+s+')'}><path d="M-150 15 Q-100 -48 -10 -40 Q65 -42 105 0 L140 18 Q158 28 142 44 L105 48 Q60 30 20 38 L-95 42Z" fill="#6caa78" stroke="#285b4a" strokeWidth="5"/><path d="M55 8 Q72 -70 82 -145 Q90 -195 130 -195 Q160 -190 143 -164 L112 -142 L120 -20" fill="#79b985" stroke="#285b4a" strokeWidth="6"/><ellipse cx="145" cy="-187" rx="39" ry="25" fill="#82c58d" stroke="#285b4a" strokeWidth="5"/><circle cx="160" cy="-194" r="5" fill="#152b24"/><path d="M165 -177 Q180 -170 190 -181" stroke="#285b4a" strokeWidth="4" fill="none"/><g transform={`rotate(${Math.sin(phase*.11)*10} -75 35)`}><path d="M-80 30 L-90 112 L-60 112 L-42 38" fill="none" stroke="#477f5c" strokeWidth="20" strokeLinecap="round"/></g><g transform={`rotate(${-Math.sin(phase*.11)*10} 62 35)`}><path d="M45 35 L55 112 L84 112 L78 32" fill="none" stroke="#477f5c" strokeWidth="20" strokeLinecap="round"/></g><path d="M-135 16 L-190 -18" fill="none" stroke="#477f5c" strokeWidth="20" strokeLinecap="round"/></g>;
 if(type==='RAPTOR') return <g transform={'translate('+x+' '+(y+bob)+') scale('+s+')'}><path d="M-95 5 Q-55 -55 20 -35 Q70 -25 78 8 L145 22 L180 8 L150 40 L80 48 L40 30 L-15 35 L-55 90 L-75 90 L-50 20 L-110 8 L-190 -55 L-120 -30Z" fill="#bd9865" stroke="#4d392b" strokeWidth="5"/><path d="M50 -25 Q85 -85 120 -98 Q145 -105 154 -85 L130 -62 L90 -45" fill="#bd9865" stroke="#4d392b" strokeWidth="5"/><circle cx="136" cy="-91" r="5" fill="#fff5c8"/><circle cx="138" cy="-91" r="2.5" fill="#21180f"/><g transform={`rotate(${Math.sin(phase*.16)*14} -20 25)`}><path d="M-35 22 L-5 92 L-35 100" stroke="#7f5a3c" strokeWidth="12" strokeLinecap="round" fill="none"/></g><g transform={`rotate(${-Math.sin(phase*.16)*14} 55 25)`}><path d="M45 25 L68 92 L45 100" stroke="#7f5a3c" strokeWidth="12" strokeLinecap="round" fill="none"/></g></g>;
 if(type==='TRICERATOPS') return <g transform={'translate('+x+' '+(y+bob)+') scale('+s+')'}><path d="M-110 15 Q-75 -48 5 -40 Q75 -40 100 8 L125 35 L85 53 L-85 45Z" fill="#8bbd70" stroke="#3d6748" strokeWidth="5"/><path d="M65 -20 Q85 -95 140 -90 Q195 -80 180 -30 L150 10 L100 10" fill="#a2ca7b" stroke="#3d6748" strokeWidth="6"/><path d="M118 -78 L103 -123 L132 -95 M157 -78 L184 -118 L170 -66" fill="#f3e5b7" stroke="#806e4a" strokeWidth="5"/><path d="M105 -85 Q125 -145 175 -115 Q215 -85 175 -38 L130 -30Z" fill="#75a95f" stroke="#3d6748" strokeWidth="5"/><circle cx="155" cy="-78" r="6" fill="#172b1b"/><path d="M175 -50 Q190 -42 198 -55" stroke="#3d6748" strokeWidth="4" fill="none"/><g transform={`rotate(${Math.sin(phase*.12)*9} -75 35)`}><path d="M-75 35 L-80 95" stroke="#527c4c" strokeWidth="17" strokeLinecap="round"/></g><g transform={`rotate(${-Math.sin(phase*.12)*9} -15 38)`}><path d="M-15 38 L-10 95" stroke="#527c4c" strokeWidth="17" strokeLinecap="round"/></g><g transform={`rotate(${Math.sin(phase*.12)*9} 55 38)`}><path d="M55 38 L65 95" stroke="#527c4c" strokeWidth="17" strokeLinecap="round"/></g></g>;
 return <g transform={'translate('+x+' '+(y+bob)+') scale('+s+')'}><path d="M-170 10 Q-110 -85 -15 -70 Q75 -60 110 0 L155 22 L180 4 L155 48 L90 50 L45 35 L-75 45Z" fill="#687f68" stroke="#283e37" strokeWidth="7"/><path d="M55 -30 Q90 -120 145 -130 Q190 -125 190 -88 L155 -65 L110 -42" fill="#718d71" stroke="#283e37" strokeWidth="7"/><g transform={`rotate(${Math.sin(phase*.13)*10} -95 20)`}><path d="M-105 15 L-120 112 L-85 112 L-58 35" fill="none" stroke="#4e6858" strokeWidth="22" strokeLinecap="round"/></g><g transform={`rotate(${-Math.sin(phase*.13)*10} 55 25)`}><path d="M35 30 L45 115 L80 115 L75 24" fill="none" stroke="#4e6858" strokeWidth="22" strokeLinecap="round"/></g><circle cx="164" cy="-110" r="7" fill="#fff4b0"/><circle cx="166" cy="-110" r="3" fill="#111"/></g>;
};

const Kid:React.FC<{x:number;y:number;s:number;girl?:boolean;wave:number}> = ({x,y,s,girl,wave}) => {
 const bob=Math.sin(wave*.09)*3.5;
 const arm=Math.sin(wave*.08)*8;
 const raised= Math.sin(wave*.08)*9-24;
 const blink=wave%163<5;
 const mouth=Math.abs(Math.sin(wave*.12))*3.5;
 const shirt=girl?'#f08ca4':'#087b78';
 const hair=girl?'#52392f':'#53382e';
 return <g transform={`translate(${x} ${y+bob}) scale(${s})`}>
  <ellipse cx="0" cy="5" rx="31" ry="12" fill="#182d30" opacity=".22"/>
  <path d="M-17 -88 L18 -88 L25 -43 L-25 -43Z" fill={shirt}/>
  <path d={`M-22 -45 L-30 ${3+arm} L-12 ${5+arm} L-5 -32 L8 ${5-arm} L28 ${3-arm} L20 -45Z`} fill={shirt}/>
  <path d={`M-20 -84 L${-37+arm} -45 M19 -83 L35 -48`} stroke="#c98256" strokeWidth="10" strokeLinecap="round"/>
  <path d={`M35 -48 L${38+Math.sin(wave*.08)*10} ${-65+raised}`} stroke="#c98256" strokeWidth="10" strokeLinecap="round"/>
  <circle cx={38+Math.sin(wave*.08)*10} cy={-65+raised} r="6" fill="#e9a36e"/>
  <path d={`M-13 0 L${-17+Math.sin(wave*.08)*8} 42 M14 0 L${21-Math.sin(wave*.08)*8} 42`} stroke="#d99a57" strokeWidth="13" strokeLinecap="round"/>
  <path d="M-17 42 L-29 46 M21 42 L35 46" stroke="#f4f1e7" strokeWidth="12" strokeLinecap="round"/>
  <circle cx="0" cy="-108" r="22" fill="#e9a36e"/>
  <path d={`M-22 -112 Q-25 -145 5 -139 Q25 -136 23 -113 Q8 -128 -5 -119 Q-13 -110 -22 -112Z`} fill={hair}/>
  <g transform={`scale(1 ${blink ? 0.08 : 1})`}><circle cx="-8" cy="-109" r="3.5" fill="#1d2525"/><circle cx="8" cy="-109" r="3.5" fill="#1d2525"/></g>
  <path d={`M-6 -98 Q0 ${-92+mouth} 7 -98`} stroke="#864f3c" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  {girl?<g fill={hair}><circle cx="-24" cy="-132" r="8"/><circle cx="24" cy="-132" r="8"/></g>:null}
 </g>;
};

const Caption:React.FC<{text:string;f:number}> = ({text,f}) => <g opacity={interpolate(f,[0,18,205,225],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}><rect x="260" y="900" width="1400" height="90" rx="22" fill="#071b20" opacity=".78"/><text x="960" y="957" textAnchor="middle" fill="#fffdf4" fontSize="30" fontWeight="600">{text}</text></g>;

export const DinosaurAdventureFilm:React.FC = () => {
 const f=useCurrentFrame();
 const chapterIndex=Math.min(9,Math.floor(f/1800));
 const local=f%1800;
 const shot=Math.floor(local/225);
 const beat=local%225;
 const c=chapters[chapterIndex];
 const cameraMode=shot%8;
 const pan=Math.sin(beat/225*Math.PI*2)*68+(cameraMode-3.5)*34;
 const zoom=1.06+.075*Math.sin(beat*.018)+(cameraMode===2?.12:cameraMode===3?.08:0);
 const cameraY=cameraMode===0?-38:cameraMode===1?52:cameraMode===4?-18:cameraMode===6?32:0;
 const cameraTilt=cameraMode===5?-2.2:cameraMode===7?2.2:0;
 const exposure=chapterIndex===3||chapterIndex===6||chapterIndex===7?.24:.34;
 const flash=interpolate(beat,[0,20,330,360],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const xDino=1240+pan+(c.species==='RAPTOR'?Math.sin(beat*.06)*65:0);
 return <AbsoluteFill style={{backgroundColor:'#07151d',fontFamily:'Trebuchet MS, Arial, sans-serif',overflow:'hidden'}}>
  <Audio src={staticFile('dinosaur-narration.wav')} volume={1}/><Audio src={staticFile('dinosaur-score.wav')} volume={.28}/>
  <svg width="100%" height="100%" viewBox="0 0 1920 1080">
   <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor={c.sky}/><stop offset=".68" stopColor="#f7d8b0"/><stop offset="1" stopColor="#f4c9a0"/></linearGradient><linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop stopColor={c.land}/><stop offset="1" stopColor="#24513b"/></linearGradient><radialGradient id="sun"><stop stopColor="#fffef0" stopOpacity="1"/><stop offset=".24" stopColor={c.accent} stopOpacity=".72"/><stop offset="1" stopColor={c.accent} stopOpacity="0"/></radialGradient><radialGradient id="cinematicLight"><stop stopColor="#fff8d9" stopOpacity=".62"/><stop offset=".42" stopColor={c.accent} stopOpacity=".2"/><stop offset="1" stopColor={c.accent} stopOpacity="0"/></radialGradient><linearGradient id="lightRay"><stop stopColor="#fff8d8" stopOpacity=".2"/><stop offset="1" stopColor="#fff8d8" stopOpacity="0"/></linearGradient><filter id="blur"><feGaussianBlur stdDeviation="16"/></filter><filter id="softGlow"><feGaussianBlur stdDeviation="9"/></filter><filter id="characterShadow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="blur"/><feOffset dy="9"/><feComponentTransfer><feFuncA type="linear" slope=".38"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
   <rect width="1920" height="1080" fill="url(#sky)"/><circle cx={1450-pan*.3} cy="220" r="420" fill="url(#sun)"/><ellipse cx="980" cy="360" rx="1050" ry="620" fill="url(#cinematicLight)"/><g opacity=".42">{Array.from({length:9},(_,i)=><path key={'ray'+i} d={`M${1120+i*38} 170 L${700+i*130} 900 L${900+i*120} 900 L${1190+i*35} 170Z`} fill="url(#lightRay)"/>)}</g>
   <path d="M0 620 L210 360 L380 600 L610 290 L840 620 L1080 390 L1290 620 L1510 330 L1750 610 L1920 440 V1080 H0Z" fill="#496d68" opacity=".48"/>
   <path d="M0 710 Q280 600 530 700 T1050 670 T1600 700 T1920 640 V1080 H0Z" fill="url(#ground)"/>
   {Array.from({length:72},(_,i)=><g key={i} opacity={.28+(i%4)*.12}><path d={'M'+((i*83+pan*1.3)%2050-50)+' 760 q-38 -100 0 -190 q38 90 0 190'} fill={i%2?'#194d39':'#286747'}/><path d={'M'+((i*83+pan*1.3)%2050-50)+' 760 q-80 -55 -90 -130 q75 20 90 130'} fill="#286747"/></g>)}
   {Array.from({length:32},(_,i)=><circle key={'mist'+i} cx={(i*131+f*.4)%2050-50} cy={570+(i%5)*55} r={22+(i%4)*9} fill="#f4f6df" opacity=".07" filter="url(#blur)"/>)}
   <g filter="url(#characterShadow)" transform={`translate(${pan*.25} ${cameraY}) rotate(${cameraTilt} 960 540) scale(${zoom})`} style={{transformOrigin:'960px 540px'}}>
    {c.species==='FOSSIL'?<g transform="translate(960 570)"><Dino type="FOSSIL" x={0} y={0} s={2.2} phase={beat}/><rect x="-310" y="90" width="620" height="130" rx="24" fill="#d2c5a5" opacity=".9"/><text x="0" y="170" textAnchor="middle" fill="#51452f" fontSize="32">THE AGE OF DINOSAURS</text></g>:null}
    {c.species==='EGG'?<g><ellipse cx="1250" cy="760" rx="240" ry="90" fill="#244d36"/>{[0,1,2,3].map(i=><ellipse key={i} cx={1100+i*95} cy={690+(i%2)*20} rx="52" ry="72" fill={i===2?'#fff1c8':'#d9d2a7'} stroke="#8d8a65" strokeWidth="5"/>)}<path d="M1295 670 l30 -45 l20 50" fill="#fff1c8" stroke="#8d8a65" strokeWidth="5"/></g>:null}
    {c.species!=='FOSSIL'&&c.species!=='EGG'?<Dino type={c.species} x={xDino} y={690} s={c.species==='BRACHIO'?1.65:c.species==='REX'?1.85:1.55} phase={f}/>:null}
    {c.id!=='MUSEUM'&&c.id!=='RETURN'?<g><Kid x={430+Math.sin(beat*.01)*18} y={790} s={1.2} wave={f}/><Kid x={550+Math.sin(beat*.01+1)*16} y={790} s={1.16} girl wave={f+40}/></g>:null}
    {c.id==='MUSEUM'||c.id==='RETURN'?<g><rect x="80" y="180" width="1760" height="560" rx="24" fill="#23394d" opacity=".48"/><path d="M130 690 H1790" stroke="#e8d5b2" strokeWidth="18"/><Dino type="FOSSIL" x={960} y={590} s={2.6} phase={f}/><Kid x={570} y={790} s={1.2} wave={f}/><Kid x={680} y={790} s={1.16} girl wave={f+30}/></g>:null}
   </g>
   {c.id==='VOLCANO'?<g><path d="M1440 420 L1540 130 L1640 420Z" fill="#393c3b"/><path d="M1530 185 Q1570 120 1605 180" stroke="#ffb05e" strokeWidth="22" fill="none"/>{Array.from({length:30},(_,i)=><circle key={i} cx={1500+(i*53+f*2)%500} cy={100+(i*37+f*1.4)%430} r={4+i%5} fill="#ffb05e" opacity=".75"/>)}</g>:null}
   <rect x="70" y="55" width="1780" height="76" rx="20" fill="#071b20" opacity=".7" stroke={c.accent} strokeOpacity=".7" strokeWidth="2"/><text x="115" y="103" fill={c.accent} fontSize="22" fontWeight="800" letterSpacing="4">{c.tag}</text><text x="1800" y="103" textAnchor="end" fill="#fff8e9" fontSize="20" letterSpacing="3">THE SECRET VALLEY • {String(chapterIndex+1).padStart(2,'0')}/10 • SHOT {String(shot+1).padStart(2,'0')}/08</text>
   <text x="960" y="830" textAnchor="middle" fill="#fffaf0" fontSize="48" fontWeight="900" letterSpacing="2">{c.title}</text><Caption text={c.subtitle} f={beat}/>
   <rect x="70" y="1020" width="1780" height="4" rx="2" fill="#fff" opacity=".24"/><rect x="70" y="1020" width={1780*(f/18000)} height="4" rx="2" fill={c.accent}/><rect width="1920" height="1080" fill="#fff5d8" opacity={exposure*.24} pointerEvents="none"/><ellipse cx={620+pan} cy="260" rx="560" ry="300" fill="url(#cinematicLight)" opacity=".65" pointerEvents="none"/><rect width="1920" height="1080" fill="#09151c" opacity={1-flash*.08} pointerEvents="none"/>
  </svg>
 </AbsoluteFill>;
};
