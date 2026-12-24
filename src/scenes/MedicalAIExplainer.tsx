import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';

type SetKind = 'OR'|'IMAGING'|'LAB'|'ER'|'ICU'|'PHARMACY'|'GENOMICS'|'TELEMED'|'DATA'|'RESEARCH'|'ETHICS'|'FUTURE';
type Scene = { kind:SetKind; tag:string; title:string; subtitle:string; accent:string; detail:string };

const scenes:Scene[] = [
 {kind:'OR',tag:'01 / THE OPERATING ROOM',title:'A SECOND SET OF EYES IN SURGERY',subtitle:'AI can help a surgical team interpret a complex stream of information.',accent:'#54d7e8',detail:'REAL-TIME SURGICAL GUIDANCE'},
 {kind:'OR',tag:'02 / SURGICAL NAVIGATION',title:'SEEING ANATOMY IN THREE DIMENSIONS',subtitle:'Patient-specific scans can become maps that support surgical planning.',accent:'#74c9ff',detail:'3D ANATOMICAL MAPPING'},
 {kind:'OR',tag:'03 / INSIDE THE PROCEDURE',title:'A LIVE VIEW, WITH MORE CONTEXT',subtitle:'Research tools are exploring real-time anatomical recognition.',accent:'#54d7e8',detail:'INTRAOPERATIVE AWARENESS'},
 {kind:'OR',tag:'04 / SURGICAL DECISION SUPPORT',title:'A SIGNAL IS NOT A SURGICAL DECISION',subtitle:'AI can highlight a region, but the surgeon interprets the full situation.',accent:'#74c9ff',detail:'CLINICIAN REVIEW'},
 {kind:'IMAGING',tag:'05 / RADIOLOGY',title:'FINDING SUBTLE PATTERNS IN SCANS',subtitle:'AI can flag areas that deserve a closer look from a radiologist.',accent:'#9caeff',detail:'IMAGE ANALYSIS'},
 {kind:'IMAGING',tag:'06 / DIAGNOSTIC REVIEW',title:'A HIGHLIGHT IS NOT A DIAGNOSIS',subtitle:'The radiologist checks the image against symptoms and patient history.',accent:'#9caeff',detail:'EXPERT INTERPRETATION'},
 {kind:'LAB',tag:'07 / DIGITAL PATHOLOGY',title:'ZOOMING INTO THE MICROSCOPIC WORLD',subtitle:'Algorithms can help quantify patterns across large numbers of cells.',accent:'#73e3c2',detail:'CELLULAR IMAGE ANALYSIS'},
 {kind:'LAB',tag:'08 / LAB AUTOMATION',title:'LESS REPETITIVE WORK, MORE FOCUS',subtitle:'Software can assist with sorting, routine measurements, and quality checks.',accent:'#73e3c2',detail:'LAB WORKFLOW'},
 {kind:'ER',tag:'09 / EMERGENCY DEPARTMENT',title:'HELPING TEAMS PRIORITIZE URGENT CASES',subtitle:'Decision-support tools can surface warning signs in busy departments.',accent:'#ffb56d',detail:'CLINICAL TRIAGE'},
 {kind:'ICU',tag:'10 / INTENSIVE CARE',title:'WATCHING FOR CHANGES OVER TIME',subtitle:'AI can combine trends in vital signs to alert staff to possible deterioration.',accent:'#ff8f9b',detail:'CONTINUOUS MONITORING'},
 {kind:'IMAGING',tag:'11 / CARDIOLOGY',title:'A CLOSER LOOK AT THE HEART',subtitle:'AI can support measurements in cardiac imaging and rhythm analysis.',accent:'#ff8b9b',detail:'CARDIAC SIGNALS'},
 {kind:'PHARMACY',tag:'12 / MEDICATION SAFETY',title:'CHECKING THE DETAILS THAT MATTER',subtitle:'Software can help flag interactions, unusual doses, and medication risks.',accent:'#d5b5ff',detail:'MEDICATION REVIEW'},
 {kind:'GENOMICS',tag:'13 / PRECISION MEDICINE',title:'TREATMENT THAT FITS THE PATIENT',subtitle:'Genomic and clinical data may help clinicians compare treatment options.',accent:'#85e2d5',detail:'PERSONALIZED CARE'},
 {kind:'RESEARCH',tag:'14 / DRUG DISCOVERY',title:'SEARCHING MILLIONS OF POSSIBILITIES',subtitle:'AI can help researchers screen molecules and prioritize experiments.',accent:'#d6c1ff',detail:'MOLECULE SCREENING'},
 {kind:'RESEARCH',tag:'15 / CLINICAL TRIALS',title:'MATCHING THE RIGHT STUDY',subtitle:'Data tools can help identify eligible participants and monitor trial data.',accent:'#d6c1ff',detail:'RESEARCH OPERATIONS'},
 {kind:'TELEMED',tag:'16 / REMOTE CARE',title:'CARE THAT REACHES BEYOND THE HOSPITAL',subtitle:'AI-assisted tools can support follow-up, documentation, and remote monitoring.',accent:'#7dd7ef',detail:'CONNECTED HEALTH'},
 {kind:'DATA',tag:'17 / MEDICAL RECORDS',title:'TURNING NOTES INTO USEFUL SUMMARIES',subtitle:'Language tools can reduce clerical work when people verify the result.',accent:'#9ed8ff',detail:'CLINICAL DOCUMENTATION'},
 {kind:'DATA',tag:'18 / PUBLIC HEALTH',title:'SPOTTING PATTERNS ACROSS POPULATIONS',subtitle:'Aggregated data can help teams study trends and plan resources.',accent:'#9ed8ff',detail:'POPULATION INSIGHTS'},
 {kind:'ETHICS',tag:'19 / BIAS & FAIRNESS',title:'A MODEL CAN MISS WHAT IT NEVER LEARNED',subtitle:'Systems must be tested across different patients and real clinical settings.',accent:'#f2c27e',detail:'BIAS & VALIDATION'},
 {kind:'DATA',tag:'20 / PRIVACY & SECURITY',title:'HEALTH DATA NEEDS STRONG PROTECTION',subtitle:'Access controls, cybersecurity, and consent are part of safe AI.',accent:'#9ed8ff',detail:'PRIVACY BY DESIGN'},
 {kind:'ETHICS',tag:'21 / HUMAN OVERSIGHT',title:'THE CLINICIAN REMAINS ACCOUNTABLE',subtitle:'AI can inform a decision, but it cannot replace clinical responsibility.',accent:'#f2c27e',detail:'HUMAN IN THE LOOP'},
 {kind:'FUTURE',tag:'22 / WHAT COMES NEXT',title:'HOSPITALS BECOME MORE CONNECTED',subtitle:'Imaging, records, devices, and teams may work together more intelligently.',accent:'#80e4db',detail:'CONNECTED CLINICAL SYSTEMS'},
 {kind:'FUTURE',tag:'23 / THE BIG PICTURE',title:'AI MAY CHANGE MEDICINE. TRUST STILL MATTERS.',subtitle:'Better care depends on evidence, safety, and people working together.',accent:'#80e4db',detail:'THE FUTURE OF HEALTHCARE'}
];

