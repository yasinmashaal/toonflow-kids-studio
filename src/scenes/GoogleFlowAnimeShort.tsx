import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

const chapters = [
 {title:'یک ایده، یک جهان تازه',sub:'فقط با یک پرامپت، قصه‌ات را زنده کن.',place:'شهر نئونی • نمای هوایی',bg:['#07172d','#173d65','#62e6ff'],kind:0},
 {title:'قهرمان‌های داستانت را بساز',sub:'اول ظاهر، لباس و ویژگی‌های شخصیت را دقیق تعریف کن.',place:'استودیوی طراحی • نمای نزدیک',bg:['#21152f','#593c70','#ffc1e6'],kind:1},
 {title:'یاسین، الکس و لوسیا وارد ماجرا می‌شوند',sub:'یاسین راهنمای داستان است؛ الکس و لوسیا همراه او هستند.',place:'کوچه انیمه‌ای • تراکینگ شات',bg:['#10233a','#275b75','#9be9ff'],kind:2},
 {title:'قدم اول: ساخت تصویر مرجع',sub:'یک قاب واضح از شخصیت و محیط بساز.',place:'اتاق خلاقیت • اورشولدر',bg:['#13213c','#315078','#a9c7ff'],kind:3},
 {title:'پرامپت را مثل کارگردان بنویس',sub:'سوژه، محیط، نور، لنز و حرکت دوربین را مشخص کن.',place:'میز کار • نمای ماکرو',bg:['#24182f','#5b365b','#ffca9b'],kind:4},
 {title:'حالا تصویر را متحرک کن',sub:'در Flow تصویر را به نقطه شروع یک شات تبدیل کن.',place:'پرتال دیجیتال • دالی این',bg:['#071e32','#116078','#72f3e5'],kind:5},
 {title:'به دوربین دستور بده',sub:'حرکت آرام، پن، تیلت، اوربیت یا نمای تعقیبی.',place:'خیابان بارانی • لو انگل',bg:['#101a32','#263c68','#b4c7ff'],kind:6},
 {title:'از نمای باز تا کلوزآپ',sub:'تنوع نماها باعث می‌شود قصه زنده بماند.',place:'پل معلق • نمای واید',bg:['#18223c','#4c5681','#ffd5a1'],kind:7},
 {title:'نورپردازی، حال‌وهوای قصه',sub:'نور پشت، مه، بازتاب و رنگ، احساس می‌سازند.',place:'جنگل جادویی • ضدنور',bg:['#092b2b','#17685d','#a5ffd6'],kind:8},
 {title:'ثبات چهره و لباس',sub:'تصویر مرجع و توصیف ثابت را در شات‌ها حفظ کن.',place:'اتاق آینه‌ها • کلوزآپ',bg:['#281b37','#68446c','#ffc5e8'],kind:9},
 {title:'یک صحنه، چند برداشت',sub:'زاویه و حرکت را تغییر بده؛ هویت شخصیت را نه.',place:'بازار شناور • کرین شات',bg:['#102b42','#236c83','#ffe09a'],kind:10},
 {title:'صحنه‌ها را به هم وصل کن',sub:'پایان هر شات باید شروع شات بعدی را آماده کند.',place:'قطار آسمانی • پن سریع',bg:['#15203a','#3e4c78','#9deaff'],kind:11},
 {title:'جزئیات کوچک، تفاوت بزرگ',sub:'باد مو، حرکت لباس، ذرات نور و واکنش چشم‌ها.',place:'باغ شکوفه‌ها • اسلوموشن',bg:['#321d39','#7d456e','#ffc3d9'],kind:12},
 {title:'صدا، موسیقی و افکت',sub:'صدای محیط و افکت درست، تصویر را باورپذیر می‌کند.',place:'سالن کنسرت • نمای چرخشی',bg:['#20162e','#5c3971','#ffcf9c'],kind:13},
 {title:'تدوین نهایی',sub:'بهترین برداشت‌ها را انتخاب و ریتم را تنظیم کن.',place:'اتاق تدوین • مانیتورینگ',bg:['#0b1c2b','#24506a','#7fe5ef'],kind:14},
 {title:'زیرنویس و قاب عمودی',sub:'برای Shorts سوژه را در مرکز قاب ۹:۱۶ نگه دار.',place:'نمای موبایل • زوم این',bg:['#13223a','#315b83','#b9d8ff'],kind:15},
 {title:'خروجی را بررسی کن',sub:'حرکت‌ها، صدا، پیوستگی و کیفیت را بازبینی کن.',place:'سینمای کوچک • نمای پشت سر',bg:['#241b32','#60435f','#ffd49d'],kind:16},
 {title:'حالا نوبت داستان توست!',sub:'ایده‌ات را بنویس و اولین دنیای انیمه‌ای را بساز.',place:'طلوع شهر • نمای قهرمانانه',bg:['#082238','#28618a','#fff0ad'],kind:17}
];
const Narration = [
'تا حالا فکر کردی فقط با یک ایده بتوانی یک دنیای انیمه‌ای بسازی؟ بیا با هم قدم به قدم این کار را انجام بدهیم.',
'اول باید قهرمان‌هایمان را طراحی کنیم. ظاهر، لباس، رنگ مو و شخصیت آن‌ها باید از ابتدا مشخص باشد.',
'این یاسین است؛ قهرمان ماجرا. الکس و لوسیا هم همراه او هستند تا با هم دنیای گوگل فلو را کشف کنیم.',
'برای شروع، یک تصویر مرجع واضح می‌سازیم. این تصویر کمک می‌کند ظاهر شخصیت در صحنه‌های بعدی تغییر نکند.',
'در پرامپت فقط نمی‌گوییم یک جنگل زیبا بساز. زاویه دوربین، نور، عمق میدان، حس صحنه و جزئیات محیط را هم توضیح می‌دهیم.',
'حالا تصویر را وارد Flow می‌کنیم و از آن یک کلیپ متحرک می‌سازیم. حرکت را کوتاه، دقیق و قابل کنترل تعریف می‌کنیم.',
'مثلاً می‌توانیم دوربین را آرام به شخصیت نزدیک کنیم، از کنار او عبور بدهیم یا دورش بچرخانیم.',
'برای روایت حرفه‌ای، فقط یک نما کافی نیست. نمای باز برای معرفی محیط و کلوزآپ برای نشان دادن احساسات لازم است.',
'نور طلایی، نور پشت، مه حجمی و انعکاس آب می‌توانند حس یک فیلم سینمایی را ایجاد کنند.',
'برای ثابت ماندن شخصیت، از تصویر مرجع و توصیف یکسان استفاده کن و جزئیات چهره و لباس را در هر شات تکرار کن.',
'از یک موقعیت چند برداشت بساز؛ اما مراقب باش مدل مو، لباس و تناسب اندام شخصیت عوض نشود.',
'هر کلیپ باید ادامه منطقی قبلی باشد. جهت نگاه، حرکت بدن و موقعیت دوربین را هنگام اتصال شات‌ها بررسی کن.',
'جزئیات زنده مثل حرکت مو در باد، برگ‌ها، ذرات نور و واکنش چشم‌ها به صحنه جان می‌دهند.',
'بعد نوبت صداست؛ صدای قدم‌ها، باد، محیط و موسیقی متناسب با حس داستان را اضافه کن.',
'در تدوین، مکث‌های اضافی را حذف کن و بین نماها ریتم بساز تا مخاطب تا پایان همراه بماند.',
'اگر خروجی برای شورت است، قاب عمودی نه در شانزده را انتخاب کن و متن را در محدوده امن تصویر قرار بده.',
'قبل از انتشار، کیفیت تصویر، هماهنگی صدا، پیوستگی شخصیت‌ها و زیرنویس را کامل بررسی کن.',
'حالا تو هم می‌توانی ایده‌ات را به یک داستان انیمه‌ای تبدیل کنی. قسمت بعدی را از دست نده!'
];

