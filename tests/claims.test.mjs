import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderBlock, spliceBlock, missingEvidence, extractLinks, BEGIN, END } from '../scripts/claims.mjs';

const claims = JSON.parse(readFileSync(new URL('../claims.json', import.meta.url), 'utf8'));

test('every claim names a repo, a finding and at least one evidence string', () => {
  for (const g of claims.groups) for (const c of g.claims) {
    assert.ok(c.repo && c.name && c.finding, JSON.stringify(c));
    assert.ok(Array.isArray(c.evidence) && c.evidence.length > 0, c.repo);
  }
});

test('README results block equals the rendered claims (run `render` after editing claims.json)', () => {
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  assert.equal(spliceBlock(readme, renderBlock(claims)), readme);
});

test('evidence matching is verbatim: a changed number is caught', () => {
  const c = { evidence: ['**0.48**', '| 1.44 |'] };
  assert.deepEqual(missingEvidence(c, 'x **0.48** y | 1.44 | z'), []);
  assert.deepEqual(missingEvidence(c, 'x **0.49** y | 1.44 | z'), ['**0.48**']);
});

test('pipes in a finding are escaped so the table cannot break', () => {
  const block = renderBlock({ groups: [{ title: 't', claims: [{ repo: 'r', name: 'n', finding: 'a | b', evidence: ['x'] }] }] });
  assert.ok(block.includes('a \\| b'));
  assert.ok(block.startsWith(BEGIN) && block.endsWith(END));
});

test('spliceBlock refuses a README without markers', () => {
  assert.throws(() => spliceBlock('no markers', 'x'));
});

test('extractLinks finds markdown and <img src> links, deduplicated', () => {
  const md = '[a](https://a.example/x) [b](https://a.example/x) <img src="https://b.example/y.svg" />';
  assert.deepEqual(extractLinks(md), ['https://a.example/x', 'https://b.example/y.svg']);
});
