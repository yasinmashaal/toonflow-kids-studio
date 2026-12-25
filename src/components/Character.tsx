import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export type MouthShape = 'closed' | 'small' | 'wide' | 'round' | 'teeth';
export type CharacterExpression = 'neutral' | 'happy' | 'excited' | 'curious' | 'sad' | 'surprised' | 'focused';
export type CharacterAction = 'idle' | 'brush' | 'wave' | 'talk' | 'walk' | 'run' | 'think' | 'celebrate' | 'point' | 'present' | 'clap' | 'reach';
export type MouthCue = { frame: number; shape: MouthShape };
export type HeldProp = 'toothbrush' | 'book' | 'tablet' | 'flower';
export type PropMotion = 'hold' | 'pickup' | 'release';

type CharacterProps = {
  kind?: 'boy' | 'girl';
  variant?: 'nika' | 'arad' | 'raha' | 'vega';
  name?: string;
  x?: number;
  y?: number;
  scale?: number;
  action?: CharacterAction;
  expression?: CharacterExpression;
  speaking?: boolean;
  mouthCues?: MouthCue[];
  gazeX?: number;
  gazeY?: number;
  facing?: 1 | -1;
  heldProp?: HeldProp;
  propMotion?: PropMotion;
  propMotionStartFrame?: number;
};

const mouthPath: Record<MouthShape, string> = {
  closed: 'M-22 0 Q0 8 22 0',
  small: 'M-17 -1 Q0 22 17 -1 Q0 12 -17 -1Z',
  wide: 'M-29 -2 Q0 35 29 -2 Q0 9 -29 -2Z',
  round: 'M-12 0 C-14 20 14 20 12 0 C9 -9 -9 -9 -12 0Z',
  teeth: 'M-27 -2 Q0 29 27 -2 Q0 7 -27 -2Z',
};

const resolveMouth = (frame: number, cues?: MouthCue[], speaking = false): MouthShape => {
  if (cues?.length) {
    let current: MouthShape = 'closed';
    for (const cue of cues) {
      if (cue.frame > frame) break;
      current = cue.shape;
    }
    return current;
  }
  if (!speaking) return 'closed';
  const phase = frame % 18;
  if (phase < 3) return 'closed';
  if (phase < 7) return 'wide';
  if (phase < 10) return 'small';
  if (phase < 14) return 'round';
  return 'teeth';
};

