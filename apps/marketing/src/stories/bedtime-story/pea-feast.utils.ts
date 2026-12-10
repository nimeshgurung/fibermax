import type { Member } from '../../shared/film';
import { beats } from './timeline.data';

export const clusters = [
  { x: 260, y: 640 },
  { x: 820, y: 600 },
  { x: 210, y: 1090 },
  { x: 870, y: 1060 },
] as const;

const ring = [
  [0, -112],
  [108, -8],
  [-106, 18],
  [12, 112],
] as const;

const extra = [
  [-84, -190],
  [116, 150],
] as const;

export const FALL = 22;

export function clusterMembers(index: number): { resident: Member[]; newcomers: Member[] } {
  const centre = clusters[index] ?? clusters[0];
  const at = (beats.peas[index] ?? beats.peas[0]) + FALL;
  const make = (dx: number, dy: number, k: number, arrive?: number): Member => ({
    x: centre.x + dx,
    y: centre.y + dy,
    shape: (index * 3 + k * 2) % 10,
    family: (index * 2 + k) % 8,
    size: 5.4,
    angle: (k * 50 + index * 20) % 90,
    arrive,
  });
  return {
    resident: ring.map(([dx, dy], k) => make(dx, dy, k)),
    newcomers: extra.map(([dx, dy], k) => make(dx, dy, k + 4, at + 4 + k * 5)),
  };
}
