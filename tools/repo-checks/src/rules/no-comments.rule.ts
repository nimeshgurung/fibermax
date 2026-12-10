import { htmlDocumentCommentOffsets } from '../comments/html-comments';
import { scriptCommentOffsets } from '../comments/script-comments';
import {
  cssCommentOffsets,
  hashCommentOffsets,
  jsonCommentOffsets,
  pythonCommentOffsets,
} from '../comments/text-comments';
import type { RepoFile, Rule, Violation } from '../violation';

type Detector = (text: string, path: string) => number[];

const DETECTORS: readonly (readonly [RegExp, Detector])[] = [
  [/\.(ts|tsx|js|jsx|mjs|cjs)$/, scriptCommentOffsets],
  [/\.css$/, cssCommentOffsets],
  [/\.html?$/, htmlDocumentCommentOffsets],
  [/\.py$/, pythonCommentOffsets],
  [/\.(sh|ya?ml|toml)$|(^|\/)\.[a-z]*ignore$|^\.githooks\//, hashCommentOffsets],
  [/\.jsonc?$/, jsonCommentOffsets],
];

function lineOf(text: string, offset: number): number {
  return text.slice(0, offset).split('\n').length;
}

const TOOL_GENERATED_MARKER = /^\S*\s*@generated\b/;

function isToolGenerated(file: RepoFile): boolean {
  const firstLine = file.text.split('\n').find((line) => line.trim() !== '') ?? '';
  return TOOL_GENERATED_MARKER.test(firstLine);
}

function violationsFor(file: RepoFile): Violation[] {
  if (isToolGenerated(file)) return [];
  const detector = DETECTORS.find(([pattern]) => pattern.test(file.path))?.[1];
  if (!detector) return [];
  return detector(file.text, file.path).map((offset) => ({
    rule: 'no-comments',
    path: `${file.path}:${lineOf(file.text, offset)}`,
    detail: 'Comments are not allowed. Name things so the code explains itself.',
  }));
}

export const noComments: Rule = {
  name: 'no-comments',
  check: (files) => files.flatMap(violationsFor),
};
