import type { CarouselSpec } from '../../shared/carousel';

export const easySwapsSpec: CarouselSpec = {
  id: 'easy-swaps',
  title: 'Easy swaps',
  palette: 'coral',
  slides: [
    {
      step: 'problem',
      headline: 'More fibre sounds like less fun.',
      line: "It doesn't have to be.",
    },
    {
      step: 'fix',
      headline: 'Swap white toast for wholemeal.',
      visual: {
        kind: 'swap',
        from: { food: 'oat', family: 3, label: 'White toast', grams: 2 },
        to: { food: 'oat', family: 3, label: 'Wholemeal', grams: 5 },
      },
    },
    {
      step: 'fix',
      headline: 'Swap juice for the whole orange.',
      visual: {
        kind: 'swap',
        from: { food: 'orange', family: 5, label: 'Orange juice', grams: 0.5 },
        to: { food: 'orange', family: 5, label: 'Whole orange', grams: 3 },
      },
    },
    {
      step: 'fix',
      headline: 'Swap crisps for popcorn.',
      visual: {
        kind: 'swap',
        from: { food: 'potato', family: 4, label: 'Crisps', grams: 1 },
        to: { food: 'corn', family: 3, label: 'Popcorn', grams: 3 },
      },
    },
    {
      step: 'fix',
      headline: 'Make it half rice, half lentils.',
      visual: {
        kind: 'swap',
        from: { food: 'seeds', family: 2, label: 'White rice', grams: 1 },
        to: { food: 'lentils', family: 5, label: 'Rice and lentils', grams: 5 },
      },
    },
    {
      step: 'outcome',
      headline: 'Same meals. About 11 g more.',
      line: 'Your microbes notice every gram.',
      visual: { kind: 'meter', grams: 26 },
    },
  ],
};
