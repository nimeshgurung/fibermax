import { describe, expect, it } from 'vitest';
import { tallyRequestSchema, tallyResponseSchema, voiceTokenResponseSchema } from '.';

const oats = { words: 'porridge oats', label: 'Oats', grams: 4, group: 'grains' };

describe('onboarding contract', () => {
  it('accepts a spoken day of food, its tally and a short-lived voice token', () => {
    expect(tallyRequestSchema.safeParse({ said: 'Porridge for breakfast' }).success).toBe(true);
    expect(
      tallyResponseSchema.safeParse({ foods: [oats], totalGrams: 4, reply: 'Good start.' }).success,
    ).toBe(true);
    expect(voiceTokenResponseSchema.safeParse({ token: 'abc', expiresIn: 30 }).success).toBe(true);
  });

  it('rejects an empty message and a food in an unknown group', () => {
    expect(tallyRequestSchema.safeParse({ said: '  ' }).success).toBe(false);
    const crisps = { ...oats, words: 'crisps', label: 'Crisps', group: 'snacks' };
    expect(
      tallyResponseSchema.safeParse({ foods: [crisps], totalGrams: 4, reply: 'Crunchy.' }).success,
    ).toBe(false);
  });
});
