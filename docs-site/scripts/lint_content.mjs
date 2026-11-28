// Nimbus currently lints MDX only. Fail rather than silently skip future Markdown pages.
import { readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

async function check(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await check(path);
    else if (entry.name.endsWith('.md')) throw new Error(`${path}: use MDX so Nimbus can lint this page`);
  }
}
await check('src/content/docs');
for (const rule of ['description-required', 'code-block-lang', 'heading-hierarchy', 'duplicate-heading-text', 'single-h1', 'frontmatter-shape']) {
  const run = spawnSync('nimbus-docs', ['lint', '--rule', `nimbus/${rule}`], { stdio: 'inherit', shell: false });
  if (run.error) throw run.error;
  if (run.status !== 0) process.exit(run.status ?? 1);
}
