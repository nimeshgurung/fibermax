type ByteRange = { start: number; end: number };

const RANGE = /^bytes=(\d*)-(\d*)$/;

export function byteRange(header: string | null | undefined, size: number): ByteRange | null {
  const match = RANGE.exec(header ?? '');
  const from = match?.[1] ?? '';
  const to = match?.[2] ?? '';
  if (from === '' && to === '') return null;
  if (from === '') return { start: Math.max(0, size - Number(to)), end: size - 1 };
  return { start: Number(from), end: to === '' ? size - 1 : Math.min(Number(to), size - 1) };
}

export const contentRange = ({ start, end }: ByteRange, size: number) =>
  `bytes ${String(start)}-${String(end)}/${String(size)}`;
