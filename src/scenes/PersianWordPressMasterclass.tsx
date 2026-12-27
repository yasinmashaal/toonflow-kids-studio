import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, delayRender, continueRender, staticFile, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';

type Cue={start:number;end:number;speaker:string;text:string};
const FPS=30, TOTAL=18000;
const segments=[
 {title:'از ایده تا وب‌سایت واقعی',board:'مسیر ساخت یک سایت حرفه‌ای با وردپرس',topic:'INTRO'},
 {title:'دامنه، هاست و SSL',board:'آدرس سایت + فضای میزبانی + امنیت اتصال',topic:'DOMAIN'},
 {title:'نصب وردپرس و ورود به پیشخوان',board:'نصب امن و ورود به مدیریت سایت',topic:'INSTALL'},
 {title:'آشنایی با پیشخوان وردپرس',board:'نوشته‌ها • برگه‌ها • رسانه • تنظیمات',topic:'DASHBOARD'},
 {title:'قالب و طراحی با المنتور',board:'ساخت ظاهر سایت بدون کدنویسی',topic:'ELEMENTOR'},
 {title:'ساخت صفحه اصلی حرفه‌ای',board:'هدر • معرفی • خدمات • نمونه‌کار • تماس',topic:'HOMEPAGE'},
 {title:'منو، فوتر و فرم تماس',board:'مسیر‌یابی ساده و ارتباط با مشتری',topic:'NAVIGATION'},
 {title:'افزونه‌های ضروری و فروشگاه',board:'افزونه را هدفمند انتخاب و به‌روز نگه دار',topic:'PLUGINS'},
 {title:'نمایش موبایل، سئو و امنیت',board:'سرعت • واکنش‌گرایی • سئو • پشتیبان‌گیری',topic:'SEO'},
 {title:'انتشار و چک‌لیست نهایی',board:'آزمایش، انتشار و نگهداری سایت',topic:'LAUNCH'}
];
const screenLabels=['وردپرس','پیشخوان','Elementor','صفحه اصلی','تماس با ما','محصولات','نمای موبایل','SEO','امنیت','انتشار'];
const Captions:React.FC<{onSpeaker:(speaker:string)=>void}> = ({onSpeaker})=>{
 const [handle]=useState(()=>delayRender('Loading Persian subtitles'));
 const [cues,setCues]=useState<Cue[]>([]);
 useEffect(()=>{fetch(staticFile('wordpress-masterclass-captions.json')).then(r=>r.json()).then((d:Cue[])=>{setCues(d);continueRender(handle);}).catch(()=>continueRender(handle));},[handle]);
 const frame=useCurrentFrame(),sec=frame/FPS;
 const cue=cues.find(c=>sec>=c.start&&sec<c.end);
 useEffect(()=>{if(cue) onSpeaker(cue.speaker);},[cue?.speaker,onSpeaker]);
 return <div style={{position:'absolute',left:100,right:100,bottom:42,minHeight:76,display:'flex',justifyContent:'center',alignItems:'center',padding:'12px 26px',borderRadius:18,background:'rgba(12,24,42,.88)',border:'1px solid rgba(255,255,255,.22)',color:'#fff',fontFamily:'Arial,sans-serif',fontSize:29,fontWeight:800,textAlign:'center',lineHeight:1.55,direction:'rtl',textShadow:'0 2px 3px #000'}}>{cue? <><span style={{color:'#ffd47b',marginLeft:12}}>{cue.speaker}:</span>{cue.text}</>:''}</div>;
};
const Monitor:React.FC<{x:number;label:string;active:boolean}> = ({x,label,active})=><g transform={`translate(${x} 0)`}>
 <rect x="-115" y="0" width="230" height="148" rx="13" fill="#192d43" stroke="#91b8d2" strokeWidth="7"/>
 <rect x="-103" y="12" width="206" height="124" rx="6" fill="#f3f8fc"/>
 <rect x="-90" y="24" width="180" height="22" rx="5" fill="#243f5b"/>
 <circle cx="-77" cy="35" r="4" fill="#ff8275"/><circle cx="-62" cy="35" r="4" fill="#ffd16d"/><circle cx="-47" cy="35" r="4" fill="#75c9a1"/>
 <rect x="-86" y="57" width="55" height="68" rx="5" fill="#d9eaf4"/>
 <rect x="-22" y="58" width="102" height="9" rx="4" fill="#85abc4"/>
 <rect x="-22" y="76" width="84" height="7" rx="3" fill="#c0d3df"/>
 <rect x="-22" y="91" width="96" height="7" rx="3" fill="#c0d3df"/>
 <rect x="-22" y="108" width="72" height="10" rx="4" fill={active?'#51b995':'#8cb8d2'}/>
 <path d="M0 148 V172 M-45 178 H45" stroke="#526f86" strokeWidth="10" strokeLinecap="round"/>
 <text x="0" y="205" textAnchor="middle" fill="#294b68" fontSize="19" fontWeight="800">{label}</text>
