import { describe, expect, it } from 'vitest';
import { largeTitleBehaviour, largeTitleCollapse } from './large-title-header.utils';

const DISTANCE = 50;

describe('largeTitleCollapse', () => {
  it('shows the large title and hides the bar at rest', () => {
    expect(largeTitleCollapse(0, DISTANCE)).toEqual({
      largeShift: -0,
      largeScale: 1,
      largeOpacity: 1,
      barOpacity: 0,
      inlineOpacity: 0,
    });
  });

  it('moves the large title with the content and fades it under the bar', () => {
    const halfway = largeTitleCollapse(25, DISTANCE);
    expect(halfway.largeShift).toBe(-25);
    expect(halfway.largeOpacity).toBe(0.5);
    expect(halfway.barOpacity).toBe(0.5);
    expect(halfway.inlineOpacity).toBe(0);
  });

  it('brings the inline title in only once the large one is mostly gone', () => {
    const late = largeTitleCollapse(DISTANCE * 0.8, DISTANCE);
    expect(late.inlineOpacity).toBeCloseTo(0.5);
    expect(largeTitleCollapse(DISTANCE * 3, DISTANCE)).toMatchObject({
      largeOpacity: 0,
      barOpacity: 1,
      inlineOpacity: 1,
    });
  });

  it('grows the large title a little when pulled past the top, capped', () => {
    const pulled = largeTitleCollapse(-120, DISTANCE);
    expect(pulled.largeShift).toBe(120);
    expect(pulled.largeScale).toBeCloseTo(1 + largeTitleBehaviour.maxStretch / 2);
    expect(largeTitleCollapse(-9000, DISTANCE).largeScale).toBeCloseTo(
      1 + largeTitleBehaviour.maxStretch,
    );
  });

  it('stays expanded before the title has been measured', () => {
    expect(largeTitleCollapse(80, 0).barOpacity).toBe(0);
  });
});
