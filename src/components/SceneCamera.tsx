import React, { ReactNode } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

export type SceneCameraProps = {
  children: ReactNode;
  durationInFrames: number;
  fromScale?: number;
  toScale?: number;
  fromX?: number;
  toX?: number;
  fromY?: number;
  toY?: number;
  easing?: 'linear' | 'ease-in-out' | 'ease-out';
};

/**
 * A reusable 2D camera move for a scene.
 * Wrap the complete scene composition to add a controlled push, pull or pan.
 * Coordinates are CSS pixels in the composition coordinate space.
 */
export const SceneCamera: React.FC<SceneCameraProps> = ({
  children,
  durationInFrames,
  fromScale = 1,
  toScale = 1,
  fromX = 0,
  toX = 0,
  fromY = 0,
  toY = 0,
  easing = 'ease-in-out',
}) => {
  const frame = useCurrentFrame();
  const easingFunction =
    easing === 'linear'
      ? Easing.linear
      : easing === 'ease-out'
        ? Easing.out(Easing.cubic)
        : Easing.inOut(Easing.cubic);

  const range = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const, easing: easingFunction };
  const scale = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [fromScale, toScale], range);
  const x = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [fromX, toX], range);
  const y = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [fromY, toY], range);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${scale})`, transformOrigin: '50% 50%' }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