const Presenter:React.FC<{f:number}> = ({f}) => {
 const sway=Math.sin(f/34)*5;
 const hand=Math.sin(f/19)*10;
 return <g transform={`translate(1510 0) translate(0 ${sway})`}>
  <ellipse cx="0" cy="930" rx="150" ry="24" fill="#06101b" opacity=".55"/>
  <path d="M-78 630 L-92 850 L-62 920 L-10 920 L0 735 L28 920 L92 920 L88 845 L72 630Z" fill="#172f47"/>
  <path d="M-112 440 Q0 390 112 440 L128 690 Q0 745 -128 690Z" fill="#e9f3f5" stroke="#b5d0d8" strokeWidth="8"/>
  <path d="M-85 455 L-22 545 L0 490 L25 545 L88 455" fill="none" stroke="#9bb6c3" strokeWidth="9"/>
  <path d="M-110 470 Q-155 520 -148 650 L-112 690 L-70 565Z" fill="#e9f3f5"/>
  <path d="M110 470 Q155 520 148 650 L112 690 L70 565Z" fill="#e9f3f5"/>
  <path d={`M-145 650 L-125 720 M145 650 L125 ${720+hand}`} stroke="#d99f83" strokeWidth="34" strokeLinecap="round"/>
  <path d="M-40 430 L-22 555 L0 580 L22 555 L40 430" fill="#2a7890"/>
  <path d="M-30 445 L0 520 L30 445" fill="none" stroke="#d8f4f4" strokeWidth="8"/>
  <rect x="-24" y="370" width="48" height="70" rx="20" fill="#c98e75"/>
  <ellipse cx="0" cy="265" rx="112" ry="132" fill="#dca78b"/>
  <path d="M-112 255 Q-120 115 -30 105 Q45 65 100 155 Q132 195 108 275 Q78 215 35 218 Q-5 250 -44 214 Q-80 250 -112 255Z" fill="#392b2b"/>
  <path d="M-112 245 Q-155 210 -130 165 Q-118 130 -90 132" fill="none" stroke="#392b2b" strokeWidth="25" strokeLinecap="round"/>
  <ellipse cx="-40" cy="265" rx="13" ry="19" fill="#fff"/><ellipse cx="40" cy="265" rx="13" ry="19" fill="#fff"/>
  <ellipse cx="-37" cy="267" rx="7" ry="12" fill="#3c302e"/><ellipse cx="43" cy="267" rx="7" ry="12" fill="#3c302e"/>
  <path d="M-22 330 Q0 344 24 328" fill="none" stroke="#925b51" strokeWidth="6" strokeLinecap="round"/>
  <text x="0" y="985" textAnchor="middle" fill="#e9f7fa" fontSize="26" fontWeight="700" letterSpacing="3">YASIN</text>
 </g>;
};

