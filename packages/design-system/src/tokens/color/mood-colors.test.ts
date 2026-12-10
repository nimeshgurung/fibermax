import { describe, expect, it } from 'vitest';
import { moodColors } from './mood-colors.utils';
import { palettes } from './palette.data';

describe('moodColors', () => {
  it('matches the prototype for Tide Pool on an empty day', () => {
    expect(moodColors(palettes.tidePool, 0)).toEqual({
      brand: '#BAC7C9',
      deep: '#6C8284',
      tint: '#F5F7F7',
      soft: '#E5EAEB',
      sky: '#E8ECED',
      page: '#E4EBF1',
      pageDeep: '#BED7DA',
      ink: '#162122',
      mute: '#75878A',
    });
  });

  it('matches the prototype for Tide Pool halfway and at the goal', () => {
    expect(moodColors(palettes.tidePool, 0.5).brand).toBe('#8ED0DB');
    expect(moodColors(palettes.tidePool, 0.5).pageDeep).toBe('#9FD8DE');
    expect(moodColors(palettes.tidePool, 1).deep).toBe('#299DA8');
    expect(moodColors(palettes.tidePool, 1).sky).toBe('#CEEBF8');
  });

  it('matches the prototype for Coral at the goal', () => {
    expect(moodColors(palettes.coral, 1)).toMatchObject({
      brand: '#EB7270',
      deep: '#D43F44',
      page: '#F7DFD4',
      ink: '#221616',
    });
  });
});
