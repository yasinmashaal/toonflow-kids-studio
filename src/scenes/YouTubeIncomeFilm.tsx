import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

const scenes = [
  {k:'OPEN', title:'BUILD A REAL YOUTUBE BUSINESS', sub:'ChatGPT can help you create. Your value makes people stay.', tag:'THE OPPORTUNITY'},
  {k:'AUDIENCE', title:'START WITH A REAL AUDIENCE', sub:'Choose one group of people and one problem worth solving.', tag:'01 / POSITIONING'},
  {k:'NICHE', title:'FIND YOUR NICHE', sub:'Demand + your knowledge + a topic you can sustain.', tag:'02 / NICHE'},
  {k:'RESEARCH', title:'RESEARCH BEFORE YOU RECORD', sub:'Questions, comments, search intent, competing videos.', tag:'03 / RESEARCH'},
  {k:'IDEAS', title:'TURN QUESTIONS INTO IDEAS', sub:'One video. One audience. One clear outcome.', tag:'04 / IDEATION'},
  {k:'HOOK', title:'WIN THE FIRST 10 SECONDS', sub:'Make a clear promise. Never promise what you cannot deliver.', tag:'05 / THE HOOK'},
  {k:'SCRIPT', title:'WRITE A USEFUL SCRIPT', sub:'Problem → process → demonstration → mistakes → action.', tag:'06 / SCRIPT'},
  {k:'ORIGINAL', title:'ADD YOUR OWN EXPERIENCE', sub:'Your tests, examples, judgment and point of view matter.', tag:'07 / ORIGINALITY'},
  {k:'PRODUCTION', title:'PRODUCE WITH WHAT YOU HAVE', sub:'Camera, screen recording, original animation, or a mix.', tag:'08 / PRODUCTION'},
  {k:'VISUALS', title:'MAKE EVERY VISUAL EXPLAIN', sub:'Use visuals to clarify the lesson—not just decorate it.', tag:'09 / VISUAL STORY'},
  {k:'PUBLISH', title:'PUBLISH LIKE A CREATOR', sub:'A specific title, readable thumbnail, and honest promise.', tag:'10 / PACKAGING'},
  {k:'ANALYTICS', title:'LEARN FROM THE SIGNALS', sub:'Retention and click-through are clues. Improve the experience.', tag:'11 / IMPROVEMENT'},
  {k:'YPP', title:'UNDERSTAND YOUTUBE MONETIZATION', sub:'Eligibility thresholds are milestones—not guaranteed approval.', tag:'12 / YOUTUBE PARTNER PROGRAM'},
  {k:'THRESHOLD', title:'THE ADS REVENUE MILESTONE', sub:'1,000 subscribers + 4,000 watch hours OR 10M Shorts views.', tag:'13 / ADS REVENUE'},
  {k:'REVENUE', title:'BUILD MORE THAN AD REVENUE', sub:'Affiliate links • sponsorships • services • products • courses', tag:'14 / REVENUE MIX'},
  {k:'FUNNEL', title:'TURN CONTENT INTO TRUST', sub:'Teach → help → recommend responsibly → solve deeper problems.', tag:'15 / CREATOR BUSINESS'},
  {k:'AI', title:'USE AI. KEEP IT ORIGINAL.', sub:'AI is a tool—not a substitute for meaningful creative value.', tag:'16 / RESPONSIBLE AI'},
  {k:'POLICY', title:'AVOID REPETITIVE, MASS-PRODUCED CONTENT', sub:'Make every upload distinct, useful, and genuinely yours.', tag:'17 / MONETIZATION POLICIES'},
  {k:'PLAN', title:'YOUR FIRST 7 DAYS', sub:'Choose an audience. List 10 problems. Make one excellent video.', tag:'18 / ACTION PLAN'},
  {k:'END', title:'BUILD VALUE. THEN BUILD INCOME.', sub:'Let AI accelerate the work. Let your value earn the audience.', tag:'THE NEXT STEP'}
];

const palettes = [
  ['#061426','#123b59','#5ce1ec'],['#081a2b','#174b63','#a5edee'],['#10182d','#3a2f60','#b7a4ff'],
  ['#081d2b','#1c5260','#65e3cf'],['#0b1930','#234b79','#78b8ff'],['#1b1429','#52365f','#ffb77c'],
  ['#101d2e','#25465b','#75d5ef'],['#091c27','#1f554b','#a5e5bb'],['#111b2b','#39475f','#f4bd76'],
  ['#081a2b','#20516a','#70dbe7'],['#17162a','#443c69','#e5b7ff'],['#0b1c2a','#244e59','#88dfce'],
  ['#11182a','#343e69','#9faeff'],['#0a1a2b','#245b73','#72e6f4'],['#19172b','#55416a','#ffc58d'],
  ['#0b1b2b','#20516a','#7fe3d2'],['#101a2b','#284b63','#83d9ef'],['#1a1728','#503c5c','#ffb6a0'],
  ['#081a2a','#1d4b5c','#7ce3d1'],['#071525','#1b4964','#8cebf0']
];

