import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, delayRender, continueRender, cancelRender} from 'remotion';
import {ExpressiveActor, blend, clamp01, smooth} from '../components/ExpressiveActor';
const FPS=30;
type WordCue={start:number;end:number};
type Timing={duration:number;words:WordCue[]};
const lines=[
 {text:'ساعت شهر خوابیده؛ همه دیر رسیدن!',color:'#ffe2a5',speaker:'courier'},
 {text:'نگران نباش، اول باید بفهمیم مشکل از کجاست.',color:'#9de7de',speaker:'inventor'},
 {text:'درست شد! گاهی یک راه‌حل ساده کافیه.',color:'#ffe2a5',speaker:'courier'},
] as const;
const buildings=Array.from({length:11},(_,i)=>({x:i*112-45,h:220+(i*137)%330,w:88+(i*19)%42}));
const Caption:React.FC<{text:string;color:string;local:number;timing?:Timing}>=({text,color,local,timing})=>{
 const words=text.split(' '), index=timing?timing.words.findIndex(w=>local>=w.start&&local<w.end):Math.min(words.length-1,Math.floor(clamp01((local-.65)/5.5)*words.length));
 return <div dir="rtl" style={{position:'absolute',top:145,left:85,right:85,textAlign:'center',fontFamily:'Arial,Tahoma,sans-serif',fontSize:66,fontWeight:900,lineHeight:1.55,color:'white',textShadow:'0 4px 12px #111729'}}>
 {words.map((word,i)=><React.Fragment key={i}><span style={{color:i===index?color:'#f7f6f1'}}>{word}</span>{' '}</React.Fragment>)}
 </div>;
};
const Clock:React.FC<{x:number;y:number;frame:number;fixed:boolean}>=({x,y,frame,fixed})=><g transform={`translate(${x} ${y})`}>
 <circle r="160" fill="#192441" opacity=".22" transform="translate(0 13)"/>
 <circle r="145" fill="#f3bf7b" stroke="#262946" strokeWidth="10"/><circle r="125" fill="#fff5da" stroke="#262946" strokeWidth="5"/>
 {Array.from({length:12},(_,i)=><path key={i} d="M0 -111 V-96" stroke="#47475d" strokeWidth={i%3===0?8:4} strokeLinecap="round" transform={`rotate(${i*30})`}/>)}
 <path d="M0 0 L0 -66" stroke="#383e5b" strokeWidth="13" strokeLinecap="round" transform="rotate(80)"/>
 <path d="M0 0 L0 -95" stroke="#383e5b" strokeWidth="8" strokeLinecap="round" transform={`rotate(${fixed?frame*2:218})`}/>
 <circle r="12" fill="#d26348"/>
 </g>;
