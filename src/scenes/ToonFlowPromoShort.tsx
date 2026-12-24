import React from 'react';
import {AbsoluteFill,Audio,staticFile,useCurrentFrame,interpolate} from 'remotion';

const scenes = [
  {title:'TOONFLOW چیه؟',line:'یه استودیوی هوشمند برای ساخت ویدئو با کمک هوش مصنوعی.',tag:'از ایده تا ویدئوی نهایی',color:'#67e8f9',kind:0},
  {title:'فقط موضوع رو بگو',line:'موضوعت رو وارد کن؛ ToonFlow سناریو و صحنه‌های ویدئو رو طراحی می‌کنه.',tag:'IDEA → SCRIPT',color:'#a78bfa',kind:1},
  {title:'شخصیت ثابت، داستان جذاب',line:'شخصیت‌ها، حرکت‌ها، دیالوگ، موسیقی و زیرنویس کنار هم ساخته می‌شن.',tag:'CHARACTERS • MOTION • VOICE',color:'#fbbf24',kind:2},
  {title:'همه‌چیز هماهنگ',line:'با ابزارهای پروژه، صحنه‌ها رندر می‌شن و خروجی MP4 آماده می‌شه.',tag:'AUTOMATED VIDEO WORKFLOW',color:'#6ee7b7',kind:3},
  {title:'بدون پیچیدگی اضافه',line:'برای ساخت ویدئو لازم نیست تدوین‌گر حرفه‌ای باشی؛ از ایده‌ات شروع کن.',tag:'CREATE WITH YOUR IDEAS',color:'#fb7185',kind:4},
  {title:'فرصت درآمد دلاری از یوتیوب',line:'با ساخت و انتشار شورت‌های جذاب، می‌تونی کانالت رو رشد بدی و برای درآمد دلاری یوتیوب تلاش کنی؛ البته درآمد تضمینی نیست و شرایط مانیتایز لازمه.',tag:'YOUTUBE SHORTS • CREATOR ECONOMY',color:'#fbbf24',kind:6},
  {title:'می‌خوای ToonFlow رو بگیری؟',line:'ایمیلت رو در کامنت بنویس تا راهنمای دریافت ToonFlow رو برات بفرستیم.',tag:'COMMENT YOUR EMAIL',color:'#67e8f9',kind:5}
] as const;

