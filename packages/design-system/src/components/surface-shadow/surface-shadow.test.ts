import { describe, expect, it } from 'vitest';
import { elevation } from '../../tokens';
import { shadowColor, shadowLayers, surfaceShadow } from './surface-shadow.utils';

const light = { scheme: 'light', color: { ink: '#201018', deep: '#0A6070' } } as const;
const dark = { scheme: 'dark', color: { ink: '#F0E8EC', deep: '#70D0E0' } } as const;

describe('shadowLayers', () => {
  it('draws nothing for a flat surface', () => {
    expect(shadowLayers('flat')).toEqual([]);
  });

  it('keeps shallow tiers to a single layer', () => {
    expect(shadowLayers('hairline')).toEqual(['hairline']);
    expect(shadowLayers('low')).toEqual(['low']);
    expect(shadowLayers('sheet')).toEqual(['sheet']);
  });

  it('pairs raised tiers with a crisp key shadow under the ambient one', () => {
    expect(shadowLayers('card')).toEqual(['low', 'card']);
    expect(shadowLayers('modal')).toEqual(['low', 'modal']);
  });
});

describe('shadowColor', () => {
  it('tints light shadows with the palette ink or deep colour', () => {
    expect(shadowColor(elevation.card, light)).toBe('#0A60701C');
    expect(shadowColor(elevation.low, light)).toBe('#20101812');
  });

  it('uses a stronger black in dark mode, capped', () => {
    expect(shadowColor(elevation.card, dark)).toBe('#00000046');
    expect(shadowColor({ ...elevation.modal, opacity: 0.9 }, dark)).toBe('#00000099');
  });
});

describe('surfaceShadow', () => {
  it('maps every layer to a box shadow from the elevation tokens', () => {
    expect(surfaceShadow('card', light)).toEqual([
      { offsetX: 0, offsetY: 1, blurRadius: 3, color: '#20101812' },
      { offsetX: 0, offsetY: 16, blurRadius: 36, color: '#0A60701C' },
    ]);
  });
});