export const Character: React.FC<CharacterProps> = ({
  kind = 'boy',
  variant,
  name = kind === 'boy' ? 'الکس' : 'لوسیا',
  x = 960,
  y = 0,
  scale = 1,
  action = 'idle',
  expression = 'happy',
  speaking = action === 'talk',
  mouthCues,
  gazeX = 0,
  gazeY = 0,
  facing = 1,
  heldProp,
  propMotion = 'hold',
  propMotionStartFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const isGirl = kind === 'girl';
  const bob = action === 'run' ? Math.abs(Math.sin(frame / 3.2)) * 17 : action === 'walk' ? Math.sin(frame / 4) * 8 : Math.sin(frame / 8) * (action === 'brush' ? 5 : 3);
  const sway = Math.sin(frame / 19) * (action === 'idle' ? 1.8 : 3.2);
  const stride = action === 'walk' ? Math.sin(frame / 4) * 22 : action === 'run' ? Math.sin(frame / 3.2) * 38 : 0;
  const gaitPhase = frame / (action === 'run' ? 3.2 : 4);
  const leftLegAngle = stride;
  const rightLegAngle = -stride;
  const leftFootLift = action === 'walk' ? Math.max(0, Math.cos(gaitPhase)) * 20 : action === 'run' ? Math.max(0, Math.cos(gaitPhase)) * 38 : 0;
  const rightFootLift = action === 'walk' ? Math.max(0, -Math.cos(gaitPhase)) * 20 : action === 'run' ? Math.max(0, -Math.cos(gaitPhase)) * 38 : 0;
  const groundCompensation = (angle: number, pivotX: number, footX: number) => {
    const radians = (angle * Math.PI) / 180;
    const relativeX = footX - pivotX;
    const relativeY = 197;
    return relativeY - (relativeX * Math.sin(radians) + relativeY * Math.cos(radians));
  };
  const armSwing = action === 'brush' ? Math.sin(frame / 2.4) * 27 : action === 'wave' ? Math.sin(frame / 4.5) * 36 : action === 'celebrate' ? -42 + Math.sin(frame / 5) * 9 : action === 'think' ? -35 : action === 'point' ? -58 : action === 'present' ? 28 + Math.sin(frame / 12) * 5 : action === 'clap' ? -18 + Math.sin(frame / 3) * 7 : action === 'reach' ? 48 + Math.sin(frame / 9) * 4 : stride * 0.65 + Math.sin(frame / 16) * 4;
  const blinkCycle = frame % 151;
  const blink = blinkCycle > 140 ? interpolate(blinkCycle, [140, 144, 148, 151], [1, 0.08, 0.08, 1]) : 1;
  const headTilt = action === 'think' ? -5 : Math.sin(frame / 28) * 2.4;
  const mouth = resolveMouth(frame, mouthCues, speaking);
  const propProgress = interpolate(frame, [propMotionStartFrame, propMotionStartFrame + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const propDrop = propMotion === 'pickup' ? (1 - propProgress) * 44 : propMotion === 'release' ? propProgress * 86 : 0;
  const propOpacity = propMotion === 'release' ? interpolate(frame, [propMotionStartFrame + 7, propMotionStartFrame + 18], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1;
  const palettes = {
    nika: { hair: '#26395c', shirt: '#ef8058', shoe: '#394b77', accent: '#e66f55' },
    arad: { hair: '#493126', shirt: '#3fa9b7', shoe: '#315b79', accent: '#318b9d' },
    raha: { hair: '#593f85', shirt: '#e7bd59', shoe: '#8064a5', accent: '#d3a33e' },
    vega: { hair: '#d8dfe5', shirt: '#45647e', shoe: '#334d68', accent: '#5e819d' },
  };
  const palette = variant ? palettes[variant] : null;
  const skin = '#f4c5a5';
  const hair = palette?.hair ?? '#8b4d2d';
  const shirt = palette?.shirt ?? (isGirl ? '#f5d875' : '#319b70');
  const shoe = palette?.shoe ?? (isGirl ? '#efb4c9' : '#3e9a70');
  const accent = palette?.accent ?? (isGirl ? '#e98c9a' : '#319b70');
  const brow = expression === 'sad' ? 12 : expression === 'surprised' ? -10 : expression === 'focused' ? 7 : 0;
  const smile = expression === 'sad' ? 'M-25 12 Q0 -5 25 12' : expression === 'surprised' ? 'M-12 0 C-14 20 14 20 12 0' : mouthPath[mouth];

  return (
    <g transform={`translate(${x + sway} ${y + bob}) scale(${scale * facing} ${scale})`}>
      <ellipse cx="0" cy="820" rx="125" ry="20" fill="#6d8290" opacity=".18" />
      <g transform={`translate(0 0) rotate(${stride * 0.18} 0 580)`}>
        <g transform={`translate(0 ${groundCompensation(leftLegAngle, -35, -50) - leftFootLift}) rotate(${leftLegAngle} -35 610)`}><path d="M-55 610 L-48 755 Q-48 780 -66 790 L-10 790 Q8 778 -2 755 L8 620Z" fill={skin} /><path d="M-78 780 Q-25 760 3 790 L-3 817 L-92 817 Q-105 802 -78 780Z" fill={shoe} /><path d="M-88 807 L-8 807" stroke={isGirl ? "#fff0f5" : "#f4a45e"} strokeWidth="7" strokeLinecap="round" /></g>
        <g transform={`translate(0 ${groundCompensation(rightLegAngle, 35, 60) - rightFootLift}) rotate(${rightLegAngle} 35 610)`}><path d="M25 615 L35 755 Q38 777 20 790 L78 790 Q92 775 72 752 L85 615Z" fill={skin} /><path d="M25 786 Q70 765 100 794 L95 817 L18 817 Q6 802 25 786Z" fill={shoe} /><path d="M22 807 L92 807" stroke={isGirl ? "#fff0f5" : "#f4a45e"} strokeWidth="7" strokeLinecap="round" /></g>
        <path d="M-120 250 Q0 210 120 250 L105 480 Q0 515 -105 480Z" fill={shirt} stroke={isGirl ? "#d3a849" : "#247b5c"} strokeWidth="7" />
        {isGirl ? <g stroke="#fff9ee" strokeWidth="13" opacity=".95"><path d="M-104 300 Q0 275 104 300"/><path d="M-108 350 Q0 325 108 350"/><path d="M-108 400 Q0 375 108 400"/></g> : <g><path d="M-52 285 Q0 267 52 285 L46 420 Q0 438 -46 420Z" fill="#f5d45d" stroke="#d3a849" strokeWidth="5"/><path d="M0 278 L0 445" stroke="#f8e49b" strokeWidth="5"/><path d="M-30 325 Q-14 295 0 322 Q14 295 30 325 Q15 355 0 342 Q-15 355 -30 325Z" fill="#319b70" stroke="#247b5c" strokeWidth="4"/><circle cx="-13" cy="320" r="4" fill="#fff"/><circle cx="13" cy="320" r="4" fill="#fff"/><path d="M-42 370 L-30 382 M42 370 L30 382" stroke="#319b70" strokeWidth="6" strokeLinecap="round"/></g>}
        {isGirl ? <g fill="#e98c9a"><circle cx="-55" cy="265" r="13"/><circle cx="55" cy="265" r="13"/></g> : <g><path d="M-75 250 L-35 295 L0 250 L35 295 L75 250" fill="none" stroke="#27865f" strokeWidth="13"/><path d="M-45 315 Q0 350 45 315" fill="none" stroke="#d69c31" strokeWidth="7"/></g>}
        <path d="M-165 425 L-145 470 M165 425 L145 470" stroke={skin} strokeWidth="28" strokeLinecap="round" />
        <g transform={`rotate(${-armSwing} -112 280)`}>
          <path d="M-112 270 Q-165 290 -170 425 L-135 445 L-85 330Z" fill={accent} />
          <path d="M-165 425 L-145 470" stroke={skin} strokeWidth="28" strokeLinecap="round" />
          <g transform="translate(-145 470)">
            <ellipse rx="18" ry="20" fill={skin} />
            <path d="M-12 -7 L-24 -22 M-4 -14 L-9 -34 M5 -15 L7 -36 M13 -9 L22 -27" fill="none" stroke={skin} strokeWidth="8" strokeLinecap="round" />
            {action === 'point' && <path d="M8 -10 L36 -44" stroke={skin} strokeWidth="10" strokeLinecap="round" />}
            {action === 'clap' && <path d="M-10 10 Q0 18 12 10" stroke="#d99d7e" strokeWidth="3" fill="none" />}
          </g>
        </g>
        <g transform={`rotate(${armSwing} 112 280)`}>
          <path d="M112 270 Q165 290 170 425 L135 445 L85 330Z" fill={accent} />
          <path d="M165 425 L145 470" stroke={skin} strokeWidth="28" strokeLinecap="round" />
          <g transform="translate(145 470)">
            <ellipse rx="18" ry="20" fill={skin} />
            <path d="M-12 -7 L-24 -22 M-4 -14 L-9 -34 M5 -15 L7 -36 M13 -9 L22 -27" fill="none" stroke={skin} strokeWidth="8" strokeLinecap="round" />
            {action === 'point' && <path d="M-8 -10 L-36 -44" stroke={skin} strokeWidth="10" strokeLinecap="round" />}
            {action === 'clap' && <path d="M-10 10 Q0 18 12 10" stroke="#d99d7e" strokeWidth="3" fill="none" />}
            <g transform={`translate(0 ${propDrop})`} opacity={propOpacity}>
            {heldProp === 'toothbrush' && <g transform="translate(2 -18) rotate(-38)"><path d="M0 0 L-2 -112" stroke="#4f9fc7" strokeWidth="13" strokeLinecap="round"/><path d="M-2 -112 L-2 -140" stroke="#f08eaa" strokeWidth="22" strokeLinecap="round"/><path d="M-12 -143 L-12 -155 M-2 -144 L-2 -158 M8 -143 L8 -155" stroke="#fff" strokeWidth="4" strokeLinecap="round"/></g>}
            {heldProp === 'book' && <g transform="translate(2 -8) rotate(-12)"><path d="M-42 -8 Q-20 -20 0 -8 V-82 Q-22 -94 -42 -82Z M0 -8 Q22 -20 42 -8 V-82 Q22 -94 0 -82Z" fill="#f3cf72" stroke="#a77c43" strokeWidth="4"/><path d="M0 -8 V-82" stroke="#fff4d5" strokeWidth="4"/></g>}
            {heldProp === 'tablet' && <g transform="translate(0 -20) rotate(-8)"><rect x="-42" y="-92" width="84" height="66" rx="8" fill="#344b68" stroke="#d7e6f4" strokeWidth="4"/><rect x="-34" y="-84" width="68" height="48" rx="3" fill="#9ed7ed"/><circle cx="0" cy="-30" r="3" fill="#fff"/></g>}
            {heldProp === 'flower' && <g transform="translate(0 -18)"><path d="M0 -4 L0 -104" stroke="#579b69" strokeWidth="7" strokeLinecap="round"/><circle cx="0" cy="-116" r="12" fill="#f2c65e"/><g fill="#ee91b2"><ellipse cy="-136" rx="10" ry="17"/><ellipse cy="-96" rx="10" ry="17"/><ellipse cx="-20" cy="-116" rx="17" ry="10"/><ellipse cx="20" cy="-116" rx="17" ry="10"/></g><circle cy="-116" r="8" fill="#f2c65e"/></g>}
            </g>
          </g>
        </g>
        {isGirl ? <g>
          <path d="M-103 430 Q0 405 103 430 L92 630 Q0 655 -92 630Z" fill="#e88f9d" stroke="#c96f83" strokeWidth="7" />
          <path d="M-65 435 L-58 360 M65 435 L58 360" stroke="#e88f9d" strokeWidth="20" strokeLinecap="round" />
          <path d="M-55 365 L55 365" stroke="#e88f9d" strokeWidth="15" strokeLinecap="round" />
          <circle cx="-55" cy="370" r="9" fill="#f7d58b"/><circle cx="55" cy="370" r="9" fill="#f7d58b"/>
          <path d="M-20 475 Q0 455 20 475 Q0 495 -20 475Z" fill="#ffe5e6"/>
        </g> : <path d="M-100 445 Q0 425 100 445 L88 635 Q0 660 -88 635Z" fill="#477ca7" stroke="#315e82" strokeWidth="7" />}
        <rect x="-30" y="195" width="60" height="75" rx="24" fill={skin} />
      </g>
      <g transform={`rotate(${headTilt} 0 105)`}>
        <ellipse cx="0" cy="105" rx="132" ry="145" fill={skin} />
        <ellipse cx="-127" cy="125" rx="25" ry="36" fill={skin}/><ellipse cx="127" cy="125" rx="25" ry="36" fill={skin}/>
        {isGirl ? <g>
          <path d="M-128 100 Q-155 -55 -45 -65 Q0 -120 70 -65 Q155 -30 128 105 Q90 25 50 22 Q0 55 -55 20 Q-95 35 -128 100Z" fill={hair}/>
          <path d="M-100 -15 Q-170 -95 -145 -135 Q-85 -175 -70 -100 M100 -15 Q170 -95 145 -135 Q85 -175 70 -100" fill="none" stroke={hair} strokeWidth="36" strokeLinecap="round"/>
          <g><circle cx="-145" cy="-135" r="20" fill="#e98c9a"/><circle cx="-145" cy="-135" r="8" fill="#f7d58b"/><circle cx="145" cy="-135" r="20" fill="#e98c9a"/><circle cx="145" cy="-135" r="8" fill="#f7d58b"/></g>
        </g> : <path d="M-130 95 Q-170 -55 -70 -105 Q-45 -165 5 -125 Q55 -165 80 -105 Q165 -65 128 95 Q95 40 65 30 Q25 65 -5 25 Q-50 70 -75 28 Q-110 55 -130 95Z" fill={hair}/>}
        <g transform={`scale(1 ${blink})`}>
          <path d={`M-70 78 Q-48 ${58 + brow} -26 78`} fill="none" stroke="#6b4436" strokeWidth="8" strokeLinecap="round"/>
          <path d={`M26 78 Q48 ${58 + brow} 70 78`} fill="none" stroke="#6b4436" strokeWidth="8" strokeLinecap="round"/>
          <ellipse cx="-48" cy="112" rx="19" ry="26" fill="#fff"/><ellipse cx="48" cy="112" rx="19" ry="26" fill="#fff"/>
          <ellipse cx={-45 + gazeX} cy={116 + gazeY} rx="11" ry="17" fill="#65412e"/><ellipse cx={51 + gazeX} cy={116 + gazeY} rx="11" ry="17" fill="#65412e"/>
          <circle cx={-49 + gazeX} cy={109 + gazeY} r="5" fill="#fff"/><circle cx={47 + gazeX} cy={109 + gazeY} r="5" fill="#fff"/>
        </g>
        <ellipse cx="-82" cy="170" rx="23" ry="12" fill="#ed9991" opacity=".7"/><ellipse cx="82" cy="170" rx="23" ry="12" fill="#ed9991" opacity=".7"/>
        <path d={smile} fill={mouth === 'teeth' ? '#9c5149' : 'none'} stroke="#9c5149" strokeWidth="7" strokeLinecap="round"/>
        {mouth === 'teeth' && <path d="M-17 1 Q0 9 17 1 L14 10 Q0 15 -14 10Z" fill="#fff"/>}
      </g>
      <text x="0" y="875" textAnchor="middle" fontSize="36" fontWeight="bold" fill="#4a4052">{name}</text>
    </g>
  );
};