</g>;
export const PersianWordPressMasterclass:React.FC=()=>{
 const f=useCurrentFrame(),sec=f/FPS,idx=Math.min(9,Math.floor(sec/60)),local=sec-idx*60,s=segments[idx];
 const working=idx>=2;
 const [activeSpeaker,setActiveSpeaker]=useState('یاسین');
 return <AbsoluteFill style={{background:'#f4f0e8',fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
  <Audio src={staticFile('wordpress-masterclass-fa.mp3')} volume={1}/>
  <svg width="100%" height="100%" viewBox="0 0 1920 1080">
   <defs>
    <linearGradient id="wpwall" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fffaf0"/><stop offset="1" stopColor="#e7f0f5"/></linearGradient>
    <linearGradient id="wpboard" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1c4058"/><stop offset="1" stopColor="#132b42"/></linearGradient>
   </defs>
   <rect width="1920" height="1080" fill="url(#wpwall)"/>
   <rect y="850" width="1920" height="230" fill="#c9d8d1"/>
   <rect x="70" y="65" width="1450" height="465" rx="28" fill="url(#wpboard)" stroke="#c89d60" strokeWidth="15"/>
   <text x="795" y="135" textAnchor="middle" fill="#fff" fontSize="42" fontWeight="900">{s.title}</text>
   <text x="795" y="190" textAnchor="middle" fill="#aee1f1" fontSize="28" fontWeight="700">{s.board}</text>
   <g transform="translate(795 230)">
    <rect x="-420" y="0" width="840" height="245" rx="20" fill="#f8fbff"/>
    <rect x="-395" y="22" width="790" height="42" rx="8" fill="#253e59"/>
    <text x="0" y="51" textAnchor="middle" fill="#fff" fontSize="23" fontWeight="800">WORDPRESS WORKSHOP • {s.topic}</text>
    {idx===0?<g><circle cx="-250" cy="145" r="52" fill="#6fb99a"/><text x="-250" y="155" textAnchor="middle" fontSize="26" fill="#fff">۱</text><path d="M-170 145 H-75 M-95 125 L-75 145 L-95 165" stroke="#658da8" strokeWidth="8" fill="none"/><rect x="-40" y="100" width="230" height="90" rx="12" fill="#e2eff7"/><text x="75" y="155" textAnchor="middle" fontSize="28" fill="#294b68" fontWeight="800">وب‌سایت شما</text></g>:null}
    {idx===1?<g><rect x="-310" y="90" width="250" height="100" rx="12" fill="#e1eff8"/><text x="-185" y="148" textAnchor="middle" fill="#294b68" fontSize="26">Domain</text><text x="0" y="150" fill="#6e91a8" fontSize="40">+</text><rect x="60" y="90" width="250" height="100" rx="12" fill="#e1eff8"/><text x="185" y="148" textAnchor="middle" fill="#294b68" fontSize="26">Hosting</text></g>:null}
    {idx>=2?<g><rect x="-340" y="85" width="680" height="125" rx="12" fill="#e8f2f8"/><rect x="-320" y="105" width="120" height="85" rx="8" fill="#d0e3ef"/><rect x="-180" y="105" width="480" height="14" rx="7" fill="#6a9ab8"/><rect x="-180" y="132" width="390" height="10" rx="5" fill="#b3cad9"/><rect x="-180" y="153" width="440" height="10" rx="5" fill="#b3cad9"/><rect x="-180" y="174" width="220" height="12" rx="6" fill="#54b58f"/></g>:null}
   </g>
   <g opacity=".95">
    <path d="M190 470 Q190 405 260 405 Q330 405 330 470 V650 H190Z M650 470 Q650 405 720 405 Q790 405 790 470 V650 H650Z M1110 470 Q1110 405 1180 405 Q1250 405 1250 470 V650 H1110Z" fill="#9bb5c5" stroke="#6e8da1" strokeWidth="9"/>
   </g>
   <Character kind="boy" variant="vega" name="یاسین" x={1660} y={220} scale={0.27} action={activeSpeaker==='یاسین'?'present':'point'} expression="happy" speaking={activeSpeaker==='یاسین'}/>
   <Character kind="boy" variant="arad" name="امیر" x={260} y={335} scale={0.25} action={activeSpeaker==='امیر'?'talk':'idle'} expression="focused" speaking={activeSpeaker==='امیر'}/>
   <Character kind="girl" variant="nika" name="سارا" x={720} y={335} scale={0.25} action={activeSpeaker==='سارا'?'talk':'idle'} expression="curious" speaking={activeSpeaker==='سارا'}/>
   <Character kind="boy" variant="raha" name="آرمان" x={1180} y={335} scale={0.25} action={activeSpeaker==='آرمان'?'talk':'idle'} expression="focused" speaking={activeSpeaker==='آرمان'}/>
   <g transform="translate(0 500)">
    <path d="M90 190 H1450 L1400 365 H140Z" fill="#bd8958" stroke="#936a48" strokeWidth="9"/>
    <Monitor x={260} label="امیر • پشت سیستم" active={working}/>
    <Monitor x={720} label="سارا • پشت سیستم" active={working}/>
    <Monitor x={1180} label="آرمان • پشت سیستم" active={working}/>
   </g>
   <rect x="70" y="28" width="330" height="48" rx="24" fill="#ffffff" opacity=".92"/>
   <text x="235" y="60" textAnchor="middle" fill="#315a75" fontSize="22" fontWeight="900">TOONFLOW • WORDPRESS CLASS</text>
   <text x="1840" y="60" textAnchor="end" fill="#315a75" fontSize="23" fontWeight="800">کلاس آموزش وردپرس</text>
  </svg>
  <Captions onSpeaker={setActiveSpeaker}/>
  <div style={{position:'absolute',top:14,left:440,right:440,height:5,background:'rgba(35,68,92,.14)',borderRadius:8}}>
   <div style={{height:5,width:`${(sec/600)*100}%`,background:'#55ad91',borderRadius:8}}/>
  </div>
 </AbsoluteFill>;
};
