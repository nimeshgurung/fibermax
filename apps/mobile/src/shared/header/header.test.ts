import { describe, expect, it } from 'vitest';
import { headerCollapse, headerLayout } from './header.utils';

const TOP = 62;
const layout = (shape: Partial<Parameters<typeof headerLayout>[0]>) =>
  headerLayout({ top: TOP, back: false, subtitle: false, accessory: false, ...shape });

describe('screen header', () => {
  it('collapses to the same slim bar on every screen', () => {
    const root = layout({});
    const pushed = layout({ back: true, subtitle: true });
    expect(root.barHeight).toBe(pushed.barHeight);
    expect(root.miniTop).toBe(pushed.miniTop);
    expect(root.buttonTop).toBe(pushed.buttonTop);
  });

  it('puts the large title under the back button and starts content below everything above it', () => {
    const root = layout({});
    const pushed = layout({ back: true });
    const withSubtitle = layout({ back: true, subtitle: true });
    expect(pushed.titleTop).toBeGreaterThan(root.titleTop);
    expect(pushed.titleTop - pushed.clipTop).toBe(root.titleTop - root.clipTop);
    expect(withSubtitle.contentTop).toBeGreaterThan(pushed.contentTop);
    expect(pushed.contentTop).toBeGreaterThan(pushed.titleTop);
  });

  it('keeps an accessory pinned under the bar and grows the bar to hold it', () => {
    const plain = layout({});
    const segmented = layout({ accessory: true });
    expect(segmented.barHeight).toBeGreaterThan(plain.barHeight);
    expect(segmented.accessoryTop).toBeLessThan(segmented.barHeight);
    expect(segmented.contentTop).toBeGreaterThan(segmented.barHeight);
    expect(headerCollapse(300, segmented.accessoryTravel).accessoryShift).toBe(-0);
  });

  it('hands the title from the large heading to the centred bar title as the content scrolls', () => {
    expect(headerCollapse(0, 0)).toMatchObject({ largeOpacity: 1, barOpacity: 0, miniOpacity: 0 });
    const mid = headerCollapse(30, 0);
    expect(mid.largeOpacity).toBeGreaterThan(0);
    expect(mid.largeOpacity).toBeLessThan(1);
    expect(mid.miniOpacity).toBe(0);
    expect(headerCollapse(120, 0)).toMatchObject({
      largeOpacity: 0,
      barOpacity: 1,
      miniOpacity: 1,
      miniShift: 0,
    });
  });

  it('lets the large title follow a pull past the top and grow a little, up to a cap', () => {
    const pulled = headerCollapse(-100, 0);
    expect(pulled.largeShift).toBe(100);
    expect(pulled.largeScale).toBeGreaterThan(1);
    expect(headerCollapse(-5000, 0).largeScale).toBe(headerCollapse(-9000, 0).largeScale);
    expect(pulled.barOpacity).toBe(0);
  });
});
