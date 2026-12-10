import { describe, expect, it } from 'vitest';
import { moodFromProgress } from '../../tokens';
import { moodStops } from './mood-stops.utils';

describe('moodStops', () => {
  it('runs from an empty day to the goal', () => {
    const stops = moodStops();
    expect(stops[0]).toBe(0);
    expect(stops.at(-1)).toBe(1);
    expect(stops).toEqual([...stops].sort((a, b) => a - b));
  });

  it('crowds the early stops where the mood curve changes fastest', () => {
    const stops = moodStops();
    const moodSteps = stops
      .slice(1)
      .map((stop, index) => moodFromProgress(stop) - moodFromProgress(stops[index] ?? 0));
    expect(Math.max(...moodSteps)).toBeLessThan(0.12);
  });
});
