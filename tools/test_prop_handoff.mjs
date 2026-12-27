import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = fs.readFileSync(new URL('../src/animation/prop-handoff.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const sandbox = { exports: {} };
vm.runInNewContext(compiled, sandbox, { filename: 'prop-handoff.cjs' });
const { getHandoffPose } = sandbox.exports;

const before = getHandoffPose(179);
const pickup = getHandoffPose(180);
const middle = getHandoffPose(225);
const receive = getHandoffPose(270);
const after = getHandoffPose(271);
assert.equal(before.visible, false);
assert.equal(pickup.visible, true);
assert.equal(pickup.x, 790);
assert.equal(middle.x, 960);
assert.equal(middle.y, 390);
assert.equal(receive.x, 1120);
assert.equal(receive.opacity, 0);
assert.equal(after.visible, false);
assert.ok(getHandoffPose(202).x > 790 && getHandoffPose(202).x < 960);
assert.throws(() => getHandoffPose(10, 20, 20, 30), /strictly increasing/);
assert.throws(() => getHandoffPose(Number.NaN), /finite/);

process.stdout.write('prop handoff unit checks passed (synthetic frame fixtures)\\n');
