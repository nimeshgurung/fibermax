import { describe, expect, it } from 'vitest';
import { minimumHitSlop } from './press.utils';

describe('minimumHitSlop', () => {
  it('grows a small target to the minimum on every side', () => {
    expect(minimumHitSlop({ width: 24, height: 30 }, 44)).toEqual({
      top: 7,
      bottom: 7,
      left: 10,
      right: 10,
    });
  });

  it('adds nothing to a target that is already big enough', () => {
    expect(minimumHitSlop({ width: 120, height: 54 }, 44)).toEqual({
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    });
  });

  it('keeps a larger requested slop', () => {
    expect(minimumHitSlop({ width: 40, height: 40 }, 44, 8)).toEqual({
      top: 8,
      bottom: 8,
      left: 8,
      right: 8,
    });
  });

  it('fills the sides a partial request leaves out', () => {
    expect(minimumHitSlop({ width: 20, height: 44 }, 44, { left: 4 })).toEqual({
      top: 0,
      bottom: 0,
      left: 12,
      right: 12,
    });
  });
});
