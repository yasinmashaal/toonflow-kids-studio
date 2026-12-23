import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';

const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const lines=[{"who":"ALEX","text":"Welcome back to Sunny Garden! Our flower catalog is ready. Today we will learn how customers choose flowers, add them to a shopping cart, and prepare an order!","topic":"EPISODE 08 • CART & CHECKOUT"},{"who":"LUCIA","text":"A shopping cart keeps the products a customer wants to buy in one place. It lets shoppers review their choices before they continue to checkout!","topic":"1. WHAT IS A SHOPPING CART?"},{"who":"ALEX","text":"On a product page, the customer can choose a bouquet and select Add to Cart. The shop adds that item to the cart without losing the page!","topic":"2. ADD A PRODUCT TO THE CART"},{"who":"LUCIA","text":"A small cart icon can show how many items were added. When customers open it, they can see a quick summary of their shopping!","topic":"3. OPEN THE MINI CART"},{"who":"ALEX","text":"The full cart shows each product, its price, and quantity. Customers can change the number of bouquets or remove an item they no longer want!","topic":"4. REVIEW CART ITEMS"},{"who":"LUCIA","text":"Before checkout, the store needs clear delivery information. Customers enter their name, email, phone number, and the address where the flowers should arrive!","topic":"5. ENTER DELIVERY DETAILS"},{"who":"ALEX","text":"The checkout page brings the important order details together. Keep the form simple, label every field clearly, and ask only for information the shop needs!","topic":"6. THE CHECKOUT PAGE"},{"who":"LUCIA","text":"Now choose a delivery option. The shop might offer standard delivery or faster delivery, and the customer should see the cost before placing the order!","topic":"7. CHOOSE A DELIVERY OPTION"},{"who":"ALEX","text":"Next comes payment. A store can offer trusted payment methods through a secure payment provider. Never ask customers to send card details in a message!","topic":"8. SELECT A SECURE PAYMENT METHOD"},{"who":"LUCIA","text":"Let's check the order summary: products, quantities, delivery address, shipping cost, and the final total. Everything should be correct before payment!","topic":"9. CHECK THE ORDER SUMMARY"},{"who":"ALEX","text":"When the customer confirms the order and completes payment, the store displays an order confirmation. The customer can receive an email with the order details!","topic":"10. PLACE THE ORDER"},{"who":"LUCIA","text":"Fantastic! Customers can now add flowers to the cart and complete an order. Next time, we will test our website on every device and improve its SEO and security!","topic":"ORDER PLACED • NEXT: TEST & IMPROVE"}];
const Screen:React.FC<{stage:number;frame:number}> = ({stage,frame})=>{
const titles=["EPISODE 08 • CART & CHECKOUT","1. WHAT IS A SHOPPING CART?","2. ADD A PRODUCT TO THE CART","3. OPEN THE MINI CART","4. REVIEW CART ITEMS","5. ENTER DELIVERY DETAILS","6. THE CHECKOUT PAGE","7. CHOOSE A DELIVERY OPTION","8. SELECT A SECURE PAYMENT METHOD","9. CHECK THE ORDER SUMMARY","10. PLACE THE ORDER","ORDER PLACED • NEXT: TEST & IMPROVE"];
const labels=[
["SUNNY GARDEN","FLOWER SHOP","CART"],
["SHOPPING CART","Your chosen items","Review before checkout"],
["SUNNY BOUQUET","$24.00","ADD TO CART"],
["YOUR CART","2 ITEMS","VIEW CART"],
["BOUQUET × 2","ROSES × 1","UPDATE QUANTITY"],
["CUSTOMER NAME","EMAIL & PHONE","DELIVERY ADDRESS"],
["CHECKOUT","CONTACT DETAILS","BILLING & DELIVERY"],
["STANDARD DELIVERY","EXPRESS DELIVERY","DELIVERY COST"],
["CARD PAYMENT","SECURE PROVIDER","PROTECTED CHECKOUT"],
["PRODUCTS","DELIVERY","TOTAL"],
["CONFIRM ORDER","PAY SECURELY","ORDER RECEIVED"],
["THANK YOU!","ORDER #SG1024","CONFIRMATION EMAIL"]
];
const pulse=1+Math.sin(frame/13)*.025;
return <g>
<rect x="320" y="95" width="1280" height="565" rx="38" fill="#263956" stroke="#fff" strokeWidth="15"/>
<rect x="340" y="115" width="1240" height="525" rx="25" fill="#f8fbff"/>
<path d="M340 140 Q340 115 365 115 H1555 Q1580 115 1580 140 V188 H340Z" fill="#233c63"/>
{["#ff9bb5","#ffd16f","#80d7b5"].map((v,i)=><circle key={i} cx={380+i*32} cy="151" r="10" fill={v}/>)}
<text x="960" y="160" textAnchor="middle" fontSize="27" fontWeight="900" fill="#fff">{titles[stage]}</text>
{stage===0?<g><circle cx="960" cy="350" r="110" fill="#ffe2a0"/><path d="M960 420 Q850 335 960 245 Q1070 335 960 420Z" fill="#78bf98"/><circle cx="960" cy="320" r="42" fill="#f4a8c6"/><text x="960" y="510" textAnchor="middle" fontSize="48" fontWeight="900" fill="#29476f">FROM FLOWERS TO ORDERS</text></g>:
<g>
<rect x="520" y="220" width="880" height="365" rx="26" fill="#fff" stroke="#dbe7f6" strokeWidth="4"/>
{#if stage===1 || stage===3}
<g><circle cx="960" cy="340" r="90" fill="#e8f4ff"/><path d="M900 300 H930 L950 390 H1050 L1080 325 H945" fill="none" stroke="#4775a8" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/><circle cx="965" cy="425" r="13" fill="#f2a0bf"/><circle cx="1035" cy="425" r="13" fill="#f2a0bf"/><text x="960" y="500" textAnchor="middle" fontSize="30" fontWeight="900" fill="#31517e">{labels[stage][1]}</text></g>
{:else if stage===2}
<g><rect x="610" y="265" width="300" height="230" rx="22" fill="#f9e3ed"/><circle cx="760" cy="355" r="62" fill="#f4b4ce"/><path d="M760 445 Q690 355 760 295 Q830 355 760 445Z" fill="#70bd94"/><text x="1050" y="330" textAnchor="middle" fontSize="30" fontWeight="900" fill="#31517e">{labels[stage][0]}</text><text x="1050" y="380" textAnchor="middle" fontSize="27" fill="#55749a">{labels[stage][1]}</text><rect x="930" y="420" width="240" height="58" rx="26" fill="#ef91b2"/><text x="1050" y="457" textAnchor="middle" fontSize="21" fontWeight="900" fill="#fff">{labels[stage][2]}</text></g>
{:else}
<g>{labels[stage].map((v,i)=><g key={v}><rect x="610" y={255+i*90} width="700" height="64" rx="15" fill={i===2?"#dff2e7":"#edf4fc"}/><circle cx="650" cy={287+i*90} r="12" fill={i===2?"#75bd96":"#f2a0bf"}/><text x="690" y={296+i*90} fontSize="25" fontWeight="800" fill="#456489">{v}</text><path d={`M1225 ${287+i*90} l15 15 28 -32`} fill="none" stroke="#75bd96" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/></g>)}</g>
{/if}
</g>}
{stage===11&&<g><circle cx="960" cy="350" r={105*pulse} fill="#ffe1a0"/><path d="M905 350 L945 390 L1025 295" fill="none" stroke="#fff" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round"/><text x="960" y="520" textAnchor="middle" fontSize="40" fontWeight="900" fill="#31517e">YOUR ORDER IS CONFIRMED!</text></g>}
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
<text x="1710" y="95" textAnchor="end" fontSize="20" fontWeight="800" fill="#6581a3">CREATIVE WEB CLASS • EPISODE 07</text>
</svg></AbsoluteFill>;
};
