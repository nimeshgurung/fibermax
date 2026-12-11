export type RigKick = { at: number; delay: number; impulse: number };

export type RigState = {
  clock: number;
  squash: number;
  squashV: number;
  bend: number;
  bendV: number;
  earLeft: number;
  earLeftV: number;
  earRight: number;
  earRightV: number;
  lookX: number;
  lookXV: number;
  lookY: number;
  lookYV: number;
  lookToX: number;
  lookToY: number;
  nextLook: number;
  blinkAt: number;
  nextBlink: number;
  nextFlick: number;
  pose: number;
  energy: number;
  chewFrom: number;
  chewTo: number;
  chewSeen: number;
  airborne: boolean;
};

type RigInput = {
  pose: number;
  energy: number;
  height: number;
  impulse: number;
  blinking: boolean;
  chew: { id: number; seconds: number };
};

type RigFrame = {
  pose: number;
  bend: number;
  ears: [number, number];
  look: [number, number];
  lid: number;
  mouth: number;
  puff: number;
  gulp: [number, number];
};

const SQUASH = { stiffness: 320, damping: 14 } as const;
const BEND = { stiffness: 70, damping: 9, sway: 0.035, period: 6 } as const;
const EAR = { stiffness: 150, damping: 6.5, sway: 0.04, air: -0.12, chew: 0.06 } as const;
const EAR_KICK = { squash: 2.6, launch: 7, landing: 9, bend: 1.6, flick: 3 } as const;
const LOOK = { stiffness: 300, damping: 30 } as const;
const LOOKS = [
  [0, 0],
  [5, -1],
  [0, 0],
  [-6, 1],
  [0, -7],
  [0, 0],
  [6, 3],
] as const;
const BLINK = { seconds: 0.16, gap: 1.6, spread: 2.4, again: 0.26, twice: 0.22 } as const;
const CHEW = { rate: 4.1, mouth: 0.32, puff: 0.8, puffDip: 0.35, gulp: 0.3 } as const;
const POSE = { idle: 0, tired: 3 } as const;
const STEP = 1 / 120;

const RESTING_ENERGY = 0.5;
const LIVELY = { tired: 0.45, calm: 0.6, range: 0.8 } as const;

export function restingRig(pose: number): RigState {
  return {
    clock: 0,
    squash: 0,
    squashV: 0,
    bend: 0,
    bendV: 0,
    earLeft: 0,
    earLeftV: 0,
    earRight: 0,
    earRightV: 0,
    lookX: 0,
    lookXV: 0,
    lookY: 0,
    lookYV: 0,
    lookToX: 0,
    lookToY: 0,
    nextLook: 2,
    blinkAt: -1,
    nextBlink: 1.1,
    nextFlick: 4.9,
    pose,
    energy: RESTING_ENERGY,
    chewFrom: -1,
    chewTo: -1,
    chewSeen: 0,
    airborne: false,
  };
}

