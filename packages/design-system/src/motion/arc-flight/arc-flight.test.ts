import { describe, expect, it } from 'vitest';
import { arcControlPoint, flightFrame, foodFlight } from './arc-flight.utils';

const path = {
  from: { x: 40, y: 600, width: 96, height: 40 },
  to: { x: 195, y: 300 },
};

describe('food flight', () => {
  it('bows the arc away from the target and lifts it above both ends', () => {
    expect(arcControlPoint({ x: 0, y: 500 }, { x: 200, y: 300 })).toEqual({ x: 70, y: 210 });
    expect(arcControlPoint({ x: 300, y: 300 }, { x: 100, y: 500 })).toEqual({ x: 230, y: 210 });
  });

  it('starts as the full chip at its centre', () => {
    expect(flightFrame(path, 0)).toEqual({
      x: 88,
      y: 620,
      width: 96,
      height: 40,
      scale: 1,
      labelOpacity: 1,
    });
  });

  it('becomes a bead with no label by the middle of the flight', () => {
    const middle = flightFrame(path, 0.5);
    expect(middle.width).toBe(foodFlight.endSize);
    expect(middle.height).toBe(foodFlight.endSize);
    expect(middle.labelOpacity).toBe(0);
    expect(middle.scale).toBe(1);
  });

  it('lands on the target at half size', () => {
    const end = flightFrame(path, 1);
    expect(end.x).toBe(195);
    expect(end.y).toBe(300);
    expect(end.scale).toBe(0.5);
  });
});
