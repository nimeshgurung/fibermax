import type { Rule } from '../violation';

const MARKDOWN = /\.(md|mdx|markdown)$/i;
const ALLOWED = new Set(['README.md']);

export const noMarkdown: Rule = {
  name: 'no-markdown',
  check: (files) =>
    files
      .filter((file) => MARKDOWN.test(file.path) && !ALLOWED.has(file.path))
      .map((file) => ({
        rule: 'no-markdown',
        path: file.path,
        detail: 'Markdown files are not allowed in this repository, except the root README.md.',
      })),
};
