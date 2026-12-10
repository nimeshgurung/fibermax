import type { CarouselSpec } from '../../shared/carousel';

export const plantVarietySpec: CarouselSpec = {
  id: 'plant-variety',
  title: 'Thirty plants a week',
  palette: 'thirtyPlants',
  slides: [
    {
      step: 'problem',
      headline: 'Same five plants, every single week?',
      line: 'They feed the same few microbes.',
    },
    {
      step: 'fact',
      headline: 'Different plants feed different microbes.',
      visual: {
        kind: 'pairs',
        items: [
          { food: 'oat', family: 3, label: 'Oats', grams: 0 },
          { food: 'bean', family: 6, label: 'Beans', grams: 0 },
          { food: 'blueberry', family: 7, label: 'Berries', grams: 0 },
          { food: 'broccoli', family: 0, label: 'Greens', grams: 0 },
        ],
      },
    },
    {
      step: 'fix',
      headline: 'Herbs, spices, nuts and seeds count.',
      line: 'Each different one is a plant.',
      visual: {
        kind: 'chips',
        items: [
          { food: 'chilli', family: 4, label: 'Chilli', grams: 0 },
          { food: 'walnut', family: 2, label: 'Walnuts', grams: 0 },
          { food: 'seeds', family: 0, label: 'Seeds', grams: 0 },
          { food: 'onion', family: 6, label: 'Onion', grams: 0 },
        ],
      },
    },
    {
      step: 'fix',
      headline: 'Frozen and tinned count too.',
      visual: {
        kind: 'chips',
        items: [
          { food: 'peas', family: 1, label: 'Frozen peas', grams: 0 },
          { food: 'corn', family: 3, label: 'Tinned corn', grams: 0 },
          { food: 'chickpea', family: 5, label: 'Chickpeas', grams: 0 },
        ],
      },
    },
    {
      step: 'outcome',
      headline: 'Aim for 30 different plants a week.',
      line: 'Linked to a more varied gut.',
    },
  ],
};
