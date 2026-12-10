import { describe, expect, it } from 'vitest';
import {
  segmentAccessibilityLabel,
  segmentHeightToken,
  segmentLabelColors,
  segmentWidth,
  selectedSegmentIndex,
} from './segmented-control.utils';

const PACES = [
  { value: 'gentle', label: 'Gentle', detail: '+1 g a week' },
  { value: 'steady', label: 'Steady' },
  { value: 'keen', label: 'Keen' },
] as const;

describe('selectedSegmentIndex', () => {
  it('finds the selected option', () => {
    expect(selectedSegmentIndex(PACES, 'keen')).toBe(2);
  });

  it('falls back to the first segment for an unknown value', () => {
    expect(selectedSegmentIndex<string>(PACES, 'fast')).toBe(0);
  });
});

describe('segmentWidth', () => {
  it('splits the track inside its inset evenly', () => {
    expect(segmentWidth(304, 3, 2)).toBe(100);
  });

  it('stays at zero before the track is measured', () => {
    expect(segmentWidth(0, 3, 2)).toBe(0);
    expect(segmentWidth(200, 0, 2)).toBe(0);
  });
});

describe('segmentAccessibilityLabel', () => {
  it('reads the detail after the label', () => {
    expect(segmentAccessibilityLabel(PACES[0])).toBe('Gentle, +1 g a week');
    expect(segmentAccessibilityLabel(PACES[1])).toBe('Steady');
  });
});

describe('segmentLabelColors', () => {
  it('marks the selected segment in the accent colour', () => {
    expect(segmentLabelColors(true, false).label).toBe('textAccent');
    expect(segmentLabelColors(false, false).label).toBe('text');
  });

  it('dims every label when disabled', () => {
    expect(segmentLabelColors(true, true)).toEqual({
      label: 'textDisabled',
      detail: 'textDisabled',
    });
  });
});

describe('segmentHeightToken', () => {
  it('grows to the regular height when any segment has a detail line', () => {
    expect(segmentHeightToken(PACES)).toBe('regular');
    expect(segmentHeightToken(PACES.slice(1))).toBe('compact');
  });
});
