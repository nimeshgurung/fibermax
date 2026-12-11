import { useMemo } from 'react';
import { qrShape } from './get-app.utils';

const QUIET = 2;

export function QrCode({ text, label }: { text: string; label: string }) {
  const { size, path } = useMemo(() => qrShape(text), [text]);
  const box = size + QUIET * 2;
  return (
    <svg
      className="ga-qr"
      viewBox={`${String(-QUIET)} ${String(-QUIET)} ${String(box)} ${String(box)}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
    >
      <rect x={-QUIET} y={-QUIET} width={box} height={box} />
      <path d={path} />
    </svg>
  );
}
