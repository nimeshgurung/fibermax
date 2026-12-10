import type { Story } from './catalogue.types';

const END = 'End card: logo and "Feed your microbes."';

export const catalogue: readonly Story[] = [
  {
    id: 'never-alone',
    title: 'You never eat alone',
    video: 'A desk lunch for one feeds a crowd.',
    slides: [],
  },
  {
    id: 'grans-soup',
    title: "Gran's soup",
    video: "Gran's lentil soup brings old friends back.",
    slides: [],
  },
  {
    id: 'monday-promise',
    title: 'The Monday promise',
    video: 'Strict diets crash. Small adds stick.',
    slides: [],
  },
  {
    id: 'new-city',
    title: 'New city',
    video: 'New plants bring new neighbours, inside and out.',
    slides: [],
  },
  {
    id: 'bedtime-story',
    title: 'The bedtime story',
    video: 'A child eats peas for the little ones.',
    slides: [],
  },
  {
    id: 'fibre-gap',
    title: 'The 30 g gap',
    post: "Most of us eat half the fibre we need. Here's a day that gets to 30 g.",
    slides: [
      'Problem: most adults eat half of 30 g.',
      'Breakfast: oats and berries, 7 g.',
      'Lunch: beans on wholemeal, 12 g.',
      'Snack: an apple and almonds, 6 g.',
      'Dinner: peas and a jacket potato, 8 g.',
      'Outcome: 33 g across four meals.',
      END,
    ],
  },
  {
    id: 'salad-myth',
    title: 'The salad myth',
    post: "A big salad isn't the fibre win it looks like. Two easy adds fix it.",
    slides: [
      'Myth: a big salad covers your fibre.',
      'Fact: leaves and tomato give about 2 g.',
      'Fix: chickpeas and avocado add 11 g.',
      'Fix: a spoon of seeds adds 2 g.',
      'Outcome: the same bowl, about 15 g.',
      END,
    ],
  },
  {
    id: 'start-slow',
    title: 'Start slow',
    post: 'More fibre without the bloat: build up over three weeks.',
    slides: [
      'Problem: jumping straight to 30 g bloats you.',
      'Fix: add about 5 g each week.',
      'Fix: drink more water as you go.',
      'Reassurance: early gas usually settles.',
      'Outcome: 30 g in three weeks.',
      END,
    ],
  },
  {
    id: 'plant-variety',
    title: 'Thirty plants a week',
    post: 'Your microbes love variety. Herbs, nuts, seeds and tins all count.',
    slides: [
      'Problem: the same five plants every week.',
      'Fact: each plant feeds different microbes.',
      'Fix: herbs, spices, nuts and seeds count.',
      'Fix: frozen and tinned count too.',
      'Outcome: aim for 30 plants a week.',
      END,
    ],
  },
  {
    id: 'easy-swaps',
    title: 'Easy swaps',
    post: 'Same meals, about 11 g more fibre. Four swaps to try this week.',
    slides: [
      'Problem: more fibre sounds like less fun.',
      'Swap: white toast to wholemeal, 3 g more.',
      'Swap: juice to a whole orange, 2.5 g more.',
      'Swap: crisps to popcorn, 2 g more.',
      'Swap: half rice, half lentils, 4 g more.',
      'Outcome: same meals, about 11 g more.',
      END,
    ],
  },
];
