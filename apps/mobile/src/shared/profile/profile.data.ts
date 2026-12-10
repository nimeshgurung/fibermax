import { dailyGoalGrams } from '@fibermax/api-contract';
import type { Profile } from './profile.types';

export const sampleProfile: Profile = {
  onboarded: true,
  said: 'Usually porridge for breakfast, a ham sandwich at lunch, pasta for tea and crisps in the afternoon.',
  foods: [
    { words: 'porridge', label: 'Porridge', grams: 4, group: 'grains' },
    { words: 'ham sandwich', label: 'Ham sandwich', grams: 4, group: 'grains' },
    { words: 'pasta', label: 'Pasta with tomato sauce', grams: 4, group: 'grains' },
    { words: 'crisps', label: 'Crisps', grams: 1, group: 'not-plant' },
  ],
  baseGrams: 13,
  goalGrams: dailyGoalGrams,
  tweaks: [
    {
      id: 'flax-porridge',
      title: 'Flax on porridge',
      why: 'A spoonful of seeds stirs in and nobody notices.',
      grams: 3,
      group: 'nuts-seeds',
      replaces: null,
    },
    {
      id: 'beans-pasta',
      title: 'Beans in the pasta sauce',
      why: 'Half a tin of beans thickens the sauce.',
      grams: 5,
      group: 'legumes',
      replaces: null,
    },
  ],
  pace: 2,
};
