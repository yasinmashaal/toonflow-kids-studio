import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';

const FPS = 30;
const SCENE_FRAMES = 540;
const scenes = [
  { title: 'A Very Special Day', speaker: 'narrator', line: 'Welcome to Sunny Steps Kindergarten! Today, Alex, Lucia, and their friends are going to meet a new classroom helper and discover something called artificial intelligence.', action: 'welcome' },
  { title: 'Meet Dot the Learning Helper', speaker: 'emma', line: 'Good morning, everyone! This is Dot. Dot is an AI helper. AI means artificial intelligence. It is a kind of computer technology that can find patterns and help with tasks.', action: 'meet' },
  { title: 'AI Is Not a Person', speaker: 'alex,emma', line: 'Alex: Does Dot think and feel just like me? Teacher Emma: Not like a person. AI does not have feelings. It follows patterns in information and makes predictions or answers.', action: 'question' },
  { title: 'The Picture Sorting Game', speaker: 'lucia', line: 'Look! We show Dot many pictures of apples and bananas. Dot notices colors, shapes, and other clues. Then it tries to sort a new picture. Let us test it!', action: 'sorting' },
  { title: 'Patterns Help AI Learn', speaker: 'dot', line: 'I found a pattern! These pictures have round shapes and stems. They may be apples. But I can still make a mistake, so please check my answer.', action: 'patterns' },
  { title: 'Oops! Let Us Check', speaker: 'leo,alex,emma', line: 'Leo: That red ball looks like an apple from far away! Alex: Dot made a mistake. Teacher Emma: Great noticing! AI can be wrong. People need to check important answers.', action: 'mistake' },
  { title: 'Ask Clear Questions', speaker: 'emma', line: 'AI can help us explain a rainbow, practise words, or think of a story. Clear questions help. We should use kind words and ask a grown-up when we are unsure.', action: 'questions' },
  { title: 'Keep Private Things Private', speaker: 'lucia', line: 'We never share our home address, phone number, passwords, or private photos with an AI tool. We ask a trusted grown-up before using a new app or website.', action: 'safety' },
  { title: 'People Make the Choices', speaker: 'alex', line: 'So AI is a tool, not a boss! We can learn with it, but we use our own brains, check its answers, and make safe choices with grown-ups.', action: 'recap' },
  { title: 'Our Little AI Promise', speaker: 'all', line: 'Ask good questions. Be kind. Keep private information safe. Check the answer. And remember: people are responsible for how AI is used. Great learning, everyone!', action: 'celebrate' },
] as const;

