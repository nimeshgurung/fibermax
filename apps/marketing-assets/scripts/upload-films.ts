import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { mediaFiles } from '../src/shared/catalogue';

const renders = resolve(import.meta.dirname, '../../marketing/out');

for (const file of mediaFiles.filter((name) => name.endsWith('.mp4'))) {
  const result = spawnSync(
    'npx',
    [
      '-y',
      'wrangler@latest',
      'r2',
      'object',
      'put',
      `fibermax-films/${file}`,
      '--file',
      join(renders, file),
      '--content-type',
      'video/mp4',
      '--remote',
    ],
    { stdio: 'inherit' },
  );
  if (result.status !== 0) process.exit(result.status ?? 1);
}
