export type CubicBezier = readonly [number, number, number, number];

export type SpringToken = {
  stiffness: number;
  damping: number;
  mass: number;
};

export const duration = {
  instant: 100,
  quick: 150,
  standard: 250,
  emphasized: 400,
  long: 600,
  celebration: 900,
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  decelerate: [0.05, 0.7, 0.1, 1],
  accelerate: [0.3, 0, 0.8, 0.15],
  sheet: [0.32, 0.72, 0, 1],
  overshoot: [0.3, 1.5, 0.5, 1],
  linear: [0, 0, 1, 1],
} as const satisfies Record<string, CubicBezier>;

export const spring = {
  sheet: { stiffness: 250, damping: 27, mass: 1 },
  sheetOpen: { stiffness: 240, damping: 27, mass: 1 },
  sheetClose: { stiffness: 300, damping: 33, mass: 1 },
  snappy: { stiffness: 400, damping: 30, mass: 1 },
  bouncy: { stiffness: 300, damping: 15, mass: 1 },
  gentle: { stiffness: 120, damping: 20, mass: 1 },
} as const satisfies Record<string, SpringToken>;

export const pressScale = {
  button: 0.96,
  card: 0.98,
  icon: 0.9,
} as const;

export type DurationToken = keyof typeof duration;
export type EasingToken = keyof typeof easing;
export type SpringName = keyof typeof spring;
