import type { CarouselSpec } from '../../shared/carousel';

export const fibreGapSpec: CarouselSpec = {
  id: 'fibre-gap',
  title: 'The 30 g gap',
  palette: 'tidePool',
  slides: [
    {
      step: 'problem',
      headline: 'You need 30 g of fibre a day.',
      line: 'Most adults eat about half.',
      visual: { kind: 'meter', grams: 15 },
    },
    {
      step: 'fix',
      headline: 'Breakfast: oats and berries.',
      visual: {
        kind: 'adds',
        items: [
          { food: 'oat', family: 3, label: 'Porridge oats', grams: 4 },
          { food: 'blueberry', family: 7, label: 'A handful of berries', grams: 3 },
        ],
      },
    },
    {
      step: 'fix',
      headline: 'Lunch: beans on wholemeal toast.',
      visual: {
        kind: 'adds',
        items: [
          { food: 'bean', family: 6, label: 'Half a tin of beans', grams: 7 },
          { food: 'oat', family: 3, label: 'Two wholemeal slices', grams: 5 },
        ],
      },
    },
    {
      step: 'fix',
      headline: 'Snack: an apple and some almonds.',
      visual: {
        kind: 'adds',
        items: [
          { food: 'apple', family: 4, label: 'An apple, skin on', grams: 3 },
          { food: 'almond', family: 5, label: 'A handful of almonds', grams: 3 },
        ],
      },
    },
    {
      step: 'fix',
      headline: 'Dinner: peas and a jacket potato.',
      visual: {
        kind: 'adds',
        items: [
          { food: 'peas', family: 1, label: 'Frozen peas', grams: 4 },
          { food: 'potato', family: 4, label: 'Potato, skin on', grams: 4 },
        ],
      },
    },
    {
      step: 'outcome',
      headline: 'Four meals. Over 30 g.',
      line: 'Your microbes turn fibre into fuel.',
      visual: { kind: 'meter', grams: 33 },
    },
  ],
};
