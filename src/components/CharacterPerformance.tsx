import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import { alignmentToMouthCues } from '../animation/visemes';
import type { DialogueAlignment } from '../animation/visemes';
import {
  Character,
  CharacterAction,
  CharacterExpression,
  MouthCue,
  HeldProp,
  PropMotion,
} from './Character';

export type PerformanceKeyframe = {
  frame: number;
  action?: CharacterAction;
  expression?: CharacterExpression;
  speaking?: boolean;
  gazeX?: number;
  gazeY?: number;
  facing?: 1 | -1;
  mouthCues?: MouthCue[];
  heldProp?: HeldProp;
  propMotion?: PropMotion;
};

type CharacterPerformanceProps = {
  kind: 'boy' | 'girl';
  name: string;
  x: number;
  y?: number;
  scale?: number;
  keyframes: PerformanceKeyframe[];
  /** Optional BFA JSON payload. Its clip-relative timestamps are converted to composition frames. */
  alignment?: DialogueAlignment;
  alignmentFps?: number;
  alignmentOffsetFrames?: number;
};

/**
 * Frame-addressed performance track. The most recent keyframe at or before
 * the current frame controls the actor until the next keyframe.
 * Mouth cues use composition-absolute frame numbers.
 */
export const CharacterPerformance: React.FC<CharacterPerformanceProps> = ({
  kind,
  name,
  x,
  y = 0,
  scale = 1,
  keyframes,
  alignment,
  alignmentFps = 30,
  alignmentOffsetFrames = 0,
}) => {
  const frame = useCurrentFrame();
  // These tracks are static for a rendered scene; do not sort/convert them on every frame.
  const ordered = useMemo(
    () => [...keyframes].sort((a, b) => a.frame - b.frame),
    [keyframes],
  );
  const alignedMouthCues = useMemo(
    () => alignment
      ? alignmentToMouthCues(alignment, alignmentFps, alignmentOffsetFrames)
      : undefined,
    [alignment, alignmentFps, alignmentOffsetFrames],
  );

  let current: PerformanceKeyframe = ordered[0] ?? { frame: 0 };
  for (const keyframe of ordered) {
    if (keyframe.frame > frame) break;
    current = keyframe;
  }

  return (
    <Character
      kind={kind}
      name={name}
      x={x}
      y={y}
      scale={scale}
      action={current.action ?? 'idle'}
      expression={current.expression ?? 'neutral'}
      speaking={current.speaking ?? false}
      gazeX={current.gazeX ?? 0}
      gazeY={current.gazeY ?? 0}
      facing={current.facing ?? 1}
      mouthCues={alignedMouthCues ?? current.mouthCues}
      heldProp={current.heldProp}
      propMotion={current.propMotion}
      propMotionStartFrame={current.frame}
    />
  );
};
