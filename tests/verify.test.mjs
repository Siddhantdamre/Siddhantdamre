import test from 'node:test';
import assert from 'node:assert/strict';
import { evalLive, ciVerdict, scoreLedger, renderStatus, renderLedger, splice, S_BEGIN, S_END } from '../scripts/verify.mjs';

test('live check compares a published number within tolerance', () => {
  const j = { a: { b: 0.7951 } };
  assert.equal(evalLive({ expr: 'j.a.b', expect: 0.795, tol: 0.001 }, j).ok, true);
  assert.equal(evalLive({ expr: 'j.a.b', expect: 0.7, tol: 0.01 }, j).ok, false);
  assert.equal(evalLive({ expr: '"x"', expect: 1 }, j).ok, false);
});

test('CI verdict uses only the newest run of each workflow', () => {
  const runs = [
    { name: 'CI', status: 'completed', conclusion: 'success' },
    { name: 'CI', status: 'completed', conclusion: 'failure' },
    { name: 'pages', status: 'completed', conclusion: 'success' },
  ];
  assert.equal(ciVerdict(runs).ok, true);
  assert.equal(ciVerdict([{ name: 'CI', status: 'completed', conclusion: 'failure' }]).ok, false);
  assert.equal(ciVerdict([]).ok, null);
});

test('ledger score: hit rate and Brier score', () => {
  const s = scoreLedger([{ predictions: [{ confidence: 1, right: true }, { confidence: 0.5, right: false }, { confidence: null, right: true }] }]);
  assert.equal(s.n, 3); assert.equal(s.right, 2); assert.equal(s.withConf, 2);
  assert.ok(Math.abs(s.brier - 0.125) < 1e-12);
});

test('status and ledger blocks render and splice', () => {
  const r = [{ repo: 'x', name: 'X', ok: true, evidence: { ok: true }, demo: { ok: true }, ci: { ok: true, text: '1 workflow passing' }, live: [{ label: 'acc', ok: true, value: 0.8 }] }];
  const block = renderStatus(r, '2026-12-23');
  assert.match(block, /1 of 1 projects pass/);
  const out = splice(`a\n${S_BEGIN}\nold\n${S_END}\nb`, S_BEGIN, S_END, block);
  assert.ok(out.startsWith('a\n') && out.endsWith('\nb') && out.includes('0.8'));
  const t = [{ repo: 'x', test: 'T', source: 's.md', committed: 'abc', predictions: [{ claim: 'p', confidence: 0.6, outcome: 'o', right: false }] }];
  assert.match(renderLedger(t, scoreLedger(t), { x: true }), /0 of 1 predictions right/);
});
