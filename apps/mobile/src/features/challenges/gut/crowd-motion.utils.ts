import { fraction, wobble } from './crowd.utils';
import type { CrowdPoint } from './crowd.utils';

export type CrowdState = {
  kind: number[];
  slot: number[];
  born: number[];
  gone: number[];
  mine: number[];
  x: number[];
  y: number[];
  vx: number[];
  vy: number[];
};

export type CrowdOrder =
  | {
      type: 'add';
      slot: number;
      kind: number;
      delay: number;
      mine: boolean;
      seed: boolean;
      fly: CrowdFly | null;
    }
  | { type: 'evict'; slot: number };

type AddOrder = Extract<CrowdOrder, { type: 'add' }>;

type CrowdFly = { x: number; y: number; vx: number; vy: number };

export type CrowdFrame = {
  t: number;
  dt: number;
  still: boolean;
  size: number;
  slots: readonly CrowdPoint[];
};

const POP = 0.5;
const LEAVE = 0.6;
const HOME = { x: 0, y: 0 };
const HALO_LIFE = 9;

export function emptyCrowd(): CrowdState {
  'worklet';
  return { kind: [], slot: [], born: [], gone: [], mine: [], x: [], y: [], vx: [], vy: [] };
}

function startOf(order: AddOrder, frame: CrowdFrame): CrowdFly {
  'worklet';
  if (order.fly && !frame.still) return order.fly;
  const home = frame.slots[order.slot] ?? HOME;
  return { x: home.x, y: home.y, vx: 0, vy: 0 };
}

function addBug(state: CrowdState, order: AddOrder, frame: CrowdFrame) {
  'worklet';
  const born = order.seed ? -9 : frame.t + order.delay;
  const start = startOf(order, frame);
  state.kind.push(order.kind);
  state.slot.push(order.slot);
  state.born.push(born);
  state.gone.push(-1);
  state.mine.push(order.mine ? born : 0);
  state.x.push(start.x);
  state.y.push(start.y);
  state.vx.push(start.vx);
  state.vy.push(start.vy);
}

export function applyOrders(state: CrowdState, orders: readonly CrowdOrder[], frame: CrowdFrame) {
  'worklet';
  for (const order of orders) {
    if (order.type === 'add') {
      addBug(state, order, frame);
      continue;
    }
    const index = state.slot.findIndex(
      (slot, at) => slot === order.slot && (state.gone[at] ?? 0) < 0,
    );
    if (index >= 0) state.gone[index] = frame.t;
  }
}

function spring(at: number, speed: number, target: number, dt: number) {
  'worklet';
  const next = speed + ((target - at) * 5 - speed * 3.1) * dt;
  return { at: at + next * dt, speed: next };
}

function homeOf(state: CrowdState, index: number, frame: CrowdFrame) {
  'worklet';
  const home = frame.slots[state.slot[index] ?? 0] ?? HOME;
  const phase = fraction(index, 9) * 100;
  return {
    x: home.x + wobble(frame.t * 0.1 + phase, 1) * 7,
    y: home.y + wobble(frame.t * 0.1 + phase, 2) * 6,
  };
}

export function settle(state: CrowdState, index: number, frame: CrowdFrame) {
  'worklet';
  const home = homeOf(state, index, frame);
  if (frame.still) {
    state.x[index] = home.x;
    state.y[index] = home.y;
    return;
  }
  const x = spring(state.x[index] ?? home.x, state.vx[index] ?? 0, home.x, frame.dt);
  const y = spring(state.y[index] ?? home.y, state.vy[index] ?? 0, home.y, frame.dt);
  state.x[index] = x.at;
  state.vx[index] = x.speed;
  state.y[index] = y.at;
  state.vy[index] = y.speed;
}

const clamp01 = (value: number) => {
  'worklet';
  return Math.min(1, Math.max(0, value));
};

export function growth(state: CrowdState, index: number, frame: CrowdFrame) {
  'worklet';
  const grown = frame.still ? 1 : clamp01((frame.t - (state.born[index] ?? 0)) / POP);
  const gone = state.gone[index] ?? -1;
  const fade = gone < 0 ? 1 : 1 - clamp01((frame.t - gone) / LEAVE);
  const pop = 0.4 + 0.6 * grown + 0.4 * Math.sin(grown * Math.PI);
  return { grown, scale: pop * fade };
}

export function isAlive(state: CrowdState, index: number, t: number) {
  'worklet';
  const gone = state.gone[index] ?? -1;
  return t >= (state.born[index] ?? 0) && (gone < 0 || t - gone < LEAVE);
}

export type CrowdBug = { slot: number; mine: boolean; gone: boolean };

type CrowdClaim = { slot: number; evicted: number | null };

export type CrowdAdd = { mine?: boolean; delay?: number; fly?: CrowdFly };

function pickFrom<T>(list: readonly T[], random: () => number): T | undefined {
  return list[Math.floor(random() * list.length)];
}

export function claimSlot(
  bugs: CrowdBug[],
  slotCount: number,
  mine: boolean,
  random: () => number,
): CrowdClaim {
  const used = new Set(bugs.filter((bug) => !bug.gone).map((bug) => bug.slot));
  const open = Array.from({ length: slotCount }, (_, slot) => slot).filter(
    (slot) => !used.has(slot),
  );
  const pick = pickFrom(open, random);
  const victim =
    pick === undefined
      ? pickFrom(
          bugs.filter((bug) => !bug.gone && !bug.mine),
          random,
        )
      : undefined;
  if (victim) victim.gone = true;
  const slot = pick ?? victim?.slot ?? 0;
  bugs.push({ slot, mine, gone: false });
  return { slot, evicted: victim ? slot : null };
}

export function claimOrders(claim: CrowdClaim, kind: number, options: CrowdAdd): CrowdOrder[] {
  const add: CrowdOrder = {
    type: 'add',
    slot: claim.slot,
    kind,
    delay: options.delay ?? 0,
    mine: Boolean(options.mine),
    seed: false,
    fly: options.fly ?? null,
  };
  return claim.evicted === null ? [add] : [{ type: 'evict', slot: claim.evicted }, add];
}

export function haloAlpha(state: CrowdState, index: number, t: number) {
  'worklet';
  const since = state.mine[index] ?? 0;
  const age = t - since;
  const live = since > 0 && age >= 0 && age <= HALO_LIFE && (state.gone[index] ?? -1) < 0;
  const keep = Math.min(1, 1 - (age - 6) / 3);
  return live ? (0.22 + 0.12 * Math.sin(t * 5 + index)) * keep : 0;
}
