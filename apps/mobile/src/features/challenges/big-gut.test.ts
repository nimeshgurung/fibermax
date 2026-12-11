import { describe, expect, it, vi } from 'vitest';
import { burstFlights, ctaFor, myPill, nextGutFoods } from './gut/gut-feed.utils';
import {
  applyOrders,
  claimOrders,
  claimSlot,
  emptyCrowd,
  growth,
  haloAlpha,
  isAlive,
  settle,
} from './gut/crowd-motion.utils';
import type { CrowdBug } from './gut/crowd-motion.utils';
import { crowdSlots, seeded } from './gut/crowd.utils';

vi.mock('@fibermax/design-system', () => import('@fibermax/design-system/tokens'));
vi.mock('@/shared/meals', () => ({ logMeal: vi.fn() }));

const box = { x0: 0, x1: 300, y0: 0, y1: 200 };
const slots = crowdSlots(box, 60, 7);
const frame = (t: number, still = false) => ({ t, dt: 0.016, still, size: 1, slots });

describe('the crowd', () => {
  it('spreads its slots across the whole box', () => {
    expect(slots.length).toBeGreaterThanOrEqual(50);
    expect(
      slots.every((slot) => slot.x > -20 && slot.x < 320 && slot.y > -20 && slot.y < 220),
    ).toBe(true);
    expect(crowdSlots(box, 60, 7)).toEqual(slots);
  });

  it('pops a new microbe in, then fades one out when its slot is taken', () => {
    const crowd = emptyCrowd();
    const fly = { x: 150, y: 400, vx: 0, vy: -200 };
    applyOrders(crowd, claimOrders({ slot: 3, evicted: null }, 2, { mine: true, fly }), frame(1));
    expect(crowd.y[0]).toBe(400);
    expect(isAlive(crowd, 0, 0.5)).toBe(false);
    expect(growth(crowd, 0, frame(1.25)).grown).toBeCloseTo(0.5);
    expect(haloAlpha(crowd, 0, 2)).toBeGreaterThan(0);
    settle(crowd, 0, frame(1.3));
    expect(crowd.y[0]).toBeLessThan(400);
    applyOrders(crowd, [{ type: 'evict', slot: 3 }], frame(5));
    expect(haloAlpha(crowd, 0, 5.1)).toBe(0);
    expect(growth(crowd, 0, frame(5.3)).scale).toBeCloseTo(0.5);
    expect(isAlive(crowd, 0, 6)).toBe(false);
  });

  it('sits a reduced-motion crowd straight in its slots', () => {
    const crowd = emptyCrowd();
    applyOrders(crowd, claimOrders({ slot: 0, evicted: 4 }, 1, {}), frame(0, true));
    settle(crowd, 0, frame(1, true));
    expect(Math.abs((crowd.x[0] ?? 0) - (slots[0]?.x ?? 0))).toBeLessThan(8);
    expect(growth(crowd, 0, frame(0, true)).scale).toBeCloseTo(1);
  });

  it('takes an empty slot first and only then moves out a stranger, never your own', () => {
    const random = seeded(3);
    const bugs: CrowdBug[] = [];
    expect(claimSlot(bugs, 2, true, random).evicted).toBeNull();
    expect(claimSlot(bugs, 2, false, random).evicted).toBeNull();
    const third = claimSlot(bugs, 2, false, random);
    expect(third.evicted).toBe(bugs.find((bug) => !bug.mine && bug.gone)?.slot);
    expect(bugs.filter((bug) => bug.mine && bug.gone)).toHaveLength(0);
  });

  it('walks the feed button from join to fed', () => {
    expect(ctaFor(false, 0, false)).toEqual({ label: 'Join the Big Gut', done: false });
    expect(ctaFor(true, 0, false).label).toBe('Feed it your lunch');
    expect(ctaFor(true, 1, true)).toEqual({ label: 'Feeding…', done: true });
    expect(ctaFor(true, 9, false)).toEqual({ label: 'Fed today', done: true });
    expect(nextGutFoods(true, 0)).toBeNull();
    expect(nextGutFoods(false, 9)).toBeNull();
    expect(nextGutFoods(false, 0)?.length).toBeGreaterThan(0);
  });

  it('bursts a milestone out from Max and posts your meal as a pill', () => {
    const flights = burstFlights({ x: 10, y: 20 }, 5, false, seeded(2));
    expect(flights).toHaveLength(5);
    expect(flights[4]?.delay).toBeCloseTo(0.024);
    expect(flights.every((flight) => flight.fly.x === 10 && flight.kind < 25)).toBe(true);
    expect(burstFlights({ x: 0, y: 0 }, 2, true, seeded(2))[1]?.delay).toBe(0);
    expect(
      myPill([{ id: 1, name: 'oats', kind: 4, flying: false }], ['oats', 'kiwi']),
    ).toMatchObject({
      kind: 4,
      text: ' added oats and kiwi',
    });
  });
});
