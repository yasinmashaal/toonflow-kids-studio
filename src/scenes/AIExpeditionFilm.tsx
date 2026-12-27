import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';

const shots = [
  { start: 0, end: 360, title: 'Entering the Future Lab', line: 'Nika: Arad! Ready to discover how artificial intelligence learns?', speaker: 'nika', place: 'lab' },
  { start: 360, end: 780, title: 'A Big Question', line: 'Arad: How can it tell this is a real cat and not a fluffy toy?', speaker: 'arad', place: 'lab' },
  { start: 780, end: 1200, title: 'Raha Starts the Experiment', line: 'Raha: First, we show it lots of examples. Then we check which patterns it discovers.', speaker: 'raha', place: 'holo' },
  { start: 1200, end: 1650, title: 'Meet Zero the Robot', line: 'Zero: I look for ears, eyes, and body shapes. But I can still make mistakes!', speaker: 'zero', place: 'holo' },
  { start: 1650, end: 2100, title: 'The Smart City Challenge', line: 'Professor Vega: AI can help people find their way and make sense of information.', speaker: 'vega', place: 'city' },
  { start: 2100, end: 2580, title: 'An Unexpected Mistake', line: 'Arad: Wait! Zero mistook a cat for a fluffy hat! Nika: Then we need to test the result.', speaker: 'arad', place: 'sim' },
  { start: 2580, end: 3150, title: 'Teamwork', line: 'Raha: Better examples, clearer questions, and human checks make results more reliable.', speaker: 'raha', place: 'lab' },
  { start: 3150, end: 3600, title: 'Mission Complete', line: 'Everyone: AI is a powerful tool, but thinking carefully and checking the results are still our job!', speaker: 'all', place: 'lab' },
];

const actor = (speaker: string, id: string) => speaker === id || (speaker === 'all' && id !== 'zero');
const Robot: React.FC<{ x:number; y:number; active:boolean }> = ({x,y,active}) => {
  const f=useCurrentFrame();
  const bob=Math.sin(f/8)*8;
  const blink=f%137>130?0.12:1;
  const arm=active?Math.sin(f/5)*28:Math.sin(f/17)*8;
  return <g transform={`translate(${x} ${y+bob})`}>
    <ellipse cx="0" cy="330" rx="118" ry="18" fill="#071525" opacity=".22"/>
    <path d="M-58 168 L-76 285 L-42 310 L-15 210 M58 168 L76 285 L42 310 L15 210" fill="none" stroke="#718ba4" strokeWidth="30" strokeLinecap="round"/>
    <rect x="-88" y="58" width="176" height="174" rx="52" fill="#e9f4f8" stroke="#7894aa" strokeWidth="8"/>
    <rect x="-67" y="83" width="134" height="94" rx="30" fill="#112d47"/>
    <g transform={`scale(1 ${blink})`}><ellipse cx="-30" cy="128" rx="12" ry="19" fill="#61f0e2"/><ellipse cx="30" cy="128" rx="12" ry="19" fill="#61f0e2"/></g>
    <path d={active?"M-26 154 Q0 184 26 154":"M-20 157 Q0 167 20 157"} fill="none" stroke="#61f0e2" strokeWidth="7" strokeLinecap="round"/>
    <path d={`M-75 205 L-126 ${260+arm} L-150 ${225+arm} M75 205 L126 ${260-arm} L150 ${225-arm}`} fill="none" stroke="#b9cbd5" strokeWidth="26" strokeLinecap="round"/>
    <circle cx="-150" cy={225+arm} r="18" fill="#e9f4f8" stroke="#7894aa" strokeWidth="6"/><circle cx="150" cy={225-arm} r="18" fill="#e9f4f8" stroke="#7894aa" strokeWidth="6"/>
    <rect x="-62" y="235" width="124" height="72" rx="22" fill="#294a64" stroke="#a9c1d0" strokeWidth="6"/>
    <path d="M-30 270 H30 M0 246 V294" stroke="#61f0e2" strokeWidth="5"/>
    <path d="M0 58 V27" stroke="#7894aa" strokeWidth="8"/><circle cy="17" r="13" fill="#ffc85e"/>
    <path d="M-44 312 L-58 340 M44 312 L58 340" stroke="#718ba4" strokeWidth="18" strokeLinecap="round"/>
  </g>;
};

