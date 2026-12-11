export type CubicBezier = readonly [number, number, number, number];

export type SpringStepping = {
  maxStep: number;
  substep: number;
  restDisplacement: number;
  restSpeed: number;
};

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
  pop: 380,
  slide: 500,
  stretch: 220,
  reveal: 420,
  flight: 560,
  hold: 1800,
  glance: 120,
  flip: 230,
  shift: 280,
  swap: 300,
  rise: 380,
  unveil: 460,
  burst: 560,
  tally: 800,
  pause: 650,
  linger: 1100,
  snap: 140,
  dismiss: 190,
  nudge: 260,
  fill: 600,
  expand: 360,
  bloom: 480,
} as const;

export const ambientDuration = {
  pulse: 2500,
  breathe: 3200,
  drift: 6500,
  glow: 48000,
  dots: 1050,
  bob: 1100,
  ring: 1800,
  sway: 2400,
  halo: 2600,
} as const;

export const stagger = {
  tight: 50,
  standard: 80,
  relaxed: 120,
  beat: 230,
  cascade: 45,
  ripple: 90,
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
  springy: [0.3, 1.4, 0.5, 1],
  bounce: [0.3, 1.5, 0.5, 1],
  snap: [0.3, 1.6, 0.5, 1],
  reveal: [0.3, 1.1, 0.4, 1],
  glide: [0.2, 0.8, 0.3, 1],
  slide: [0.3, 1.32, 0.45, 1],
  knob: [0.3, 1.45, 0.45, 1],
  turn: [0.3, 1.5, 0.45, 1],
  stretch: [0.3, 1.3, 0.5, 1],
  cssEase: [0.25, 0.1, 0.25, 1],
  cssEaseIn: [0.42, 0, 1, 1],
  cssEaseOut: [0, 0, 0.58, 1],
  cssEaseInOut: [0.42, 0, 0.58, 1],
  burst: [0.3, 0.7, 0.4, 1],
  arrive: [0.3, 1, 0.3, 1],
  unfold: [0.25, 0.8, 0.3, 1],
  fold: [0.5, 0, 0.75, 0.3],
  flipAway: [0.5, 0, 0.8, 0.4],
  fill: [0.3, 1.2, 0.5, 1],
  lensOpen: [0.3, 1.25, 0.4, 1],
  lensClose: [0.5, 0, 0.7, 0.4],
  guide: [0.3, 1.5, 0.4, 1],
  popStrong: [0.3, 1.7, 0.45, 1],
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
  islandOpen: { stiffness: 300, damping: 25, mass: 1 },
  islandThink: { stiffness: 430, damping: 30, mass: 1 },
  islandClose: { stiffness: 440, damping: 36, mass: 1 },
  islandMorph: { stiffness: 320, damping: 27, mass: 1 },
  pillListen: { stiffness: 340, damping: 24, mass: 1 },
  pillRest: { stiffness: 380, damping: 30, mass: 1 },
  pillMini: { stiffness: 420, damping: 30, mass: 1 },
  pillUnmini: { stiffness: 340, damping: 25, mass: 1 },
  collapse: { stiffness: 320, damping: 36, mass: 1 },
} as const satisfies Record<string, SpringToken>;

export const springStepping = {
  frame: { maxStep: 0.034, substep: 0, restDisplacement: 0.4, restSpeed: 4 },
  sheet: { maxStep: 0.034, substep: 0, restDisplacement: 0.3, restSpeed: 2 },
  fine: { maxStep: 0.05, substep: 1 / 240, restDisplacement: 0.25, restSpeed: 4 },
} as const satisfies Record<string, SpringStepping>;

export const choreography = {
  listenLead: 260,
  wordGap: 150,
  wordJitter: 130,
  afterWords: 480,
  thinking: 900,
  thinkReveal: 110,
  cardReveal: 220,
  cardRevealAgain: 70,
  heightLag: 45,
  contentOff: 120,
  morphOut: 170,
  morphIn: 260,
  morphLead: 80,
  morphSettle: 360,
  answerLead: 260,
  tagFade: 150,
  mull: 800,
  focusLead: 200,
} as const;

export const mascotBlink = {
  firstAfter: 2000,
  shut: 130,
  gapMin: 1600,
  gapSpread: 2400,
} as const;

export const feedingBeats = {
  mouthOpen: 170,
  beadFlight: 540,
  swallow: 230,
  chew: 260,
  rest: 240,
  plusFlight: 950,
  joyEcho: 520,
  cheer: 1250,
  sulk: 1100,
  settle: 700,
  reactionHold: 3200,
  pokeHold: 1700,
  chipPop: 350,
  chipFade: 200,
  chipTravel: 500,
  chipBeat: 230,
  rowArrive: 600,
  rowOpen: 350,
  squiggleFill: 600,
  bump: 400,
} as const;

export const lensBeats = {
  open: 520,
  close: 320,
  appear: 200,
  seek: 750,
  found: 1750,
  guide: 500,
  guideFade: 300,
  flash: 500,
  flashHold: 360,
  dim: 450,
  lift: 600,
  gloss: 750,
  glossDelay: 120,
  ring: 700,
  chipsHold: 650,
  park: 620,
  land: 700,
  settle: 460,
  drift: 6500,
  hint: 200,
  backdrop: 320,
} as const;

export const pressScale = {
  button: 0.96,
  card: 0.98,
  icon: 0.9,
  tile: 0.95,
  pill: 0.97,
  mini: 0.94,
  plant: 0.92,
} as const;

export type DurationToken = keyof typeof duration;
export type AmbientDurationToken = keyof typeof ambientDuration;
export type ApproachRateToken = keyof typeof approachRate;
export type EasingToken = keyof typeof easing;
export type SpringName = keyof typeof spring;
export type SpringSteppingName = keyof typeof springStepping;
export type ChoreographyToken = keyof typeof choreography;