const OperatingRoom = ({f,accent}:{f:number;accent:string}) => <g>
 <path d="M0 0 H1920 V180 L960 290 L0 180Z" fill="#d7e8eb"/>
 <path d="M0 180 L960 290 L1920 180 V1080 H0Z" fill="#0c2536"/>
 <path d="M0 220 L960 330 L1920 220" fill="none" stroke="#477184" strokeWidth="8"/>
 <g opacity=".9">
  {[0,1,2,3,4,5].map(i=><g key={i} transform={`translate(${150+i*320} 0)`}><path d="M0 0 V125" stroke="#7d9ba4" strokeWidth="12"/><rect x="-110" y="112" width="220" height="34" rx="17" fill="#f3fbfc"/><circle cx="0" cy="130" r="44" fill="#fff" stroke="#8eb2bc" strokeWidth="9"/><circle cx="0" cy="130" r="18" fill={accent} opacity=".75"/></g>)}
 </g>
 <rect x="200" y="350" width="500" height="260" rx="25" fill="#071724" stroke="#6b9aa9" strokeWidth="8"/>
 <rect x="220" y="370" width="460" height="220" rx="12" fill="#0d3448"/>
 <path d="M250 500 Q320 410 390 490 T530 470 T650 445" fill="none" stroke={accent} strokeWidth="8"/>
 <path d="M250 540 H640 M250 565 H500" stroke="#8ec4d0" strokeWidth="5" opacity=".55"/>
 <g transform="translate(980 640)"><rect x="-360" y="0" width="720" height="70" rx="25" fill="#b9d1d6"/><path d="M-300 60 V280 M300 60 V280" stroke="#718f9a" strokeWidth="30"/><rect x="-300" y="-75" width="600" height="100" rx="45" fill="#dce8e9"/><ellipse cx="0" cy="-25" rx="115" ry="50" fill="#c6d9dc"/><path d="M-200 -70 Q0 -135 200 -70 L185 20 Q0 80 -185 20Z" fill="#2c8a83"/></g>
 <g fill="none" stroke="#c7e4e9" strokeWidth="30" strokeLinecap="round"><path d="M680 270 Q730 310 740 390 L800 480"/><path d="M1240 250 Q1190 320 1170 390 L1110 480"/></g>
 <g fill="#9dbbc4"><circle cx="740" cy="390" r="28"/><circle cx="1170" cy="390" r="28"/></g>
 <path d="M800 480 L770 560 M1110 480 L1140 560" stroke={accent} strokeWidth="16" strokeLinecap="round"/>
</g>;

