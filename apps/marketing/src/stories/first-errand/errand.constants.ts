export type FoodKind = 'oats' | 'beans' | 'berries' | 'leaf';

export type Find = {
  kind: FoodKind;
  x: number;
  at: number;
};

export const berryX = 3350;

export const finds: readonly Find[] = [
  { kind: 'oats', x: 1290, at: 128 },
  { kind: 'beans', x: 2350, at: 224 },
  { kind: 'berries', x: berryX, at: 418 },
  { kind: 'leaf', x: 3900, at: 484 },
];

export const beats = {
  total: 720,
  whipStart: 510,
  whipEnd: 536,
  homeArrive: 576,
  proud: 580,
  endCard: 636,
  flight: 26,
} as const;

export const world = {
  door: 200,
  doorRadius: 250,
  homeCamera: -80,
  homeStop: 620,
  homeEntry: 1280,
  maxScreen: 420,
  berryLift: 830,
} as const;

export type ErrandLayout = {
  width: number;
  height: number;
  groundY: number;
  maxSize: number;
  trayY: number;
  captionTop: number;
};

export function errandLayout(width: number, height: number): ErrandLayout {
  const tall = height > 1600;
  return {
    width,
    height,
    groundY: Math.round(height * 0.78),
    maxSize: tall ? 600 : 500,
    trayY: height - (tall ? 210 : 128),
    captionTop: tall ? 250 : 72,
  };
}
