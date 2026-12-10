import type { CarouselSpec } from '../../shared/carousel';

export const startSlowSpec: CarouselSpec = {
  id: 'start-slow',
  title: 'Start slow',
  palette: 'goldenFerment',
  slides: [
    {
      step: 'problem',
      headline: 'Jumping straight to 30 g? Expect bloating.',
      line: 'Your microbes need time to adjust.',
    },
    {
      step: 'fix',
      headline: 'Add about 5 g each week.',
      line: 'Steps your gut can keep up with.',
      visual: { kind: 'weeks', grams: [5, 10, 15] },
    },
    {
      step: 'fix',
      headline: 'Drink more water as you go.',
      line: 'Fibre works best with fluid.',
    },
    {
      step: 'fix',
      headline: 'A little gas early on is normal.',
      line: 'It usually settles within a few weeks.',
    },
    {
      step: 'outcome',
      headline: 'Three weeks later: 30 g, no drama.',
      line: 'And microbes that are used to it.',
      visual: { kind: 'meter', grams: 30 },
    },
  ],
};
