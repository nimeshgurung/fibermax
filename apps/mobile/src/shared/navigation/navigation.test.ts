import { describe, expect, it } from 'vitest';
import { pillCollapseStep } from './ask-pill.utils';
import type { ScrollTrack } from './ask-pill.utils';

function scrollThrough(offsets: readonly number[]) {
  let track: ScrollTrack = { prev: 0, anchor: 0, dir: 0 };
  return offsets.map((y) => {
    const step = pillCollapseStep(track, y);
    track = step.track;
    return step.mini;
  });
}

describe('Ask Max pill collapse', () => {
  it('shrinks after a short scroll down and grows back after a short scroll up', () => {
    expect(scrollThrough([10, 20, 30, 200, 190, 180])).toEqual([
      false,
      false,
      true,
      true,
      null,
      false,
    ]);
  });

  it('always shows the full pill near the top', () => {
    expect(scrollThrough([100, 20]).at(-1)).toBe(false);
  });
});
