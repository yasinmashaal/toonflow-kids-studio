import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate } from 'remotion';

const scenes = [
  { title: 'THREE AI GIANTS.', sub: 'ONE BIG QUESTION: WHICH ONE SHOULD YOU USE?', label: 'CHATGPT vs CLAUDE vs GEMINI', accent: '#67e8f9', kind: 0 },
  { title: 'CHATGPT', sub: 'The all-rounder: brainstorming, research, images, voice, data analysis, and a wide range of tools in one place.', label: 'BEST WHEN YOU WANT VERSATILITY', accent: '#55d6a5', kind: 1 },
  { title: 'CLAUDE', sub: 'A strong choice for thoughtful writing, working through long documents, and coding-focused workflows with Claude Code.', label: 'WRITING • DOCUMENTS • CODING', accent: '#f0a66a', kind: 2 },
  { title: 'GEMINI', sub: 'A natural fit for Google-connected workflows, and tasks involving mixed media like text, images, audio, and video.', label: 'GOOGLE ECOSYSTEM • MULTIMODAL', accent: '#8aa7ff', kind: 3 },
  { title: 'SAME PROMPT. DIFFERENT STRENGTHS.', sub: 'Ask all three to plan a website: compare the ideas, clarity, code quality, and how well each follows your instructions.', label: 'TEST THEM ON YOUR REAL TASK', accent: '#c4a3ff', kind: 4 },
  { title: 'SO, WHICH ONE WINS?', sub: 'ChatGPT for an all-purpose toolkit. Claude for writing and code-heavy work. Gemini when Google integration and multimodal input matter.', label: 'PICK BY THE JOB — NOT THE HYPE', accent: '#f6d365', kind: 5 },
  { title: 'THE REAL WINNER?', sub: 'The AI that gives you the best result for your task. Try the same prompt in all three, then decide. Follow for more AI comparisons.', label: 'SAVE • SHARE • FOLLOW', accent: '#67e8f9', kind: 6 },
] as const;

const BrandMark: React.FC<{name:string; color:string; x:number; y:number}> = ({name,color,x,y}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="82" fill={color} opacity=".13" stroke={color} strokeWidth="4"/>
    <circle r="63" fill="#101d32" stroke={color} strokeWidth="2"/>
    <text y="12" textAnchor="middle" fill={color} fontSize={name==='ChatGPT'?24:30} fontWeight="900">{name==='ChatGPT'?'GPT':name==='Claude'?'C':'G'}</text>
    <text y="120" textAnchor="middle" fill="#ffffff" fontSize="27" fontWeight="800">{name}</text>
  </g>
);

const Visual: React.FC<{kind:number; color:string; frame:number}> = ({kind,color,frame}) => {
 const pulse=1+Math.sin(frame*.08)*.025;
 return <g transform={`translate(540 850) scale(${pulse})`}>
  {kind===0 && <g><BrandMark name="ChatGPT" color="#55d6a5" x={-270} y={-40}/><BrandMark name="Claude" color="#f0a66a" x={0} y={-40}/><BrandMark name="Gemini" color="#8aa7ff" x={270} y={-40}/><path d="M-180 250H180" stroke={color} strokeWidth="5" strokeDasharray="12 15"/></g>}
  {kind===1 && <g><rect x="-255" y="-265" width="510" height="530" rx="38" fill="#10243a" stroke={color} strokeWidth="5"/><circle cx="0" cy="-125" r="80" fill={color} opacity=".18"/><text x="0" y="-108" fill={color} fontSize="65" fontWeight="900" textAnchor="middle">GPT</text>{['Writing & ideas','Research & analysis','Images, voice & tools'].map((t,i)=><g key={t} transform={`translate(0 ${25+i*100})`}><rect x="-205" y="-35" width="410" height="70" rx="18" fill="#203b56"/><circle cx="-165" r="12" fill={color}/><text x="-135" y="9" fill="#fff" fontSize="25">{t}</text></g>)}</g>}
  {kind===2 && <g><rect x="-255" y="-265" width="510" height="530" rx="38" fill="#10243a" stroke={color} strokeWidth="5"/><text x="0" y="-150" fill={color} fontSize="62" fontWeight="900" textAnchor="middle">CLAUDE</text><path d="M-170 -75H170M-170 -25H125M-170 25H160M-170 75H90" stroke="#f8e9dc" strokeWidth="13" strokeLinecap="round" opacity=".8"/><rect x="-185" y="135" width="370" height="75" rx="18" fill={color} opacity=".18" stroke={color} strokeWidth="2"/><text x="0" y="183" fill="#fff" fontSize="27" textAnchor="middle">CODE • THINK • WRITE</text></g>}
  {kind===3 && <g><rect x="-255" y="-265" width="510" height="530" rx="38" fill="#10243a" stroke={color} strokeWidth="5"/><text x="0" y="-150" fill={color} fontSize="62" fontWeight="900" textAnchor="middle">GEMINI</text>{['GMAIL','DRIVE','DOCS','VIDEO + AUDIO'].map((t,i)=><g key={t} transform={`translate(${(i%2)*205-102} ${-45+Math.floor(i/2)*130})`}><rect x="-90" y="-42" width="180" height="84" rx="18" fill="#203b56" stroke={color} strokeWidth="2"/><text y="9" fill="#fff" textAnchor="middle" fontSize="22" fontWeight="700">{t}</text></g>)}</g>}
  {kind===4 && <g>{[-1,0,1].map((n,i)=><g key={n} transform={`translate(${n*190} 0)`}><rect x="-145" y="-230" width="290" height="440" rx="28" fill="#10243a" stroke={i===0?'#55d6a5':i===1?'#f0a66a':'#8aa7ff'} strokeWidth="4"/><text y="-160" textAnchor="middle" fill="#fff" fontSize="25" fontWeight="800">{['CHATGPT','CLAUDE','GEMINI'][i]}</text>{[0,1,2,3].map((j)=><rect key={j} x="-100" y={-100+j*65} width={190-((j+i)%3)*35} height="17" rx="8" fill={['#55d6a5','#f0a66a','#8aa7ff'][i]} opacity=".8"/>)}</g>)}</g>}
  {kind===5 && <g><circle r="230" fill={color} opacity=".08"/><path d="M-230 130L-100 10L0 70L130 -90L245 -210" fill="none" stroke={color} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/><path d="M190 -210H245V-155" fill="none" stroke={color} strokeWidth="15" strokeLinecap="round"/><text x="0" y="250" fill="#fff" fontSize="28" textAnchor="middle" fontWeight="800">NO UNIVERSAL CHAMPION</text></g>}
  {kind===6 && <g><circle r="190" fill={color} opacity=".12"/><path d="M-120 10L-35 95L140 -100" fill="none" stroke={color} strokeWidth="30" strokeLinecap="round" strokeLinejoin="round"/><text y="210" fill="#fff" fontSize="34" textAnchor="middle" fontWeight="900">YOUR TASK. YOUR CHOICE.</text></g>}
 </g>;
};

