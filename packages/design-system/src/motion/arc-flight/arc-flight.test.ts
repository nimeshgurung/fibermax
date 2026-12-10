import { describe, expect, it } from 'vitest';
import { flightFrame } from '.';

const chip = { x: 40, y: 600, width: 96, height: 40 };
const mascot = { x: 195, y: 300 };
const path = { from: chip, to: mascot };
const frames = Array.from({ length: 21 }, (_, step) => flightFrame(path, step / 20));

describe('arc flight', () => {
  it('leaves as the full chip from its centre and lands on the target, swallowed to half size', () => {
    expect(frames[0]).toEqual({ x: 88, y: 620, width: 96, height: 40, scale: 1, labelOpacity: 1 });
    expect(frames.at(-1)).toMatchObject({ x: mascot.x, y: mascot.y, scale: 0.5 });
  });

  it('arcs above both ends and bows away from the target', () => {
    const highest = Math.min(...frames.map((frame) => frame.y));
    expect(highest).toBeLessThan(mascot.y);
    const middle = frames[10];
    expect(middle?.x).toBeLessThan((88 + mascot.x) / 2);
  });

  it('shrinks to a round bead with no label by the middle of the flight, without swallowing early', () => {
    const middle = frames[10];
    expect(middle?.width).toBe(middle?.height);
    expect(middle?.width).toBeLessThan(chip.height);
    expect(middle?.labelOpacity).toBe(0);
    expect(middle?.scale).toBe(1);
    const widths = frames.map((frame) => frame.width);
    expect(widths).toEqual([...widths].sort((a, b) => b - a));
  });
});
