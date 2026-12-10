import { describe, expect, it } from 'vitest';
import { joinWithAnd, mealGrams, mealLeadContent, mealRowText, mealTitle } from './meal-row.utils';

const breakfast = [
  { name: 'oats', grams: 4, family: 4 },
  { name: 'banana', grams: 3, family: 2 },
  { name: 'walnuts', grams: 2, family: 1 },
];

const meal = { id: 'breakfast', time: '07:40', items: breakfast };

describe('meal row words', () => {
  it('joins foods the way people say them', () => {
    expect(joinWithAnd([])).toBe('');
    expect(joinWithAnd(['oats'])).toBe('oats');
    expect(joinWithAnd(['oats', 'banana'])).toBe('oats and banana');
    expect(mealTitle(breakfast)).toBe('Oats, banana and walnuts');
  });

  it('adds up the fibre and shows it as a gain', () => {
    expect(mealGrams(breakfast)).toBe(9);
    const text = mealRowText(meal, false);
    expect(text.grams).toBe('+9 g');
    expect(text.gramsRole).toBe('primaryStrong');
  });

  it('mutes a meal with no fibre', () => {
    const crisps = { ...meal, items: [{ name: 'crisps', grams: 0, family: null }] };
    const text = mealRowText(crisps, false);
    expect(text.grams).toBe('0 g');
    expect(text.gramsRole).toBe('textMuted');
  });

  it('reads the whole row for VoiceOver and says what a tap does', () => {
    expect(mealRowText(meal, false).label).toBe('07:40, oats, banana and walnuts, 9 grams');
    expect(mealRowText(meal, false).hint).toBe('Shows each food');
    expect(mealRowText(meal, true).hint).toBe('Hides each food');
  });
});

describe('meal lead', () => {
  it('uses a sticker for photographed meals', () => {
    expect(mealLeadContent({ ...meal, sticker: {} })).toEqual({
      kind: 'sticker',
      label: 'Your photo of oats, banana and walnuts',
      family: 4,
    });
  });

  it('falls back from emoji to the first food’s initial', () => {
    expect(mealLeadContent({ ...meal, emoji: '🥣' })).toEqual({ kind: 'badge', glyph: '🥣' });
    expect(mealLeadContent(meal)).toEqual({ kind: 'badge', glyph: 'O' });
    expect(mealLeadContent({ ...meal, items: [] })).toEqual({ kind: 'badge', glyph: '' });
  });
});
