import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

const chapters = [
 {title:'One Idea, A Whole New World',sub:'Bring your story to life with a single prompt.',place:'Neon City • Aerial Shot',bg:['#07172d','#173d65','#62e6ff'],kind:0},
 {title:'Design Your Main Character',sub:'Define the look, outfit, colors, and personality.',place:'Creative Studio • Close-up',bg:['#21152f','#593c70','#ffc1e6'],kind:1},
 {title:'Yasin Enters the Story',sub:'Follow Yasin as he explores the world of Google Flow.',place:'Anime Alley • Tracking Shot',bg:['#10233a','#275b75','#9be9ff'],kind:2},
 {title:'Step One: Create a Reference Image',sub:'Build a clear visual reference for your character.',place:'Creative Room • Over-the-Shoulder',bg:['#13213c','#315078','#a9c7ff'],kind:3},
 {title:'Write Prompts Like a Director',sub:'Describe the subject, setting, light, lens, and camera move.',place:'Director’s Desk • Macro Shot',bg:['#24182f','#5b365b','#ffca9b'],kind:4},
 {title:'Turn Your Image Into Motion',sub:'Bring your still image into Flow and animate the shot.',place:'Digital Portal • Dolly In',bg:['#071e32','#116078','#72f3e5'],kind:5},
 {title:'Direct the Camera',sub:'Try a push-in, pan, tilt, orbit, or tracking move.',place:'Rainy Street • Low Angle',bg:['#101a32','#263c68','#b4c7ff'],kind:6},
 {title:'From Wide Shots to Close-ups',sub:'Use different shot sizes to make the story feel alive.',place:'Suspension Bridge • Wide Shot',bg:['#18223c','#4c5681','#ffd5a1'],kind:7},
 {title:'Lighting Creates Emotion',sub:'Use rim light, fog, reflections, and color to set the mood.',place:'Enchanted Forest • Backlight',bg:['#092b2b','#17685d','#a5ffd6'],kind:8},
 {title:'Keep Your Character Consistent',sub:'Reuse the same reference and character description.',place:'Mirror Room • Close-up',bg:['#281b37','#68446c','#ffc5e8'],kind:9},
 {title:'Create Multiple Takes',sub:'Change the camera and action, not the character identity.',place:'Floating Market • Crane Shot',bg:['#102b42','#236c83','#ffe09a'],kind:10},
 {title:'Connect Every Shot',sub:'Make the end of one clip lead naturally into the next.',place:'Sky Train • Fast Pan',bg:['#15203a','#3e4c78','#9deaff'],kind:11},
 {title:'Small Details Make a Big Difference',sub:'Add moving hair, fabric, glowing particles, and expressions.',place:'Blossom Garden • Slow Motion',bg:['#321d39','#7d456e','#ffc3d9'],kind:12},
 {title:'Sound, Music, and Effects',sub:'Layer ambience and sound effects to bring scenes to life.',place:'Concert Hall • Orbit Shot',bg:['#20162e','#5c3971','#ffcf9c'],kind:13},
 {title:'Edit Your Final Sequence',sub:'Choose the strongest takes and shape the pacing.',place:'Editing Suite • Monitor View',bg:['#0b1c2b','#24506a','#7fe5ef'],kind:14},
 {title:'Vertical Video for Shorts',sub:'Use a 9:16 frame and keep key details in the safe area.',place:'Mobile Studio • Zoom In',bg:['#13223a','#315b83','#b9d8ff'],kind:15},
 {title:'Review Before Publishing',sub:'Check motion, audio, continuity, and visual quality.',place:'Private Screening Room • Rear View',bg:['#241b32','#60435f','#ffd49d'],kind:16},
 {title:'Your Story Starts Now',sub:'Turn your idea into an anime world with Google Flow.',place:'City Sunrise • Hero Shot',bg:['#082238','#28618a','#fff0ad'],kind:17}
];

const YasinHero:React.FC<{f:number}> = ({f}) => {
 const sway=Math.sin(f*.045)*2.5, blink=f%151<5;
 return <g transform={`translate(540 1110) rotate(${sway}) scale(.82)`}>
  <ellipse cx="0" cy="420" rx="155" ry="25" fill="#020914" opacity=".58"/>
  <path d="M-78 -248 Q-132 -315 -92 -370 Q-55 -425 0 -392 Q62 -430 105 -365 Q143 -310 82 -238 L68 -190 L-75 -190Z" fill="#171820"/>
  <g fill="#24232a">
   {Array.from({length:17},(_,i)=><circle key={i} cx={-86+(i%6)*34} cy={-342+Math.floor(i/6)*29+Math.sin(i*2)*8} r={25+(i%3)*3}/>)}
  </g>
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
  <path d="M-116 390 H-15 M15 390 H116" stroke="#bfc6ce" strokeWidth="12"/>
  <path d="M-145 390 L-160 435 L-45 435 L-20 390 M20 390 L45 435 L160 435 L145 390" fill="#e7e8eb"/>
  <path d="M-32 -6 Q0 12 32 -6" stroke="#d7d2ca" strokeWidth="5" fill="none" opacity=".8"/>
 </g>;
};

