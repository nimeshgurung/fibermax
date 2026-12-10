export type CubicBezier = readonly [number, number, number, number];

export type SpringToken = {
  stiffness: number;
  damping: number;
  mass: number;
};

export const duration = {
  instant: 100,
  quick: 150,
  brief: 200,
  standard: 250,
  moderate: 350,
  emphasized: 450,
  long: 550,
  travel: 700,
  celebration: 900,
} as const;

export const ambientDuration = {
  pulse: 2500,
  breathe: 3200,
  breatheTired: 4800,
  drift: 6500,
  glow: 48000,
} as const;

export const stagger = {
  tight: 50,
  standard: 80,
  relaxed: 120,
  beat: 230,
} as const;

export const approachRate = {
  gentle: 2.2,
  steady: 5,
  brisk: 8,
  quick: 13,
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  decelerate: [0.2, 0.85, 0.3, 1],
  accelerate: [0.5, 0, 0.75, 0.35],
  sheet: [0.32, 0.72, 0, 1],
  travel: [0.45, 0, 0.55, 1],
  settle: [0.3, 1.25, 0.45, 1],
  overshoot: [0.3, 1.45, 0.5, 1],
  pop: [0.3, 1.65, 0.5, 1],
  linear: [0, 0, 1, 1],
} as const satisfies Record<string, CubicBezier>;

export const spring = {
  sheet: { stiffness: 250, damping: 27, mass: 1 },
  sheetOpen: { stiffness: 240, damping: 27, mass: 1 },
  sheetClose: { stiffness: 300, damping: 33, mass: 1 },
  snappy: { stiffness: 400, damping: 30, mass: 1 },
  bouncy: { stiffness: 340, damping: 25, mass: 1 },
  gentle: { stiffness: 230, damping: 23, mass: 1 },
  squash: { stiffness: 320, damping: 14, mass: 1 },
  float: { stiffness: 5, damping: 3.1, mass: 1 },
} as const satisfies Record<string, SpringToken>;

export const pressScale = {
  button: 0.96,
  card: 0.98,
  icon: 0.9,
} as const;

export type DurationToken = keyof typeof duration;
export type AmbientDurationToken = keyof typeof ambientDuration;
export type ApproachRateToken = keyof typeof approachRate;
export type EasingToken = keyof typeof easing;
export type SpringName = keyof typeof spring;
