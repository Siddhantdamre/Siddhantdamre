#!/usr/bin/env node
// Keeps the profile README honest.
//
//   node scripts/claims.mjs render          rewrite the results block in README.md from claims.json
//   node scripts/claims.mjs check           README block is up to date, and every evidence string
//                                           appears verbatim in its repo's README.md on main
//   node scripts/claims.mjs check --links   also check every http(s) link in README.md and PORTFOLIO.md
//   --local <dir>                           read <dir>/<repo> clones (git show origin/HEAD:README.md)
//                                           instead of fetching from GitHub
//
// Node 18+, no dependencies.
import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OWNER = 'Siddhantdamre';
export const BEGIN = '<!-- results:begin (generated from claims.json by scripts/claims.mjs; do not edit by hand) -->';
export const END = '<!-- results:end -->';

const esc = (s) => s.replace(/\|/g, '\\|');

export function renderBlock(claims) {
  const out = [BEGIN, ''];
  for (const g of claims.groups) {
    out.push(`### ${g.title}`, '', '| Project | Finding | Try it |', '| --- | --- | --- |');
    for (const c of g.claims) {
      const repo = `https://github.com/${OWNER}/${c.repo}`;
      const demo = c.demo ? `[demo](${c.demo})` : `[repo](${repo})`;
      out.push(`| [${c.name}](${repo}) | ${esc(c.finding)} | ${demo} |`);
    }
    out.push('');
  }
  out.push(END);
  return out.join('\n');
}

export function spliceBlock(readme, block) {
  const a = readme.indexOf(BEGIN), b = readme.indexOf(END);
  if (a < 0 || b < a) throw new Error('README.md has no results markers');
  return readme.slice(0, a) + block + readme.slice(b + END.length);
}

// Returns the evidence strings that do NOT occur in the source text.
export function missingEvidence(claim, sourceText) {
  return claim.evidence.filter((e) => !sourceText.includes(e));
}

export function extractLinks(md) {
  const re = /\]\((https?:\/\/[^)\s]+)\)|src="(https?:\/\/[^"]+)"/g;
  const set = new Set();
  for (const m of md.matchAll(re)) set.add(m[1] || m[2]);
  return [...set];
}

async function sourceReadme(repo, localDir) {
  if (localDir) {
    return execFileSync('git', ['-C', path.join(localDir, repo), 'show', 'origin/HEAD:README.md'], { encoding: 'utf8' });
  }
  const url = `https://raw.githubusercontent.com/${OWNER}/${repo}/HEAD/README.md`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.text();
}

async function linkStatus(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(url, { method, redirect: 'follow' });
      if (r.status < 400 || method === 'GET') return r.status;
    } catch (e) {
      if (method === 'GET') return String(e.cause?.code || e.message);
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];
  const li = args.indexOf('--local');
  const localDir = li >= 0 ? path.resolve(args[li + 1]) : null;
  const claims = JSON.parse(await readFile(path.join(ROOT, 'claims.json'), 'utf8'));
  const readmePath = path.join(ROOT, 'README.md');
  const readme = await readFile(readmePath, 'utf8');
  const block = renderBlock(claims);

  if (cmd === 'render') {
    await writeFile(readmePath, spliceBlock(readme, block));
    console.log('README.md results block rewritten');
    return;
  }
  if (cmd !== 'check') {
    console.error('usage: node scripts/claims.mjs render | check [--links] [--local <dir>]');
    process.exit(2);
  }

  let failures = 0;
  if (spliceBlock(readme, block) !== readme) {
    console.log('FAIL README.md results block is stale: run `node scripts/claims.mjs render`');
    failures++;
  }
  for (const g of claims.groups) {
    for (const c of g.claims) {
      let text;
      try {
        text = await sourceReadme(c.repo, localDir);
      } catch (e) {
        console.log(`FAIL ${c.repo}: cannot read README (${e.message.split('\n')[0]})`);
        failures++;
        continue;
      }
      const miss = missingEvidence(c, text);
      if (miss.length) {
        failures++;
        for (const m of miss) console.log(`FAIL ${c.repo}: evidence not found in README on main: ${JSON.stringify(m)}`);
      } else {
        console.log(`ok   ${c.repo} (${c.evidence.length} evidence strings)`);
      }
    }
  }
  if (args.includes('--links')) {
    const portfolio = await readFile(path.join(ROOT, 'PORTFOLIO.md'), 'utf8');
    const links = [...new Set([...extractLinks(readme), ...extractLinks(portfolio)])];
    // Third-party image cards are decorative and rate-limited; a failure there is not a broken claim.
    // Links into this repo itself (its own workflow and badge) only exist once it is pushed,
    // and GitHub renders them from the same commit, so they are not checked.
    const decorative = /readme-typing-svg|github-readme-stats|github-readme-activity-graph|img\.shields\.io|github\.com\/Siddhantdamre\/Siddhantdamre\//;
    for (const url of links.filter((u) => !decorative.test(u))) {
      const s = await linkStatus(url);
      if (typeof s === 'number' && s < 400) continue;
      console.log(`FAIL link ${url}: ${s}`);
      failures++;
    }
    console.log(`checked ${links.length} links`);
  }
  console.log(failures ? `${failures} failure(s)` : 'all claims backed');
  process.exit(failures ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