export const Expressive2DShowcase:React.FC<{withAudio?:boolean}>=({withAudio=false})=>{
 const [timings,setTimings]=useState<Timing[]>([]);
 const [handle]=useState(()=>withAudio?delayRender('Load expressive voice timings'):null);
 useEffect(()=>{
   if(handle===null)return;
   fetch(staticFile('expressive-demo/timings.json')).then(r=>{if(!r.ok)throw Error('Missing voice timings');return r.json();}).then((data:Timing[])=>{setTimings(data);continueRender(handle);}).catch(e=>cancelRender(e));
 },[handle]);
 const frame=useCurrentFrame(),shot=Math.min(2,Math.floor(frame/(8*FPS))),local=frame/FPS-shot*8,line=lines[shot];
 const entrance=smooth(local/.55), speaking=timings[shot]?timings[shot].words.some(w=>local>=w.start&&local<w.end):local>.65&&local<6.15, amp=speaking?Math.max(.15,Math.abs(Math.sin(frame*.51)*Math.cos(frame*.13))):0;
 const pan=blend(-12,12,local/8);
 return <AbsoluteFill style={{background:'#17243f',overflow:'hidden'}}>
 {withAudio&&lines.map((_,i)=><Sequence key={i} from={i*8*FPS} durationInFrames={8*FPS}><Audio src={staticFile('expressive-demo/line-'+i+'.mp3')}/></Sequence>)}
 <svg width="1080" height="1920" viewBox="0 0 1080 1920" role="img" aria-label="Original animated story about repairing a city clock">
  <defs>
   <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop stopColor={shot===2?'#533e67':'#192e55'}/><stop offset="1" stopColor={shot===2?'#e7a36f':'#69759e'}/></linearGradient>
   <linearGradient id="wall" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f4d8ac"/><stop offset="1" stopColor="#cc927a"/></linearGradient>
   <radialGradient id="halo"><stop stopColor="#ffd8a1" stopOpacity=".4"/><stop offset="1" stopColor="#ffd8a1" stopOpacity="0"/></radialGradient>
  </defs>
  <rect width="1080" height="1920" fill="url(#sky)"/>
  <g transform={`translate(${pan} 0)`}>
   <circle cx="835" cy="520" r="205" fill="url(#halo)"/><circle cx="835" cy="520" r="70" fill="#ffd7a0" opacity=".9"/>
   <path d="M-50 1120 L150 810 350 1080 580 750 850 1100 1130 820 V1450 H-50Z" fill="#354565" opacity=".8"/>
   {buildings.map(({x,h,w},i)=><g key={i} transform={`translate(${x} ${1350-h})`}><rect width={w} height={h} rx="8" fill={i%2?'#303b60':'#3e4c71'}/>{Array.from({length:Math.floor(h/59)},(_,j)=><g key={j} opacity={.45+(j%3)*.18}><rect x="14" y={25+j*57} width="16" height="24" rx="3" fill="#f7c77f"/><rect x="48" y={25+j*57} width="16" height="24" rx="3" fill="#f7c77f"/></g>)}</g>)}
  </g>
  <rect y="1350" width="1080" height="570" fill="#24324d"/>
  <path d="M0 1370 H1080 M0 1610 H1080" stroke="#69728c" strokeWidth="8"/>
  {shot===1?<g>
    <rect x="120" y="420" width="840" height="870" rx="42" fill="url(#wall)" stroke="#29304c" strokeWidth="12"/>
    <rect x="152" y="455" width="776" height="750" rx="29" fill="#4d526b"/>
    <rect x="210" y="495" width="320" height="103" rx="14" fill="#f8dda6"/>
    <text x="370" y="560" textAnchor="middle" fill="#41445d" fontSize="36" fontWeight="bold">تعمیرگاه ساعت</text>
    <Clock x={710} y={780} frame={frame} fixed={false}/>
    <path d="M200 1190 H870" stroke="#7b6270" strokeWidth="28" strokeLinecap="round"/>
  </g>:<g>
    <rect x="350" y="510" width="380" height="850" rx="24" fill="#c6a9a0" stroke="#30334f" strokeWidth="10"/>
    <path d="M310 540 L540 387 770 540Z" fill="#e1ae82" stroke="#30334f" strokeWidth="10" strokeLinejoin="round"/>
    <Clock x={540} y={765} frame={frame} fixed={shot===2}/>
    <rect x="470" y="1020" width="140" height="337" rx="55" fill="#53465c" stroke="#30334f" strokeWidth="8"/>
   </g>}
  <g>
   <ExpressiveActor frame={frame} x={shot===1?415:290} y={1535} scale={1.6} variant="courier" seed={1} emotion={shot===0?'worry':shot===2?'joy':'calm'} gesture={shot===0?'explain':shot===2?'celebrate':'rest'} gestureProgress={entrance} talk={line.speaker==='courier'?amp:0} gaze={4}/>
   <ExpressiveActor frame={frame} x={shot===1?715:790} y={1535} scale={1.6} variant="inventor" seed={2} facing={-1} emotion={shot===1?'calm':shot===2?'joy':'surprise'} gesture={shot===1?'think':'rest'} gestureProgress={entrance} talk={line.speaker==='inventor'?amp:0} gaze={4}/>
  </g>
  {shot===2&&Array.from({length:14},(_,i)=>{const a=i*Math.PI*2/14,r=170+local*15;return <circle key={i} cx={540+Math.cos(a)*r} cy={765+Math.sin(a)*r} r={4+i%3*3} fill="#ffe1a0" opacity={Math.max(0,1-local/8)}/>;})}
 </svg>
 <Caption text={line.text} color={line.color} local={local} timing={timings[shot]}/>
 </AbsoluteFill>;
};
