import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Character } from '../components/Character';

const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const captions = [
  { start: 0, end: 145, who: 'ALEX', text: 'Hello, little stars! Today, we will design a website together.' },
  { start: 145, end: 280, who: 'LUCIA', text: 'A website is a digital home. What should we add first?' },
  { start: 280, end: 440, who: 'ALEX', text: 'A name and a logo! They help visitors recognize our website.' },
  { start: 440, end: 620, who: 'LUCIA', text: 'Next, a menu helps everyone find Home, About, Gallery, and Contact.' },
  { start: 620, end: 790, who: 'ALEX', text: "A bright welcome banner says hello. Let's add a colorful picture!" },
  { start: 790, end: 920, who: 'LUCIA', text: 'These cards share stories, pictures, and information.' },
  { start: 920, end: 1080, who: 'ALEX', text: 'Finally, add contact details and test every button.' },
  { start: 1080, end: 1800, who: 'LUCIA', text: 'We made a website! Great teamwork, Alex! Keep creating, little stars!' },
];

const ScreenLesson: React.FC<{ stage: number; frame: number }> = ({ stage, frame }) => {
  const pulse = 0.94 + Math.sin(frame / 10) * 0.035;
  const titles = ['OUR DIGITAL HOME', '1. THE LOGO', '2. THE MENU', '3. THE WELCOME BANNER', '4. COLORFUL CONTENT CARDS', '5. CONTACT & TEST'];
  return (
    <g>
      <rect x="365" y="115" width="1190" height="510" rx="28" fill="#16294b" stroke="#fff" strokeWidth="13" />
      <rect x="382" y="132" width="1156" height="476" rx="17" fill="#f8fbff" />
      <rect x="382" y="132" width="1156" height="62" rx="17" fill="#243b67" />
      <circle cx="414" cy="163" r="9" fill="#ff8fa8"/><circle cx="443" cy="163" r="9" fill="#ffd36c"/><circle cx="472" cy="163" r="9" fill="#8de0c0"/>
      <text x="960" y="173" textAnchor="middle" fontSize="25" fontWeight="800" fill="#fff" letterSpacing="2">{titles[stage]}</text>
      {stage === 0 && <g>
        <rect x="550" y="235" width="820" height="285" rx="24" fill="#eaf3ff" />
        <circle cx="960" cy="335" r="62" fill="#ffca65" />
        <path d="M925 340 L950 365 L1000 300" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="960" y="445" textAnchor="middle" fontSize="46" fontWeight="900" fill="#31517e">A WEBSITE IS A DIGITAL HOME</text>
        <text x="960" y="485" textAnchor="middle" fontSize="24" fill="#617797">Let's build one together!</text>
      </g>}
      {stage === 1 && <g>
        <rect x="540" y="245" width="840" height="260" rx="20" fill="#fff" stroke="#dbe7f6" strokeWidth="4"/>
        <circle cx="680" cy="375" r="72" fill="#ffca65"/>
        <path d="M650 380 L680 335 L710 380 L680 420Z" fill="#fff"/>
        <text x="800" y="365" fontSize="53" fontWeight="900" fill="#29466f">SUNNY STUDIO</text>
        <text x="800" y="410" fontSize="27" fill="#6a7f9d">A logo is your website's name and symbol.</text>
        <path d="M650 485 H1270" stroke="#a9c5e8" strokeWidth="5" strokeDasharray="12 12"/>
      </g>}
      {stage === 2 && <g>
        <rect x="520" y="235" width="880" height="300" rx="20" fill="#fff" stroke="#dbe7f6" strokeWidth="4"/>
        <rect x="550" y="260" width="820" height="65" rx="12" fill="#e8f0ff"/>
        <text x="590" y="303" fontSize="29" fontWeight="900" fill="#31517e">SUNNY STUDIO</text>
        {['HOME','ABOUT','GALLERY','CONTACT'].map((t,i)=><g key={t}><rect x={850+i*125} y="276" width="110" height="34" rx="17" fill={i===0?'#8edcc7':'#d7e4f6'}/><text x={905+i*125} y="299" textAnchor="middle" fontSize="15" fontWeight="800" fill="#29466f">{t}</text></g>)}
        <text x="960" y="415" textAnchor="middle" fontSize="34" fontWeight="800" fill="#385a85">A MENU MAKES IT EASY TO EXPLORE</text>
        <text x="960" y="463" textAnchor="middle" fontSize="23" fill="#7186a1">Home • About • Gallery • Contact</text>
      </g>}
      {stage === 3 && <g>
        <rect x="520" y="235" width="880" height="300" rx="20" fill="#dff4f2"/>
        <circle cx="1220" cy="350" r={88*pulse} fill="#ffca65"/>
        <path d="M1170 365 Q1220 285 1270 365" fill="none" stroke="#fff" strokeWidth="15" strokeLinecap="round"/>
        <text x="600" y="335" fontSize="46" fontWeight="900" fill="#31517e">HELLO, FRIENDS!</text>
        <text x="600" y="390" fontSize="27" fill="#4d718d">Welcome to our happy place.</text>
        <rect x="600" y="430" width="230" height="58" rx="29" fill="#f18daf"/>
        <text x="715" y="468" textAnchor="middle" fontSize="22" fontWeight="900" fill="#fff">EXPLORE</text>
      </g>}
      {stage === 4 && <g>
        {[0,1,2].map((i)=><g key={i}>
          <rect x={555+i*275} y="245" width="245" height="245" rx="18" fill="#fff" stroke="#dbe7f6" strokeWidth="4"/>
          <rect x={575+i*275} y="265" width="205" height="115" rx="13" fill={['#ffd6e5','#d6e9ff','#d7f3e7'][i]}/>
          <circle cx={677+i*275} cy="322" r="34" fill={['#f18daf','#73aee8','#6dc6a4'][i]}/>
          <text x={677+i*275} y="420" textAnchor="middle" fontSize="24" fontWeight="900" fill="#31517e">{['ABOUT US','OUR WORK','OUR IDEAS'][i]}</text>
          <text x={677+i*275} y="457" textAnchor="middle" fontSize="18" fill="#7186a1">A little info card</text>
        </g>)}
      </g>}
      {stage >= 5 && <g>
        <rect x="540" y="235" width="840" height="300" rx="20" fill="#fff" stroke="#dbe7f6" strokeWidth="4"/>
        <rect x="590" y="280" width="360" height="205" rx="16" fill="#e8f0ff"/>
        <text x="770" y="325" textAnchor="middle" fontSize="28" fontWeight="900" fill="#31517e">CONTACT US</text>
        <rect x="640" y="350" width="260" height="36" rx="10" fill="#fff" stroke="#bdd0e8" strokeWidth="2"/>
        <rect x="640" y="400" width="260" height="36" rx="10" fill="#fff" stroke="#bdd0e8" strokeWidth="2"/>
        <rect x="1010" y="315" width="270" height="120" rx="20" fill="#d7f3e7"/>
        <path d="M1060 375 L1100 410 L1230 340" fill="none" stroke="#48ae87" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="1145" y="475" textAnchor="middle" fontSize="25" fontWeight="900" fill="#31517e">BUTTONS WORK!</text>
      </g>}
      <text x="960" y="574" textAnchor="middle" fontSize="22" fontWeight="800" fill="#7186a1">WATCH • LEARN • CREATE</text>
    </g>
  );
};

