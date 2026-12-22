import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

type CharacterKind = 'boy' | 'girl';
type CharacterProps = {
  kind?: CharacterKind;
  name?: string;
  x?: number;
  scale?: number;
  action?: 'idle' | 'brush' | 'wave';
};

export const Character: React.FC<CharacterProps> = ({
  kind = 'boy',
  name = kind === 'boy' ? 'الکس' : 'لوسیا',
  x = 960,
  scale = 1,
  action = 'idle',
}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 8) * (action === 'brush' ? 8 : 5);
  const sway = Math.sin(frame / 19) * 2.8;
  const armSwing = action === 'brush'
    ? Math.sin(frame / 3.2) * 24
    : action === 'wave' ? Math.sin(frame / 5) * 38 : Math.sin(frame / 16) * 5;
  const blinkCycle = frame % 137;
  const blink = blinkCycle > 128 ? interpolate(blinkCycle, [128, 132, 136], [1, 0.12, 1]) : 1;
  const isGirl = kind === 'girl';
  const hair = '#8b4d2d';
  const skin = '#f4c5a5';
  const shirt = isGirl ? '#f6df9a' : '#f5c83f';
  const accent = isGirl ? '#e98c9a' : '#319b70';

  return (
    <g transform={`translate(${x + sway} ${bob}) scale(${scale})`}>
      <ellipse cx="0" cy="820" rx="125" ry="20" fill="#6d8290" opacity=".18" />
      <path d="M-55 610 L-48 755 Q-48 780 -66 790 L-10 790 Q8 778 -2 755 L8 620Z" fill={skin} />
      <path d="M25 615 L35 755 Q38 777 20 790 L78 790 Q92 775 72 752 L85 615Z" fill={skin} />
      <path d="M-78 780 Q-25 760 3 790 L-3 817 L-92 817 Q-105 802 -78 780Z" fill="#3e9a70" />
      <path d="M25 786 Q70 765 100 794 L95 817 L18 817 Q6 802 25 786Z" fill="#3e9a70" />
      <path d="M-165 425 L-145 470 M165 425 L145 470" stroke={skin} strokeWidth="28" strokeLinecap="round" />
      <g transform={`rotate(${-armSwing} -112 280)`}>
        <path d="M-112 270 Q-165 290 -170 425 L-135 445 L-85 330Z" fill={accent} />
        <path d="M-165 425 L-145 470" stroke={skin} strokeWidth="28" strokeLinecap="round" />
      </g>
      <g transform={`rotate(${armSwing} 112 280)`}>
        <path d="M112 270 Q165 290 170 425 L135 445 L85 330Z" fill={accent} />
        <path d="M165 425 L145 470" stroke={skin} strokeWidth="28" strokeLinecap="round" />
      </g>
      <path d="M-78 780 Q-25 760 3 790 L-3 817 L-92 817 Q-105 802 -78 780Z" fill="#3e9a70" />
      <path d="M25 786 Q70 765 100 794 L95 817 L18 817 Q6 802 25 786Z" fill="#3e9a70" />
      {isGirl ? (
        <g>
          <path d="M-103 430 Q0 405 103 430 L92 630 Q0 655 -92 630Z" fill="#e88f9d" stroke="#c96f83" strokeWidth="7" />
          <path d="M-65 435 L-58 360 M65 435 L58 360" stroke="#e88f9d" strokeWidth="20" strokeLinecap="round" />
          <path d="M-55 365 L55 365" stroke="#e88f9d" strokeWidth="15" strokeLinecap="round" />
          <circle cx="-55" cy="370" r="9" fill="#f7d58b" /><circle cx="55" cy="370" r="9" fill="#f7d58b" />
          <path d="M-20 475 Q0 455 20 475 Q0 495 -20 475Z" fill="#ffe5e6" />
        </g>
      ) : (
        <path d="M-100 445 Q0 425 100 445 L88 635 Q0 660 -88 635Z" fill="#477ca7" stroke="#315e82" strokeWidth="7" />
      )}
      <path d="M-120 250 Q0 210 120 250 L105 480 Q0 515 -105 480Z" fill={shirt} stroke="#d3a849" strokeWidth="7" />
      {isGirl ? (
        <g fill="#e98c9a"><circle cx="-55" cy="265" r="13"/><circle cx="55" cy="265" r="13"/></g>
      ) : (
        <g>
          <path d="M-75 250 L-35 295 L0 250 L35 295 L75 250" fill="none" stroke="#27865f" strokeWidth="13" />
          <path d="M-45 315 Q0 350 45 315" fill="none" stroke="#d69c31" strokeWidth="7" />
        </g>
      )}
      <rect x="-30" y="195" width="60" height="75" rx="24" fill={skin} />
      <g transform={`rotate(${Math.sin(frame / 24) * 2.5} 0 105)`}>
        <ellipse cx="0" cy="105" rx="132" ry="145" fill={skin} />
        <ellipse cx="-127" cy="125" rx="25" ry="36" fill={skin} /><ellipse cx="127" cy="125" rx="25" ry="36" fill={skin} />
        {isGirl ? (
          <g>
            <path d="M-128 100 Q-155 -55 -45 -65 Q0 -120 70 -65 Q155 -30 128 105 Q90 25 50 22 Q0 55 -55 20 Q-95 35 -128 100Z" fill={hair} />
            <path d="M-100 -15 Q-170 -95 -145 -135 Q-85 -175 -70 -100 M100 -15 Q170 -95 145 -135 Q85 -175 70 -100" fill="none" stroke={hair} strokeWidth="36" strokeLinecap="round" />
            <circle cx="-145" cy="-135" r="18" fill="#e98c9a"/><circle cx="145" cy="-135" r="18" fill="#e98c9a"/>
          </g>
        ) : (
          <path d="M-130 95 Q-170 -55 -70 -105 Q-45 -165 5 -125 Q55 -165 80 -105 Q165 -65 128 95 Q95 40 65 30 Q25 65 -5 25 Q-50 70 -75 28 Q-110 55 -130 95Z" fill={hair} />
        )}
        <g transform={`scale(1 ${blink})`}>
          <ellipse cx="-48" cy="112" rx="19" ry="26" fill="#fff" /><ellipse cx="48" cy="112" rx="19" ry="26" fill="#fff" />
          <ellipse cx="-45" cy="116" rx="11" ry="17" fill="#65412e" /><ellipse cx="51" cy="116" rx="11" ry="17" fill="#65412e" />
          <circle cx="-49" cy="109" r="5" fill="#fff" /><circle cx="47" cy="109" r="5" fill="#fff" />
        </g>
        <ellipse cx="-82" cy="170" rx="23" ry="12" fill="#ed9991" opacity=".7" /><ellipse cx="82" cy="170" rx="23" ry="12" fill="#ed9991" opacity=".7" />
        <path d={action === 'brush' ? "M-23 180 Q0 205 25 178" : "M-23 180 Q0 198 25 178"} fill="none" stroke="#9c5149" strokeWidth="7" strokeLinecap="round" />
      </g>
      <text x="0" y="875" textAnchor="middle" fontSize="36" fontWeight="bold" fill="#4a4052">{name}</text>
    </g>
  );
};
