import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type * as Remotion from 'remotion';
import { describe, expect, it, vi } from 'vitest';
import { type MaxMove, MaxRig, maxMoveFrames, maxMoveLoops, maxRigParams } from '.';

vi.mock('remotion', async (load) => ({
  ...(await load<typeof Remotion>()),
  delayRender: () => 0,
}));

type RigParams = ReturnType<typeof maxRigParams>;

const MOVES: readonly MaxMove[] = [
  'idle',
  'waitHopeful',
  'cheer',
  'dance',
  'munch',
  'doze',
  'wake',
  'wave',
  'bow',
  'spin',
  'duck',
  'conduct',
  'hop',
  'trophy',
  'talk',
];

const frames = (move: MaxMove) => Array.from({ length: maxMoveFrames(move) }, (_, i) => i);

describe('Max rig moves', () => {
  it('gives the same pose for a frame whatever order frames are rendered in', () => {
    for (const move of MOVES) {
      const late = maxRigParams(move, 40);
      maxRigParams(move, 3);
      expect(maxRigParams(move, 40)).toEqual(late);
    }
  });

  it('keeps squash and stretch within four percent', () => {
    for (const move of MOVES) {
      for (const frame of frames(move)) {
        const [x, y] = maxRigParams(move, frame).sq;
        expect(Math.abs(y / x - 1)).toBeLessThanOrEqual(0.04);
      }
    }
  });

  it('loops seamlessly where a move loops', () => {
    const jumpOf = (a: RigParams, b: RigParams) =>
      Math.abs(a.lift - b.lift) / 20 + Math.abs(a.ear[0] - b.ear[0]) + Math.abs(a.bend - b.bend);
    for (const move of MOVES.filter(maxMoveLoops)) {
      const poses = [...frames(move), maxMoveFrames(move)].map((f) => maxRigParams(move, f));
      const steps = poses.slice(1).map((pose, i) => jumpOf(pose, poses[i] ?? pose));
      const wrap = steps.at(-1) ?? 0;
      expect(wrap).toBeLessThanOrEqual(1.5 * Math.max(...steps.slice(0, -1)) + 0.01);
    }
  });

  it('lands every one-shot move back on the ground', () => {
    for (const move of MOVES.filter((m) => !maxMoveLoops(m))) {
      expect(maxRigParams(move, maxMoveFrames(move)).lift).toBe(0);
    }
  });

  it('spins all the way round through the real views', () => {
    const turns = frames('spin').map((frame) => maxRigParams('spin', frame));
    expect(Math.max(...turns.map((p) => p.turn))).toBeCloseTo(2 * Math.PI, 3);
    expect(turns.every((p) => p.real === 1)).toBe(true);
  });

  it('lays Max out in the same box as the still mascot, with room for hops and ears', () => {
    const markup = renderToStaticMarkup(
      createElement(MaxRig, { move: 'idle', frame: 0, size: 480, palette: 'coral' }),
    );
    expect(markup).toContain('width:480px;height:480px');
    expect(markup).toContain('width="560" height="680"');
    expect(markup).toContain('left:-40px;top:-200px');
    expect(markup).toContain('hue-rotate');
  });
});