const Card: React.FC<{x:number;y:number;label:string;symbol:string;color:string;delay:number}> = ({x,y,label,symbol,color,delay}) => {
  const f=useCurrentFrame();
  const opacity=interpolate(f,[delay,delay+18],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const lift=interpolate(f,[delay,delay+24],[32,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <g transform={`translate(${x} ${y+lift})`} opacity={opacity}>
    <rect x="-105" y="-75" width="210" height="150" rx="24" fill="#fff" stroke={color} strokeWidth="7"/>
    <text x="0" y="-5" textAnchor="middle" fontSize="58">{symbol}</text>
    <text x="0" y="48" textAnchor="middle" fontSize="24" fontWeight="800" fill="#31516c">{label}</text>
  </g>;
};

const Dot: React.FC<{x:number;y:number;active:boolean}> = ({x,y,active}) => {
  const f=useCurrentFrame();
  const bob=Math.sin(f/12)*5;
  const blink=f%167>160?0.12:1;
  const wave=active?Math.sin(f/5)*24:Math.sin(f/19)*5;
  return <g transform={`translate(${x} ${y+bob})`}>
    <ellipse cx="0" cy="300" rx="98" ry="15" fill="#42627a" opacity=".2"/>
    <path d={`M-58 110 L-92 ${175+wave} L-70 ${205+wave} M58 110 L92 ${175-wave} L70 ${205-wave}`} fill="none" stroke="#7198b7" strokeWidth="25" strokeLinecap="round"/>
    <rect x="-76" y="55" width="152" height="175" rx="44" fill="#dff3ff" stroke="#5d88aa" strokeWidth="8"/>
    <rect x="-57" y="79" width="114" height="80" rx="27" fill="#213e5c"/>
    <g transform={`scale(1 ${blink})`}><ellipse cx="-25" cy="117" rx="10" ry="15" fill="#76f1d6"/><ellipse cx="25" cy="117" rx="10" ry="15" fill="#76f1d6"/></g>
    <path d={active?"M-20 142 Q0 165 20 142":"M-18 145 Q0 154 18 145"} fill="none" stroke="#76f1d6" strokeWidth="6" strokeLinecap="round"/>
    <rect x="-39" y="178" width="78" height="27" rx="13" fill="#9fc5df"/>
    <path d="M-32 230 L-42 275 M32 230 L42 275" stroke="#5d88aa" strokeWidth="17" strokeLinecap="round"/>
    <path d="M-55 278 H-18 M18 278 H55" stroke="#5d88aa" strokeWidth="17" strokeLinecap="round"/>
    <path d="M0 55 V25" stroke="#5d88aa" strokeWidth="7"/><circle cy="17" r="12" fill="#f3c866"/>
  </g>;
};

export const KindergartenAILesson: React.FC = () => {
  const f=useCurrentFrame();
  const sceneIndex=Math.min(scenes.length-1,Math.floor(f/SCENE_FRAMES));
  const local=f-sceneIndex*SCENE_FRAMES;
  const current=scenes[sceneIndex];
  const fade=interpolate(local,[0,18,SCENE_FRAMES-18,SCENE_FRAMES],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const speaking=(name:string)=>current.speaker==='all' || current.speaker.split(',').includes(name);
  const action=current.action;
  const beat = local % 180;
  const cameraScale = 1 + 0.018 * Math.sin((local / SCENE_FRAMES) * Math.PI);
  const bg=action==='safety'?'#edf5ff':action==='celebrate'?'#fff5dc':'#f2f8ff';
  return <AbsoluteFill style={{backgroundColor:bg,fontFamily:'Arial, Helvetica, sans-serif',overflow:'hidden'}}>
    <Audio src={staticFile('kindergarten-ai-lesson.mp3')} volume={1}/>
    <AbsoluteFill style={{opacity:fade, transform:`scale(${cameraScale})`, transformOrigin:'50% 50%'}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:'absolute',inset:0}}>
        <defs>
          <linearGradient id="classWall" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fffaf0"/><stop offset="1" stopColor="#e9f4ff"/></linearGradient>
          <linearGradient id="board" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#315d79"/><stop offset="1" stopColor="#203f5b"/></linearGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#classWall)"/>
        <rect x="0" y="760" width="1920" height="320" fill="#d7ebd8"/>
        <path d="M0 805 Q480 760 960 805 T1920 805" fill="none" stroke="#b8d9bf" strokeWidth="8"/>
        <rect x="90" y="115" width="300" height="225" rx="18" fill="#b9e2f5" stroke="#fff" strokeWidth="16"/>
        <path d="M240 115 V340 M90 227 H390" stroke="#fff" strokeWidth="13"/>
        <circle cx="145" cy="175" r="30" fill="#fff1b7"/><path d="M95 305 Q145 255 195 305" fill="#8ec6a0"/>
        <rect x="500" y="100" width="920" height="520" rx="34" fill="url(#board)" stroke="#d6b77a" strokeWidth="18"/>
        <text x="960" y="175" textAnchor="middle" fill="#fff" fontSize="43" fontWeight="900">{current.title}</text>
        {action==='sorting' || action==='patterns' ? <>
          <Card x={760} y={370} label="APPLE" symbol="🍎" color="#f0a3a0" delay={sceneIndex*SCENE_FRAMES+12}/>
          <Card x={960} y={370} label="BANANA" symbol="🍌" color="#efcf72" delay={sceneIndex*SCENE_FRAMES+24}/>
          <Card x={1160} y={370} label="APPLE?" symbol="🍎" color="#f0a3a0" delay={sceneIndex*SCENE_FRAMES+36}/>
          <text x="960" y="545" textAnchor="middle" fontSize="28" fill="#dff8ff" fontWeight="800">EXAMPLES  →  PATTERNS  →  A GUESS</text>
        </> : null}
        {action==='mistake' ? <>
          <Card x={760} y={390} label="RED BALL" symbol="🔴" color="#f0a3a0" delay={sceneIndex*SCENE_FRAMES+10}/>
          <Card x={1160} y={390} label="APPLE" symbol="🍎" color="#f0a3a0" delay={sceneIndex*SCENE_FRAMES+22}/>
          <path d="M870 390 H1050" stroke="#ffdb8a" strokeWidth="8" strokeDasharray="12 12"/>
          <text x="960" y="560" textAnchor="middle" fontSize="29" fill="#fff1c9" fontWeight="900">LOOKS SIMILAR — BUT IS NOT THE SAME!</text>
        </> : null}
        {action==='questions' ? <>
          <Card x={760} y={390} label="RAINBOW" symbol="🌈" color="#a8d7f0" delay={sceneIndex*SCENE_FRAMES+10}/>
          <rect x="990" y="320" width="330" height="140" rx="24" fill="#fff" stroke="#a8d7f0" strokeWidth="5"/>
          <text x="1155" y="378" textAnchor="middle" fontSize="23" fontWeight="800" fill="#345875">WHY IS A RAINBOW</text><text x="1155" y="418" textAnchor="middle" fontSize="23" fontWeight="800" fill="#345875">COLORFUL?</text>
        </> : null}
        {action==='safety' ? <>
          <circle cx="960" cy="385" r="125" fill="#fff" stroke="#e9b65b" strokeWidth="10"/>
          <path d="M960 285 L1040 320 V390 Q1040 470 960 510 Q880 470 880 390 V320Z" fill="#74b9a2"/>
          <path d="M920 390 L950 420 L1005 355" stroke="#fff" strokeWidth="17" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <text x="960" y="565" textAnchor="middle" fontSize="31" fontWeight="900" fill="#315b77">KEEP PRIVATE INFORMATION PRIVATE</text>
        </> : null}
        {action==='recap' || action==='celebrate' ? <>
          <Card x={720} y={390} label="ASK" symbol="❓" color="#9dc8e6" delay={sceneIndex*SCENE_FRAMES+5}/>
          <Card x={960} y={390} label="CHECK" symbol="✓" color="#9fd4b0" delay={sceneIndex*SCENE_FRAMES+18}/>
          <Card x={1200} y={390} label="STAY SAFE" symbol="🛡️" color="#edc77a" delay={sceneIndex*SCENE_FRAMES+31}/>
        </> : null}
        {action==='welcome' || action==='meet' || action==='question' ? <>
          <text x="960" y="360" textAnchor="middle" fontSize="50" fontWeight="900" fill="#315b77">TODAY WE ARE LEARNING ABOUT AI!</text>
          <path d="M760 420 Q960 520 1160 420" stroke="#f0c66c" strokeWidth="12" fill="none" strokeLinecap="round"/>
          <text x="960" y="555" textAnchor="middle" fontSize="28" fill="#52738b">ARTIFICIAL INTELLIGENCE</text>
        </> : null}
        <g transform="translate(0 0)">
          <path d="M0 710 Q480 685 960 710 T1920 710" fill="none" stroke="#b7d9c0" strokeWidth="8"/>
          <rect x="510" y="700" width="900" height="32" rx="16" fill="#c69a68"/>
          <path d="M560 732 V785 M1360 732 V785" stroke="#a87c50" strokeWidth="18"/>
        </g>
      </svg>
      <div style={{position:'absolute',top:36,left:52,right:52,display:'flex',justifyContent:'space-between',alignItems:'center',color:'#385a75',fontSize:22,fontWeight:900}}>
        <span style={{padding:'12px 22px',borderRadius:18,background:'#fff',boxShadow:'0 5px 18px rgba(40,70,100,.1)'}}>TOONFLOW KIDS</span>
        <span style={{padding:'12px 22px',borderRadius:18,background:'#fff',boxShadow:'0 5px 18px rgba(40,70,100,.1)'}}>AI KINDERGARTEN · EPISODE 01</span>
      </div>
      <Character kind="boy" name="Alex" x={330} y={250} scale={0.57} action={speaking('alex')?'talk':action==='welcome'?'wave':action==='celebrate'?'celebrate':action==='question'?'think':action==='sorting'?'point':action==='mistake'?'think':action==='recap'?'clap':'idle'} expression={action==='mistake'?'surprised':speaking('alex')?'curious':'happy'} speaking={speaking('alex')} gazeX={action==='meet'?15:action==='sorting'?35:0} heldProp={action==='questions'?'book':undefined}/>
      <Character kind="girl" name="Lucia" x={1570} y={250} scale={0.57} action={speaking('lucia')?'talk':action==='celebrate'?'celebrate':action==='sorting'?'reach':action==='safety'?'point':action==='welcome'?'wave':action==='recap'?'clap':'present'} expression={speaking('lucia')?'focused':'happy'} speaking={speaking('lucia')} gazeX={action==='meet'?-15:action==='sorting'?-25:0} heldProp={action==='safety'?'tablet':action==='questions'?'book':undefined}/>
      <Character kind="boy" name="Leo" x={640} y={350} scale={0.43} action={speaking('leo')?'talk':action==='mistake'?'point':action==='celebrate'?'celebrate':action==='sorting'?'think':'clap'} expression={speaking('leo')?'surprised':action==='mistake'?'curious':'happy'} speaking={speaking('leo')}/>
      <Character kind="girl" name="Teacher Emma" x={1280} y={330} scale={0.48} action={speaking('emma')?'talk':action==='welcome'?'wave':action==='meet'?'present':action==='safety'?'point':action==='celebrate'?'celebrate':'present'} expression={speaking('emma')?'happy':'focused'} speaking={speaking('emma')} heldProp={action==='meet'?'flower':undefined}/>
      <Dot x={960} y={490} active={speaking('dot') || (action==='celebrate' && beat<90)}/>
      <div style={{position:'absolute',left:76,right:76,bottom:48,minHeight:116,padding:'20px 34px',borderRadius:28,background:'rgba(255,255,255,.97)',border:'3px solid rgba(115,157,190,.25)',boxShadow:'0 14px 36px rgba(44,78,110,.14)',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',color:'#294b68',fontSize:29,fontWeight:800,lineHeight:1.55,transform:`translateY(${interpolate(local,[0,16],[22,0],{extrapolateRight:'clamp'})}px)`}}>
        {current.line}
      </div>
      <div style={{position:'absolute',left:76,right:76,bottom:22,height:7,borderRadius:99,background:'rgba(65,105,145,.16)',overflow:'hidden'}}>
        <div style={{height:'100%',width:`${(f/5400)*100}%`,background:'#5aa8dc',borderRadius:99}}/>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
