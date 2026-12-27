import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

// Load the production TypeScript module without adding a test-runner dependency.
const source = fs.readFileSync(new URL('../src/animation/visemes.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const sandbox = { exports: {}, require: () => ({}) };
vm.runInNewContext(compiled, sandbox, { filename: 'visemes.cjs' });
const { phonemeToMouthShape, phonemesToMouthCues, alignmentToMouthCues } = sandbox.exports;

assert.equal(phonemeToMouthShape('ˈaː'), 'wide');
assert.equal(phonemeToMouthShape('m'), 'closed');
assert.equal(phonemeToMouthShape('f'), 'teeth');
assert.equal(phonemeToMouthShape('oʊ'), 'round');
assert.equal(phonemeToMouthShape(' ʃ '), 'small');

const cues = phonemesToMouthCues([
  { phoneme: 'a', startMs: 200, endMs: 260 },
  { phoneme: 'm', startMs: 0, endMs: 100 },
  { phoneme: 'invalid', startMs: 300, endMs: 300 },
  { phoneme: 'bad', startMs: -10, endMs: 20 },
  { phoneme: 'o', startMs: Number.NaN, endMs: 500 },
], 30, 12);
assert.deepEqual(JSON.parse(JSON.stringify(cues)), [
  { frame: 12, shape: 'closed' },
  { frame: 18, shape: 'wide' },
  { frame: 20, shape: 'closed' },
]);

assert.deepEqual(JSON.parse(JSON.stringify(phonemesToMouthCues([], 30, 0))), []);
assert.throws(() => phonemesToMouthCues([], 0), /fps/);
assert.throws(() => phonemesToMouthCues([], 30, -1), /offsetFrames/);
assert.deepEqual(
  JSON.parse(JSON.stringify(alignmentToMouthCues({ phonemes: [{ phoneme: 'p', startMs: 100, endMs: 200 }] }, 25, 5))),
  [{ frame: 8, shape: 'closed' }, { frame: 10, shape: 'closed' }],
);

process.stdout.write('visemes unit checks passed (synthetic timestamp fixtures)\\n');
