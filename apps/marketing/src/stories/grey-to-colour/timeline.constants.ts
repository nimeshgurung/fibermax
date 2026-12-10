export type Levels = {
  sky: number;
  land: number;
  bloom: number;
  dusk: number;
  fade: number;
  night: number;
};

type ColourEvent = {
  kind: 'paint' | 'drift';
  start: number;
  duration: number;
  to: Partial<Levels>;
};

export type MaxPose = 'idle' | 'open' | 'joy' | 'tired';

export type FoodKind = 'oats' | 'lentils' | 'berries' | 'beans';

export const beats = {
  breakfast: 96,
  lunch: 186,
  dipStart: 258,
  snack: 350,
  dinner: 440,
  nightStart: 516,
  endCard: 606,
  total: 696,
} as const;

export const dawnLevels: Levels = { sky: 0, land: 0, bloom: 0, dusk: 0, fade: 1, night: 0 };

export const colourEvents: readonly ColourEvent[] = [
  { kind: 'paint', start: beats.breakfast, duration: 64, to: { sky: 1 } },
  { kind: 'paint', start: beats.lunch, duration: 64, to: { land: 1 } },
  { kind: 'drift', start: beats.dipStart + 6, duration: 56, to: { fade: 0.32 } },
  { kind: 'paint', start: beats.snack, duration: 70, to: { fade: 1, bloom: 1 } },
  { kind: 'paint', start: beats.dinner, duration: 64, to: { dusk: 1 } },
  { kind: 'drift', start: beats.nightStart, duration: 64, to: { night: 1 } },
];

export const meals: readonly { kind: FoodKind; eat: number }[] = [
  { kind: 'oats', eat: beats.breakfast },
  { kind: 'lentils', eat: beats.lunch },
  { kind: 'berries', eat: beats.snack },
  { kind: 'beans', eat: beats.dinner },
];

export const poseCues: readonly (readonly [number, MaxPose])[] = [
  [0, 'tired'],
  [beats.breakfast - 20, 'open'],
  [beats.breakfast + 22, 'idle'],
  [beats.lunch - 20, 'open'],
  [beats.lunch + 10, 'joy'],
  [beats.dipStart + 14, 'tired'],
  [beats.snack - 20, 'open'],
  [beats.snack + 10, 'joy'],
  [beats.dinner - 20, 'open'],
  [beats.dinner + 10, 'joy'],
];

export const hopCues: readonly (readonly [start: number, hops: number, height: number])[] = [
  [beats.lunch + 12, 2, 70],
  [beats.snack + 12, 3, 120],
  [beats.dinner + 12, 2, 90],
];

export const timeLabels: readonly (readonly [start: number, end: number, text: string])[] = [
  [0, beats.breakfast + 40, '7 am'],
  [beats.lunch - 34, beats.dipStart - 6, '1 pm'],
  [beats.dipStart, beats.snack + 20, '3 pm'],
  [beats.nightStart + 20, beats.endCard - 4, '10 pm'],
];

export const endCopy = { title: 'FiberMax', line: 'Every bite of fibre adds colour.' } as const;

export const stageSize = { width: 1080, height: 1920 } as const;

export const maxLayout = { size: 780, centerX: 540, top: 690, belly: 1110 } as const;
