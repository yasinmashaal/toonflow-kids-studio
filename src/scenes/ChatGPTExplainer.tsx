import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

const wrapCaption = (value:string, limit=36):string[] => { const words=value.split(' '); const lines:string[]=[]; let line=''; for (const word of words) { const next=line ? line+' '+word : word; if (next.length>limit && line) { lines.push(line); line=word; } else line=next; } if (line) lines.push(line); return lines.slice(0,4); };

const scenes = [
 {title:'MEET CHATGPT',line:'Hello! I am your AI guide to ChatGPT.',panel:'INTRO'},
 {title:'WHAT IS CHATGPT?',line:'You may have seen my name on a phone, a laptop, or a screen. But what exactly am I?',panel:'CHAT'},
 {title:'MADE BY OPENAI',line:'ChatGPT is an artificial intelligence assistant created by OpenAI.',panel:'OPENAI'},
 {title:'A NATURAL CONVERSATION',line:'You can talk with it in everyday language. Ask a question, explore an idea, learn a difficult topic, or work through a problem.',panel:'CONVERSATION'},
 {title:'CONTEXT AND CARE',line:'It is designed to understand the context of a conversation and respond in a useful way. It can still make mistakes, so important information should be checked.',panel:'CONTEXT'},
 {title:'THE GPT STORY',line:'The story began before the ChatGPT app. Researchers at OpenAI developed a family of language models called GPT.',panel:'TIMELINE'},
 {title:'WHAT DOES GPT MEAN?',line:'GPT stands for Generative Pre-trained Transformer. These models learned patterns in language and became better at generating and understanding text.',panel:'GPT'},
 {title:'NOVEMBER 2022',line:'On November thirtieth, twenty twenty-two, ChatGPT was introduced to the public as a research preview, powered by GPT three point five.',panel:'2022'},
 {title:'GPT-4 ARRIVES',line:'In March twenty twenty-three, GPT four brought stronger reasoning and broader capabilities.',panel:'2023'},
 {title:'A MULTIMODAL LEAP',line:'In May twenty twenty-four, GPT four o made interaction more naturally multimodal, bringing text, images, and audio closer together.',panel:'2024'},
 {title:'CREATE AND LEARN',line:'Today, depending on the model, plan, settings, and region, it can help write and rewrite, translate, explain, brainstorm, and tutor.',panel:'CREATE'},
 {title:'UNDERSTAND FILES',line:'It can analyze uploaded documents, spreadsheets, and images. It can help understand data, create charts, and work with code.',panel:'FILES'},
 {title:'IMAGES AND VOICE',line:'It can generate and edit images, and voice conversations can make interaction feel more natural.',panel:'VOICE'},
 {title:'SEARCH AND RESEARCH',line:'When web search is available, it can look for current information and provide sources. Deep research can investigate a topic across many sources.',panel:'RESEARCH'},
 {title:'TOOLS AND WORKFLOWS',line:'Some experiences can use tools, connected apps, or agent-like workflows to help complete multi-step tasks, while keeping important actions under user control.',panel:'TOOLS'},
 {title:'A CREATIVE WORKSPACE',line:'Think of this screen as a creative workspace. One moment, ChatGPT can help plan a lesson. The next, it can draft a presentation, explain a line of code, summarize a file, or help shape a new idea.',panel:'WORKSPACE'},
 {title:'NOT MAGIC — A TOOL',line:'It is not magic, and it does not know everything. It works best when you give it clear goals, useful context, and check the results.',panel:'CHECK'},
 {title:'WHAT COULD COME NEXT?',line:'AI assistants may become more capable at understanding different kinds of information, collaborating across tools, and helping with longer projects.',panel:'FUTURE'},
 {title:'THE FUTURE IS OPEN',line:'Future systems could become more personal, more accessible, and more helpful in everyday life. But the exact features and timing are not guaranteed.',panel:'FUTURE'},
 {title:'YOUR IDEAS, AMPLIFIED',line:'I am ChatGPT: a tool for thinking, creating, learning, and getting things done. The most interesting part is not just what I can do. It is what you can imagine doing with me.',panel:'END'}
];

