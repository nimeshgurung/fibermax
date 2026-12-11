import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import {
  tallyRequestSchema,
  tallyResponseSchema,
  tweaksRequestSchema,
  tweaksResponseSchema,
  voiceTokenResponseSchema,
} from '.';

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

describe('onboarding contract under any input', () => {
  const schemas = [
    tallyRequestSchema,
    tallyResponseSchema,
    tweaksRequestSchema,
    tweaksResponseSchema,
    voiceTokenResponseSchema,
  ];

  it('judges any JSON without throwing, and what it accepts it accepts again', () => {
    const nearMiss = fc.record({
      said: fc.oneof(fc.string({ unit: 'grapheme', maxLength: 700 }), fc.jsonValue()),
      foods: fc.oneof(fc.array(fc.jsonValue(), { maxLength: 9 }), fc.jsonValue()),
      goalGrams: fc.oneof(fc.double(), fc.jsonValue()),
    });
    fc.assert(
      fc.property(fc.oneof(fc.jsonValue(), nearMiss), (input) => {
        for (const schema of schemas) {
          const parsed = schema.safeParse(input);
          if (parsed.success) expect(schema.safeParse(parsed.data).success).toBe(true);
        }
      }),
      { seed: 20261211, numRuns: 1000 },
    );
  });

  it('accepts a spoken day by its trimmed length only', () => {
    fc.assert(
      fc.property(fc.string({ unit: 'grapheme', maxLength: 700 }), (said) => {
        const size = said.trim().length;
        expect(tallyRequestSchema.safeParse({ said }).success).toBe(size >= 3 && size <= 600);
      }),
      { seed: 20261211, numRuns: 1000 },
    );
  });
});
