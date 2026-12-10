import { describe, expect, it } from 'vitest';
import { tallyRequestSchema, tallyResponseSchema } from './onboarding.schema';

describe('onboarding contract', () => {
  it('accepts a spoken day of food', () => {
    expect(tallyRequestSchema.safeParse({ said: 'Porridge for breakfast' }).success).toBe(true);
  });

  it('rejects an empty message', () => {
    expect(tallyRequestSchema.safeParse({ said: '  ' }).success).toBe(false);
  });

  it('rejects a food in an unknown group', () => {
    const parsed = tallyResponseSchema.safeParse({
      foods: [{ words: 'crisps', label: 'Crisps', grams: 1, group: 'snacks' }],
      totalGrams: 1,
      reply: 'Crunchy.',
    });
    expect(parsed.success).toBe(false);
  });
});
