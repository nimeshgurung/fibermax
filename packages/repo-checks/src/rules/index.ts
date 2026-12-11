import { maxLines } from './max-lines.rule';
import { moduleStructure } from './module-structure.rule';
import { noComments } from './no-comments.rule';
import { noMarkdown } from './no-markdown.rule';

export const repoRules = [noMarkdown, noComments, maxLines, moduleStructure];
