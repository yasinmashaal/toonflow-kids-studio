// Seedance 2.6 explainer composition — rendered through the shared Remotion root.
import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate } from 'remotion';

const scenes = [
 {title:'MEET SEEDANCE 2.6',sub:'The AI video model changing how creators turn ideas into moving images.',label:'INTRODUCING BYTE DANCE AI VIDEO',accent:'#7dd3fc',kind:0},
 {title:'WHAT IS SEEDANCE?',sub:'An AI video generation model from ByteDance that can create video from text and visual references.',label:'TEXT • IMAGE • VIDEO • AUDIO',accent:'#a78bfa',kind:1},
 {title:'TEXT TO VIDEO',sub:'Describe a scene in everyday language and let the model turn your idea into a moving visual.',label:'YOUR WORDS BECOME A SCENE',accent:'#38bdf8',kind:2},
 {title:'BRING IMAGES TO LIFE',sub:'Use reference images to guide the look of a shot, then add motion, camera movement, and atmosphere.',label:'IMAGE-TO-VIDEO WORKFLOWS',accent:'#f59e0b',kind:3},
 {title:'MORE THAN PICTURES',sub:'Seedance 2.6 supports audio-oriented workflows, helping creators build scenes with dialogue and sound in mind.',label:'AUDIO • DIALOGUE • SOUND',accent:'#f472b6',kind:4},
 {title:'CONTROL THE DETAILS',sub:'It supports short clips, reference assets, and high-resolution output options. Exact limits depend on the platform and settings.',label:'REFERENCE-LED CREATION',accent:'#34d399',kind:5},
 {title:'WHO IS IT FOR?',sub:'Filmmakers, advertisers, educators, and creators can explore new ways to prototype and produce visual stories.',label:'CREATORS • TEAMS • STORYTELLERS',accent:'#c4b5fd',kind:6},
 {title:'WHAT WOULD YOU CREATE?',sub:'AI video tools are evolving quickly. Follow for more practical explainers and tell us your next video idea.',label:'FOLLOW FOR MORE AI EXPLAINED',accent:'#67e8f9',kind:7}
] as const;
const Art:React.FC<{kind:number;color:string;frame:number}> = ({kind,color,frame}) => {
 const p=1+Math.sin(frame*.07)*.025;
 return <g transform={`translate(540 850) scale(${p})`}>
  <rect x="-300" y="-270" width="600" height="540" rx="38" fill="#10243a" stroke={color} strokeWidth="4"/>
  {kind===0&&<g><circle r="150" fill={color} opacity=".13"/><path d="M-90 -65L-90 65L30 0Z" fill={color}/><text y="190" fill="#fff" textAnchor="middle" fontSize="38" fontWeight="900">SEEDANCE 2.6</text><path d="M-210 -190H210M-210 190H210" stroke={color} opacity=".5" strokeWidth="3"/></g>}
  {kind===1&&<g>{['TEXT','IMAGE','VIDEO','AUDIO'].map((t,i)=><g key={t} transform={`translate(${(i%2)*230-115} ${Math.floor(i/2)*170-85})`}><rect x="-95" y="-55" width="190" height="110" rx="20" fill="#203b56" stroke={color} strokeWidth="3"/><text y="10" textAnchor="middle" fill="#fff" fontSize="28" fontWeight="800">{t}</text></g>)}<path d="M-115 0H115M0 -85V85" stroke={color} strokeWidth="3" strokeDasharray="8 8"/></g>}
  {kind===2&&<g><rect x="-235" y="-185" width="470" height="95" rx="18" fill="#203b56"/><text x="-205" y="-125" fill="#fff" fontSize="25">A cinematic city at night...</text><path d="M-240 170V20L-170 -45L-105 35V-110L-35 -165L35 -70V25L105 -35L175 30V170Z" fill={color} opacity=".45"/><circle cx="160" cy="-155" r="36" fill="#fde68a"/></g>}
  {kind===3&&<g><rect x="-235" y="-190" width="200" height="310" rx="18" fill="#29445e"/><circle cx="-135" cy="-90" r="38" fill="#fbbf24"/><path d="M-220 95L-165 10L-115 70L-80 20L-45 95Z" fill="#4ade80"/><path d="M0 0H90M65 -30L95 0L65 30" stroke={color} strokeWidth="12" fill="none" strokeLinecap="round"/><rect x="120" y="-110" width="115" height="220" rx="16" fill="#203b56" stroke={color} strokeWidth="3"/><path d="M145 0L165 22L210 -35" stroke={color} strokeWidth="9" fill="none"/></g>}
  {kind===4&&<g><circle r="125" fill={color} opacity=".12"/>{Array.from({length:9},(_,i)=><rect key={i} x={-190+i*43} y={-Math.abs(Math.sin(i*.8+frame*.04))*110} width="20" height={40+Math.abs(Math.sin(i*.8+frame*.04))*220} rx="10" fill={color}/>)}<text y="205" fill="#fff" textAnchor="middle" fontSize="27" fontWeight="800">VOICE + SOUND</text></g>}
  {kind===5&&<g><rect x="-235" y="-190" width="470" height="380" rx="24" fill="#0b1b2c"/><path d="M-190 100L-100 20L-10 65L90 -70L190 -145" fill="none" stroke={color} strokeWidth="13" strokeLinecap="round"/><circle cx="-190" cy="100" r="12" fill={color}/><circle cx="190" cy="-145" r="12" fill={color}/><text y="165" textAnchor="middle" fill="#fff" fontSize="25">DETAIL • REFERENCES • OUTPUT</text></g>}
  {kind===6&&<g>{['FILM','ADS','EDUCATION','SOCIAL'].map((t,i)=><g key={t} transform={`translate(${(i%2)*230-115} ${Math.floor(i/2)*170-85})`}><rect x="-95" y="-55" width="190" height="110" rx="18" fill="#203b56" stroke={color} strokeWidth="3"/><text y="9" textAnchor="middle" fill="#fff" fontSize="23" fontWeight="800">{t}</text></g>)}</g>}
  {kind===7&&<g><circle r="165" fill={color} opacity=".12"/><path d="M-100 0L-25 75L125 -95" fill="none" stroke={color} strokeWidth="25" strokeLinecap="round" strokeLinejoin="round"/><text y="205" textAnchor="middle" fill="#fff" fontSize="30" fontWeight="900">CREATE WHAT'S NEXT</text></g>}
 </g>;
};
export const Seedance26Short:React.FC=()=>{
 const f=useCurrentFrame(), idx=Math.min(7,Math.floor(f/450)), local=f%450, s=scenes[idx];
 const fade=interpolate(local,[0,18,430,450],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:'#071321',fontFamily:'Arial,sans-serif',overflow:'hidden'}}>
  <Audio src={staticFile('seedance26-audio.mp3')}/>
  <svg width="100%" height="100%" viewBox="0 0 1080 1920">
   <defs><radialGradient id="glow"><stop stopColor={s.accent} stopOpacity=".3"/><stop offset="1" stopColor={s.accent} stopOpacity="0"/></radialGradient></defs>
   <rect width="1080" height="1920" fill="#071321"/><ellipse cx="540" cy="820" rx="680" ry="760" fill="url(#glow)"/>
   {Array.from({length:45},(_,n)=><circle key={n} cx={(n*193+f*.55)%1080} cy={(n*277+f*.8)%1920} r={1+n%3} fill={s.accent} opacity=".35"/>)}
   <rect x="55" y="80" width="970" height="110" rx="28" fill="#020914" stroke={s.accent} strokeWidth="2"/>
   <text x="540" y="150" fill="#fff" fontSize="38" fontWeight="900" textAnchor="middle" letterSpacing="3">AI VIDEO EXPLAINED</text>
   <Art kind={s.kind} color={s.accent} frame={f}/>
   <rect x="55" y="1370" width="970" height="370" rx="34" fill="#020914" opacity=".96" stroke={s.accent} strokeWidth="3"/>
   <text x="540" y="1445" fill={s.accent} fontSize="24" fontWeight="800" textAnchor="middle">{s.label}</text>
   <text x="540" y="1535" fill="#fff" fontSize={s.title.length>25?43:54} fontWeight="900" textAnchor="middle">{s.title}</text>
   <foreignObject x="105" y="1580" width="870" height="135"><div style={{color:'#dbeafe',fontSize:28,lineHeight:1.45,textAlign:'center',direction:'ltr',fontWeight:600}}>{s.sub}</div></foreignObject>
   <rect x="55" y="1790" width="970" height="7" rx="4" fill="#fff" opacity=".2"/><rect x="55" y="1790" width={970*(idx+local/450)/8} height="7" rx="4" fill={s.accent}/>
   <text x="540" y="1850" fill="#cbd5e1" fontSize="21" textAnchor="middle">SEEDANCE 2.6 • BYTEDANCE</text>
   <rect width="1080" height="1920" fill="#020914" opacity={1-fade}/>
  </svg>
 </AbsoluteFill>;
};