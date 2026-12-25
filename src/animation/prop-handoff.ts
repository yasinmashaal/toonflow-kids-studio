export type HandoffPose = { x: number; y: number; rotation: number; opacity: number; visible: boolean };

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
const smoothstep = (value: number) => { const t = clamp01(value); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Single-source-of-truth trajectory for a prop passed between two actors. */
export const getHandoffPose = (
  frame: number,
  startFrame = 180,
  receiveFrame = 225,
  endFrame = 270,
): HandoffPose => {
  if (![frame, startFrame, receiveFrame, endFrame].every(Number.isFinite) ||
      receiveFrame <= startFrame || endFrame <= receiveFrame) {
    throw new Error('Handoff frames must be finite and strictly increasing');
  }
  const transfer = frame <= receiveFrame
    ? smoothstep((frame - startFrame) / (receiveFrame - startFrame))
    : smoothstep((frame - receiveFrame) / (endFrame - receiveFrame));
  const x = frame <= receiveFrame
    ? lerp(790, 960, transfer)
    : lerp(960, 1120, transfer);
  const y = frame <= receiveFrame
    ? lerp(445, 390, smoothstep((frame - startFrame) / (receiveFrame - startFrame)))
    : lerp(390, 445, smoothstep((frame - receiveFrame) / (endFrame - receiveFrame)));
  const rotation = frame <= receiveFrame
    ? lerp(-10, 8, transfer)
    : lerp(8, 0, transfer);
  const opacity = frame < startFrame ? 0
    : frame > endFrame ? 0
    : frame < startFrame + 4 ? (frame - startFrame) / 4
    : frame > endFrame - 4 ? (endFrame - frame) / 4
    : 1;
  return { x, y, rotation, opacity: clamp01(opacity), visible: frame >= startFrame && frame <= endFrame };
};
