import { describe, expect, it } from 'vitest';
import {
  decals,
  decalView,
  fedFrom,
  foodClass,
  foodPic,
  foodSpot,
  headlineFor,
  plateSpot,
} from './feed-pop.data';
import { freeSpot, overlaps, turnedBox } from './sticker-layout.utils';

const decal = (id: string) => {
  const found = decals.find((item) => item.id === id);
  if (!found) throw new Error(`No decal ${id}`);
  return found;
};

describe('feeding Max with stickers', () => {
  it('goes from starving to wanting more to stuffed', () => {
    expect(headlineFor(0, false)).toEqual(['Max is', 'starving.']);
    expect(headlineFor(2, false)).toEqual(['More,', 'please.']);
    expect(headlineFor(3, true)).toEqual(['Max is', 'stuffed.']);
  });

  it('turns each food from a meal into its own coloured sticker', () => {
    const fed = fedFrom(
      [
        { name: 'oats', plant: true },
        { name: 'white toast', plant: false },
      ],
      4,
    );
    expect(fed).toEqual([
      { id: 4, name: 'oats', plant: true },
      { id: 5, name: 'white toast', plant: false },
    ]);
    expect(fed.map(foodClass)).toEqual(['c0 pic', 'c1 meh peel-tr curl-big']);
    expect(foodClass({ id: 7, name: 'kale', plant: true })).toBe('c3 peel-br curl-small');
    expect(foodPic('Brown Rice')).toBe('/foods/brown-rice.webp');
    expect(foodPic('kale')).toBeNull();
  });

  it('shows a tired Max until the first meal, then a happy one', () => {
    const resting = { held: '', offset: { x: 0, y: 0 } };
    expect(decalView(decal('mood'), { ...resting, fed: false }).pose).toBe('tired');
    expect(decalView(decal('mood'), { ...resting, fed: true }).pose).toBe('joy');
    expect(decalView(decal('open'), { ...resting, fed: true }).pose).toBe('open');
  });

  it('keeps a dragged sticker where it was dropped', () => {
    const view = decalView(decal('thirty'), {
      fed: false,
      held: 'thirty',
      offset: { x: 30, y: -12 },
    });
    expect(view.text).toBe('30 plants a week');
    expect(view.className).toContain('held');
    expect(view.vars['--dx']).toBe('30px');
    expect(view.vars['--dy']).toBe('-12px');
  });

  it('spreads food and plates around the page, reusing spots once they run out', () => {
    const spots = [0, 1, 2, 3, 4, 5, 6, 7].map((id) => foodSpot({ id, name: 'pear', plant: true }));
    expect(new Set(spots.map((spot) => spot['--x'] + spot['--y'])).size).toBe(8);
    expect(foodSpot({ id: 8, name: 'pear', plant: true })).toEqual(spots[0]);
    const plate = (id: number) => ({
      id,
      src: 'plate',
      from: { left: 0, top: 0, width: 1, height: 1 },
    });
    expect(plateSpot(plate(1))).not.toEqual(plateSpot(plate(2)));
    expect(plateSpot(plate(3))).toEqual(plateSpot(plate(1)));
  });

  it('puts a sticker in the nearest free slot, or nowhere when the page is full', () => {
    const area = { width: 800, height: 600 };
    const hero = { left: 0, top: 0, width: 400, height: 600 };
    const want = { left: 300, top: 100, width: 120, height: 40 };
    const spot = freeSpot(want, [hero], area);
    expect(spot).not.toBeNull();
    expect(spot && overlaps(spot, hero)).toBe(false);
    expect(Math.abs((spot?.top ?? 0) - 100)).toBeLessThan(12);
    expect(freeSpot({ ...want, left: 600 }, [hero], area)).toEqual({ ...want, left: 600 });
    expect(freeSpot(want, [{ left: 0, top: 0, width: 800, height: 600 }], area)).toBeNull();
  });

  it('grows a turned sticker around its centre', () => {
    const box = turnedBox({ left: 100, top: 100, width: 200, height: 50 }, 10);
    expect(box.width).toBeGreaterThan(200);
    expect(box.height).toBeGreaterThan(50);
    expect(box.left + box.width / 2).toBeCloseTo(200);
    expect(box.top + box.height / 2).toBeCloseTo(125);
  });
});
