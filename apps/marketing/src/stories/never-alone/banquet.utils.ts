import { lerp } from '@fibermax/design-system/tokens';
import type { Drop, Member } from '../../shared/film';

export const table = { nearY: 1520, nearHalf: 370, farY: 720, farHalf: 150, centre: 540 };

const SEATS = [0.06, 0.22, 0.38, 0.54, 0.7, 0.86];
const LATE = [1, 1.14, 1.28];

export function edge(depth: number, side: -1 | 1, reach: number) {
  const far = lerp(table.farY, table.farY - 200, reach);
  const y = lerp(table.nearY, far, depth / (1 + reach * 0.3));
  const half = lerp(table.nearHalf, table.farHalf * (1 - reach * 0.2), depth / (1 + reach * 0.3));
  return { x: table.centre + side * half, y, scale: lerp(1, 0.42, depth / 1.3) };
}

export function guests(join: number): Member[] {
  const seats = [
    ...SEATS.map((depth) => ({ depth, arrive: undefined as number | undefined })),
    ...LATE.map((depth, i) => ({ depth, arrive: join + i * 9 })),
  ];
  return seats.flatMap(({ depth, arrive }, i) =>
    ([-1, 1] as const).map((side) => {
      const seat = edge(depth, side, 1);
      return {
        x: seat.x + side * 62 * seat.scale,
        y: seat.y - 50 * seat.scale,
        shape: (i * 3 + (side + 1)) % 10,
        family: (i * 2 + (side + 1) / 2) % 8,
        size: 7.4 * seat.scale,
        arrive: arrive === undefined ? undefined : arrive + (side + 1) * 3,
      };
    }),
  );
}

export function plates() {
  return SEATS.flatMap((depth) =>
    ([-1, 1] as const).map((side) => {
      const seat = edge(depth, side, 1);
      return { x: seat.x - side * 90 * seat.scale, y: seat.y, scale: seat.scale };
    }),
  );
}

export function feast(from: number): Drop[] {
  const foods = ['chickpea', 'seeds', 'chickpea', 'seeds', 'chickpea', 'seeds'] as const;
  return plates().map((plate, i) => ({
    food: foods[i % foods.length] ?? 'chickpea',
    family: i % 2 === 0 ? 2 : 5,
    at: from + i * 3,
    x: plate.x,
    land: plate.y - 10,
  }));
}
