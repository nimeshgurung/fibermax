import type { Member } from '../../shared/film';

const spots = [
  [330, 670],
  [560, 610],
  [770, 700],
  [260, 910],
  [470, 850],
  [700, 920],
  [850, 1010],
  [360, 1120],
  [600, 1090],
  [800, 1230],
  [280, 1310],
  [520, 1300],
] as const;

export function storyCrowd(from: number): Member[] {
  return spots.map(([x, y], i) => ({
    x,
    y,
    shape: (i * 7) % 10,
    family: i % 8,
    arrive: from + i * 5,
    size: 6.4,
    angle: (i * 37) % 60,
  }));
}
