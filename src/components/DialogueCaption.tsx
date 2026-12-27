import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export type DialogueCaptionProps = {
  speaker?: string;
  text: string;
  startFrame?: number;
  endFrame: number;
  accentColor?: string;
  fontFamily?: string;
};

/** Accessible, reusable dialogue card with a gentle entrance and safe-area spacing. */
export const DialogueCaption: React.FC<DialogueCaptionProps> = ({
  speaker,
  text,
  startFrame = 0,
  endFrame,
  accentColor = '#e98c9a',
  fontFamily = 'Arial, sans-serif',
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [startFrame, startFrame + 8, endFrame - 6, endFrame], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(frame, [startFrame, startFrame + 8], [18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (frame < startFrame || frame > endFrame) return null;

  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', padding: '0 6% 5%', pointerEvents: 'none' }}>
      <div
        style={{
          width: '100%',
          maxWidth: 1500,
          boxSizing: 'border-box',
          padding: '22px 34px',
          borderRadius: 28,
          background: 'rgba(255,255,255,0.96)',
          border: '3px solid rgba(75, 99, 130, 0.18)',
          boxShadow: '0 12px 35px rgba(30, 50, 80, 0.16)',
          opacity,
          transform: `translateY(${translateY}px)`,
          textAlign: 'center',
          fontFamily,
        }}
      >
        {speaker ? <div style={{ color: accentColor, fontSize: 24, fontWeight: 900, marginBottom: 8 }}>{speaker}</div> : null}
        <div style={{ color: '#304765', fontSize: 34, fontWeight: 700, lineHeight: 1.45 }}>{text}</div>
      </div>
    </AbsoluteFill>
  );
};
