import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = fs.readFileSync(new URL('../src/episode/episode-schema.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const sandbox = { exports: {} };
vm.runInNewContext(compiled, sandbox, { filename: 'episode-schema.cjs' });
const { validateEpisode, isValidEpisode } = sandbox.exports;

const validEpisode = {
  schemaVersion: 1,
  id: 'brushing-teeth-01',
  title: 'The Two-Minute Brush',
  language: 'en',
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 900,
  characters: [
    { id: 'alex', name: 'Alex', kind: 'boy' },
    { id: 'lucia', name: 'Lucia', kind: 'girl' },
  ],
  shots: [
    { id: 'shot-01', title: 'Meet the friends', startFrame: 0, endFrame: 300, camera: 'wide' },
    { id: 'shot-02', title: 'The lesson', startFrame: 300, endFrame: 900, camera: 'medium' },
  ],
  tracks: [
    { characterId: 'alex', keyframes: [{ frame: 0, action: 'idle' }, { frame: 240, action: 'talk', gazeX: 12 }] },
    { characterId: 'lucia', keyframes: [{ frame: 0, action: 'listen' }, { frame: 360, action: 'talk', facing: -1 }] },
  ],
  dialogue: [
    { id: 'line-01', speakerId: 'alex', text: 'Hello, Lucia!', startFrame: 30, endFrame: 120, audioFile: 'audio/alex-01.wav' },
    { id: 'line-02', speakerId: 'lucia', text: 'Hello, Alex!', startFrame: 150, endFrame: 240 },
  ],
};

assert.deepEqual(JSON.parse(JSON.stringify(validateEpisode(validEpisode))), []);
assert.equal(isValidEpisode(validEpisode), true);

const invalid = structuredClone(validEpisode);
invalid.width = 1919;
invalid.characters.push({ id: 'alex', name: 'Duplicate Alex', kind: 'boy' });
invalid.shots[1].startFrame = 250;
invalid.tracks[0].keyframes[1].frame = 0;
invalid.tracks[1].characterId = 'unknown';
invalid.dialogue[0].speakerId = 'ghost';
invalid.dialogue[0].audioFile = '../private.wav';
invalid.dialogue[1].endFrame = 1200;
const issues = validateEpisode(invalid);
const codes = new Set(issues.map((entry) => entry.code));
for (const expected of [
  'episode.even_dimension',
  'character.duplicate',
  'shot.overlap',
  'keyframe.order',
  'track.character_missing',
  'dialogue.speaker_missing',
  'dialogue.asset_path',
  'dialogue.duration',
]) assert.ok(codes.has(expected), 'missing validation issue: ' + expected);
assert.equal(isValidEpisode(invalid), false);
assert.equal(validateEpisode(null)[0].code, 'episode.object');

process.stdout.write('episode schema unit checks passed (valid and invalid episode fixtures)\\n');
