import type { MouthCue, MouthShape } from '../components/Character';

export type TimedPhoneme = {
  phoneme: string;
  startMs: number;
  endMs: number;
};

const phonemeShapes: Record<string, MouthShape> = {
  a: 'wide', æ: 'wide', ɑ: 'wide', ɛ: 'wide', e: 'wide',
  i: 'small', ɪ: 'small', y: 'small',
  o: 'round', ɔ: 'round', u: 'round', ʊ: 'round', w: 'round',
  m: 'closed', b: 'closed', p: 'closed',
  f: 'teeth', v: 'teeth', θ: 'teeth', ð: 'teeth',
  s: 'small', z: 'small', ʃ: 'small', ʒ: 'small',
};

export const phonemeToMouthShape = (phoneme: string): MouthShape => {
  const key = phoneme.trim().toLowerCase();
  return phonemeShapes[key] ?? 'small';
};

/**
 * Converts timestamped phoneme alignment into frame-based mouth cues.
 * Timestamps are relative to the dialogue clip; offsetFrames places the clip
 * on the full composition timeline. Supply real alignment timestamps for
 * accurate lip-sync; do not infer them from subtitle word boundaries.
 */
export const phonemesToMouthCues = (
  phonemes: TimedPhoneme[],
  fps = 30,
  offsetFrames = 0,
): MouthCue[] => {
  if (!Number.isFinite(fps) || fps <= 0) throw new Error('fps must be a positive number');
  return phonemes
    .filter((item) => Number.isFinite(item.startMs) && item.startMs >= 0 && item.endMs > item.startMs)
    .sort((a, b) => a.startMs - b.startMs)
    .map((item) => ({
      frame: offsetFrames + Math.round((item.startMs / 1000) * fps),
      shape: phonemeToMouthShape(item.phoneme),
    }));
};