const Robot:React.FC<{f:number}> = ({f}) => {
 const mouth = Math.abs(Math.sin(f*1.17))*(.6+.4*Math.abs(Math.sin(f*.23)));
 const arm = Math.sin(f*.055)*11;
 const blink = f%181<5;
 return <g transform="translate(270 1040)">
  <ellipse cx="0" cy="650" rx="190" ry="30" fill="#020914" opacity=".55"/>
  <path d="M-112 190 Q-145 320 -112 560 L-74 620 H-22 L-5 390 H5 L22 620 H74 L112 560 Q145 320 112 190Z" fill="url(#shell)" stroke="#849aaa" strokeWidth="9"/>
  <rect x="-76" y="245" width="152" height="180" rx="45" fill="#243e52" stroke="#d8e6ed" strokeWidth="8"/>
  <rect x="-52" y="268" width="104" height="130" rx="28" fill="#102536"/>
  <path d="M-32 305 H32 M0 280 V385" stroke="#50e5f7" strokeWidth="5" opacity=".65"/>
  <path d="M-102 240 L-176 430 L-143 453 L-66 305 M102 240 L174 395 L145 423 L65 302" stroke="url(#metal)" strokeWidth="43" fill="none" strokeLinecap="round"/>
  <circle cx="-161" cy="438" r="26" fill="#40596c" stroke="#dce8ee" strokeWidth="8"/>
  <path d={`M103 240 L175 ${365+arm} L270 ${305+arm}`} stroke="url(#metal)" strokeWidth="42" fill="none" strokeLinecap="round"/>
  <circle cx="175" cy={365+arm} r="25" fill="#40596c" stroke="#e4eef4" strokeWidth="8"/>
  <path d={`M270 ${305+arm} L350 ${260+arm}`} stroke="#e8f0f5" strokeWidth="30" strokeLinecap="round"/>
  <circle cx="350" cy={260+arm} r="16" fill="#4be7f6"/>
  <rect x="-138" y="-35" width="276" height="260" rx="105" fill="url(#shell)" stroke="#8ca1b0" strokeWidth="10"/>
  <rect x="-111" y="12" width="222" height="155" rx="65" fill="#071a2b" stroke="#4d6c80" strokeWidth="7"/>
  <ellipse cx="0" cy="92" rx="82" ry="60" fill="url(#faceGlow)" opacity=".55"/>
  <ellipse cx="-48" cy="77" rx="14" ry={blink?2:23} fill="#64efff"/>
  <ellipse cx="48" cy="77" rx="14" ry={blink?2:23} fill="#64efff"/>
  <path d={`M-28 132 Q0 ${132+mouth*32} 28 132`} stroke="#74f2ff" strokeWidth="7" fill="none" strokeLinecap="round"/>
  <path d="M-70 -16 Q0 -64 70 -16" stroke="#fff" strokeWidth="8" fill="none" opacity=".7"/>
  <circle cx="-112" cy="88" r="12" fill="#55e8f7"/><circle cx="112" cy="88" r="12" fill="#55e8f7"/>
  <path d="M-44 225 V245 M44 225 V245" stroke="#536b7d" strokeWidth="12"/>
 </g>;
};

