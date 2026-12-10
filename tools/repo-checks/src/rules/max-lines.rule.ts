import type { Rule } from '../violation';

const MAX_LINES = 400;

const EXEMPT = [/^prototype\//, /^bun\.lock$/, /\.(png|jpg|jpeg|webp|ttf|otf|gif|ico)$/i];

export const maxLines: Rule = {
  name: 'max-lines',
  check: (files) =>
    files
      .filter((file) => !EXEMPT.some((pattern) => pattern.test(file.path)))
      .map((file) => ({ file, lines: file.text.split('\n').length }))
      .filter(({ lines }) => lines > MAX_LINES)
      .map(({ file, lines }) => ({
        rule: 'max-lines',
        path: file.path,
        detail: `${lines} lines; the limit is ${MAX_LINES}. Split it into modules.`,
      })),
};
