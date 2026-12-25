import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CharacterPerformance, PerformanceKeyframe } from '../components/CharacterPerformance';
import { DialogueAlignment } from '../animation/visemes';

// Synthetic timestamp fixture used only to verify the BFA-JSON -> viseme -> character path.
// Replace this fixture with the JSON produced by tools/align_dialogue.py for real dialogue.
const alignment: DialogueAlignment = {
  schemaVersion: 1,
  language: 'en-us',
  transcript: 'Hello Lucia, welcome to ToonFlow!',
  audioFile: 'synthetic-fixture.wav',
  phonemes: [
    { phoneme: 'h', startMs: 0, endMs: 70, confidence: 0.98 },
    { phoneme: 'ə', startMs: 70, endMs: 150, confidence: 0.98 },
    { phoneme: 'l', startMs: 150, endMs: 230, confidence: 0.97 },
    { phoneme: 'oʊ', startMs: 230, endMs: 390, confidence: 0.96 },
    { phoneme: 'm', startMs: 470, endMs: 560, confidence: 0.99 },
    { phoneme: 'aɪ', startMs: 560, endMs: 710, confidence: 0.96 },
    { phoneme: 'l', startMs: 710, endMs: 780, confidence: 0.97 },
    { phoneme: 'uː', startMs: 780, endMs: 930, confidence: 0.96 },
    { phoneme: 's', startMs: 1030, endMs: 1110, confidence: 0.98 },
    { phoneme: 'iː', startMs: 1110, endMs: 1260, confidence: 0.96 },
    { phoneme: 'ə', startMs: 1320, endMs: 1400, confidence: 0.96 },
    { phoneme: 'w', startMs: 1400, endMs: 1470, confidence: 0.98 },
    { phoneme: 'ɛ', startMs: 1470, endMs: 1580, confidence: 0.97 },
    { phoneme: 'l', startMs: 1580, endMs: 1650, confidence: 0.97 },
    { phoneme: 'k', startMs: 1650, endMs: 1720, confidence: 0.98 },
    { phoneme: 'əm', startMs: 1720, endMs: 1900, confidence: 0.96 },
  ],
};
const keyframes: PerformanceKeyframe[] = [
  { frame: 0, action: 'talk', expression: 'happy', speaking: true },
];
export const AlignmentDrivenLipSyncDemo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#eaf3ff', justifyContent: 'center', alignItems: 'center' }}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080">
        <rect width="1920" height="1080" fill="#eaf3ff" />
        <text x="960" y="115" textAnchor="middle" fontSize="48" fontWeight="800" fill="#29476f">BFA ALIGNMENT → CHARACTER LIP-SYNC</text>
        <text x="960" y="175" textAnchor="middle" fontSize="26" fill="#55749a">Synthetic timing fixture • integration preview, not real audio validation</text>
        <g transform="translate(0 180) scale(.72) translate(390 0)">
          <CharacterPerformance kind="boy" name="ALEX" x={500} y={0} scale={1} keyframes={keyframes} alignment={alignment} alignmentFps={30} />
        </g>
        <g transform="translate(0 180) scale(.72) translate(1320 0)">
          <CharacterPerformance kind="girl" name="LUCIA" x={500} y={0} scale={1} keyframes={[{ frame: 0, action: 'think', expression: 'curious' }]} />
        </g>
        <rect x="570" y="910" width="780" height="58" rx="29" fill="#fff" />
        <text x="960" y="948" textAnchor="middle" fontSize="25" fontWeight="700" fill="#405879">Frame {frame} • cue timeline generated from alignment JSON</text>
      </svg>
    </AbsoluteFill>
  );
};
