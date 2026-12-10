import { scriptCommentOffsets } from './script-comments';
import { cssCommentOffsets, htmlCommentOffsets } from './text-comments';

const BLOCK = /<(script|style)\b[^>]*>([\s\S]*?)<\/\1>/g;

export function htmlDocumentCommentOffsets(text: string): number[] {
  const found = [...htmlCommentOffsets(text.replace(BLOCK, (block) => ' '.repeat(block.length)))];
  for (const match of text.matchAll(BLOCK)) {
    const [whole, tag, body] = match;
    if (body === undefined || tag === undefined) continue;
    const start = match.index + whole.indexOf(body);
    const inner =
      tag === 'script' ? scriptCommentOffsets(body, 'inline.js') : cssCommentOffsets(body);
    found.push(...inner.map((offset) => start + offset));
  }
  return found;
}
