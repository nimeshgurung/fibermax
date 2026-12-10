import { finds } from './errand.constants';

type HillOptions = {
  offset: number;
  baseY: number;
  amp: number;
  step: number;
  seed: number;
  width: number;
  bottom: number;
};

function noise(i: number, seed: number): number {
  const value = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function hillY(i: number, options: HillOptions): number {
  const lift = i % 2 === 0 ? 0.45 + 0.55 * noise(i, options.seed) : 0.12 * noise(i, options.seed);
  return options.baseY - options.amp * lift;
}

export function hillPath(options: HillOptions): string {
  const { offset, step, width, bottom } = options;
  const first = Math.floor((offset - step * 2) / step);
  const last = Math.ceil((offset + width + step * 2) / step);
  const startX = first * step - offset;
  let path = `M ${startX} ${bottom} L ${startX} ${hillY(first, options)}`;
  for (let i = first + 1; i <= last; i += 1) {
    const fromX = (i - 1) * step - offset;
    const toX = i * step - offset;
    const half = step / 2;
    path += ` C ${fromX + half} ${hillY(i - 1, options)} ${toX - half} ${hillY(i, options)} ${toX} ${hillY(i, options)}`;
  }
  return `${path} L ${last * step - offset} ${bottom} Z`;
}

export type FlowerSpot = {
  x: number;
  front: boolean;
  stage: number;
  petal: number;
  scale: number;
  lift: number;
};

function stageFor(x: number): number {
  const index = finds.findIndex((find) => x < find.x + 700);
  return index === -1 ? finds.length - 1 : index;
}

export const flowerSpots: readonly FlowerSpot[] = Array.from({ length: 42 }, (_, i) => {
  const x = -420 + i * 124 + noise(i, 3) * 60;
  const front = i % 2 === 1;
  return {
    x,
    front,
    stage: stageFor(x),
    petal: i % 4,
    scale: (front ? 1.25 : 0.8) * (0.8 + noise(i, 7) * 0.4),
    lift: front ? 130 + noise(i, 11) * 110 : 4 + noise(i, 13) * 14,
  };
});

export const bladeSpots: readonly (readonly [number, number, number])[] = [
  [-560, 880, -90],
  [-260, 620, 70],
  [1010, 940, 110],
  [1660, 980, -110],
  [1900, 720, 80],
  [2720, 900, 120],
  [2960, 640, -70],
  [4280, 960, -100],
  [4520, 700, 90],
];

export const pebbleSpots: readonly (readonly [number, number, number])[] = [
  [1540, 110, 46],
  [2620, 60, 28],
  [3060, 120, 50],
  [4120, 80, 36],
];