const SceneArt:React.FC<{kind:number;f:number;accent:string}> = ({kind,f,accent}) => {
 const p=Math.sin(f*.035);
 return <g>
  <g opacity=".34" fill="none" stroke={accent} strokeWidth="3">
   {Array.from({length:8},(_,i)=><path key={i} d={`M${i*155-100} 0 L${i*155+260} 1920`} opacity=".25"/>)}
  </g>
  {Array.from({length:48},(_,i)=><circle key={i} cx={(i*173+f*.7)%1080} cy={(i*257+f*1.5)%1920} r={1+i%4} fill={accent} opacity={.12+(i%4)*.08}/>)}
  <g transform={`translate(540 ${kind%3===0?480:560})`}>
   {kind%4===0?<><circle r="210" fill={accent} opacity=".09"/><path d="M-360 200 L-260 -60 L-160 140 L-30 -230 L90 110 L220 -90 L360 210Z" fill="#091522" opacity=".8"/><path d="M-360 200 H360" stroke={accent} strokeWidth="8"/></>:
   kind%4===1?<><rect x="-270" y="-260" width="540" height="500" rx="35" fill="#13283d" stroke={accent} strokeWidth="5"/><rect x="-220" y="-200" width="440" height="300" rx="20" fill="#0a1828"/><path d="M-170 -120 H150 M-170 -50 H70 M-170 20 H120" stroke={accent} strokeWidth="14" strokeLinecap="round"/><circle cx="155" cy="-120" r="22" fill="#fff"/></>:
   kind%4===2?<><circle r="235" fill="none" stroke={accent} strokeWidth="3" strokeDasharray="8 18"/><path d="M-250 120 Q-120 -260 20 -90 T260 110" fill="none" stroke={accent} strokeWidth="12"/><circle cx={p*90} cy="-80" r="35" fill="#fff"/></>:
   <><path d="M-300 170 L-200 -140 L-60 70 L70 -240 L180 65 L300 -130 L350 170Z" fill="#10263c" stroke={accent} strokeWidth="4"/><ellipse cy="175" rx="360" ry="35" fill="#020914" opacity=".5"/></>}
  </g>
 </g>;
};

export const GoogleFlowAnimeShort:React.FC = () => {
 const f=useCurrentFrame(), idx=Math.min(17,Math.floor(f/300)), local=f%300, s=chapters[idx], [a,b,c]=s.bg;
 const opacity=interpolate(local,[0,18,278,300],[0.92,1,1,0.92],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const zoom=interpolate(local,[0,300],[1.06,1.14]);
 return <AbsoluteFill style={{background:a,fontFamily:'Arial,sans-serif',overflow:'hidden'}}>
  <Audio src={staticFile('flow-anime-audio.mp3')} volume={1}/>
  <svg width="100%" height="100%" viewBox="0 0 1080 1920">
   <defs>
    <linearGradient id="anime-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor={a}/><stop offset=".58" stopColor={b}/><stop offset="1" stopColor="#030812"/></linearGradient>
    <radialGradient id="anime-glow"><stop stopColor={c} stopOpacity=".48"/><stop offset="1" stopColor={c} stopOpacity="0"/></radialGradient>
    <filter id="anime-shadow"><feGaussianBlur stdDeviation="24"/></filter>
    <filter id="anime-glow-filter"><feGaussianBlur stdDeviation="12" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   </defs>
   <rect width="1080" height="1920" fill="url(#anime-bg)"/>
   <ellipse cx="540" cy="820" rx="620" ry="800" fill="url(#anime-glow)"/>
   <g transform={`translate(0 ${Math.sin(local/40)*12}) scale(${zoom})`} style={{transformOrigin:'540px 960px'}}>
    <SceneArt kind={s.kind} f={f} accent={c}/>
    <YasinHero f={f}/>
   </g>
   <path d="M0 0 H1080 V170 Q540 230 0 170Z" fill="#020914" opacity=".55"/>
   <text x="70" y="88" fill={c} fontSize="25" fontWeight="800" letterSpacing="4">TOONFLOW • YASIN ANIME</text>
   <text x="1010" y="88" fill="#d6eafa" fontSize="20" textAnchor="end">GOOGLE FLOW GUIDE</text>
   <rect x="64" y="1420" width="952" height="260" rx="34" fill="#020914" opacity=".78" stroke={c} strokeWidth="2"/>
   <text x="540" y="1500" fill={c} fontSize="22" textAnchor="middle" letterSpacing="3">{s.place.toUpperCase()}</text>
   <text x="540" y="1585" fill="#fff" fontSize="39" fontWeight="800" textAnchor="middle">{s.title}</text>
   <text x="540" y="1645" fill="#d8eaf3" fontSize="25" textAnchor="middle">{s.sub}</text>
   <rect x="64" y="1735" width="952" height="5" rx="3" fill="#ffffff" opacity=".18"/>
   <rect x="64" y="1735" width={952*(idx+local/300)/18} height="5" rx="3" fill={c}/>
   <text x="540" y="1810" fill="#d9eaf4" fontSize="21" textAnchor="middle">{String(idx+1).padStart(2,'0')} / 18 • {Math.floor(f/30)}s</text>
   <rect width="1080" height="1920" fill="#020711" opacity={1-opacity} pointerEvents="none"/>
  </svg>
 </AbsoluteFill>;
};