export const BrushingTeethSample: React.FC = () => {
  const frame = useCurrentFrame();
  const cameraZoom = interpolate(frame, [0, 360, 720, 1080, 1440, 1800], [1, 1.035, 1.07, 1.035, 1.06, 1], clamp);
  const cameraX = interpolate(frame, [0, 360, 720, 1080, 1440, 1800], [0, -22, 24, 0, -15, 0], clamp);
  const cameraY = interpolate(frame, [0, 360, 720, 1080, 1440, 1800], [0, -8, -12, 0, -7, 0], clamp);
  const active = captions.find(c => frame >= c.start && frame < c.end) ?? captions[captions.length - 1];
  const isAlex = active.who === 'ALEX';
  const isLucia = active.who === 'LUCIA';
  const stage = frame < 360 ? 0 : frame < 620 ? 1 : frame < 880 ? 2 : frame < 1120 ? 3 : frame < 1380 ? 4 : 5;
  const sparkle = interpolate(frame, [0, 120, 1800], [0, 1, 0.7], clamp);
  const label = frame < 360 ? 'WELCOME TO OUR CLASS!' : frame < 620 ? 'WHAT IS A WEBSITE?' : frame < 880 ? 'MAKE A LOGO & MENU' : frame < 1120 ? 'DESIGN THE BANNER' : frame < 1380 ? 'ADD CONTENT CARDS' : 'CHECK YOUR WEBSITE!';

  return (
    <AbsoluteFill style={{ backgroundColor: '#d9e8f7', overflow: 'hidden' }}>
      <Audio src={staticFile('final-audio.mp3')} volume={1} />
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="classWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#dcecff"/><stop offset="100%" stopColor="#f4e9f8"/></linearGradient>
          <linearGradient id="classFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e9f3ff"/><stop offset="100%" stopColor="#c8d9ef"/></linearGradient>
          <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="18"/></filter>
        </defs>
        <g transform={`translate(960 540) scale(${cameraZoom}) translate(-960 -540) translate(${cameraX} ${cameraY})`}>
          <rect width="1920" height="1080" fill="url(#classWall)"/>
          <path d="M0 760 H1920 V1080 H0Z" fill="url(#classFloor)"/>
          <path d="M0 760 H1920" stroke="#fff" strokeWidth="8" opacity=".8"/>
          <g opacity=".55"><rect x="95" y="175" width="190" height="300" rx="18" fill="#fff"/><path d="M190 175 V475 M95 325 H285" stroke="#b6d2ee" strokeWidth="8"/><circle cx="190" cy="275" r="55" fill="#ffdf91"/><path d="M130 430 Q190 350 250 430" fill="none" stroke="#8acbb4" strokeWidth="16"/></g>
          <g opacity=".65"><rect x="1640" y="175" width="185" height="300" rx="18" fill="#fff"/><path d="M1732 175 V475 M1640 325 H1825" stroke="#b6d2ee" strokeWidth="8"/><circle cx="1732" cy="275" r="55" fill="#f6c6d9"/><path d="M1670 430 Q1732 350 1794 430" fill="none" stroke="#8acbb4" strokeWidth="16"/></g>
          <ellipse cx="960" cy="870" rx="780" ry="80" fill="#536f9a" opacity=".14" filter="url(#softShadow)"/>
          <ScreenLesson stage={stage} frame={frame}/>
          <rect x="885" y="625" width="150" height="100" rx="15" fill="#9bb6d7"/>
          <path d="M860 725 H1060 L1090 760 H830Z" fill="#6e91bc"/>
          <rect x="910" y="635" width="100" height="12" rx="6" fill="#d8e8f7"/>
          <g>
            <rect x="330" y="700" width="310" height="36" rx="18" fill="#eaa0bd"/><path d="M360 735 L380 900 M610 735 L590 900" stroke="#bd799c" strokeWidth="22" strokeLinecap="round"/>
            <rect x="1280" y="700" width="310" height="36" rx="18" fill="#eaa0bd"/><path d="M1310 735 L1330 900 M1560 735 L1540 900" stroke="#bd799c" strokeWidth="22" strokeLinecap="round"/>
          </g>
          <g transform="translate(485 445) scale(.43)"><Character kind="boy" x={0} scale={1} action={frame > 1550 ? 'wave' : 'idle'}/></g>
          <g transform="translate(1435 445) scale(.43)"><Character kind="girl" x={0} scale={1} action={frame > 1550 ? 'wave' : 'idle'}/></g>
          {Array.from({length:28},(_,i)=>{const x=280+(i*97)%1360;const y=205+((i*73+frame*1.35)%440);return <g key={i} opacity={sparkle*(.3+(i%3)*.15)}><path d={`M${x} ${y-8} l3 6 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z`} fill="#fff" /></g>;})}
          <g><rect x="740" y="785" width="440" height="54" rx="27" fill="#fff" opacity=".9"/><text x="960" y="821" textAnchor="middle" fontSize="24" fontWeight="900" fill="#49688f">OUR LITTLE DIGITAL CLASSROOM</text></g>
        </g>
        <g opacity=".97"><rect x="72" y="48" width="500" height="78" rx="39" fill="#fff" fillOpacity=".9"/><text x="322" y="99" textAnchor="middle" fontSize="28" fontWeight="900" letterSpacing="1.5" fill="#49688f">{label}</text></g>
        <g><rect x="145" y="900" width="1630" height="130" rx="34" fill="#fff" fillOpacity=".94" stroke="#b7cde8" strokeWidth="5"/>
          <rect x="180" y="920" width="245" height="42" rx="21" fill={isAlex?'#d7f2e7':isLucia?'#ffe1eb':'#f6e5b4'}/>
          <text x="302" y="949" textAnchor="middle" fontSize="22" fontWeight="900" fill="#49688f">{active.who}</text>
          <text x="960" y="1000" textAnchor="middle" fontSize="35" fontWeight="700" fill="#405879">{active.text}</text>
        </g>
        <path d={`M0 1060 H${1920*(.5+Math.sin(frame/18)*.12)}`} stroke="#fff" strokeWidth="7" opacity=".75"/>
      </svg>
    </AbsoluteFill>
  );
};
