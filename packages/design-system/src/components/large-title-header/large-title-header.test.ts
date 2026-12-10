import { describe, expect, it } from 'vitest';
import { largeTitleCollapse } from '.';

const DISTANCE = 50;
const scroll = (offset: number) => largeTitleCollapse(offset, DISTANCE);

describe('large title header', () => {
  it('hands the title from the large heading to the bar as the content scrolls', () => {
    expect(scroll(0)).toMatchObject({ largeOpacity: 1, barOpacity: 0, inlineOpacity: 0 });
    expect(scroll(25)).toMatchObject({ largeShift: -25, largeOpacity: 0.5, barOpacity: 0.5 });
    expect(scroll(25).inlineOpacity).toBe(0);
    expect(scroll(40).inlineOpacity).toBeGreaterThan(0);
    expect(scroll(150)).toMatchObject({ largeOpacity: 0, barOpacity: 1, inlineOpacity: 1 });
  });

  it('grows the large title a little when pulled down past the top, up to a cap', () => {
    const pulled = scroll(-120);
    const overPulled = scroll(-9000);
    expect(pulled.largeShift).toBe(120);
    expect(pulled.largeScale).toBeGreaterThan(1);
    expect(overPulled.largeScale).toBeGreaterThan(pulled.largeScale);
    expect(overPulled.largeScale).toBe(scroll(-90000).largeScale);
  });

  it('stays expanded until the title has been measured', () => {
    expect(largeTitleCollapse(80, 0)).toMatchObject({ largeOpacity: 1, barOpacity: 0 });
  });
});
