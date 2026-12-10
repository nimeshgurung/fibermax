import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { listRepoFiles } from './repo-files';
import { maxLines } from './rules/max-lines.rule';
import { moduleStructure } from './rules/module-structure.rule';
import { noComments } from './rules/no-comments.rule';
import { noMarkdown } from './rules/no-markdown.rule';
import type { RepoFile } from './violation';

const BINARY = /\.(png|jpg|jpeg|webp|gif|ico|ttf|otf|woff2?|lockb)$/i;
const RULES = [noMarkdown, noComments, maxLines, moduleStructure];

const root = resolve(import.meta.dir, '../../..');
const files: RepoFile[] = listRepoFiles(root).map((path) => ({
  path,
  text: BINARY.test(path) ? '' : readFileSync(`${root}/${path}`, 'utf8'),
}));

const violations = RULES.flatMap((rule) => rule.check(files));
for (const violation of violations) {
  console.error(`${violation.rule}  ${violation.path}  ${violation.detail}`);
}
console.log(`repo-checks: ${files.length} files, ${violations.length} problems`);
process.exit(violations.length > 0 ? 1 : 0);
