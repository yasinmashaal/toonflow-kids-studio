import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';

const FPS = 30;
const SCENE_FRAMES = 540;
const scenes = [
  { title: 'WELCOME TO OUR AI CLASS', board: 'TODAY: DISCOVER ARTIFICIAL INTELLIGENCE', speaker: 'emma', line: 'Good morning, class! Today we are learning about artificial intelligence. You will try it on your own classroom computers.', action: 'welcome' },
  { title: 'WHAT IS ARTIFICIAL INTELLIGENCE?', board: 'AI FINDS PATTERNS IN INFORMATION', speaker: 'emma', line: 'AI is computer technology that can find patterns and help with tasks. It is a tool made by people, not a person itself.', action: 'explain' },
  { title: 'LET’S TRY THE PICTURE GAME', board: 'LOOK • COMPARE • FIND A PATTERN', speaker: 'lucia', line: 'I am looking at the pictures on my screen. These round red fruits look like apples. I will show the computer some examples.', action: 'practice' },
  { title: 'CAN THE COMPUTER GUESS?', board: 'AI MAKES A PREDICTION — PEOPLE CHECK IT', speaker: 'alex', line: 'I added a new picture! The computer thinks it is an apple. Let us check carefully before we trust the answer.', action: 'guess' },
  { title: 'SOMETIMES AI MAKES MISTAKES', board: 'A RED BALL IS NOT AN APPLE!', speaker: 'leo', line: 'Oh! It guessed that the red ball was an apple. They look a little alike, but they are not the same. AI can make mistakes.', action: 'mistake' },
  { title: 'ASK A CLEAR QUESTION', board: 'CLEAR QUESTIONS HELP US LEARN', speaker: 'emma', line: 'Excellent work. Now type a clear question. AI can help explain things, but we should always think and check the answer.', action: 'questions' },
  { title: 'KEEP PERSONAL INFORMATION SAFE', board: 'NEVER SHARE PASSWORDS OR PRIVATE DETAILS', speaker: 'mia', line: 'I remember our safety rule. We never type our passwords, home address, phone number, or private photos into an AI tool.', action: 'safety' },
  { title: 'PEOPLE ARE IN CHARGE', board: 'AI IS A TOOL — PEOPLE MAKE THE CHOICES', speaker: 'noah', line: 'I used the computer to practise, but I made the final choice. We can learn with AI and still use our own brains.', action: 'recap' },
  { title: 'OUR CLASS DID IT!', board: 'ASK • PRACTISE • CHECK • STAY SAFE', speaker: 'emma', line: 'Wonderful teamwork! You asked questions, tried the activity, checked the answers, and kept your information safe. That is smart AI learning!', action: 'celebrate' },
  { title: 'SEE YOU NEXT TIME!', board: 'GREAT LEARNING, EVERYONE!', speaker: 'all', line: 'We can learn with technology, ask good questions, check what it says, and make safe choices. Goodbye, everyone!', action: 'goodbye' },
] as const;

const students = [
  { kind: 'boy' as const, variant: 'arad' as const, name: 'Alex', x: 190, speaking: 'alex' },
  { kind: 'girl' as const, variant: 'nika' as const, name: 'Lucia', x: 565, speaking: 'lucia' },
  { kind: 'boy' as const, variant: 'vega' as const, name: 'Leo', x: 940, speaking: 'leo' },
  { kind: 'girl' as const, variant: 'raha' as const, name: 'Mia', x: 1315, speaking: 'mia' },
  { kind: 'boy' as const, variant: 'arad' as const, name: 'Noah', x: 1690, speaking: 'noah' },
];

