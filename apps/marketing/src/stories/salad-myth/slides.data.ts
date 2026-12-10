import type { CarouselSpec } from '../../shared/carousel';

export const saladMythSpec: CarouselSpec = {
  id: 'salad-myth',
  title: 'The salad myth',
  palette: 'calmBlue',
  slides: [
    {
      step: 'myth',
      headline: 'A big salad covers your fibre.',
      line: "It's the healthy choice, right?",
      visual: {
        kind: 'chips',
        items: [
          { food: 'leaf', family: 0, label: 'Leaves', grams: 1 },
          { food: 'tomato', family: 4, label: 'Tomato', grams: 1 },
        ],
      },
    },
    {
      step: 'fact',
      headline: 'Leaves and tomato: about 2 g.',
      line: 'Mostly water. Lovely, but light.',
      visual: { kind: 'meter', grams: 2 },
    },
    {
      step: 'fix',
      headline: 'Add chickpeas and half an avocado.',
      visual: {
        kind: 'adds',
        items: [
          { food: 'chickpea', family: 3, label: 'Half a tin of chickpeas', grams: 6 },
          { food: 'avocado', family: 1, label: 'Half an avocado', grams: 5 },
        ],
      },
    },
    {
      step: 'fix',
      headline: 'Finish with a spoon of seeds.',
      visual: {
        kind: 'adds',
        items: [{ food: 'seeds', family: 0, label: 'Mixed seeds', grams: 2 }],
      },
    },
    {
      step: 'outcome',
      headline: 'Same bowl, now about 15 g.',
      line: 'Half your day in one salad.',
      visual: { kind: 'meter', grams: 15 },
    },
  ],
};
