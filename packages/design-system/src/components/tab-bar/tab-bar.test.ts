import { describe, expect, it } from 'vitest';
import { selectedTabIndex, tabBarLift, tabSlotWidth } from './tab-bar.utils';

describe('tab bar layout', () => {
  it('tucks into the home indicator area but never sits on the edge', () => {
    expect(tabBarLift(34, 12, 16)).toBe(22);
    expect(tabBarLift(0, 12, 16)).toBe(16);
  });

  it('splits the bar into equal slots inside its padding', () => {
    expect(tabSlotWidth(282, 3, 4)).toBeCloseTo(91.33, 2);
    expect(tabSlotWidth(4, 3, 4)).toBe(0);
    expect(tabSlotWidth(282, 0, 4)).toBe(0);
  });

  it('falls back to the first tab when the key is unknown', () => {
    expect(selectedTabIndex(['today', 'plan', 'collections'], 'plan')).toBe(1);
    expect(selectedTabIndex(['today', 'plan'], 'missing')).toBe(0);
  });
});