const Computer: React.FC<{x:number; y:number; active:boolean; index:number}> = ({x,y,active,index}) => {
  const f=useCurrentFrame();
  const pulse=active ? 0.72+0.18*Math.sin(f/7+index) : 0.88;
  return <g transform={`translate(${x} ${y})`}>
    <rect x="-112" y="-92" width="224" height="154" rx="15" fill="#263e59" stroke="#d7e8f4" strokeWidth="8"/>
    <rect x="-97" y="-77" width="194" height="122" rx="7" fill="#d9f2ff"/>
    <rect x="-82" y="-62" width="164" height="91" rx="6" fill="#fff" />
    <rect x="-72" y="-50" width="48" height="42" rx="6" fill="#f3c5a5"/>
    <circle cx="-48" cy="-34" r="13" fill="#df665c"/>
    <rect x="-12" y="-49" width="80" height="9" rx="4" fill="#8cb7d2"/>
    <rect x="-12" y="-31" width="66" height="7" rx="4" fill="#b7cddd"/>
    <rect x="-12" y="-15" width="73" height="7" rx="4" fill="#b7cddd"/>
    <rect x="-65" y="6" width="135" height="15" rx="7" fill={active?'#70c8a4':'#8cb7d2'} opacity={pulse}/>
    <path d="M0 62 V88 M-42 91 H42" stroke="#526f87" strokeWidth="12" strokeLinecap="round"/>
    <path d="M-145 105 H145 L125 124 H-125Z" fill="#c58f5e" stroke="#9e704c" strokeWidth="5"/>
    <rect x="-38" y="98" width="76" height="7" rx="3" fill="#f2d5a5"/>
  </g>;
};