const Visual:React.FC<{kind:number;color:string;f:number}> = ({kind,color,f}) => {
 const pulse=1+Math.sin(f*.08)*.035;
 return <g transform={`translate(540 890) scale(${pulse})`}>
  <rect x="-270" y="-330" width="540" height="660" rx="48" fill="#10243a" stroke={color} strokeWidth="5"/>
  {kind===0||kind===5 ? <g><circle r="130" fill={color} opacity=".13"/><path d="M-95 -20L-20 -100L45 -35L115 -125" fill="none" stroke={color} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round"/><circle cx="-95" cy="-20" r="20" fill={color}/><circle cx="-20" cy="-100" r="20" fill={color}/><circle cx="45" cy="-35" r="20" fill={color}/><circle cx="115" cy="-125" r="20" fill={color}/><rect x="-145" y="115" width="290" height="26" rx="13" fill={color} opacity=".7"/><rect x="-100" y="165" width="200" height="16" rx="8" fill="#dbeafe" opacity=".45"/></g>:null}
  {kind===1 ? <g><rect x="-180" y="-190" width="360" height="105" rx="22" fill="#203d59"/><rect x="-180" y="-45" width="360" height="105" rx="22" fill="#203d59"/><rect x="-180" y="100" width="360" height="105" rx="22" fill="#203d59"/>{[-145,-10,125].map((y,i)=><g key={i}><circle cx="-130" cy={y} r="18" fill={color}/><rect x="-90" y={y-10} width={190-i*20} height="20" rx="10" fill="#e2e8f0" opacity=".75"/></g>)}</g>:null}
  {kind===2 ? <g><circle cx="0" cy="-100" r="90" fill={color} opacity=".24" stroke={color} strokeWidth="8"/><circle cx="-32" cy="-115" r="10" fill="#fff"/><circle cx="32" cy="-115" r="10" fill="#fff"/><path d="M-35 -65Q0 -35 35 -65" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round"/><path d="M-150 180Q-120 10 0 15Q120 10 150 180Z" fill={color} opacity=".7"/><path d="M-190 -220L-220 -260M190 -220L220 -260" stroke={color} strokeWidth="9" strokeLinecap="round"/></g>:null}
  {kind===6 ? <g><circle cx="0" cy="-90" r="150" fill={color} opacity=".12"/><path d="M-165 155V-5H-75V155M-35 155V-100H55V155M95 155V-205H185V155" fill={color} opacity=".78"/><path d="M-180 -145L-65 -205L30 -155L160 -265" fill="none" stroke="#fff" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/><path d="M115 -265H160V-220" fill="none" stroke="#fff" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/><circle cx="-65" cy="-205" r="13" fill="#fff"/><circle cx="30" cy="-155" r="13" fill="#fff"/></g>:null}
  {kind===3||kind===4 ? <g>{[0,1,2].map((i)=><g key={i} transform={`translate(0 ${-160+i*150})`}><rect x="-180" y="-48" width="360" height="96" rx="18" fill="#203d59"/><circle cx="-130" r="25" fill={color}/><path d="M-142 0L-132 12L-112 -14" stroke="#10243a" strokeWidth="8" fill="none"/><rect x="-80" y="-12" width={210-i*25} height="15" rx="7" fill="#e2e8f0" opacity=".7"/><rect x="-80" y="12" width="160" height="10" rx="5" fill={color} opacity=".65"/></g>)}</g>:null}
 </g>;
};

export const ToonFlowPromoShort:React.FC=()=>{
 const f=useCurrentFrame(),i=Math.min(6,Math.floor(f/240)),local=f%240,s=scenes[i];
 const fade=interpolate(local,[0,18,220,240],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:'#071321',fontFamily:'Arial,sans-serif',overflow:'hidden'}}>
  <Audio src={staticFile('toonflow-promo-audio.mp3')}/>
  <svg width="100%" height="100%" viewBox="0 0 1080 1920">
   <defs><radialGradient id="promoGlow"><stop stopColor={s.color} stopOpacity=".32"/><stop offset="1" stopColor={s.color} stopOpacity="0"/></radialGradient></defs>
   <rect width="1080" height="1920" fill="#071321"/><ellipse cx="540" cy="850" rx="650" ry="760" fill="url(#promoGlow)"/>
   {Array.from({length:36},(_,n)=><circle key={n} cx={(n*197+f*.6)%1080} cy={(n*283+f*.7)%1920} r={1+n%3} fill={s.color} opacity=".35"/>)}
   <rect x="55" y="90" width="970" height="105" rx="28" fill="#020914" opacity=".8" stroke={s.color} strokeWidth="2"/>
   <text x="540" y="158" fill="#fff" fontSize="46" fontWeight="900" textAnchor="middle" letterSpacing="5">TOONFLOW</text>
   <Visual kind={s.kind} color={s.color} f={f}/>
   <rect x="55" y="1370" width="970" height="365" rx="34" fill="#020914" opacity=".92" stroke={s.color} strokeWidth="3"/>
   <text x="540" y="1445" fill={s.color} fontSize="25" fontWeight="800" textAnchor="middle">{s.tag}</text>
   <text x="540" y="1535" fill="#fff" fontSize="48" fontWeight="900" textAnchor="middle">{s.title}</text>
   <foreignObject x="100" y="1580" width="880" height="125"><div xmlns="http://www.w3.org/1999/xhtml" style={{color:'#dbeafe',fontSize:29,lineHeight:1.55,textAlign:'center',direction:'rtl',fontWeight:600}}>{s.line}</div></foreignObject>
   <rect x="55" y="1790" width="970" height="7" rx="4" fill="#fff" opacity=".2"/><rect x="55" y="1790" width={970*(i+local/240)/7} height="7" rx="4" fill={s.color}/>
   <text x="540" y="1850" fill="#cbd5e1" fontSize="22" textAnchor="middle">TOONFLOW • TURN IDEAS INTO VIDEOS</text>
   <rect width="1080" height="1920" fill="#020914" opacity={1-fade}/>
  </svg>
 </AbsoluteFill>;
};

// Promo update: includes a realistic YouTube monetization opportunity segment.