const Caption:React.FC<{text:string}> = ({text}) => {
 const words=text.split(' '); const lines:string[]=[]; let line='';
 for(const w of words){const next=line?line+' '+w:w;if(next.length>46&&line){lines.push(line);line=w;}else line=next;} if(line)lines.push(line);
 return <text x="960" y={lines.length>1?945:970} textAnchor="middle" fill="#f7fcff" fontSize="27" fontWeight="600">{lines.slice(0,2).map((l,i)=><tspan key={i} x="960" dy={i===0?0:38}>{l}</tspan>)}</text>;
};

const Visual:React.FC<{kind:string;f:number;accent:string}> = ({kind,f,accent}) => {
 const pulse=.5+.5*Math.sin(f*.07);
 const bars=[.35,.72,.48,.9,.61,.8,.42];
 return <g transform="translate(960 530)">
  {kind==='OPEN' || kind==='END' ? <g>
   <circle r="245" fill={accent} opacity=".08"/><circle r="190" fill="none" stroke={accent} strokeWidth="2" opacity=".45"/>
   <circle r="135" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="8 18" transform={`rotate(${f*.3})`}/>
   <path d="M-95 0 L-30 -78 L20 -10 L92 -110" fill="none" stroke={accent} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/>
   <circle cx="92" cy="-110" r="22" fill="#fff"/><path d="M-110 105 H110" stroke={accent} strokeWidth="7" strokeLinecap="round"/>
  </g> : null}
  {kind==='AUDIENCE' || kind==='NICHE' || kind==='FUNNEL' ? <g>
   {[0,1,2].map((n)=><g key={n} transform={`translate(0 ${-130+n*130})`}><rect x={-220+n*35} y="-45" width={440-n*70} height="90" rx="22" fill={n===1?accent:'#173c55'} opacity={.88-n*.12}/><circle cx={-155+n*35} r="23" fill="#efffff"/><path d={`M${-95+n*35} -7 H${150-n*35}`} stroke="#eafcff" strokeWidth="12" strokeLinecap="round" opacity=".8"/></g>)}
   <path d="M0 -240 V-190 M-18 -210 L0 -190 L18 -210" stroke={accent} strokeWidth="8" fill="none"/>
  </g> : null}
  {kind==='RESEARCH' || kind==='IDEAS' || kind==='SCRIPT' ? <g>
   <rect x="-250" y="-215" width="500" height="430" rx="30" fill="#102c43" stroke={accent} strokeWidth="3"/>
   <rect x="-205" y="-165" width="410" height="56" rx="16" fill="#214d66"/><circle cx="-175" cy="-137" r="10" fill={accent}/>
   {[0,1,2,3].map((n)=><g key={n}><rect x="-200" y={-60+n*75} width="400" height="52" rx="13" fill={n===1?accent:'#2a526a'} opacity={n===1?.7:.8}/><path d={`M-165 ${-34+n*75} H${110+(n%2)*45}`} stroke="#f4fcff" strokeWidth="9" strokeLinecap="round"/></g>)}
  </g> : null}
  {kind==='HOOK' || kind==='PUBLISH' ? <g>
   <rect x="-260" y="-180" width="520" height="360" rx="32" fill="#112d43" stroke={accent} strokeWidth="4"/>
   <path d="M-205 105 L-95 -20 L-10 42 L110 -105 L205 -25" stroke={accent} strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
   <circle cx="110" cy="-105" r="20" fill="#fff"/><rect x="-200" y="-135" width="180" height="24" rx="12" fill="#d9f7fb" opacity=".8"/>
  </g> : null}
  {kind==='ORIGINAL' || kind==='PRODUCTION' || kind==='VISUALS' ? <g>
   <rect x="-250" y="-170" width="500" height="340" rx="25" fill="#102a40" stroke={accent} strokeWidth="3"/>
   <rect x="-215" y="-130" width="290" height="250" rx="16" fill="#244d66"/>
   <path d="M-180 70 L-100 -15 L-35 45 L35 -65" stroke={accent} strokeWidth="12" fill="none"/>
   <rect x="100" y="-115" width="110" height="230" rx="16" fill="#d5e9ec"/><circle cx="155" cy="-55" r="23" fill="#347a91"/><path d="M125 5 H185 M125 42 H185" stroke="#347a91" strokeWidth="10" strokeLinecap="round"/>
  </g> : null}
  {kind==='ANALYTICS' || kind==='THRESHOLD' ? <g>
   <path d="M-260 170 V-170 M-260 170 H260" stroke="#9bbacb" strokeWidth="4"/>
   {bars.map((v,i)=><rect key={i} x={-215+i*65} y={150-v*290} width="42" height={v*290} rx="10" fill={accent} opacity={.55+v*.45}/>)}
   <path d="M-225 30 Q-130 -10 -60 10 T90 -75 T225 -130" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeDasharray="10 12"/>
  </g> : null}
  {kind==='YPP' || kind==='REVENUE' ? <g>
   <circle r="185" fill="none" stroke="#315b73" strokeWidth="40"/><circle r="185" fill="none" stroke={accent} strokeWidth="40" strokeDasharray="720 1160" transform="rotate(-90)"/>
   <circle r="110" fill="#15374d"/><path d="M-45 0 L-10 38 L65 -52" stroke="#fff" strokeWidth="16" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </g> : null}
  {kind==='AI' || kind==='POLICY' ? <g>
   <path d="M-190 0 Q-190 -170 0 -170 Q190 -170 190 0 Q190 170 0 170 Q-190 170 -190 0Z" fill="#163a51" stroke={accent} strokeWidth="5"/>
   <path d="M-90 -65 L-20 0 L-90 65 M25 -65 L95 0 L25 65" stroke="#fff" strokeWidth="13" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
   <circle cx="0" cy="-215" r="13" fill={accent} opacity={pulse}/>
  </g> : null}
  {kind==='PLAN' ? <g>
   {[0,1,2,3,4,5,6].map((n)=><g key={n} transform={`translate(${(n%4)*120-180} ${Math.floor(n/4)*125-55})`}><rect width="100" height="95" rx="18" fill={n===6?accent:'#20465d'}/><path d="M24 50 L42 68 L78 27" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>)}
  </g> : null}
  {kind==='CONVERSATION' ? <g><circle r="150" fill={accent} opacity=".12"/><path d="M-180 -50 Q-180 -140 -80 -140 H100 Q180 -140 180 -60 V35 Q180 115 90 115 H-60 L-145 170 V95 Q-180 65 -180 -5Z" fill="#1d4962" stroke={accent} strokeWidth="5"/><path d="M-100 -35 H100 M-100 15 H40" stroke="#fff" strokeWidth="13" strokeLinecap="round"/></g> : null}
  <circle r="275" fill={accent} opacity=".025"/>
 </g>;
};

