const CSS_COMMENT = /\/\*[\s\S]*?\*\//g;
const HTML_COMMENT = /<!--[\s\S]*?-->/g;
const HASH_LINE = /^[ \t]*#(?!!)/gm;
const HASH_INLINE = /[ \t]{2,}#[ \t]/g;
const PYTHON_DOCSTRING = /^[ \t]*("""|''')/gm;
const JSON_COMMENT = /^[ \t]*\/\//gm;

function offsets(pattern: RegExp, text: string): number[] {
  return [...text.matchAll(pattern)].map((match) => match.index);
}

export function cssCommentOffsets(text: string): number[] {
  return offsets(CSS_COMMENT, text);
}

export function htmlCommentOffsets(text: string): number[] {
  return offsets(HTML_COMMENT, text);
}

export function hashCommentOffsets(text: string): number[] {
  return [...offsets(HASH_LINE, text), ...offsets(HASH_INLINE, text)];
}

export function pythonCommentOffsets(text: string): number[] {
  return [...hashCommentOffsets(text), ...offsets(PYTHON_DOCSTRING, text)];
}

export function jsonCommentOffsets(text: string): number[] {
  return offsets(JSON_COMMENT, text);
}
