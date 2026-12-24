import React from 'react';
import {AbsoluteFill,Audio,interpolate,staticFile,useCurrentFrame} from 'remotion';

const chapters=[
{title:"The AI Revolution Is Accelerating",sub:"AI is getting better at tasks that once needed hours of human work.",place:"Future City • Opening Shot",bg:["#07172d","#173d65","#62e6ff"]},
{title:"Will Jobs Disappear?",sub:"Some tasks may vanish. Many jobs will change instead.",place:"Global Workforce • Wide Shot",bg:["#10233a","#275b75","#9be9ff"]},
{title:"Data Entry Under Pressure",sub:"Repetitive copying, sorting, and form processing are easier to automate.",place:"Digital Records Hub • Close-up",bg:["#21152f","#593c70","#ffc1e6"]},
{title:"Basic Customer Support",sub:"AI assistants can answer routine questions around the clock.",place:"Customer Service Center • Push In",bg:["#13213c","#315078","#a9c7ff"]},
{title:"Routine Translation",sub:"Simple, repetitive translations may need fewer human hours.",place:"Language Interface Lab • Screen Shot",bg:["#071e32","#116078","#72f3e5"]},
{title:"Repetitive Content Production",sub:"Generic product descriptions and template posts can be generated quickly.",place:"Content Studio • Orbit Shot",bg:["#24182f","#5b365b","#ffca9b"]},
{title:"Administrative Tasks",sub:"Scheduling, document sorting, and routine reporting are increasingly automatable.",place:"Smart Office • Tracking Shot",bg:["#101a32","#263c68","#b4c7ff"]},
{title:"Some Accounting Work",sub:"Invoice entry and standard bookkeeping tasks may be handled by software.",place:"Finance Dashboard • Macro Shot",bg:["#092b2b","#17685d","#a5ffd6"]},
{title:"But Not Every Job Disappears",sub:"AI usually automates parts of a role before it replaces an entire occupation.",place:"Human + AI Workspace • Split Shot",bg:["#281b37","#68446c","#ffc5e8"]},
{title:"Healthcare Needs Human Judgment",sub:"Empathy, responsibility, and complex decisions remain essential.",place:"Healthcare Hub • Warm Close-up",bg:["#102b42","#236c83","#ffe09a"]},
{title:"Skilled Trades Stay Hands-On",sub:"Electricians, plumbers, and technicians work in unpredictable physical spaces.",place:"Workshop • Handheld Shot",bg:["#15203a","#3e4c78","#9deaff"]},
{title:"Teachers and Mentors Adapt",sub:"AI can personalize practice, while people motivate, guide, and care.",place:"Learning Studio • Wide Shot",bg:["#321d39","#7d456e","#ffc3d9"]},
{title:"Creative Direction Matters",sub:"Tools can generate drafts, but taste, originality, and context shape great work.",place:"Creative Lab • Hero Shot",bg:["#20162e","#5c3971","#ffcf9c"]},
{title:"The New Skill: Working With AI",sub:"People who can guide, check, and improve AI output gain new leverage.",place:"AI Collaboration Room • Close-up",bg:["#0b1c2b","#24506a","#7fe5ef"]},
{title:"Learn Skills That Travel",sub:"Communication, problem-solving, adaptability, and digital literacy matter.",place:"Future Skills Academy • Crane Shot",bg:["#13223a","#315b83","#b9d8ff"]},
{title:"Build a Human Advantage",sub:"Combine technical ability with trust, empathy, creativity, and accountability.",place:"Growth Dashboard • Dolly In",bg:["#082238","#28618a","#fff0ad"]},
{title:"Prepare, Don't Panic",sub:"No forecast can name every job that will change or when it will happen.",place:"Sunrise Office • Silhouette",bg:["#241b32","#60435f","#ffd49d"]},
{title:"The Future Is Human + AI",sub:"Adapt, keep learning, and use AI as a tool—not as a substitute for your judgment.",place:"City Rooftop • Final Hero Shot",bg:["#082238","#28618a","#fff0ad"]}
];

const Yasin:React.FC<{f:number}>=({f})=>{
const sway=Math.sin(f*.045)*2.5,blink=f%151<5;
return <g transform={`translate(540 1080) rotate(${sway}) scale(.82)`}>
<ellipse cx="0" cy="420" rx="155" ry="25" fill="#020914" opacity=".58"/>
<path d="M-78 -248 Q-132 -315 -92 -370 Q-55 -425 0 -392 Q62 -430 105 -365 Q143 -310 82 -238 L68 -190 L-75 -190Z" fill="#171820"/>
{Array.from({length:17},(_,i)=><circle key={i} cx={-86+(i%6)*34} cy={-342+Math.floor(i/6)*29+Math.sin(i*2)*8} r={25+(i%3)*3} fill="#24232a"/> )}
<path d="M-74 -245 Q0 -285 74 -245 L94 -145 Q68 -86 0 -78 Q-68 -86 -94 -145Z" fill="#d99a76"/>
<path d="M-87 -226 Q-75 -285 -15 -284 Q53 -294 87 -235 L82 -202 Q45 -224 9 -211 Q-39 -190 -86 -208Z" fill="#211e25"/>
<ellipse cx="-34" cy="-165" rx="16" ry={blink?2:22} fill="#fff"/><ellipse cx="34" cy="-165" rx="16" ry={blink?2:22} fill="#fff"/>
<ellipse cx="-31" cy="-165" rx="8" ry={blink?1:15} fill="#51443b"/><ellipse cx="37" cy="-165" rx="8" ry={blink?1:15} fill="#51443b"/>
<circle cx="-29" cy="-169" r="4" fill="#12151a"/><circle cx="39" cy="-169" r="4" fill="#12151a"/>
<path d="M-11 -126 Q0 -116 13 -126" stroke="#7c403c" strokeWidth="5" fill="none" strokeLinecap="round"/>
<path d="M-82 -130 Q-65 -74 0 -68 Q65 -74 82 -130 L69 -73 Q48 -27 0 -27 Q-48 -27 -69 -73Z" fill="#29232a"/>
<path d="M-115 -90 Q0 -125 115 -90 L132 210 L-132 210Z" fill="#f1eee8"/>
<path d="M-115 -58 L-168 72 L-140 120 M115 -58 L168 72 L140 120" stroke="#f1eee8" strokeWidth="38" strokeLinecap="round" fill="none"/>
<path d="M-132 205 L-116 390 L-15 390 L0 205 L15 390 L116 390 L132 205Z" fill="#242a36"/>
<path d="M-145 390 L-160 435 L-45 435 L-20 390 M20 390 L45 435 L160 435 L145 390" fill="#e7e8eb"/>
</g>
};