const Lab: React.FC<{f:number; holo:boolean}> = ({f,holo}) => (
  <g>
    <defs>
      <linearGradient id="labWall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0d2944"/><stop offset=".55" stopColor="#1c4564"/><stop offset="1" stopColor="#10263e"/></linearGradient>
      <linearGradient id="labFloor" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#315d78"/><stop offset="1" stopColor="#10283e"/></linearGradient>
      <radialGradient id="portal"><stop stopColor="#f5ffff" stopOpacity=".9"/><stop offset=".35" stopColor="#3ce8ed" stopOpacity=".65"/><stop offset="1" stopColor="#1a75bc" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="1920" height="1080" fill="url(#labWall)"/>
    {Array.from({length:12},(_,i)=><g key={i} opacity=".35"><path d={`M${i*170} 0 V730`} stroke="#5aa6c9" strokeWidth="3"/><path d={`M${i*170+18} 0 V730`} stroke="#1b718f" strokeWidth="2"/></g>)}
    <path d="M0 750 L1920 750 L1920 1080 L0 1080Z" fill="url(#labFloor)"/>
    <path d="M0 770 L1920 770 M0 910 L1920 910" stroke="#6bc8d4" strokeWidth="3" opacity=".25"/>
    <rect x="260" y="125" width="1400" height="500" rx="34" fill="#092037" stroke="#5c9ab7" strokeWidth="8"/>
    <rect x="285" y="150" width="1350" height="450" rx="22" fill={holo?"#102e4c":"#163c58"}/>
    {holo ? <g>
      <circle cx="960" cy="365" r="205" fill="url(#portal)"/>
      {Array.from({length:7},(_,i)=><ellipse key={i} cx="960" cy="365" rx={110+i*22} ry={60+i*16} fill="none" stroke="#63e8ef" strokeWidth="3" opacity=".4" transform={`rotate(${i*22+f/3} 960 365)`}/>)}
      <path d="M700 520 Q960 100 1220 520" stroke="#8ffaff" strokeWidth="4" fill="none" strokeDasharray="12 15"/>
    </g> : <g>
      <text x="960" y="270" textAnchor="middle" fill="#e4faff" fontSize="52" fontWeight="800">AI RESEARCH LAB</text>
      <path d="M620 365 H1300 M960 310 V510" stroke="#54b6d0" strokeWidth="3" opacity=".55"/>
      <circle cx="960" cy="410" r="92" fill="none" stroke="#5ee2e5" strokeWidth="5"/><path d="M915 410 L950 445 L1015 365" stroke="#5ee2e5" strokeWidth="12" fill="none"/>
    </g>}
    <path d="M80 750 Q960 660 1840 750" fill="none" stroke="#6de5eb" strokeWidth="5" opacity=".5"/>
    <rect x="90" y="660" width="380" height="95" rx="18" fill="#244b65" stroke="#6e9db5" strokeWidth="5"/>
    <rect x="1450" y="660" width="380" height="95" rx="18" fill="#244b65" stroke="#6e9db5" strokeWidth="5"/>
    {Array.from({length:18},(_,i)=><circle key={i} cx={110+i*100} cy={820+(i%3)*70} r="4" fill="#77dfe6" opacity=".5"/>)}
  </g>
);

const City: React.FC<{f:number}> = ({f}) => (
  <g>
    <defs><linearGradient id="citySky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#10224b"/><stop offset="1" stopColor="#396d91"/></linearGradient></defs>
    <rect width="1920" height="1080" fill="url(#citySky)"/>
    <circle cx="1510" cy="190" r="105" fill="#ffe2a0" opacity=".85"/>
    {Array.from({length:22},(_,i)=><g key={i}>
      <path d={`M${i*92-25} 790 V${300+(i%6)*55} h75 V790Z`} fill={i%2?"#1b385d":"#203f68"} stroke="#4d82a5" strokeWidth="3"/>
      {Array.from({length:5},(_,j)=><rect key={j} x={i*92-5} y={350+(i%6)*55+j*65} width="18" height="27" fill={["#fbd88c","#64e0e8","#b4d7ff"][(i+j)%3]} opacity=".8"/>)}
    </g>)}
    <path d="M0 800 Q500 720 960 800 T1920 790 V1080 H0Z" fill="#0b1c34"/>
    <path d="M0 930 Q960 860 1920 930" stroke="#63d9e8" strokeWidth="8" opacity=".3" fill="none"/>
    {Array.from({length:28},(_,i)=><path key={i} d={`M${(i*89+f*3)%2000} 950 l-35 90`} stroke="#79ddeb" strokeWidth="5" opacity=".25"/>)}
  </g>
);

const Simulation: React.FC<{f:number}> = ({f}) => (
  <g>
    <rect width="1920" height="1080" fill="#0b1730"/>
    {Array.from({length:18},(_,i)=><path key={i} d={`M${i*120-40} 0 L${i*120+420} 1080`} stroke="#2e5d92" strokeWidth="2" opacity=".35"/>)}
    <path d="M0 800 Q960 690 1920 800 V1080 H0Z" fill="#112a49"/>
    <circle cx="960" cy="430" r="260" fill="none" stroke="#4de5ed" strokeWidth="5" opacity=".7"/>
    <circle cx="960" cy="430" r="190" fill="none" stroke="#4de5ed" strokeWidth="3" strokeDasharray="12 15" opacity=".6" transform={`rotate(${f/2} 960 430)`}/>
    <rect x="680" y="310" width="560" height="230" rx="28" fill="#173c5b" stroke="#69e8ef" strokeWidth="5"/>
    <text x="960" y="395" textAnchor="middle" fill="#fff" fontSize="45" fontWeight="900">CAT OR TOY?</text>
    <text x="960" y="465" textAnchor="middle" fill="#7ef4ed" fontSize="32">CONFIDENCE: NOT CERTAIN</text>
    <path d="M780 600 Q960 520 1140 600" stroke="#f6c96b" strokeWidth="7" fill="none"/>
  </g>
);

