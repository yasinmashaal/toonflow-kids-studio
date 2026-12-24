import type { MouthCue, MouthShape } from '../components/Character';

export type TimedPhoneme = {
  phoneme: string;
  startMs: number;
  endMs: number;
};

const phonemeShapes: Record<string, MouthShape> = {
  // Open/front vowels
  a: 'wide', aa: 'wide', æ: 'wide', ɑ: 'wide', ɛ: 'wide', e: 'wide',
  // Narrow vowels and glides
  i: 'small', ee: 'small', ɪ: 'small', y: 'small',
  // Rounded vowels
  o: 'round', oo: 'round', ɔ: 'round', u: 'round', ʊ: 'round', w: 'round',
  // Bilabial closures
  m: 'closed', b: 'closed', p: 'closed',
  // Teeth-to-lip consonants
  f: 'teeth', v: 'teeth', θ: 'teeth', ð: 'teeth',
  // Sibilants and Persian/English digraphs
  s: 'small', z: 'small', ʃ: 'small', ʒ: 'small',
  sh: 'small', zh: 'small', ch: 'small', j: 'small',
  // Other consonants use a light, neutral opening
  r: 'small', l: 'small', n: 'small', t: 'small', d: 'small',
  k: 'small', g: 'small', h: 'small', kh: 'small', gh: 'small',
};

export const phonemeToMouthShape = (phoneme: string): MouthShape => {
  const key = phoneme.trim().toLowerCase();
  return phonemeShapes[key] ?? 'small';
};

/**
 * Converts timestamped phoneme alignment into frame-based mouth cues.
 * Timestamps are relative to the dialogue clip; offsetFrames places the clip
 * on the full composition timeline. A final closure cue prevents a mouth from
 * remaining open after the last aligned phoneme.
 *
 * The mapping is a stylized viseme approximation, not a full phonetic model.
 */
export const phonemesToMouthCues = (
  phonemes: TimedPhoneme[],
  fps = 30,
  offsetFrames = 0,
): MouthCue[] => {
  if (!Number.isFinite(fps) || fps <= 0) throw new Error('fps must be a positive number');
  if (!Number.isFinite(offsetFrames) || offsetFrames < 0) throw new Error('offsetFrames must be a non-negative number');

  const valid = phonemes
    .filter((item) =>
      Number.isFinite(item.startMs) &&
      Number.isFinite(item.endMs) &&
      item.startMs >= 0 &&
      item.endMs > item.startMs
    )
    .sort((a, b) => a.startMs - b.startMs);

  if (valid.length === 0) return [];

  const cues: MouthCue[] = valid.map((item) => ({
    frame: offsetFrames + Math.round((item.startMs / 1000) * fps),
    shape: phonemeToMouthShape(item.phoneme),
  }));
  const lastEndMs = Math.max(...valid.map((item) => item.endMs));
  cues.push({
    frame: offsetFrames + Math.round((lastEndMs / 1000) * fps),
    shape: 'closed',
  });
  return cues;
};
