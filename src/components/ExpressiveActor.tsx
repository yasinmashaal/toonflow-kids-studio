import React from 'react';

export type Emotion = 'calm' | 'joy' | 'worry' | 'surprise';
export type Gesture = 'rest' | 'explain' | 'think' | 'celebrate';
export const clamp01 = (v:number) => Math.max(0, Math.min(1,v));
export const smooth = (v:number) => {const t=clamp01(v); return t*t*(3-2*t);};
export const blend=(a:number,b:number,t:number)=>a+(b-a)*smooth(t);
type Point={x:number;y:number};
const polar=(p:Point,len:number,angle:number):Point=>({x:p.x+len*Math.sin(angle),y:p.y+len*Math.cos(angle)});
const p=(v:Point)=>`${v.x} ${v.y}`;
type ArmProps={side:-1|1;upper:number;lower:number;skin:string;fabric:string;ink:string};
const Arm:React.FC<ArmProps>=({side,upper,lower,skin,fabric,ink})=>{
 const shoulder={x:side*64,y:8},elbow=polar(shoulder,73,upper),hand=polar(elbow,62,lower);
 return <g strokeLinecap="round" strokeLinejoin="round">
 <path d={`M${p(shoulder)} L${p(elbow)} L${p(hand)}`} fill="none" stroke={ink} strokeWidth={34}/>
 <path d={`M${p(shoulder)} L${p(elbow)}`} fill="none" stroke={fabric} strokeWidth={27}/>
 <path d={`M${p(elbow)} L${p(hand)}`} fill="none" stroke={fabric} strokeWidth={24}/>
 <ellipse cx={hand.x} cy={hand.y} rx="15" ry="17" fill={skin} stroke={ink} strokeWidth="4"/>
 <path d={`M${hand.x-4} ${hand.y+3} q7 -5 12 0`} fill="none" stroke={ink} strokeWidth="2"/>
 </g>;
};
type Props={frame:number;x:number;y:number;scale?:number;facing?:1|-1;emotion?:Emotion;gesture?:Gesture;gestureProgress?:number;talk?:number;gaze?:number;variant?:'inventor'|'courier';seed?:number};
/** Frame-driven, planted-foot vector rig. Coordinates: feet at y=0 in world space. */
export const ExpressiveActor:React.FC<Props>=({frame,x,y,scale=1,facing=1,emotion='calm',gesture='rest',gestureProgress=1,talk=0,gaze=0,variant='inventor',seed=0})=>{
 const t=frame/30, ink='#20243b', skin=variant==='inventor'?'#dca482':'#bf805e', fabric=variant==='inventor'?'#4768b8':'#d26348', hair=variant==='inventor'?'#252d45':'#483241';
 const local=(frame+seed*37)%137, blink=local<5?Math.max(.09,Math.abs(local-2.5)/2.5):1;
 const breathe=Math.sin(t*2.2+seed)*2, amount=smooth(gestureProgress), rhythm=Math.sin(t*5+seed)*.10;
 const targets = {rest:[-.12,.13,-.08,.12],explain:[-.40,1.14,-.27,1.72],think:[-.18,.46,-.20,2.4],celebrate:[-1.42,1.42,-2.36,2.36]}[gesture];
 const angles=targets.map((v,i)=>blend(i%2===0?-.12:.12,v,amount)+rhythm*amount);
 const eye=emotion==='surprise'?14:emotion==='worry'?11:10;
 return <g transform={`translate(${x} ${y}) scale(${scale*facing} ${scale})`}>
  <ellipse cx="0" cy="-3" rx="90" ry="15" fill="#141b36" opacity=".22"/>
  <g stroke={ink} strokeWidth="5" strokeLinejoin="round">
   <path d="M-55 -158 L-48 -48 L-45 -25 L-9 -25 L7 -152Z" fill="#343d65"/>
   <path d="M15 -152 L20 -48 L27 -25 L62 -25 L55 -158Z" fill="#343d65"/>
   <path d="M-47 -31 Q-69 -20 -84 -14 Q-99 0 -74 0 H-8 V-24Z" fill="#edf1f8"/>
   <path d="M27 -31 Q57 -22 76 -14 Q90 0 64 0 H22 V-26Z" fill="#edf1f8"/>
  </g>
  <g transform={`translate(0 ${-261+breathe})`}>
   <Arm side={-1} upper={angles[0]} lower={angles[2]} skin={skin} fabric={fabric} ink={ink}/>
   <path d="M-61 -3 Q-42 -24 0 -24 Q43 -24 61 -3 L51 110 Q0 125 -51 110Z" fill={fabric} stroke={ink} strokeWidth="5"/>
   <path d="M-22 -15 L0 21 L23 -15 M0 21 V105" fill="none" stroke="#fff" opacity=".65" strokeWidth="4" strokeLinecap="round"/>
   <path d="M-35 77 H-11 M12 77 H35" stroke={ink} opacity=".35" strokeWidth="4" strokeLinecap="round"/>
   <Arm side={1} upper={angles[1]} lower={angles[3]} skin={skin} fabric={fabric} ink={ink}/>
   <g transform={`translate(0 -69) rotate(${Math.sin(t*1.6)*1.8+(emotion==='worry'?-5:0)})`}>
    <rect x="-18" y="51" width="36" height="27" rx="10" fill={skin} stroke={ink} strokeWidth="4"/>
    <ellipse cx="-63" cy="5" rx="13" ry="18" fill={skin} stroke={ink} strokeWidth="4"/>
    <ellipse cx="63" cy="5" rx="13" ry="18" fill={skin} stroke={ink} strokeWidth="4"/>
    <path d="M-63 -16 Q-64 -77 0 -78 Q64 -77 63 -16 V20 Q58 65 0 67 Q-58 65 -63 20Z" fill={skin} stroke={ink} strokeWidth="5"/>
    <path d={variant==='inventor'?'M-65 -12 Q-92 -78 -40 -88 Q-2 -113 38 -83 Q83 -79 64 -12 L46 -45 Q7 -29 -20 -51 Q-46 -29 -65 -12Z':'M-66 -15 Q-70 -82 1 -82 Q72 -82 66 -15 L36 -44 Q0 -29 -36 -44Z'} fill={hair} stroke={ink} strokeWidth="5"/>
    <g stroke={ink} strokeWidth="5" strokeLinecap="round" fill="none">
     <path d={emotion==='worry'?'M-42 -18 L-15 -28 M15 -28 L42 -18':emotion==='surprise'?'M-43 -34 Q-29 -40 -15 -33 M15 -33 Q29 -40 43 -34':'M-43 -22 Q-28 -29 -15 -22 M15 -22 Q29 -29 43 -22'}/>
    </g>
    {[-29,29].map(cx=><g key={cx} transform={`translate(${cx} -3) scale(1 ${blink})`}><ellipse rx="17" ry={eye+5} fill="#fffdf8" stroke={ink} strokeWidth="3"/><circle cx={Math.max(-7,Math.min(7,gaze))} cy="1" r="7" fill={ink}/><circle cx={Math.max(-7,Math.min(7,gaze))-2} cy="-1" r="2" fill="#fff"/></g>)}
    <path d="M0 5 l-6 13 10 2" stroke="#975f54" strokeWidth="3" fill="none" strokeLinecap="round"/>
    {talk>.12?<g><ellipse cy="35" rx={13+talk*6} ry={4+talk*15} fill="#432a37" stroke={ink} strokeWidth="3"/>{talk>.65&&<path d="M-11 30 Q0 27 11 30" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>}</g>:<path d={emotion==='worry'?'M-15 39 Q0 26 15 39':emotion==='surprise'?'M-8 32 Q0 20 8 32 Q8 46 0 46 Q-8 46 -8 32Z':'M-18 29 Q0 48 18 29'} stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round"/>}
   </g>
  </g>
 </g>;
};