function smooth(from: number, to: number, value: number): number {
  'worklet';
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

type Spring = { stiffness: number; damping: number };

function pull(x: number, v: number, target: number, spring: Spring): [number, number] {
  'worklet';
  const next = v + (-(x - target) * spring.stiffness - v * spring.damping) * STEP;
  return [x + next * STEP, next];
}

function chewing(s: RigState): { bite: number; hold: number; gulp: number } {
  'worklet';
  if (s.clock < s.chewFrom || s.clock >= s.chewTo) return { bite: 0, hold: 0, gulp: 0 };
  const since = s.clock - s.chewFrom;
  const hold = smooth(0, 0.08, since) * (1 - smooth(s.chewTo - 0.14, s.chewTo, s.clock));
  const gulp = Math.min(1, Math.max(0, (s.clock - (s.chewTo - CHEW.gulp)) / CHEW.gulp));
  return { bite: 0.5 - 0.5 * Math.cos(2 * Math.PI * since * CHEW.rate), hold, gulp };
}

function liveliness(s: RigState): number {
  'worklet';
  return s.pose === POSE.tired ? LIVELY.tired : LIVELY.calm + LIVELY.range * s.energy;
}

function springs(s: RigState): RigState {
  'worklet';
  const lively = liveliness(s);
  const { bite, hold } = chewing(s);
  const wave = (period: number, phase: number) =>
    Math.sin((2 * Math.PI * s.clock) / period + phase);
  const [squash, squashV] = pull(s.squash, s.squashV, 0, SQUASH);
  const bendTo = BEND.sway * lively * wave(BEND.period, 0);
  const [bend, bendV] = pull(s.bend, s.bendV, bendTo, BEND);
  const tug = (bendV - s.bendV) * EAR_KICK.bend;
  const lift = (s.airborne ? EAR.air : 0) + EAR.chew * bite * hold;
  const [earLeft, earLeftV] = pull(
    s.earLeft,
    s.earLeftV + tug,
    EAR.sway * lively * wave(6, 0) + lift,
    EAR,
  );
  const [earRight, earRightV] = pull(
    s.earRight,
    s.earRightV - tug,
    EAR.sway * lively * wave(4, 2) + lift,
    EAR,
  );
  const [lookX, lookXV] = pull(s.lookX, s.lookXV, s.lookToX, LOOK);
  const [lookY, lookYV] = pull(s.lookY, s.lookYV, s.lookToY, LOOK);
  return {
    ...s,
    clock: s.clock + STEP,
    squash,
    squashV,
    bend,
    bendV,
    earLeft,
    earLeftV,
    earRight,
    earRightV,
    lookX,
    lookXV,
    lookY,
    lookYV,
  };
}

function glance(s: RigState): RigState {
  'worklet';
  if (s.clock < s.chewTo) return { ...s, lookToX: 0, lookToY: 2 };
  if (s.pose !== POSE.idle) return { ...s, lookToX: 0, lookToY: 0 };
  if (s.clock < s.nextLook) return s;
  const [x, y] = LOOKS[Math.floor(Math.random() * LOOKS.length)] ?? [0, 0];
  const lively = liveliness(s);
  return {
    ...s,
    lookToX: x * lively,
    lookToY: y * lively,
    nextLook: s.clock + 1.3 + Math.random() * 2.2,
  };
}

function blink(s: RigState, blinking: boolean): RigState {
  'worklet';
  const awake = blinking && s.pose === POSE.idle && s.clock >= s.chewTo;
  if (!awake || s.clock < s.nextBlink) return s;
  const again =
    Math.random() < BLINK.twice ? BLINK.again : BLINK.gap + Math.random() * BLINK.spread;
  return { ...s, blinkAt: s.clock, nextBlink: s.clock + again };
}

function flick(s: RigState): RigState {
  'worklet';
  if (s.clock < s.nextFlick) return s;
  const push = s.pose === POSE.tired ? 0 : EAR_KICK.flick;
  const left = Math.random() < 0.5;
  return {
    ...s,
    earLeftV: s.earLeftV - (left ? push : 0),
    earRightV: s.earRightV - (left ? 0 : push),
    nextFlick: s.clock + 3.5 + Math.random() * 4.5,
  };
}

function twitch(s: RigState, blinking: boolean): RigState {
  'worklet';
  return flick(blink(s, blinking));
}

function react(s: RigState, input: RigInput): RigState {
  'worklet';
  let next = s;
  if (input.impulse !== 0) {
    const flop = -input.impulse * EAR_KICK.squash;
    next = {
      ...next,
      squashV: next.squashV + input.impulse,
      earLeftV: next.earLeftV + flop,
      earRightV: next.earRightV + flop,
    };
  }
  const airborne = input.height > 0.5;
  if (airborne !== next.airborne) {
    const flap = airborne ? EAR_KICK.launch : EAR_KICK.landing;
    next = {
      ...next,
      airborne,
      earLeftV: next.earLeftV + flap,
      earRightV: next.earRightV + flap,
    };
  }
  if (input.chew.id !== next.chewSeen) {
    next = {
      ...next,
      chewSeen: input.chew.id,
      chewFrom: next.clock,
      chewTo: next.clock + input.chew.seconds,
    };
  }
  if (input.pose !== next.pose || input.energy !== next.energy) {
    next = { ...next, pose: input.pose, energy: input.energy };
  }
  return next;
}

export function stepRig(state: RigState, input: RigInput, dt: number): RigState {
  'worklet';
  let next = twitch(glance(react(state, input)), input.blinking);
  const steps = Math.max(1, Math.min(6, Math.round(dt / STEP)));
  for (let step = 0; step < steps; step += 1) next = springs(next);
  return next;
}

export function rigFrame(s: RigState): RigFrame {
  'worklet';
  const { bite, hold, gulp } = chewing(s);
  const since = s.clock - s.blinkAt;
  const blink =
    s.pose === POSE.idle && s.blinkAt >= 0 && since < BLINK.seconds
      ? Math.sin((Math.PI * since) / BLINK.seconds)
      : 0;
  const still = s.pose === POSE.tired;
  return {
    pose: s.pose,
    bend: s.bend,
    ears: still ? [0, 0] : [s.earLeft, s.earRight],
    look: [s.lookX, s.lookY],
    lid: blink,
    mouth: CHEW.mouth * bite * hold,
    puff: hold * (CHEW.puff - CHEW.puffDip * bite),
    gulp: [300 + 140 * gulp, Math.sin(Math.PI * gulp)],
  };
}