const ScreenPanel:React.FC<{kind:string;f:number}> = ({kind,f}) => {
 const pulse=.6+.4*Math.sin(f*.12);
 return <g transform="translate(500 300)">
  <rect x="0" y="0" width="520" height="1040" rx="38" fill="#101d2d" stroke="#8fa9bd" strokeWidth="12" filter="url(#shadow)"/>
  <rect x="18" y="18" width="484" height="1004" rx="25" fill="url(#screen)"/>
  <rect x="35" y="40" width="450" height="74" rx="18" fill="#0b2032"/>
  <g transform="translate(77 77)" fill="none" stroke="#a8f4fa" strokeWidth="8" strokeLinecap="round">
   <ellipse cx="0" cy="-17" rx="14" ry="23"/><ellipse cx="0" cy="-17" rx="14" ry="23" transform="rotate(60)"/><ellipse cx="0" cy="-17" rx="14" ry="23" transform="rotate(120)"/>
  </g>
  <text x="125" y="88" fill="#f3fbff" fontSize="31" fontWeight="700">ChatGPT</text>
  <text x="60" y="170" fill="#8fb5cb" fontSize="17" letterSpacing="3">{kind}</text>
  {kind==='INTRO' || kind==='CHAT' || kind==='OPENAI' ? <g>
   <rect x="54" y="215" width="410" height="170" rx="25" fill="#18384e"/>
   <text x="85" y="270" fill="#b9dbe9" fontSize="22">How can I help you today?</text>
   <rect x="85" y="300" width="330" height="13" rx="7" fill="#4e91a9" opacity=".6"/>
   <rect x="85" y="330" width="260" height="13" rx="7" fill="#4e91a9" opacity=".4"/>
   <rect x="54" y="430" width="410" height="210" rx="25" fill="#e1f4f4"/>
   <path d="M90 490 H410 M90 535 H375 M90 580 H340" stroke="#3d7588" strokeWidth="12" strokeLinecap="round" opacity=".55"/>
   <circle cx="420" cy="700" r="36" fill="#45d9df" opacity={pulse}/>
   <path d="M405 700 H435 M420 685 V715" stroke="#06334b" strokeWidth="7"/>
  </g> : null}
  {kind==='TIMELINE' || kind==='GPT' || kind==='2022' || kind==='2023' || kind==='2024' ? <g>
   <path d="M90 290 H430" stroke="#55dce9" strokeWidth="8"/>
   {['2022','2023','2024','2025','2026'].map((v,i)=><g key={v} transform={`translate(${95+i*82} 290)`}><circle r={kind===v?24:14} fill={kind===v?'#fff':'#55dce9'} stroke="#287c94" strokeWidth="5"/><text y="65" textAnchor="middle" fill="#d9f4f7" fontSize="17">{v}</text></g>)}
   <rect x="65" y="410" width="390" height="330" rx="24" fill="#14374e"/>
   <text x="95" y="480" fill="#f5fdff" fontSize="35" fontWeight="700">{kind==='2022'?'GPT-3.5':kind==='2023'?'GPT-4':kind==='2024'?'GPT-4o':'GPT EVOLUTION'}</text>
   <path d="M100 540 H400 M100 590 H370 M100 640 H335" stroke="#7ab5c9" strokeWidth="13" strokeLinecap="round"/>
  </g> : null}
  {['CONVERSATION','CONTEXT','CREATE','FILES','VOICE','RESEARCH','TOOLS','WORKSPACE','CHECK','FUTURE','END'].includes(kind) ? <g>
   <rect x="52" y="210" width="416" height="145" rx="22" fill="#e5f5f4"/>
   <circle cx="92" cy="255" r="17" fill="#328a92"/><path d="M130 250 H410 M130 290 H350" stroke="#477f91" strokeWidth="12" strokeLinecap="round"/>
   <rect x="82" y="395" width="386" height="160" rx="22" fill="#173a52"/>
   <path d="M115 445 H420 M115 490 H385" stroke="#83c8d7" strokeWidth="12" strokeLinecap="round"/>
   {kind==='FILES' || kind==='RESEARCH' ? <g><rect x="80" y="610" width="180" height="220" rx="15" fill="#e2f1f2"/><path d="M110 660 H225 M110 700 H225 M110 740 H210" stroke="#438a9a" strokeWidth="10"/><rect x="285" y="610" width="170" height="220" rx="15" fill="#c6e7ed"/><path d="M310 780 L345 720 L380 750 L420 675" stroke="#2b8b9b" strokeWidth="9" fill="none"/></g> : <g><circle cx="270" cy="735" r="100" fill="#43d5e0" opacity=".13"/><path d="M210 735 Q270 650 330 735 Q270 820 210 735Z" fill="#50d8e5" opacity=".7"/><circle cx="270" cy="735" r="25" fill="#eaffff"/></g>}
  </g> : null}
  <rect x="190" y="1040" width="140" height="35" rx="15" fill="#71899b"/>
 </g>;
};