export const AIExpeditionFilm: React.FC = () => {
  const f=useCurrentFrame();
  const shot=shots.findIndex(s=>f>=s.start && f<s.end);
  const current=shots[Math.max(0,shot)];
  const local=f-current.start;
  const zoom=interpolate(local,[0,(current.end-current.start)/2,current.end-current.start],[1,1.055,1.02],{extrapolateRight:'clamp'});
  const pan=current.place==='city'?interpolate(local,[0,450],[0,-55],{extrapolateRight:'clamp'}):0;
  const speaking=current.speaker;
  const bg=current.place;
  return <AbsoluteFill style={{backgroundColor:'#0b2037',fontFamily:'Arial, Helvetica, sans-serif',overflow:'hidden'}}>\n    <Audio src={staticFile('ai-expedition-narration.mp3')} volume={1} />
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:'absolute',inset:0}}>
      <g transform={`translate(${pan} 0) translate(960 540) scale(${zoom}) translate(-960 -540)`}>
        {bg==='city'?<City f={f}/>:bg==='sim'?<Simulation f={f}/>:<Lab f={f} holo={bg==='holo'}/>}
        {bg==='lab' || bg==='holo' ? <>
          <Character kind="girl" variant="nika" name="Nika" x={360} y={240} scale={0.57} action={actor(speaking,'nika')?'talk':f>3150?'celebrate':'point'} expression={actor(speaking,'nika')?'excited':'curious'} speaking={actor(speaking,'nika')}/>
          <Character kind="boy" variant="arad" name="Arad" x={720} y={250} scale={0.57} action={actor(speaking,'arad')?'talk':f>2100&&f<2580?'think':'idle'} expression={f>2100&&f<2580?'surprised':actor(speaking,'arad')?'curious':'happy'} speaking={actor(speaking,'arad')}/>
          <Character kind="girl" variant="raha" name="Raha" x={1190} y={250} scale={0.57} action={actor(speaking,'raha')?'talk':'present'} expression={actor(speaking,'raha')?'focused':'happy'} speaking={actor(speaking,'raha')}/>
          <Character kind="boy" variant="vega" name="Professor Vega" x={1580} y={260} scale={0.52} action={actor(speaking,'vega')?'talk':'think'} expression={actor(speaking,'vega')?'focused':'happy'} speaking={actor(speaking,'vega')}/>
        </>:<>
          <Character kind="girl" variant="nika" name="Nika" x={390} y={280} scale={0.57} action="point" expression="curious"/>
          <Character kind="boy" variant="arad" name="Arad" x={740} y={280} scale={0.57} action={actor(speaking,'arad')?'talk':'think'} expression="surprised" speaking={actor(speaking,'arad')}/>
          <Character kind="girl" variant="raha" name="Raha" x={1200} y={280} scale={0.57} action="think" expression="focused"/>
        </>}
        {bg==='city' && <Character kind="boy" variant="vega" name="Professor Vega" x={1540} y={300} scale={0.66} action="present" expression="happy"/>}
        <Robot x={960} y={390} active={speaking==='zero'}/>
      </g>
    </svg>
    <div style={{position:'absolute',top:34,left:50,right:50,display:'flex',justifyContent:'space-between',alignItems:'center',color:'#e9fbff',fontWeight:900,fontSize:23}}>
      <span style={{padding:'12px 22px',borderRadius:18,background:'rgba(5,22,40,.72)',border:'1px solid rgba(115,220,236,.35)'}}>TOONFLOW • AI EXPEDITION</span>
      <span style={{padding:'12px 22px',borderRadius:18,background:'rgba(5,22,40,.72)',border:'1px solid rgba(115,220,236,.35)'}}>MISSION 01</span>
    </div>
    <div style={{position:'absolute',top:130,left:0,right:0,textAlign:'center',color:'#fff',fontSize:42,fontWeight:900,textShadow:'0 4px 20px #061426'}}>{current.title}</div>
    <div style={{position:'absolute',bottom:54,left:105,right:105,padding:'22px 34px',borderRadius:28,background:'rgba(7,25,44,.91)',border:'2px solid rgba(110,220,235,.48)',boxShadow:'0 18px 50px rgba(0,0,0,.24)',textAlign:'center',color:'#f5fcff',fontSize:31,fontWeight:800,lineHeight:1.6,minHeight:116,display:'flex',alignItems:'center',justifyContent:'center'}}>{current.line}</div>
    <div style={{position:'absolute',bottom:22,left:105,right:105,height:6,borderRadius:99,background:'rgba(255,255,255,.2)',overflow:'hidden'}}><div style={{width:`${(f/3600)*100}%`,height:'100%',background:'#67e7e8'}}/></div>
  </AbsoluteFill>;
};
