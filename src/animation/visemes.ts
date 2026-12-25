import type { MouthCue, MouthShape } from '../components/Character';

export type DialogueAlignment = {
  schemaVersion: number;
  language: string;
  transcript: string;
  audioFile: string;
  phonemes: TimedPhoneme[];
  words?: Array<{ word: string; startMs: number; endMs: number }>;
  coverage?: Array<Record<string, unknown>>;
  warning?: string;
};

export type TimedPhoneme = {
  phoneme: string;
  startMs: number;
  endMs: number;
  confidence?: number;
};

const phonemeShapes: Record<string, MouthShape> = {
  // Open/front vowels (including common IPA symbols returned by forced aligners)
  a: 'wide', aa: 'wide', æ: 'wide', ɑ: 'wide', ɐ: 'wide', ɛ: 'wide', e: 'wide', ɜ: 'wide', ʌ: 'wide',
  // Central vowels are kept small to avoid exaggerated jaw movement
  ə: 'small', ɘ: 'small', ɵ: 'round',
  // Narrow vowels and glides
  i: 'small', ee: 'small', ɪ: 'small', ɨ: 'small', ɯ: 'small', y: 'small', ɤ: 'small',
  // Rounded vowels and common English diphthongs
  o: 'round', oo: 'round', ɔ: 'round', ɒ: 'round', u: 'round', ʊ: 'round', ʉ: 'round', ø: 'round', œ: 'round', w: 'round',
  oʊ: 'round', əʊ: 'round', ɔɪ: 'round', aʊ: 'wide', aɪ: 'wide', eɪ: 'wide', ɑɪ: 'wide',
  // Common centering diphthongs
  ɪə: 'small', ʊə: 'round', ɛə: 'wide',
  // Bilabial closures
  m: 'closed', b: 'closed', p: 'closed', ɱ: 'closed',
  // Teeth-to-lip consonants
  f: 'teeth', v: 'teeth', θ: 'teeth', ð: 'teeth',
  // Sibilants and Persian/English digraphs
  s: 'small', z: 'small', ʃ: 'small', ʒ: 'small',
  sh: 'small', zh: 'small', ch: 'small', j: 'small',
  // Other consonants use a light, neutral opening
  r: 'small', ɾ: 'small', ɹ: 'small', ʁ: 'small', ʀ: 'small', l: 'small', ɫ: 'small', n: 'small', ŋ: 'small', t: 'small', d: 'small',
  k: 'small', g: 'small', ɡ: 'small', q: 'small', ʔ: 'small', h: 'small', ɦ: 'small', x: 'small', χ: 'small', ç: 'small',
  ʂ: 'small', ʐ: 'small', tʃ: 'small', dʒ: 'small',
};

export const phonemeToMouthShape = (phoneme: string): MouthShape => {
  // BFA emits IPA labels; remove stress, length and tie-bar modifiers before lookup.
  const key = phoneme.trim().toLowerCase().replace(/[ˈˌːˑ]/g, '').replace(/[͜͡]/g, '');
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


/** Accepts the JSON payload emitted by tools/align_dialogue.py. */
export const alignmentToMouthCues = (
  alignment: Pick<DialogueAlignment, 'phonemes'>,
  fps = 30,
  offsetFrames = 0,
): MouthCue[] => phonemesToMouthCues(alignment.phonemes, fps, offsetFrames);
