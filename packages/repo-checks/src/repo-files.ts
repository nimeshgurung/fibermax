import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

export function listRepoFiles(root: string): string[] {
  const output = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard', '-z'],
    { cwd: root, encoding: 'utf8' },
  );
  return output
    .split('\0')
    .filter((path) => path.length > 0)
    .filter((path) => existsSync(`${root}/${path}`));
}