const ImagingRoom = ({f,accent}:{f:number;accent:string}) => <g>
 <rect width="1920" height="1080" fill="#0b1c31"/>
 <path d="M0 760 L1920 600 V1080 H0Z" fill="#122d46"/>
 <path d="M120 190 H1800 V780 H120Z" fill="#163953" stroke="#6a91a8" strokeWidth="12"/>
 <g transform="translate(620 530)"><ellipse rx="330" ry="280" fill="#e6f0f0"/><ellipse rx="245" ry="215" fill="#8daeb9"/><ellipse rx="178" ry="160" fill="#132f4a"/><ellipse rx="115" ry="105" fill="#081b30"/><path d="M-70 -130 Q70 -190 120 -50 Q180 90 40 130 Q-100 140 -130 10Z" fill={accent} opacity=".35"/><path d="M-360 -10 H-220 M220 -10 H360" stroke="#d9e8ea" strokeWidth="42"/></g>
 <g transform="translate(1220 340)"><rect x="-180" y="-120" width="360" height="260" rx="18" fill="#061320" stroke="#7ba8bc" strokeWidth="8"/><rect x="-155" y="-95" width="310" height="210" rx="10" fill="#0b2d49"/><path d="M-130 50 Q-60 -90 10 5 T130 -40" fill="none" stroke={accent} strokeWidth="8"/><path d="M-130 75 H130" stroke="#7ca9bc" strokeWidth="4"/></g>
 <path d="M900 780 V920 M750 920 H1050" stroke="#6b8999" strokeWidth="22"/>
 <g fill="#c9dadd"><rect x="1400" y="180" width="240" height="32" rx="16"/><rect x="1400" y="230" width="180" height="20" rx="10"/></g>
</g>;

const LabRoom = ({f,accent}:{f:number;accent:string}) => <g>
 <rect width="1920" height="1080" fill="#102d38"/><path d="M0 760 H1920 V1080 H0Z" fill="#1b4651"/>
 <path d="M0 240 H1920 V300 H0Z" fill="#9cbfc0" opacity=".4"/>
 <g transform="translate(400 540)"><rect x="-190" y="-160" width="380" height="300" rx="20" fill="#d9e8e4"/><rect x="-155" y="-130" width="310" height="210" rx="10" fill="#173a45"/><circle cx="0" cy="-25" r="85" fill="#7fb5ad" opacity=".35"/><circle cx="0" cy="-25" r="52" fill="none" stroke={accent} strokeWidth="8"/><circle cx="0" cy="-25" r="15" fill={accent}/><path d="M0 80 V165 M-110 165 H110" stroke="#b8d2cf" strokeWidth="24"/></g>
 <g transform="translate(980 560)"><path d="M-180 170 H180 L120 210 H-120Z" fill="#b4d2d0"/><path d="M-100 -160 H100 L130 -70 H-130Z" fill="#d9e9e7"/><path d="M-55 -70 V-5 H55 V-70" fill="#7ea8aa"/><path d="M-110 -5 H110 L80 90 H-80Z" fill="#d9e9e7"/><circle cy="55" r="36" fill="#153d48"/><path d="M0 90 V170" stroke="#d9e9e7" strokeWidth="24"/></g>
 <g transform="translate(1450 520)"><g transform="translate(-80 -65)"><rect x="-25" y="-75" width="50" height="150" rx="18" fill="#d8e9e8"/><rect x="-20" y="-20" width="40" height="90" rx="14" fill={accent} opacity=".65"/><rect x="-30" y="-80" width="60" height="20" rx="8" fill="#8fb9b8"/></g><g transform="translate(0 -65)"><rect x="-25" y="-75" width="50" height="150" rx="18" fill="#d8e9e8"/><rect x="-20" y="-20" width="40" height="90" rx="14" fill={accent} opacity=".65"/><rect x="-30" y="-80" width="60" height="20" rx="8" fill="#8fb9b8"/></g><g transform="translate(80 -65)"><rect x="-25" y="-75" width="50" height="150" rx="18" fill="#d8e9e8"/><rect x="-20" y="-20" width="40" height="90" rx="14" fill={accent} opacity=".65"/><rect x="-30" y="-80" width="60" height="20" rx="8" fill="#8fb9b8"/></g><g transform="translate(-80 65)"><rect x="-25" y="-75" width="50" height="150" rx="18" fill="#d8e9e8"/><rect x="-20" y="-20" width="40" height="90" rx="14" fill={accent} opacity=".65"/><rect x="-30" y="-80" width="60" height="20" rx="8" fill="#8fb9b8"/></g><g transform="translate(0 65)"><rect x="-25" y="-75" width="50" height="150" rx="18" fill="#d8e9e8"/><rect x="-20" y="-20" width="40" height="90" rx="14" fill={accent} opacity=".65"/><rect x="-30" y="-80" width="60" height="20" rx="8" fill="#8fb9b8"/></g></g>
 <path d="M150 790 H1770" stroke="#91b9b7" strokeWidth="12"/>