const WebsitePanel:React.FC<{f:number;accent:string;index:number}>=({f,accent,index})=>{
const pulse=1+Math.sin(f*.06)*.018;
return <g transform={`translate(540 535) scale(${pulse})`}>
<rect x="-340" y="-225" width="680" height="440" rx="28" fill="#07111f" stroke={accent} strokeWidth="5"/>
<rect x="-320" y="-205" width="640" height="400" rx="16" fill="#f4f7fb"/>
<rect x="-320" y="-205" width="640" height="46" rx="14" fill="#dce5ef"/>
<circle cx="-290" cy="-182" r="7" fill="#ef6a6a"/><circle cx="-265" cy="-182" r="7" fill="#eab65d"/><circle cx="-240" cy="-182" r="7" fill="#69bf8b"/>
<rect x="-285" y="-130" width="570" height="34" rx="8" fill="#fff"/>
<rect x="-270" y="-72" width="250" height="20" rx="7" fill="#142b49"/>
<rect x="-270" y="-36" width="205" height="9" rx="4" fill="#8da0b5"/>
<rect x="-270" y="-16" width="180" height="9" rx="4" fill="#8da0b5"/>
<rect x="-270" y="24" width="140" height="38" rx="10" fill={accent}/>
<rect x="20" y="-72" width="235" height="150" rx="18" fill={accent} opacity=".35"/>
<circle cx="138" cy="2" r="45" fill={accent} opacity=".75"/>
<rect x="-270" y="100" width="160" height="65" rx="10" fill="#dce5ef"/>
<rect x="-85" y="100" width="160" height="65" rx="10" fill="#dce5ef"/>
<rect x="100" y="100" width="160" height="65" rx="10" fill="#dce5ef"/>
</g>
};

export const AIFutureJobsShort:React.FC=()=>{
const f=useCurrentFrame(),idx=Math.min(17,Math.floor(f/300)),local=f%300,s=chapters[idx],[a,b,c]=s.bg;
const opacity=interpolate(local,[0,18,278,300],[.92,1,1,.92],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const zoom=interpolate(local,[0,300],[1.04,1.12]);
return <AbsoluteFill style={{background:a,fontFamily:'Arial,sans-serif',overflow:'hidden'}}>
<Audio src={staticFile('ai-future-jobs-audio.mp3')} volume={1}/>
<svg width="100%" height="100%" viewBox="0 0 1080 1920">
<defs><linearGradient id="income-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor={a}/><stop offset=".58" stopColor={b}/><stop offset="1" stopColor="#030812"/></linearGradient><radialGradient id="income-glow"><stop stopColor={c} stopOpacity=".48"/><stop offset="1" stopColor={c} stopOpacity="0"/></radialGradient></defs>
<rect width="1080" height="1920" fill="url(#income-bg)"/><ellipse cx="540" cy="780" rx="620" ry="800" fill="url(#income-glow)"/>
<g transform={`translate(0 ${Math.sin(local/40)*12}) scale(${zoom})`} style={{transformOrigin:'540px 960px'}}>
{Array.from({length:42},(_,i)=><circle key={i} cx={(i*173+f*.7)%1080} cy={(i*257+f*1.5)%1920} r={1+i%4} fill={c} opacity={.12+(i%4)*.08}/>)}
<WebsitePanel f={f} accent={c} index={idx}/><Yasin f={f}/>
</g>
<path d="M0 0 H1080 V170 Q540 230 0 170Z" fill="#020914" opacity=".55"/>
<text x="70" y="88" fill={c} fontSize="25" fontWeight="800" letterSpacing="4">TOONFLOW • YASIN</text>
<text x="1010" y="88" fill="#d6eafa" fontSize="20" textAnchor="end">AI + FUTURE OF WORK</text>
<rect x="64" y="1420" width="952" height="260" rx="34" fill="#020914" opacity=".8" stroke={c} strokeWidth="2"/>
<text x="540" y="1500" fill={c} fontSize="22" textAnchor="middle" letterSpacing="3">{s.place.toUpperCase()}</text>
<text x="540" y="1585" fill="#fff" fontSize="39" fontWeight="800" textAnchor="middle">{s.title}</text>
<text x="540" y="1645" fill="#d8eaf3" fontSize="25" textAnchor="middle">{s.sub}</text>
<rect x="64" y="1735" width="952" height="5" rx="3" fill="#fff" opacity=".18"/><rect x="64" y="1735" width={952*(idx+local/300)/18} height="5" rx="3" fill={c}/>
<text x="540" y="1810" fill="#d9eaf4" fontSize="21" textAnchor="middle">{String(idx+1).padStart(2,'0')} / 18 • {Math.floor(f/30)}s</text>
<rect width="1080" height="1920" fill="#020711" opacity={1-opacity} pointerEvents="none"/>
</svg></AbsoluteFill>;
};