export const KindergartenAILesson: React.FC = () => {
  const f=useCurrentFrame();
  const sceneIndex=Math.min(scenes.length-1,Math.floor(f/SCENE_FRAMES));
  const local=f-sceneIndex*SCENE_FRAMES;
  const current=scenes[sceneIndex];
  const fade=interpolate(local,[0,16,SCENE_FRAMES-16,SCENE_FRAMES],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const speaking=(name:string)=>current.speaker==='all' || current.speaker===name;
  const action=current.action;
  const teaching=action==='welcome'||action==='explain'||action==='questions'||action==='safety'||action==='recap';
  const working=action==='practice'||action==='guess'||action==='mistake';
  const celebration=action==='celebrate'||action==='goodbye';
  const cameraScale=1+0.006*Math.sin(local/95);
  const bg=action==='safety'?'#edf5ff':'#fff8ed';
  const studentAction=(name:string)=>{
    if(speaking(name)) return 'talk';
    if(celebration) return 'celebrate';
    if(action==='welcome') return 'wave';
    if(action==='mistake') return name==='Leo'?'surprised':'think';
    if(working) return name==='Lucia'?'reach':name==='Alex'?'point':'think';
    if(action==='safety') return 'think';
    return 'idle';
  };
  return <AbsoluteFill style={{backgroundColor:bg,fontFamily:'Arial, Helvetica, sans-serif',overflow:'hidden'}}>
    <Audio src={staticFile('kindergarten-ai-lesson.mp3')} volume={1}/>
    <AbsoluteFill style={{opacity:fade,transform:`scale(${cameraScale})`,transformOrigin:'50% 50%'}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:'absolute',inset:0}}>
        <defs>
          <linearGradient id="classWall" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fffdf7"/><stop offset="1" stopColor="#e9f4ff"/></linearGradient>
          <linearGradient id="board" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#315d79"/><stop offset="1" stopColor="#203f5b"/></linearGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#classWall)"/>
        <rect x="0" y="875" width="1920" height="205" fill="#d6e9d8"/>
        <rect x="72" y="110" width="260" height="210" rx="18" fill="#b9e2f5" stroke="#fff" strokeWidth="14"/>
        <path d="M202 110 V320 M72 215 H332" stroke="#fff" strokeWidth="11"/>
        <circle cx="130" cy="170" r="25" fill="#fff1b7"/>
        <rect x="390" y="75" width="1050" height="470" rx="28" fill="url(#board)" stroke="#d6b77a" strokeWidth="17"/>
        <text x="915" y="155" textAnchor="middle" fill="#fff" fontSize="38" fontWeight="900">{current.title}</text>
        <text x="915" y="220" textAnchor="middle" fill="#d9f2ff" fontSize="25" fontWeight="700">{current.board}</text>
        {action==='practice'||action==='guess'||action==='mistake' ? <>
          <rect x="600" y="270" width="630" height="205" rx="18" fill="#f8fcff" stroke="#a8d7f0" strokeWidth="6"/>
          <text x="915" y="315" textAnchor="middle" fill="#345875" fontSize="24" fontWeight="900">CLASSROOM COMPUTER ACTIVITY</text>
          <g transform="translate(735 385)"><circle r="42" fill="#df665c"/><path d="M-7 -40 Q0 -64 15 -52" stroke="#4b9b66" strokeWidth="10" fill="none"/></g>
          <g transform="translate(915 385)"><path d="M-28 -44 Q0 -62 28 -44 L45 40 Q0 54 -45 40Z" fill="#f0c84f"/></g>
          <g transform="translate(1095 385)"><circle r="42" fill={action==='mistake'?'#e35e55':'#a7d6ef'}/><path d="M-26 -10 Q0 -32 26 -10" stroke="#fff" strokeWidth="8" fill="none"/></g>
          <text x="915" y="455" textAnchor="middle" fill="#345875" fontSize="21" fontWeight="800">{action==='mistake'?'CHECK THE GUESS!':'LOOK AT THE EXAMPLES'}</text>
        </> : null}
        {action==='questions' ? <g><rect x="650" y="290" width="530" height="170" rx="18" fill="#fff"/><text x="915" y="350" textAnchor="middle" fill="#345875" fontSize="26" fontWeight="800">WHY IS A RAINBOW COLORFUL?</text><path d="M790 410 Q915 300 1040 410" fill="none" stroke="#ef9a8d" strokeWidth="12"/><path d="M810 410 Q915 325 1020 410" fill="none" stroke="#e9c85d" strokeWidth="12"/></g>:null}
        {action==='safety' ? <g><circle cx="915" cy="365" r="82" fill="#fff"/><path d="M915 295 L970 320 V370 Q970 430 915 458 Q860 430 860 370 V320Z" fill="#74b9a2"/><path d="M885 370 L908 393 L949 345" stroke="#fff" strokeWidth="12" fill="none" strokeLinecap="round"/></g>:null}
        <rect x="80" y="830" width="1760" height="24" rx="12" fill="#b98254"/>
        {students.map((s,i)=><g key={s.name}><Computer x={s.x} y={760} active={working} index={i}/></g>)}
      </svg>
      <div style={{position:'absolute',top:24,left:48,right:48,display:'flex',justifyContent:'space-between',alignItems:'center',color:'#385a75',fontSize:20,fontWeight:900}}>
        <span style={{padding:'10px 20px',borderRadius:16,background:'#fff',boxShadow:'0 5px 18px rgba(40,70,100,.1)'}}>TOONFLOW KIDS</span>
        <span style={{padding:'10px 20px',borderRadius:16,background:'#fff',boxShadow:'0 5px 18px rgba(40,70,100,.1)'}}>AI CLASSROOM · EPISODE 01</span>
      </div>
      <Character kind="girl" variant="raha" name="Teacher Emma" x={1555} y={110} scale={0.43} action={speaking('emma')?'talk':teaching?'present':celebration?'celebrate':'point'} expression="happy" speaking={speaking('emma')} facing={-1}/>
      {students.map((s,i)=><Character key={s.name} kind={s.kind} variant={s.variant} name={s.name} x={s.x} y={445} scale={0.34} action={studentAction(s.name)} expression={speaking(s.speaking)?'focused':action==='mistake'&&s.name==='Leo'?'surprised':'happy'} speaking={speaking(s.speaking)} gazeX={teaching?25:0}/>)}
      <div style={{position:'absolute',left:90,right:90,bottom:28,minHeight:88,padding:'15px 28px',borderRadius:24,background:'rgba(255,255,255,.97)',border:'3px solid rgba(115,157,190,.25)',boxShadow:'0 10px 28px rgba(44,78,110,.12)',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',color:'#294b68',fontSize:25,fontWeight:800,lineHeight:1.45}}>
        {current.line}
      </div>
      <div style={{position:'absolute',left:90,right:90,bottom:12,height:5,borderRadius:99,background:'rgba(65,105,145,.16)',overflow:'hidden'}}>
        <div style={{height:'100%',width:`${(f/5400)*100}%`,background:'#5aa8dc',borderRadius:99}}/>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
