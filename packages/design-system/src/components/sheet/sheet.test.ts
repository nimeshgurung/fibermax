import { describe, expect, it } from 'vitest';
import { sheetBodyHeight, steppedDetent, toggledDetent } from './sheet.utils';

describe('toggledDetent', () => {
  it('collapses from the top detent and expands from any other', () => {
    expect(toggledDetent(0, 2)).toBe(1);
    expect(toggledDetent(1, 2)).toBe(0);
    expect(toggledDetent(2, 3)).toBe(0);
  });

  it('stays put when there is only one detent', () => {
    expect(toggledDetent(0, 1)).toBe(0);
  });
});

describe('steppedDetent', () => {
  it('expands towards the first detent and collapses towards the last', () => {
    expect(steppedDetent(1, 'expand', 3)).toBe(0);
    expect(steppedDetent(1, 'collapse', 3)).toBe(2);
  });

  it('never steps past either end', () => {
    expect(steppedDetent(0, 'expand', 2)).toBe(0);
    expect(steppedDetent(1, 'collapse', 2)).toBe(1);
  });
});

describe('sheetBodyHeight', () => {
  it('fills the window below the top detent', () => {
    expect(sheetBodyHeight(844, [54, 338])).toBe(790);
    expect(sheetBodyHeight(844, [])).toBe(844);
    expect(sheetBodyHeight(300, [400])).toBe(0);
  });
});
