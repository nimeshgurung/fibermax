import { dailyGoalGrams } from '@fibermax/api-contract';
import type { Profile } from './profile.types';

export const sampleProfile: Profile = {
  onboarded: true,
  said: 'Usually porridge for breakfast, a ham sandwich at lunch, pasta for tea and crisps in the afternoon.',
  foods: [
    { words: 'porridge', label: 'Porridge', grams: 4, group: 'grains', meal: 0 },
    { words: 'ham sandwich', label: 'Ham sandwich', grams: 4, group: 'grains', meal: 1 },
    { words: 'pasta', label: 'Pasta with tomato sauce', grams: 4, group: 'grains', meal: 2 },
    { words: 'crisps', label: 'Crisps', grams: 1, group: 'not-plant', meal: 3 },
  ],
  baseGrams: 13,
  goalGrams: dailyGoalGrams,
  tweaks: [
    {
      id: 'flax',
      title: 'Seeds on your porridge',
      why: 'A spoon of flaxseed or chia, and the bowl you already eat works harder.',
      grams: 3,
      group: 'nuts-seeds',
      replaces: null,
    },
    {
      id: 'beans',
      title: 'Beans in your pasta',
      why: 'Half a tin of beans: cheap, filling, and slow-fermenting, so gentler on your gut.',
      grams: 6,
      group: 'legumes',
      replaces: null,
    },
  ],
  pace: 2,
  talksBack: true,
};