export const ChatGPTClaudeGeminiShort: React.FC = () => {
 const frame=useCurrentFrame();
 const index=Math.min(6,Math.floor(frame/480));
 const local=frame%480;
 const s=scenes[index];
 const fade=interpolate(local,[0,20,455,480],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:'#071321',fontFamily:'Arial,sans-serif',overflow:'hidden'}}>
  <Audio src={staticFile('ai-compare-audio.mp3')}/>
  <svg width="100%" height="100%" viewBox="0 0 1080 1920">
   <defs><radialGradient id="glow"><stop stopColor={s.accent} stopOpacity=".32"/><stop offset="1" stopColor={s.accent} stopOpacity="0"/></radialGradient></defs>
   <rect width="1080" height="1920" fill="#071321"/>
   <ellipse cx="540" cy="820" rx="670" ry="770" fill="url(#glow)"/>
   {Array.from({length:42},(_,n)=><circle key={n} cx={(n*193+frame*.55)%1080} cy={(n*277+frame*.8)%1920} r={1+n%3} fill={s.accent} opacity=".35"/>)}
   <rect x="55" y="80" width="970" height="110" rx="28" fill="#020914" stroke={s.accent} strokeWidth="2"/>
   <text x="540" y="150" fill="#fff" fontSize="38" fontWeight="900" textAnchor="middle" letterSpacing="3">AI FACE-OFF • 2026</text>
   <Visual kind={s.kind} color={s.accent} frame={frame}/>
   <rect x="55" y="1370" width="970" height="370" rx="34" fill="#020914" opacity=".95" stroke={s.accent} strokeWidth="3"/>
   <text x="540" y="1445" fill={s.accent} fontSize="24" fontWeight="800" textAnchor="middle">{s.label}</text>
   <text x="540" y="1535" fill="#fff" fontSize={s.title.length>27?43:54} fontWeight="900" textAnchor="middle">{s.title}</text>
   <foreignObject x="105" y="1580" width="870" height="135"><div style={{color:'#dbeafe',fontSize:28,lineHeight:1.45,textAlign:'center',direction:'ltr',fontWeight:600}}>{s.sub}</div></foreignObject>
   <rect x="55" y="1790" width="970" height="7" rx="4" fill="#fff" opacity=".2"/>
   <rect x="55" y="1790" width={970*(index+local/480)/7} height="7" rx="4" fill={s.accent}/>
   <text x="540" y="1850" fill="#cbd5e1" fontSize="21" textAnchor="middle">CHATGPT • CLAUDE • GEMINI</text>
   <rect width="1080" height="1920" fill="#020914" opacity={1-fade}/>
  </svg>
 </AbsoluteFill>;
};