export const YouTubeIncomeFilm:React.FC = () => {
 const f=useCurrentFrame();
 const index=Math.min(scenes.length-1,Math.floor(f/360));
 const local=f%360;
 const scene=scenes[index];
 const [a,b,c]=palettes[index];
 const fade=interpolate(local,[0,24,330,360],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const drift=Math.sin(local/360*Math.PI*2)*18;
 const scale=1.02+.018*Math.sin(local*.025);
 return <AbsoluteFill style={{backgroundColor:a,fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
  <Audio src={staticFile('youtube-income-narration.wav')} volume={1}/>
  <Audio src={staticFile('youtube-income-score.wav')} volume={.23}/>
  <svg width="100%" height="100%" viewBox="0 0 1920 1080">
   <defs>
    <linearGradient id="cinema-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor={a}/><stop offset=".55" stopColor={b}/><stop offset="1" stopColor="#050d18"/></linearGradient>
    <radialGradient id="cinema-glow"><stop stopColor={c} stopOpacity=".4"/><stop offset="1" stopColor={c} stopOpacity="0"/></radialGradient>
    <filter id="soft-shadow"><feGaussianBlur stdDeviation="20"/></filter>
   </defs>
   <rect width="1920" height="1080" fill="url(#cinema-bg)"/>
   <ellipse cx="960" cy="500" rx="850" ry="650" fill="url(#cinema-glow)"/>
   {Array.from({length:75},(_,i)=><circle key={i} cx={(i*271)%1920} cy={(i*137+f*.23)%1080} r={1+(i%3)} fill="#d8f6ff" opacity={.12+(i%5)*.035}/>)}
   <path d="M0 830 Q420 700 850 850 T1920 790 V1080 H0Z" fill="#030b14" opacity=".75"/>
   <path d="M0 890 Q420 760 850 910 T1920 850" stroke={c} strokeWidth="2" opacity=".25" fill="none"/>
   <g transform={`translate(0 ${drift}) scale(${scale})`} style={{transformOrigin:'960px 540px'}}>
    <Visual kind={scene.k} f={f} accent={c}/>
   </g>
   <rect x="90" y="62" width="1740" height="88" rx="22" fill="#020b16" opacity=".66" stroke={c} strokeWidth="2"/>
   <text x="150" y="117" fill={c} fontSize="22" fontWeight="700" letterSpacing="4">{scene.tag}</text>
   <text x="1770" y="117" fill="#b9d8e6" fontSize="20" textAnchor="end" letterSpacing="3">CREATOR ECONOMY / 2027</text>
   <text x="960" y="825" textAnchor="middle" fill="#f7fbff" fontSize="54" fontWeight="800" letterSpacing="1">{scene.title}</text>
   <text x="960" y="890" textAnchor="middle" fill="#c6e1eb" fontSize="29" fontWeight="500">{scene.sub}</text>
   <rect x="90" y="950" width="1740" height="3" rx="2" fill="#7397aa" opacity=".35"/>
   <rect x="90" y="950" width={1740*(index+local/360)/scenes.length} height="3" rx="2" fill={c}/>
   <Caption text={scene.sub}/>
   <rect width="1920" height="1080" fill="#020812" opacity={1-fade} pointerEvents="none"/>
   <text x="960" y="1030" textAnchor="middle" fill="#8caebd" fontSize="16" letterSpacing="5">CHATGPT × YOUTUBE • BUILD WITH VALUE</text>
  </svg>
 </AbsoluteFill>;
};