</g>;

const ERRoom = ({f,accent}:{f:number;accent:string}) => <g>
 <rect width="1920" height="1080" fill="#1b2938"/><path d="M0 0 H1920 V180 H0Z" fill="#dce8e8"/><path d="M0 780 H1920 V1080 H0Z" fill="#10283c"/>
 <g transform="translate(500 610)"><rect x="-260" y="-80" width="520" height="90" rx="24" fill="#dbe8e9"/><path d="M-220 0 V190 M220 0 V190" stroke="#8daab2" strokeWidth="24"/><rect x="-170" y="-145" width="340" height="65" rx="30" fill="#c4d9dd"/><path d="M-130 -155 Q0 -200 130 -155" fill="none" stroke="#5d9fa8" strokeWidth="15"/></g>
 <g transform="translate(1100 360)"><rect x="-230" y="-150" width="460" height="300" rx="22" fill="#061725" stroke="#80aab8" strokeWidth="8"/><rect x="-205" y="-125" width="410" height="250" rx="10" fill="#0b3047"/><path d="M-180 20 H-120 L-80 -45 L-40 80 L15 -80 L60 30 L110 0 L180 0" fill="none" stroke={accent} strokeWidth="9"/><path d="M-180 95 H180" stroke="#8fb4c0" strokeWidth="5"/></g>
 <g fill="#d7e5e5"><rect x="1450" y="260" width="260" height="24" rx="12"/><rect x="1450" y="310" width="190" height="24" rx="12"/><rect x="1450" y="360" width="220" height="24" rx="12"/></g>
 <path d="M0 230 H1920" stroke="#9ab4ba" strokeWidth="10"/>
</g>;

const IcuRoom = ({f,accent}:{f:number;accent:string}) => <g>
 <rect width="1920" height="1080" fill="#0a2033"/><path d="M0 760 H1920 V1080 H0Z" fill="#102f43"/>
 <g transform="translate(780 620)"><rect x="-330" y="-35" width="660" height="70" rx="24" fill="#d9e7e8"/><path d="M-280 30 V210 M280 30 V210" stroke="#7798a6" strokeWidth="28"/><rect x="-260" y="-110" width="520" height="85" rx="30" fill="#bdd5d8"/><path d="M-190 -105 Q0 -160 190 -105" fill="#2e7d82"/></g>
 {[0,1,2].map(i=><g key={i} transform={`translate(${300+i*600} 270)`}><rect x="-150" y="-100" width="300" height="190" rx="20" fill="#061521" stroke="#6793a5" strokeWidth="8"/><rect x="-130" y="-80" width="260" height="150" rx="10" fill="#0b3045"/><path d="M-115 10 L-80 10 L-55 -35 L-25 45 L10 -55 L40 15 L75 -5 L115 -5" fill="none" stroke={accent} strokeWidth="7"/><path d="M0 90 V190 M-70 190 H70" stroke="#87a9b5" strokeWidth="18"/></g>)}
 <path d="M0 120 H1920" stroke="#456b7d" strokeWidth="5"/>
</g>;

const Pharmacy = ({f,accent}:{f:number;accent:string}) => <g>
 <rect width="1920" height="1080" fill="#18253a"/><path d="M0 750 H1920 V1080 H0Z" fill="#243d55"/>
 <g transform="translate(450 450)">{[0,1,2,3].map(i=><g key={i} transform={`translate(${i*115-170} 0)`}><rect x="-45" y="-160" width="90" height="320" rx="18" fill="#d9e8ec"/><rect x="-38" y="-70" width="76" height="215" rx="14" fill={i%2?accent:'#8ac8bc'} opacity=".65"/><rect x="-50" y="-175" width="100" height="28" rx="10" fill="#92b6c4"/></g>)}</g>
 <g transform="translate(1120 460)"><rect x="-310" y="-220" width="620" height="430" rx="26" fill="#0b1a2a" stroke="#7da6ba" strokeWidth="9"/><rect x="-280" y="-190" width="560" height="370" rx="15" fill="#143a53"/>{[0,1,2,3].map(i=><g key={i}><rect x={-235+i*120} y="-130" width="90" height="240" rx="14" fill="#cce1e5"/><rect x={-225+i*120} y="-35" width="70" height="130" rx="12" fill={accent} opacity=".7"/></g>)}</g>
 <path d="M100 780 H1800" stroke="#91b3c0" strokeWidth="14"/>
