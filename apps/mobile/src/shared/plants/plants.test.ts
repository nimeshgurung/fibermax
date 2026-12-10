import { describe, expect, it } from 'vitest';
import { plantsInOrder } from './plants.utils';

const usualDay = {
  day: '2026-12-07',
  minute: 480,
  foods: [
    { label: 'Porridge', group: 'grains' },
    { label: 'Ham sandwich', group: 'grains' },
    { label: 'Pasta with tomato sauce', group: 'grains' },
    { label: 'Crisps', group: 'not-plant' },
    { label: 'Oats', group: 'grains' },
  ],
};

describe('plantsInOrder', () => {
  it('turns only the plants inside the tally into plants, once each', () => {
    expect(plantsInOrder([usualDay], '').map((plant) => plant.name)).toEqual(['oats', 'tomatoes']);
  });
});