export const ChatGPTExplainer:React.FC = () => {
 const f=useCurrentFrame();
 const index=Math.min(scenes.length-1,Math.floor(f/240));
 const local=f%240;
 const scene=scenes[index];
 const fade=interpolate(local,[0,16,224,240],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const camera=1+.025*Math.sin(local/240*Math.PI*2);
 return <AbsoluteFill style={{backgroundColor:'#071321',fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
  <Audio src={staticFile('chatgpt-narration.wav')} volume={1}/>
  <Audio src={staticFile('chatgpt-ambient.wav')} volume={0.2}/>
  <svg width="100%" height="100%" viewBox="0 0 1080 1920">
   <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#061526"/><stop offset=".52" stopColor="#163650"/><stop offset="1" stopColor="#071321"/></linearGradient>
    <linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".48" stopColor="#dce7ed"/><stop offset="1" stopColor="#8299a9"/></linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#33495c"/><stop offset=".5" stopColor="#e9f2f7"/><stop offset="1" stopColor="#637d90"/></linearGradient>
    <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#102d43"/><stop offset=".5" stopColor="#1c5269"/><stop offset="1" stopColor="#0b1c2d"/></linearGradient>
    <radialGradient id="faceGlow"><stop stopColor="#eaffff"/><stop offset=".45" stopColor="#45e8f8"/><stop offset="1" stopColor="#00a9d2" stopOpacity="0"/></radialGradient>
    <filter id="shadow"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="glow"><feGaussianBlur stdDeviation="12"/></filter>
   </defs>
   <rect width="1080" height="1920" fill="url(#bg)"/>
   {Array.from({length:38},(_,i)=><circle key={i} cx={(i*173)%1080} cy={(i*239+f*.4)%1920} r={1+(i%3)} fill="#9deaff" opacity=".3"/>)}
   <path d="M0 1480 Q260 1390 540 1480 T1080 1440 V1920 H0Z" fill="#091a2b"/>
   <path d="M0 1540 Q260 1480 540 1540 T1080 1500" stroke="#48d6e8" strokeWidth="3" opacity=".22" fill="none"/>
   <g transform={`translate(0 0) scale(${camera})`} style={{transformOrigin:'540px 900px'}}>
    <ScreenPanel kind={scene.panel} f={f}/>
    <Robot f={f}/>
   </g>
   <rect x="55" y="95" width="970" height="104" rx="24" fill="#06101d" opacity=".7" stroke="#6ed9e8" strokeWidth="2"/>
   <text x="540" y="160" textAnchor="middle" fill="#f3fbff" fontSize="34" fontWeight="700" letterSpacing="3">{scene.title}</text>
   <rect x="55" y="1640" width="970" height="190" rx="25" fill="#020b16" opacity=".88" stroke="#7bddea" strokeWidth="2"/>
   <text x="540" y="1712" textAnchor="middle" fill="#ffffff" fontSize="27" fontWeight="600">{scene.line.length>76?scene.line.slice(0,76):scene.line}</text>
   {scene.line.length>76 ? <text x="540" y="1760" textAnchor="middle" fill="#ffffff" fontSize="25">{scene.line.slice(76,152)}</text>:null}
   {scene.line.length>152 ? <text x="540" y="1808" textAnchor="middle" fill="#ffffff" fontSize="23">{scene.line.slice(152)}</text>:null}
   <text x="540" y="1880" textAnchor="middle" fill="#8dbdce" fontSize="17" letterSpacing="3">CHATGPT • A QUICK JOURNEY THROUGH AI</text>
   <rect width="1080" height="1920" fill="#020914" opacity={1-fade} pointerEvents="none"/>
  </svg>
 </AbsoluteFill>;
};
