import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

test('skip builds only when the entire known range is docs or tests', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'build-scope-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args: string[]) => execFileSync('git', ['-c','user.name=Test','-c','user.email=test@example.test',...args], {cwd, encoding:'utf8'}).trim();
  const script = fileURLToPath(new URL('../../scripts/ignore-build.mjs', import.meta.url));
  const check = (ref: string) => spawnSync(process.execPath, [script], { cwd, env: { ...process.env, VERCEL_GIT_PREVIOUS_SHA: ref } }).status;
  function commit(path: string) {
    writeFileSync(join(cwd, path), path);
    git('add', '.');
    git('commit', '-qm', 'fixture');
    return git('rev-parse','HEAD');
  }
  git('init','-q');
  mkdirSync(join(cwd,'docs'));
  mkdirSync(join(cwd,'tests'));
  const initial = commit('code.ts');
  assert.equal(check(initial), 1);
  const docs = commit('docs/notes.md');
  commit('tests/check.ts');
  assert.equal(check(initial), 0);
  commit('runtime.ts');
  commit('README.md');
  assert.equal(check(docs), 1);
  assert.equal(check(''), 1);
  assert.equal(check('a'.repeat(40)), 1);
});
