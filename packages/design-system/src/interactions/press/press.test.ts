import { describe, expect, it } from 'vitest';
import { minimumHitSlop } from '.';

const MINIMUM = 44;

const even = (vertical: number, horizontal: number) => ({
  top: vertical,
  bottom: vertical,
  left: horizontal,
  right: horizontal,
});

describe('press', () => {
  it('grows every target to the minimum touch size, keeping any larger slop asked for', () => {
    expect([
      minimumHitSlop({ width: 24, height: 30 }, MINIMUM),
      minimumHitSlop({ width: 120, height: 54 }, MINIMUM),
      minimumHitSlop({ width: 40, height: 40 }, MINIMUM, 8),
      minimumHitSlop({ width: 20, height: 44 }, MINIMUM, { left: 4 }),
    ]).toEqual([even(7, 10), even(0, 0), even(8, 8), even(0, 12)]);
  });
});