</g>;

const Genomics = ({f,accent}:{f:number;accent:string}) => <g>
 <rect width="1920" height="1080" fill="#0b2034"/><path d="M0 760 Q500 650 1000 760 T1920 730 V1080 H0Z" fill="#12364a"/>
 <g transform="translate(850 500)" fill="none" strokeWidth="14"><path d="M-180 -260 C180 -160 -180 0 180 130 C-180 260 180 390 0 460" stroke={accent}/><path d="M180 -260 C-180 -160 180 0 -180 130 C180 260 -180 390 0 460" stroke="#d7e9f1"/>{Array.from({length:11},(_,i)=><path key={i} d={`M${-120+(i%2)*240} ${-220+i*65} H${120-(i%2)*240}`} stroke="#8bb4c5" strokeWidth="7"/>)}</g>
 <g transform="translate(1450 400)"><circle r="175" fill="#102e49" stroke={accent} strokeWidth="8"/><circle r="115" fill="none" stroke="#d7eaf0" strokeWidth="5"/><circle r="58" fill={accent} opacity=".5"/><path d="M-80 0 H80 M0 -80 V80" stroke="#e9f7fa" strokeWidth="8"/></g>
</g>;

const Research = ({f,accent}:{f:number;accent:string}) => <g>
 <rect width="1920" height="1080" fill="#141d35"/><path d="M0 780 H1920 V1080 H0Z" fill="#202d4a"/>
 <g transform="translate(420 500)">{[0,1,2,3,4].map(i=><g key={i} transform={`translate(${i*90-180} 0)`}><path d="M-24 -170 H24 V-100 L55 10 Q70 65 20 85 H-20 Q-70 65 -55 10 L-24 -100Z" fill="#e0eaf0"/><path d="M-42 5 H42 L55 42 Q55 65 20 75 H-20 Q-55 65 -55 42Z" fill={accent} opacity=".7"/></g>)}</g>
 <g transform="translate(1100 500)"><circle cx="-130" cy="-90" r="100" fill="#273c5b" stroke={accent} strokeWidth="8"/><circle cx="70" cy="-80" r="130" fill="#273c5b" stroke="#a8d7e9" strokeWidth="8"/><circle cx="-20" cy="120" r="90" fill="#273c5b" stroke="#d6b7ff" strokeWidth="8"/><path d="M-130 -90 L70 -80 L-20 120Z" stroke="#e4f2f7" strokeWidth="8" fill="none"/><circle cx="-130" cy="-90" r="30" fill={accent}/><circle cx="70" cy="-80" r="30" fill="#a8d7e9"/><circle cx="-20" cy="120" r="30" fill="#d6b7ff"/></g>
</g>;

const Telemed = ({f,accent}:{f:number;accent:string}) => <g>
 <rect width="1920" height="1080" fill="#0c2639"/><path d="M0 780 H1920 V1080 H0Z" fill="#153c50"/>
 <g transform="translate(600 480)"><rect x="-260" y="-230" width="520" height="430" rx="35" fill="#071827" stroke="#76a8b8" strokeWidth="12"/><rect x="-230" y="-200" width="460" height="370" rx="22" fill="#17455a"/><circle cy="-55" r="100" fill="#d7a58d"/><path d="M-100 -65 Q-110 -190 0 -180 Q110 -175 100 -60 Q45 -120 -5 -90 Q-55 -120 -100 -65Z" fill="#453534"/><path d="M-155 145 Q-135 30 0 30 Q135 30 155 145Z" fill="#dce9eb"/><path d="M-180 150 H180" stroke={accent} strokeWidth="7"/></g>
 <g transform="translate(1270 500)"><rect x="-170" y="-230" width="340" height="470" rx="40" fill="#d9e8ed"/><rect x="-145" y="-190" width="290" height="390" rx="24" fill="#0b2b43"/><circle cy="-100" r="42" fill={accent}/><path d="M-95 0 H95 M-95 60 H60 M-95 120 H95" stroke="#d8eef2" strokeWidth="12" strokeLinecap="round"/><circle cy="175" r="12" fill="#d8eef2"/></g>
 <path d="M860 470 C970 350 1040 350 1100 460" fill="none" stroke={accent} strokeWidth="8" strokeDasharray="18 18"/>
