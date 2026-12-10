import ts from 'typescript';

function collect(text: string, node: ts.Node, found: Set<number>): void {
  if (node.kind !== ts.SyntaxKind.JsxText) {
    const ranges = [
      ...(ts.getLeadingCommentRanges(text, node.pos) ?? []),
      ...(ts.getTrailingCommentRanges(text, node.pos) ?? []),
    ];
    for (const range of ranges) {
      found.add(range.pos);
    }
  }
  for (const child of node.getChildren()) {
    collect(text, child, found);
  }
}

export function scriptCommentOffsets(text: string, fileName: string): number[] {
  const kind = /\.(tsx|jsx)$/.test(fileName) ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const source = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true, kind);
  const found = new Set<number>();
  collect(text, source, found);
  return [...found].filter((offset) => !(offset === 0 && text.startsWith('#!')));
}
