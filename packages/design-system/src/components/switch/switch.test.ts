import { describe, expect, it } from 'vitest';
import { switchGeometry } from './switch.constants';
import { switchAppearance, switchKnobFrame } from './switch.utils';

describe('switchGeometry', () => {
  it('keeps the HIG switch proportions', () => {
    expect(switchGeometry.knobSize).toBe(27);
    expect(switchGeometry.travel).toBe(20);
  });
});

describe('switchKnobFrame', () => {
  it('rests at the leading edge when off', () => {
    expect(switchKnobFrame(0, 0, switchGeometry)).toEqual({ width: 27, offset: 0 });
  });

  it('travels the full track when on', () => {
    expect(switchKnobFrame(1, 0, switchGeometry)).toEqual({ width: 27, offset: 20 });
  });

  it('stretches toward the centre while pressed', () => {
    expect(switchKnobFrame(0, 1, switchGeometry)).toEqual({ width: 33, offset: 0 });
    expect(switchKnobFrame(1, 1, switchGeometry)).toEqual({ width: 33, offset: 14 });
  });
});

describe('switchAppearance', () => {
  it('fills the on track with the strong accent and lifts the knob', () => {
    expect(switchAppearance(false)).toEqual({ onTrack: 'primaryStrong', knobElevation: 'low' });
  });

  it('dims the on track and flattens the knob when disabled', () => {
    expect(switchAppearance(true)).toEqual({
      onTrack: 'primaryContainer',
      knobElevation: 'flat',
    });
  });
});