</g>;

const DataRoom = ({f,accent}:{f:number;accent:string}) => <g>
 <rect width="1920" height="1080" fill="#0b1d32"/><path d="M0 760 H1920 V1080 H0Z" fill="#12344c"/>
 {[0,1,2,3,4].map(i=><g key={i} transform={`translate(${180+i*350} 360)`}><rect x="-120" y="-170" width="240" height="340" rx="18" fill="#061522" stroke="#7da8bb" strokeWidth="7"/><rect x="-100" y="-150" width="200" height="300" rx="10" fill="#12344f"/>{[0,1,2,3,4,5].map(j=><g key={j}><rect x="-80" y={-115+j*42} width={110+(j%3)*20} height="12" rx="6" fill={j===2?accent:'#8db7c7'} opacity=".8"/><circle cx="75" cy={-109+j*42} r="7" fill="#dcebf0"/></g>)}</g>)}
 <path d="M150 780 H1770" stroke="#8ab5c5" strokeWidth="12"/>
</g>;

const EthicsRoom = ({f,accent}:{f:number;accent:string}) => <g>
 <rect width="1920" height="1080" fill="#171f32"/><path d="M0 760 H1920 V1080 H0Z" fill="#29344b"/>
 <g transform="translate(920 450)"><circle r="245" fill="#10283f" stroke={accent} strokeWidth="12"/><circle r="170" fill="none" stroke="#d9e9ed" strokeWidth="8" strokeDasharray="16 14"/><path d="M-120 0 L-30 95 L140 -115" fill="none" stroke="#d9e9ed" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round"/><path d="M-360 0 H-245 M245 0 H360" stroke={accent} strokeWidth="14"/></g>
 <g fill="#a8c6d0"><rect x="260" y="260" width="250" height="28" rx="14"/><rect x="260" y="320" width="190" height="22" rx="11"/><rect x="1380" y="260" width="250" height="28" rx="14"/><rect x="1380" y="320" width="190" height="22" rx="11"/></g>
</g>;

const FutureRoom = ({f,accent}:{f:number;accent:string}) => <g>
 <rect width="1920" height="1080" fill="#081b30"/><path d="M0 770 L960 600 L1920 770 V1080 H0Z" fill="#12344a"/>
 {[0,1,2,3,4].map(i=><g key={i} transform={`translate(${220+i*370} 450)`}><rect x="-120" y="-170" width="240" height="320" rx="20" fill="#102f48" stroke="#80aebe" strokeWidth="8"/><rect x="-95" y="-145" width="190" height="270" rx="12" fill="#071c31"/><path d="M-70 35 Q-35 -60 0 20 T70 -55" fill="none" stroke={accent} strokeWidth="8"/><circle cx="0" cy="-80" r="26" fill={accent} opacity=".75"/></g>)}
 <path d="M0 200 Q960 20 1920 200" stroke={accent} strokeWidth="4" opacity=".4" fill="none"/>
 <path d="M0 760 L960 600 L1920 760" stroke="#6b9bad" strokeWidth="5" fill="none"/>
</g>;

const SetArtwork:React.FC<{kind:SetKind;f:number;accent:string}> = ({kind,f,accent}) => {
 const common={f,accent};
 return <g>
  {kind==='OR'?<OperatingRoom {...common}/>:null}
  {kind==='IMAGING'?<ImagingRoom {...common}/>:null}
  {kind==='LAB'?<LabRoom {...common}/>:null}
  {kind==='ER'?<ERRoom {...common}/>:null}
  {kind==='ICU'?<IcuRoom {...common}/>:null}
  {kind==='PHARMACY'?<Pharmacy {...common}/>:null}
  {kind==='GENOMICS'?<Genomics {...common}/>:null}
  {kind==='RESEARCH'?<Research {...common}/>:null}
  {kind==='TELEMED'?<Telemed {...common}/>:null}
  {kind==='DATA'?<DataRoom {...common}/>:null}
  {kind==='ETHICS'?<EthicsRoom {...common}/>:null}
  {kind==='FUTURE'?<FutureRoom {...common}/>:null}
 </g>;
};

