import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';

const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const lines=[
{who:'ALEX',text:'Welcome back to Sunny Garden! Our pages look beautiful. Today, let’s fill them with helpful words, lovely pictures, and fresh stories for every visitor!',topic:'EPISODE 05 • CONTENT & PICTURES'},
{who:'LUCIA',text:'First, plan the message for each page. The Home page welcomes visitors, About tells our story, Flowers introduces the collection, and Contact helps people reach us!',topic:'1. PLAN EACH PAGE MESSAGE'},
{who:'ALEX',text:'Open the WordPress Media Library. It keeps your uploaded pictures and files together, so you can find and reuse the right image whenever you need it!',topic:'2. EXPLORE THE MEDIA LIBRARY'},
{who:'LUCIA',text:'Give every image a clear file name before uploading. Names like sunny-yellow-tulips are much easier to recognize than a camera number!',topic:'3. NAME YOUR IMAGE FILES'},
{who:'ALEX',text:'Choose pictures that match your message. A bright flower photo can show the feeling of Sunny Garden, while a team photo helps visitors meet the people behind it!',topic:'4. CHOOSE USEFUL PICTURES'},
{who:'LUCIA',text:'Use the image settings to choose how a picture fits its space. Keep the important part visible, and make sure the photo looks good without stretching!',topic:'5. FIT IMAGES TO THE PAGE'},
{who:'ALEX',text:'Now write short, friendly paragraphs. Start with the main idea, use simple words, and split long text into small sections that are easy to read!',topic:'6. WRITE CLEAR WEBSITE TEXT'},
{who:'LUCIA',text:'Add useful details to each flower description: its name, color, a little about it, and the occasion it might brighten. Help visitors understand what makes it special!',topic:'7. WRITE HELPFUL DESCRIPTIONS'},
{who:'ALEX',text:'Use headings to organize longer content. A clear heading tells readers what the next section is about, and short paragraphs make the page feel welcoming!',topic:'8. ORGANIZE CONTENT WITH HEADINGS'},
{who:'LUCIA',text:'A photo gallery can tell a story. Group pictures that belong together, choose a tidy layout, and check that every image supports the page topic!',topic:'9. CREATE A PHOTO GALLERY'},
{who:'ALEX',text:'Before saving, read everything aloud. Fix spelling, check names and details, and make sure every picture and paragraph belongs on the page!',topic:'10. REVIEW AND SAVE CONTENT'},
{who:'LUCIA',text:'Wonderful work! Sunny Garden now has clear page content, organized pictures, and helpful flower descriptions. Next time, we’ll add more useful website features!',topic:'CONTENT READY • NEXT: WEBSITE FEATURES'},
];
const Screen:React.FC<{stage:number;frame:number}> = ({stage,frame})=>{
const titles=['EPISODE 05 • CONTENT & PICTURES','1. PLAN EACH PAGE MESSAGE','2. EXPLORE THE MEDIA LIBRARY','3. NAME YOUR IMAGE FILES','4. CHOOSE USEFUL PICTURES','5. FIT IMAGES TO THE PAGE','6. WRITE CLEAR WEBSITE TEXT','7. WRITE HELPFUL DESCRIPTIONS','8. ORGANIZE CONTENT WITH HEADINGS','9. CREATE A PHOTO GALLERY','10. REVIEW AND SAVE CONTENT','CONTENT READY • NEXT: WEBSITE FEATURES'];
const accents=['#f5a9c5','#f6c76b','#7ac9b1','#8bb7ed'];
const pulse=1+Math.sin(frame/13)*.025;
return <g>
<rect x="320" y="95" width="1280" height="565" rx="38" fill="#263956" stroke="#fff" strokeWidth="15"/>
<rect x="340" y="115" width="1240" height="525" rx="25" fill="#f8fbff"/>
<path d="M340 140 Q340 115 365 115 H1555 Q1580 115 1580 140 V188 H340Z" fill="#233c63"/>
{['#ff9bb5','#ffd16f','#80d7b5'].map((c,i)=><circle key={i} cx={380+i*32} cy="151" r="10" fill={c}/>)}
<text x="960" y="160" textAnchor="middle" fontSize="27" fontWeight="900" fill="#fff">{titles[stage]}</text>
{stage===0&&<g>
<circle cx="960" cy="340" r="105" fill="#ffe2a0"/><path d="M915 350 Q960 270 1005 350" fill="none" stroke="#fff" strokeWidth="20" strokeLinecap="round"/>
<text x="960" y="500" textAnchor="middle" fontSize="53" fontWeight="900" fill="#29476f">LET'S BUILD A WEBSITE!</text>
<text x="960" y="550" textAnchor="middle" fontSize="28" fill="#7186a1">A story with Alex &amp; Lucia</text>
</g>}
{stage===1&&<g>
<rect x="515" y="235" width="890" height="315" rx="28" fill="#eaf3ff"/>
<path d="M960 285 L1040 355 L960 425 L880 355Z" fill="#f4b4ce"/>
<circle cx="960" cy="355" r="45" fill="#fff"/>
<text x="960" y="485" textAnchor="middle" fontSize="42" fontWeight="900" fill="#31517e">A DIGITAL HOME ON THE INTERNET</text>
</g>}
{stage===2&&<g>
<rect x="520" y="230" width="880" height="325" rx="24" fill="#fff" stroke="#dbe7f6" strokeWidth="5"/>
<rect x="550" y="255" width="820" height="60" rx="15" fill="#e7f0ff"/>
<text x="590" y="295" fontSize="25" fontWeight="900" fill="#31517e">MY WEBSITE</text>
{['HOME','ABOUT','PHOTOS'].map((t,i)=><g key={t}><rect x={930+i*130} y="270" width="112" height="32" rx="16" fill="#d3e6f7"/><text x={986+i*130} y="292" textAnchor="middle" fontSize="14" fontWeight="800" fill="#31517e">{t}</text></g>)}
<rect x="570" y="340" width="360" height="175" rx="18" fill="#c8eadf"/>
<circle cx="750" cy="420" r="57" fill="#f3bd72"/><path d="M750 480 Q680 415 750 365 Q820 415 750 480Z" fill="#68b991"/>
<rect x="965" y="350" width="350" height="28" rx="14" fill="#d8e5f4"/><rect x="965" y="400" width="290" height="20" rx="10" fill="#e5edf7"/><rect x="965" y="440" width="320" height="20" rx="10" fill="#e5edf7"/>
</g>}
{stage===3&&<g>
<rect x="515" y="235" width="890" height="320" rx="25" fill="#e4f6ed"/>
<circle cx="700" cy="380" r="90" fill="#ffdb8d"/><path d="M700 465 Q620 385 700 300 Q780 385 700 465Z" fill="#55b88b"/>
<text x="835" y="345" fontSize="45" fontWeight="900" fill="#31517e">SUNNY GARDEN</text><text x="835" y="395" fontSize="26" fill="#66829f">Flowers, joy &amp; little moments</text>
<rect x="835" y="435" width="230" height="55" rx="27" fill="#f18daf"/><text x="950" y="471" textAnchor="middle" fontSize="22" fontWeight="900" fill="#fff">VISIT OUR GARDEN</text>
</g>}
{stage===4&&<g>
<rect x="540" y="235" width="840" height="320" rx="24" fill="#e9eaff"/>
{[0,1,2,3].map((n)=><g key={n}><rect x={610+n*190} y={300+(n%2)*45} width="145" height="150" rx="22" fill={accents[n]}/><rect x={640+n*190} y={330+(n%2)*45} width="85" height="85" rx="18" fill="#fff" opacity=".8"/></g>)}
<text x="960" y="515" textAnchor="middle" fontSize="34" fontWeight="900" fill="#405879">WORDPRESS = WEBSITE BUILDING BLOCKS</text>
</g>}
{stage===5&&<g>
<rect x="540" y="235" width="840" height="320" rx="25" fill="#fff0f6"/>
{['COLOR','LAYOUT','FONT'].map((t,i)=><g key={t}><rect x={610+i*250} y="300" width="210" height="165" rx="20" fill={['#ffd1e1','#d9eaff','#d9f2e7'][i]}/><circle cx={715+i*250} cy="360" r="37" fill={accents[i]}/><text x={715+i*250} y="430" textAnchor="middle" fontSize="21" fontWeight="900" fill="#405879">{t}</text></g>)}
</g>}
{stage===6&&<g>
{['HOME','ABOUT','FLOWERS','CONTACT'].map((t,i)=><g key={t}><rect x={525+i*225} y="275" width="205" height="210" rx="20" fill={['#dceeff','#ffe4ee','#e1f4e9','#fff0d6'][i]}/><circle cx={627+i*225} cy="345" r="38" fill={accents[i]}/><text x={627+i*225} y="435" textAnchor="middle" fontSize="22" fontWeight="900" fill="#405879">{t}</text></g>)}
</g>}
{stage===7&&<g>
{['HEADING','PHOTO','TEXT','BUTTON'].map((t,i)=><g key={t}><rect x={540+i*210} y="280" width="180" height="205" rx="20" fill="#fff" stroke="#dbe7f6" strokeWidth="4"/><rect x={565+i*210} y="310" width="130" height="100" rx="14" fill={accents[i]}/><text x={630+i*210} y="450" textAnchor="middle" fontSize="19" fontWeight="900" fill="#405879">{t}</text></g>)}
</g>}
{stage===8&&<g>
<rect x="520" y="245" width="880" height="280" rx="25" fill="#fff"/>
<rect x="550" y="275" width="820" height="70" rx="16" fill="#e8f0ff"/>
<text x="590" y="320" fontSize="26" fontWeight="900" fill="#31517e">SUNNY GARDEN</text>
{['HOME','ABOUT','FLOWERS','CONTACT'].map((t,i)=><g key={t}><rect x={820+i*135} y="294" width="120" height="34" rx="17" fill="#cfe9df"/><text x={880+i*135} y="317" textAnchor="middle" fontSize="15" fontWeight="900" fill="#31517e">{t}</text></g>)}
<text x="960" y="445" textAnchor="middle" fontSize="36" fontWeight="900" fill="#49688f">A CLEAR MENU IS A LITTLE MAP</text>
</g>}
{stage===9&&<g>
{['CONTACT FORM','PHOTO GALLERY','ONLINE SHOP'].map((t,i)=><g key={t}><rect x={550+i*280} y="275" width="240" height="205" rx="22" fill={['#e1efff','#ffe3ee','#e2f5e9'][i]}/><circle cx={670+i*280} cy="350" r="42" fill={accents[i]}/><text x={670+i*280} y="440" textAnchor="middle" fontSize="19" fontWeight="900" fill="#405879">{t}</text></g>)}
</g>}
{stage===10&&<g>
<rect x="600" y="245" width="510" height="285" rx="24" fill="#e5f2ff"/><rect x="650" y="280" width="410" height="35" rx="17" fill="#fff"/><rect x="650" y="340" width="320" height="22" rx="11" fill="#c5d9ef"/><rect x="650" y="385" width="365" height="22" rx="11" fill="#c5d9ef"/>
<rect x="1180" y="260" width="150" height="270" rx="28" fill="#243c61"/><rect x="1192" y="280" width="126" height="220" rx="15" fill="#e5f2ff"/><circle cx="1255" cy="475" r="8" fill="#8bb7ed"/>
<text x="960" y="585" textAnchor="middle" fontSize="24" fontWeight="900" fill="#49688f">COMPUTER + PHONE = READY!</text>
</g>}
{stage===11&&<g>
<circle cx="960" cy="355" r={110*pulse} fill="#ffe1a0"/><path d="M905 355 L945 395 L1025 300" fill="none" stroke="#fff" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round"/>
<text x="960" y="505" textAnchor="middle" fontSize="52" fontWeight="900" fill="#31517e">WE BUILT IT TOGETHER!</text>
<text x="960" y="555" textAnchor="middle" fontSize="25" fill="#7186a1">Your ideas can become websites too.</text>
</g>}
</g>;
};
export const BrushingTeethSample:React.FC=()=>{
const f=useCurrentFrame();
const idx=Math.min(11,Math.floor(f/450));
const active=lines[idx];
const zoom=interpolate(f,[0,450,900,1350,1800,2250,2700,3150,3600,4050,4500,4950,5400],[1,1.04,1.02,1.055,1.02,1.05,1.025,1.05,1.02,1.055,1.02,1.04,1],clamp);
const pan=Math.sin(f/170)*18;
const bob=Math.sin(f/9)*4;
const stars=Array.from({length:34},(_,i)=>({x:80+(i*137)%1760,y:160+(i*83+f*.42)%600}));
return <AbsoluteFill style={{backgroundColor:'#dceafa',overflow:'hidden'}}>
<Audio src={staticFile('final-audio.mp3')} volume={1}/>
<svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position:'absolute',inset:0}}>
<defs>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c9e2fb"/><stop offset="65%" stopColor="#f4e6f2"/><stop offset="100%" stopColor="#f7eaf0"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e9f2ff"/><stop offset="100%" stopColor="#b8cce5"/></linearGradient>
<radialGradient id="glow"><stop offset="0%" stopColor="#fff" stopOpacity=".85"/><stop offset="100%" stopColor="#fff" stopOpacity="0"/></radialGradient>
<filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>
</defs>
<g transform={'translate(960 540) scale('+zoom+') translate(-960 -540) translate('+pan+' 0)'}>
<rect width="1920" height="1080" fill="url(#wall)"/><rect y="760" width="1920" height="320" fill="url(#floor)"/>
<path d="M0 760 H1920" stroke="#fff" strokeWidth="9" opacity=".8"/><g opacity=".98">
<g transform="translate(330 135)"><path d="M0 0 H250 V360 H0Z" fill="#f7c9dc" stroke="#fff" strokeWidth="12"/><path d="M18 18 H232 V342 H18Z" fill="#fff2f7"/><rect x="34" y="42" width="82" height="90" rx="14" fill="#ffe2a1"/><rect x="134" y="42" width="82" height="90" rx="14" fill="#c9e8ff"/><rect x="34" y="150" width="182" height="15" rx="7" fill="#e9b5ca"/><rect x="34" y="184" width="150" height="12" rx="6" fill="#e9b5ca"/><rect x="34" y="212" width="170" height="12" rx="6" fill="#e9b5ca"/><circle cx="125" cy="285" r="36" fill="#9dd8bb"/><path d="M125 319 Q90 270 125 235 Q160 270 125 319Z" fill="#63b68e"/><text x="125" y="350" textAnchor="middle" fontSize="16" fontWeight="900" fill="#52749a">GROW &amp; LEARN</text></g>
<g transform="translate(1340 135)"><path d="M0 0 H250 V360 H0Z" fill="#b9d8f6" stroke="#fff" strokeWidth="12"/><path d="M18 18 H232 V342 H18Z" fill="#edf7ff"/><rect x="35" y="40" width="180" height="125" rx="16" fill="#c9e7ff"/><circle cx="180" cy="78" r="28" fill="#ffd47f"/><path d="M35 145 Q85 85 130 145 T215 145" fill="none" stroke="#7fc5a6" strokeWidth="12"/><rect x="35" y="190" width="180" height="18" rx="9" fill="#a9c7e7"/><rect x="35" y="225" width="140" height="14" rx="7" fill="#c3d8ed"/><rect x="35" y="253" width="165" height="14" rx="7" fill="#c3d8ed"/><text x="125" y="320" textAnchor="middle" fontSize="16" fontWeight="900" fill="#52749a">BE CREATIVE</text></g>
<g transform="translate(75 560)"><rect width="190" height="190" rx="20" fill="#fff" stroke="#f4b7ce" strokeWidth="10"/><rect x="22" y="22" width="146" height="146" rx="12" fill="#e7f6ed"/><path d="M95 140 Q35 80 95 45 Q155 80 95 140Z" fill="#70c397"/><circle cx="95" cy="72" r="24" fill="#ffd078"/></g>
<g transform="translate(1655 560)"><rect width="190" height="190" rx="20" fill="#fff" stroke="#b8d7f4" strokeWidth="10"/><rect x="22" y="22" width="146" height="146" rx="12" fill="#fff0d9"/><path d="M45 115 L75 75 L100 105 L130 55 L155 115Z" fill="#8bc7ad"/><circle cx="65" cy="55" r="18" fill="#f4b8ce"/></g>
<path d="M420 40 Q650 190 850 55 T1280 45 T1600 55" fill="none" stroke="#fff" strokeWidth="8" opacity=".85"/>
<path d="M440 78 l30 0 -15 30Z M522 78 l30 0 -15 30Z M604 78 l30 0 -15 30Z M686 78 l30 0 -15 30Z M768 78 l30 0 -15 30Z M850 78 l30 0 -15 30Z M932 78 l30 0 -15 30Z M1014 78 l30 0 -15 30Z M1096 78 l30 0 -15 30Z M1178 78 l30 0 -15 30Z M1260 78 l30 0 -15 30Z M1342 78 l30 0 -15 30Z M1424 78 l30 0 -15 30Z" fill="#f5a9c5" opacity=".95"/>
<g transform="translate(30 760)"><path d="M0 90 Q70 10 140 90 Q210 10 280 90" fill="none" stroke="#f5a9c5" strokeWidth="15" strokeLinecap="round"/><rect x="15" y="88" width="250" height="20" rx="10" fill="#f5a9c5"/><path d="M55 108 L35 175 M225 108 L245 175" stroke="#c58aa5" strokeWidth="16" strokeLinecap="round"/></g>
<g transform="translate(1610 760)"><path d="M0 90 Q70 10 140 90 Q210 10 280 90" fill="none" stroke="#9fc9ed" strokeWidth="15" strokeLinecap="round"/><rect x="15" y="88" width="250" height="20" rx="10" fill="#9fc9ed"/><path d="M55 108 L35 175 M225 108 L245 175" stroke="#7fa7d1" strokeWidth="16" strokeLinecap="round"/></g>
</g>
<g opacity=".8"><rect x="70" y="180" width="210" height="310" rx="24" fill="#fff"/><rect x="95" y="205" width="160" height="260" rx="12" fill="#d7efff"/><path d="M175 205 V465 M95 335 H255" stroke="#fff" strokeWidth="10"/><circle cx="175" cy="290" r="50" fill="#ffe4a5"/><path d="M115 435 Q175 350 235 435" fill="none" stroke="#82c7a8" strokeWidth="17"/></g>
<g opacity=".8"><rect x="1640" y="180" width="210" height="310" rx="24" fill="#fff"/><rect x="1665" y="205" width="160" height="260" rx="12" fill="#e4dcff"/><path d="M1745 205 V465 M1665 335 H1825" stroke="#fff" strokeWidth="10"/><circle cx="1745" cy="290" r="50" fill="#f4bdd4"/><path d="M1685 435 Q1745 350 1805 435" fill="none" stroke="#82c7a8" strokeWidth="17"/></g>
<ellipse cx="960" cy="870" rx="780" ry="80" fill="#455f88" opacity=".16" filter="url(#shadow)"/>
<Screen stage={idx} frame={f}/>
<rect x="875" y="660" width="170" height="80" rx="18" fill="#91acce"/><path d="M850 740 H1070 L1100 775 H820Z" fill="#6e8eb8"/>
<g><rect x="285" y="720" width="380" height="30" rx="15" fill="#e89bb9"/><path d="M325 748 L350 895 M625 748 L600 895" stroke="#b87b9b" strokeWidth="23" strokeLinecap="round"/><rect x="1255" y="720" width="380" height="30" rx="15" fill="#e89bb9"/><path d="M1295 748 L1320 895 M1595 748 L1570 895" stroke="#b87b9b" strokeWidth="23" strokeLinecap="round"/></g>
<g transform={'translate(470 '+(435+bob)+') scale(.48)'}><Character kind="boy" name="ALEX" action={active.who==='ALEX'?'wave':'idle'}/></g>
<g transform={'translate(1450 '+(435-bob)+') scale(.48)'}><Character kind="girl" name="LUCIA" action={active.who==='LUCIA'?'wave':'idle'}/></g>
{stars.map((s,i)=><g key={i} opacity={.25+Math.abs(Math.sin(f/18+i))*.55}><circle cx={s.x} cy={s.y} r={2+(i%4)} fill={i%2?'#fff':'#f39fc4'}/><path d={'M'+s.x+' '+(s.y-8)+' l3 6 6 2 -6 3 -3 6 -3 -6 -6 -3 6 -2Z'} fill="#fff"/></g>)}
<g opacity=".9"><rect x="650" y="800" width="620" height="56" rx="28" fill="#fff"/><text x="960" y="837" textAnchor="middle" fontSize="25" fontWeight="900" fill="#55749a">TOONFLOW KIDS • LEARN BY CREATING</text></g>
</g>
<rect x="70" y="48" width="600" height="82" rx="41" fill="#fff" fillOpacity=".92"/><text x="370" y="101" textAnchor="middle" fontSize="27" fontWeight="900" fill="#49688f">ALEX & LUCIA'S CREATIVE CLASSROOM</text>
<rect x="125" y="900" width="1670" height="135" rx="34" fill="#fff" fillOpacity=".96" stroke="#b7cde8" strokeWidth="5"/>
<rect x="165" y="918" width="230" height="46" rx="23" fill={active.who==='ALEX'?'#d7f2e7':'#ffe1eb'}/>
<text x="280" y="949" textAnchor="middle" fontSize="24" fontWeight="900" fill="#49688f">{active.who==='ALEX'?'Alex':'Lucia'}</text>
<text x="960" y="1005" textAnchor="middle" fontSize="32" fontWeight="700" fill="#405879">{active.text}</text>
<text x="1710" y="95" textAnchor="end" fontSize="20" fontWeight="800" fill="#6581a3">CREATIVE WEB CLASS • EPISODE 05</text>
</svg></AbsoluteFill>;
};
