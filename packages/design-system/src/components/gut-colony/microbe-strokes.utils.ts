type Line = { kind: 'line'; points: readonly number[]; width: number };
type Dot = { kind: 'dot'; x: number; y: number; radius: number };
type Curve = { kind: 'curve'; points: readonly number[]; width: number };
export type MicrobeStroke = Line | Dot | Curve;

const CHAIN_LINKS = [-2, -1, 0, 1, 2] as const;
const CHAIN_GAP = 6.4;
const CHAIN_PHASE = 1.1;
const CHAIN_SWAY = 2.2;
const TAIL_SWAY = 3;

const line = (points: readonly [number, number, number, number], width: number): Line => {
  'worklet';
  return { kind: 'line', points, width };
};
const dot = (x: number, y: number, radius: number): Dot => {
  'worklet';
  return { kind: 'dot', x, y, radius };
};
const curve = (points: readonly number[], width: number): Curve => {
  'worklet';
  return { kind: 'curve', points, width };
};

function chain(wiggle: number): MicrobeStroke[] {
  'worklet';
  return CHAIN_LINKS.map((link) =>
    dot(link * CHAIN_GAP, Math.sin(link * CHAIN_PHASE + wiggle) * CHAIN_SWAY, 3.5),
  );
}

function tailed(wiggle: number): MicrobeStroke[] {
  'worklet';
  const sway = Math.sin(wiggle) * TAIL_SWAY;
  return [
    curve([-6, 0, -10, -4 + sway, -14, 0, -18, 4 - sway, -22, 0], 1.3),
    line([-3, 0, 3, 0], 9),
  ];
}

export function microbeStrokes(shape: number, wiggle: number): MicrobeStroke[] {
  'worklet';
  if (shape === 0) return [line([-5, 0, 5, 0], 8)];
  if (shape === 1) return [line([-11, 0, 11, 0], 6)];
  if (shape === 2) return [dot(0, 0, 5.6)];
  if (shape === 3) return [dot(-4.5, 0, 4.6), dot(4.5, 0, 4.6)];
  if (shape === 4) return chain(wiggle);
  if (shape === 5) return [curve([-9, 3, 0, -8, 9, 3], 6.5)];
  if (shape === 6) {
    return [
      curve([-13, 0, -9.75, -7, -6.5, 0, -3.25, 7, 0, 0, 3.25, -7, 6.5, 0, 9.75, 7, 13, 0], 4),
    ];
  }
  if (shape === 7)
    return [line([0, 0, -8, 0], 6), line([0, 0, 6, -5.5], 6), line([0, 0, 6, 5.5], 6)];
  if (shape === 8) {
    return [dot(-4, -3, 4), dot(4, -3, 4), dot(0, 3.5, 4), dot(-7.5, 4, 3.2), dot(7.5, 3.6, 3.2)];
  }
  return tailed(wiggle);
}

export const microbeHighlight = { x: -1.5, y: -1.6, radius: 1.3 } as const;