export const MedicalAIExplainer:React.FC = () => {
 const frame=useCurrentFrame();
 const index=Math.min(scenes.length-1,Math.floor(frame/660));
 const local=frame%660;
 const scene=scenes[index];
 const fade=interpolate(local,[0,26,634,660],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const camera=1.015+.012*Math.sin(local*.012);
 const slide=Math.sin(local/660*Math.PI*2)*9;
 return <AbsoluteFill style={{backgroundColor:'#071625',fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
  <Audio src={staticFile('medical-ai-narration.mp3')} volume={1}/>
  <Audio src={staticFile('medical-ai-score.wav')} volume={.24}/>
  <svg width="100%" height="100%" viewBox="0 0 1920 1080">
   <defs>
    <linearGradient id="med-vignette" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#061321" stopOpacity=".1"/><stop offset="1" stopColor="#020912" stopOpacity=".75"/></linearGradient>
    <radialGradient id="med-glow"><stop stopColor={scene.accent} stopOpacity=".16"/><stop offset="1" stopColor={scene.accent} stopOpacity="0"/></radialGradient>
    <filter id="med-blur"><feGaussianBlur stdDeviation="18"/></filter>
   </defs>
   <g transform={`translate(${slide} 0) scale(${camera})`} style={{transformOrigin:'960px 540px'}}>
    <SetArtwork kind={scene.kind} f={frame} accent={scene.accent}/>
   </g>
   <rect width="1920" height="1080" fill="url(#med-vignette)"/>
   <ellipse cx="960" cy="500" rx="920" ry="650" fill="url(#med-glow)"/>
   {Array.from({length:48},(_,i)=><circle key={i} cx={(i*311)%1920} cy={(i*173+frame*.18)%1080} r={1+(i%3)} fill="#d7eff4" opacity={.1+(i%4)*.025}/>)}
   <g opacity=".8"><path d="M90 190 H1830 M90 890 H1830" stroke={scene.accent} strokeWidth="2" opacity=".25"/><path d="M90 190 V245 M1830 190 V245 M90 835 V890 M1830 835 V890" stroke={scene.accent} strokeWidth="3" opacity=".6"/></g>
   <Presenter f={frame}/>
   <rect x="95" y="62" width="1320" height="72" rx="18" fill="#03111e" opacity=".78" stroke={scene.accent} strokeWidth="2"/>
   <text x="130" y="108" fill={scene.accent} fontSize="22" fontWeight="700" letterSpacing="3">{scene.tag}</text>
   <rect x="95" y="760" width="1290" height="150" rx="24" fill="#03111e" opacity=".83" stroke={scene.accent} strokeWidth="2"/>
   <text x="145" y="820" fill="#f3fbff" fontSize="43" fontWeight="800" letterSpacing=".4">{scene.title}</text>
   <text x="145" y="872" fill="#c8e1e9" fontSize="25" fontWeight="500">{scene.subtitle}</text>
   <rect x="95" y="930" width="1730" height="4" rx="2" fill="#8caebb" opacity=".35"/>
   <rect x="95" y="930" width={1730*(index+local/750)/scenes.length} height="4" rx="2" fill={scene.accent}/>
   <rect x="1450" y="62" width="375" height="72" rx="18" fill="#03111e" opacity=".78" stroke={scene.accent} strokeWidth="2"/>
   <text x="1638" y="108" textAnchor="middle" fill="#e6f4f7" fontSize="20" fontWeight="700" letterSpacing="2">{scene.detail}</text>
   <rect width="1920" height="1080" fill="#020914" opacity={1-fade} pointerEvents="none"/>
   <text x="100" y="1020" fill="#8eabb9" fontSize="17" letterSpacing="4">AI IN MEDICINE • A CINEMATIC EXPLAINER</text>
   <text x="1815" y="1020" textAnchor="end" fill="#8eabb9" fontSize="17" letterSpacing="3">{String(index+1).padStart(2,'0')} / 24</text>
  </svg>
 </AbsoluteFill>;
};
