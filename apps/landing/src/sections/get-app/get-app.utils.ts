import { toQR } from 'toqr';

const PHONE = /iPhone|iPod|Android/i;
const IPAD = /iPad|Macintosh/i;

export function isPhone(userAgent: string, touchPoints: number): boolean {
  if (PHONE.test(userAgent)) return true;
  return IPAD.test(userAgent) && touchPoints > 1;
}

type QrShape = { size: number; path: string };

export function qrShape(text: string): QrShape {
  const cells = toQR(text);
  const size = Math.sqrt(cells.length);
  const squares: string[] = [];
  cells.forEach((dark, index) => {
    if (dark) squares.push(`M${String(index % size)} ${String(Math.floor(index / size))}h1v1h-1z`);
  });
  return { size, path: squares.join('') };
}
