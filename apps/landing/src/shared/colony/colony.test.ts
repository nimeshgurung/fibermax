import { describe, expect, it } from 'vitest';
import { fountain, startingColony } from './index';

const zone = { x0: 22, x1: 368, y0: 60, y1: 330 };
const origin = { x: 195, y: 230 };

describe('gut colony', () => {
  it('starts with a few grey microbes inside the gut', () => {
    const colony = startingColony(zone);

    expect(colony).toHaveLength(5);
    for (const microbe of colony) {
      expect(microbe.kind).toBe(-1);
      expect(microbe.x).toBeGreaterThanOrEqual(zone.x0);
      expect(microbe.x).toBeLessThanOrEqual(zone.x1);
      expect(microbe.y).toBeGreaterThanOrEqual(zone.y0);
      expect(microbe.y).toBeLessThanOrEqual(zone.y1);
    }
  });

  it('spills new microbes of the food kind out of Max, one after another', () => {
    const colony = startingColony(zone);

    fountain(colony, { kind: 7, grams: 8, origin, time: 10 }, zone, false);

    const fresh = colony.slice(5);
    expect(fresh).toHaveLength(18);
    fresh.forEach((microbe, index) => {
      expect(microbe.kind).toBe(7);
      expect(microbe.born).toBeCloseTo(10 + index * 0.045);
      expect(Math.abs(microbe.x - origin.x)).toBeLessThanOrEqual(14);
      expect(microbe.vy).toBeLessThan(0);
    });
  });

  it('places microbes straight in their homes when motion is reduced', () => {
    const colony = startingColony(zone);

    fountain(colony, { kind: 1, grams: 4, origin, time: 10 }, zone, true);

    const fresh = colony.slice(5);
    expect(fresh).toHaveLength(9);
    for (const microbe of fresh) {
      expect(microbe.born).toBeLessThan(0);
      expect(microbe.vx).toBe(0);
      expect(microbe.vy).toBe(0);
      expect(microbe.x).toBeGreaterThanOrEqual(zone.x0);
      expect(microbe.y).toBeGreaterThanOrEqual(zone.y0);
    }
  });

  it('stops growing once the gut is full', () => {
    const colony = startingColony(zone);

    for (let meal = 0; meal < 20; meal++) {
      fountain(colony, { kind: meal % 8, grams: 8, origin, time: meal }, zone, false);
    }

    expect(colony).toHaveLength(76);
  });
});
