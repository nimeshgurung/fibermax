import type { FibreEntry, FoodFamily } from '../food-fibre';

export type SquiggleShape = {
  stroke: number;
  wavelength: number;
  depth: number;
  height: number;
};

type SquiggleGeometry = {
  path: string;
  length: number;
};

type SquiggleRun = {
  key: string;
  end: number;
  family: FoodFamily;
};

type Offset = { x: number; y: number };

const LENGTH_STEPS = 48;
const HIDDEN_BELOW_RATIO = 0.004;

const round = (value: number) => Number(value.toFixed(3));

function quadraticLength(control: Offset, end: Offset, steps = LENGTH_STEPS): number {
  let length = 0;
  let previous: Offset = { x: 0, y: 0 };
  for (let step = 1; step <= steps; step += 1) {
    const t = step / steps;
    const pull = 2 * (1 - t) * t;
    const point = { x: pull * control.x + t * t * end.x, y: pull * control.y + t * t * end.y };
    length += Math.hypot(point.x - previous.x, point.y - previous.y);
    previous = point;
  }
  return length;
}

export function squiggleGeometry(width: number, shape: SquiggleShape): SquiggleGeometry {
  const inset = shape.stroke / 2;
  const usable = width - inset * 2;
  if (usable <= 0) return { path: '', length: 0 };
  const humps = Math.max(1, Math.round(usable / shape.wavelength));
  const step = round(usable / humps);
  const middle = round(shape.height / 2);
  const first = `M${round(inset)} ${middle}q${round(step / 2)} ${-shape.depth} ${step} 0`;
  const rest = `t${step} 0`.repeat(humps - 1);
  const humpLength = quadraticLength({ x: step / 2, y: -shape.depth }, { x: step, y: 0 });
  return { path: first + rest, length: humps * humpLength };
}

export function fillRatio(grams: number, goal: number): number {
  if (!(goal > 0) || !(grams > 0)) return 0;
  const ratio = Math.min(1, Math.max(0, grams / goal));
  return ratio < HIDDEN_BELOW_RATIO ? 0 : ratio;
}

export function squiggleRuns(entries: readonly FibreEntry[], goal: number): SquiggleRun[] {
  const runs: SquiggleRun[] = [];
  let eaten = 0;
  if (!(goal > 0)) return runs;
  for (const [index, entry] of entries.entries()) {
    if (!(entry.grams > 0)) continue;
    eaten += entry.grams;
    runs.push({ key: String(index), end: Math.min(1, eaten / goal), family: entry.family });
    if (eaten >= goal) break;
  }
  return runs;
}

export function runDashOffset(filledRatio: number, runEnd: number, length: number): number {
  'worklet';
  return length * (1 - Math.min(filledRatio, runEnd));
}