const Hero:React.FC<{f:number;lucia?:boolean;pose?:number}> = ({f,lucia=false,pose=0}) => {
 const sway=Math.sin(f*.055)*5, blink=f%137<5;
 return <g transform={`translate(${lucia?840:240} 1110) scale(${lucia?1.02:1.08})`}>
  <ellipse cx="0" cy="420" rx="150" ry="25" fill="#020914" opacity=".55"/>
  {lucia ? <>
   <path d="M-48 -240 Q-150 -300 -130 -120 Q-120 -30 -80 20 L-55 -95Z" fill="#7b3b35"/><path d="M48 -240 Q150 -300 130 -120 Q120 -30 80 20 L55 -95Z" fill="#7b3b35"/>
   <path d="M-115 -245 Q-100 -340 0 -330 Q110 -325 115 -230 L90 -160 L-95 -165Z" fill="#8f4b3c"/>
   <path d="M-26 -294 L-7 -322 L12 -294 L-8 -270Z" fill="#ff9fc9"/>
  </> : <path d="M-105 -250 Q-110 -365 0 -355 Q115 -350 112 -230 L90 -180 L-100 -175Z" fill="#6b4936"/>}
  <path d="M-72 -245 Q0 -285 72 -245 L92 -145 Q65 -90 0 -82 Q-65 -90 -92 -145Z" fill="#f2bd98"/>
  <path d={lucia?"M-78 -235 Q-20 -285 75 -240 L90 -205 Q25 -225 -10 -205 Q-50 -185 -92 -200Z":"M-95 -255 Q-35 -300 80 -250 L100 -210 Q35 -235 -15 -210 Q-55 -185 -95 -210Z"} fill={lucia?'#8f4b3c':'#6b4936'}/>
  <ellipse cx="-34" cy="-165" rx="15" ry={blink?2:23} fill="#fff"/><ellipse cx="34" cy="-165" rx="15" ry={blink?2:23} fill="#fff"/>
  <ellipse cx="-31" cy="-165" rx="8" ry={blink?1:16} fill={lucia?'#6a9c89':'#547aa5'}/><ellipse cx="37" cy="-165" rx="8" ry={blink?1:16} fill={lucia?'#6a9c89':'#547aa5'}/>
  <circle cx="-29" cy="-169" r="4" fill="#14202b"/><circle cx="39" cy="-169" r="4" fill="#14202b"/>
  <path d="M-12 -119 Q0 -108 14 -119" stroke="#a65d60" strokeWidth="5" fill="none" strokeLinecap="round"/>
  {lucia?<><path d="M-105 -90 Q0 -120 105 -90 L120 210 L-120 210Z" fill="#ed8ab8"/><path d="M-60 -90 L-35 45 M60 -90 L35 45" stroke="#ffd5e8" strokeWidth="18"/><path d="M-120 205 L-105 390 L-20 390 L0 205 L20 390 L105 390 L120 205Z" fill="#f39ac5"/><path d="M-110 210 H110" stroke="#ffd7e8" strokeWidth="14"/></>:<><path d="M-105 -90 Q0 -125 105 -90 L125 210 L-125 210Z" fill="#4eaa78"/><path d="M-90 -65 L-50 30 L0 -10 L50 30 L90 -65" fill="#f3d86b" opacity=".9"/><path d="M-125 205 L-110 390 L-15 390 L0 205 L15 390 L110 390 L125 205Z" fill="#456d91"/><path d="M-110 390 H-15 M15 390 H110" stroke="#d7e8f4" strokeWidth="12"/></>}
  <path d={`M-105 -55 L-155 ${70+sway} L-120 110 M105 -55 L155 ${pose?10:70-sway} L185 ${pose? -15:110}`} stroke={lucia?'#ed8ab8':'#4eaa78'} strokeWidth="34" strokeLinecap="round" fill="none"/>
  <circle cx="185" cy={pose?-15:110} r="22" fill="#f2bd98"/>
  <path d="M-110 390 L-135 430 L-45 430 L-20 390 M20 390 L45 430 L135 430 L110 390" fill={lucia?'#f6e5f1':'#263f58'}/>
 </g>;
};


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
 const opacity=interpolate(local,[0,18,278,300],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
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
    <Hero f={f} />
    <Hero f={f} lucia />
    <YasinHero f={f}/>
   </g>
   <path d="M0 0 H1080 V170 Q540 230 0 170Z" fill="#020914" opacity=".55"/>
   <text x="70" y="88" fill={c} fontSize="25" fontWeight="800" letterSpacing="4">TOONFLOW • YASIN'S ANIME</text>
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
