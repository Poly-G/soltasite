import { execFileSync } from 'node:child_process';

// Vercel ignores the build on exit 0. Build on uncertain history, manual
// redeploys, new branches and any change outside the explicit allowlist.
function shouldSkip() {
  const previous = process.env.VERCEL_GIT_PREVIOUS_SHA;
  if (!previous || !/^[a-f0-9]{40}$/.test(previous)) return false;
  try {
    const diff = execFileSync('git', ['diff', '--no-renames', '--name-only', '-z', previous, 'HEAD', '--'], { encoding: 'utf8' });
    const paths = diff.split('\0').filter(Boolean);
    return paths.length > 0 && paths.every(path =>
      path === 'README.md' || path === 'AGENTS.md' || path.startsWith('docs/') || path.startsWith('tests/')
    );
  } catch { return false; }
}

if (shouldSkip()) {
  console.log('Only documentation or tests changed since the previous deployment.');
  process.exitCode = 0;
} else {
  process.exitCode = 1;
}
