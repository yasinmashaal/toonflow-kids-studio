import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
export const Character: React.FC<{name?: string}> = ({name='Nini'}) => {
 const f=useCurrentFrame(); const y=interpolate(Math.sin(f/9),[-1,1],[0,16]);
 return <g transform={`translate(0 ${y})`}><ellipse cx="960" cy="840" rx="210" ry="34" fill="#8ac6d1" opacity=".35"/><circle cx="960" cy="510" r="190" fill="#ffd36e" stroke="#5b4565" strokeWidth="12"/><circle cx="895" cy="480" r="18" fill="#302b3a"/><circle cx="1025" cy="480" r="18" fill="#302b3a"/><path d="M900 570 Q960 630 1020 570" fill="none" stroke="#302b3a" strokeWidth="13" strokeLinecap="round"/><circle cx="810" cy="540" r="28" fill="#ff9b9b" opacity=".8"/><circle cx="1110" cy="540" r="28" fill="#ff9b9b" opacity=".8"/><text x="960" y="790" textAnchor="middle" fontSize="54" fontWeight="bold" fill="#51405e">{name}</text></g>;
};
