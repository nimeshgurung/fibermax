type MaxPose = 'idle' | 'open' | 'joy' | 'tired';

export type MaxMove =
  | 'idle'
  | 'waitHopeful'
  | 'cheer'
  | 'dance'
  | 'munch'
  | 'doze'
  | 'wake'
  | 'wave'
  | 'bow'
  | 'spin'
  | 'duck'
  | 'conduct'
  | 'hop'
  | 'trophy'
  | 'talk';

export type Pair = readonly [number, number];

export type RigParams = {
  real: number;
  turn: number;
  blur: number;
  a: MaxPose;
  b: MaxPose;
  mix: number;
  lift: number;
  shift: number;
  bend: number;
  mouth: number;
  mouthW: number;
  mouthSrc: number;
  puff: number;
  sq: Pair;
  ear: Pair;
  look: Pair;
  lid: Pair;
  lidLow: Pair;
  gulp: Pair;
};

export type Spring = { x: number; v: number; t: number; k: number; c: number };

export type Body = {
  lift: number;
  lv: number;
  air: boolean;
  sq: Spring;
  bend: Spring;
  ears: readonly [Spring, Spring];
  lx: Spring;
  ly: Spring;
  fired: Set<number>;
};

export type MoveState = { body: Body; prev: number };

export type MoveStep = (state: MoveState, t: number) => Partial<RigParams>;

export type MoveSpec = {
  seconds: number;
  loop: boolean;
  step: MoveStep;
};
