import type { CataloguePlant, FibreType } from '@/shared/plants';
import type { CollectionSet } from './collections.types';

const FEEDS: Readonly<Record<FibreType, readonly string[]>> = {
  starch: ['starch', 'butyrate'],
  inulin: ['bifido', 'butyrate'],
  beansugar: ['bifido'],
  betaglucan: ['breakers', 'butyrate'],
  pectin: ['breakers'],
  gel: ['breakers'],
  bran: ['breakers'],
  tough: [],
};

const bacteriaFedBy = (plant: CataloguePlant) => [
  ...new Set(plant.fibres.flatMap((fibre) => FEEDS[fibre])),
];

export const collectionSets: readonly CollectionSet[] = [
  {
    id: 'bug',
    name: 'Gut bacteria fed',
    sub: 'Groups of gut bacteria your foods feed. Fill each with 5 different foods. Everyone’s gut is a bit different.',
    of: bacteriaFedBy,
    look: 'bug',
    need: 5,
    slots: [
      {
        id: 'starch',
        label: 'Starch eaters',
        note: 'They live on resistant starch.',
        science: 'Ruminococcus',
        kind: 5,
      },
      {
        id: 'bifido',
        label: 'Bifido',
        note: 'They like inulin and bean sugars.',
        science: 'Bifidobacterium',
        kind: 3,
      },
      {
        id: 'breakers',
        label: 'Plant fibre breakers',
        note: 'They split pectin and other plant fibre into smaller pieces.',
        science: 'Bacteroides',
        kind: 8,
      },
      {
        id: 'butyrate',
        label: 'Butyrate makers',
        note: 'They make butyrate, the main fuel for the cells lining your gut.',
        science: 'Faecalibacterium, Roseburia',
        kind: 1,
      },
    ],
  },
  {
    id: 'fibre',
    name: 'Fibre types',
    sub: 'Different kinds of fibre feed different gut bacteria. Fill each with 3 different foods.',
    of: (plant) => plant.fibres,
    look: 'food',
    need: 3,
    slots: [
      {
        id: 'pectin',
        label: 'Pectin',
        note: 'The soft fibre in fruit and veg. It’s what sets jam.',
      },
      {
        id: 'starch',
        label: 'Resistant starch',
        note: 'Starch that gets past digestion. Cooked and cooled rice, potatoes and beans have more.',
      },
      { id: 'inulin', label: 'Inulin', note: 'Found in onions, leeks, garlic and chicory.' },
      { id: 'betaglucan', label: 'Beta-glucan', note: 'The fibre that makes porridge thick.' },
      { id: 'gel', label: 'Gel fibre', note: 'Turns gloopy in water, like soaked chia.' },
      { id: 'bran', label: 'Bran', note: 'The outer layer of whole grains.' },
      {
        id: 'beansugar',
        label: 'Bean sugars',
        note: 'The sugars in beans that can make you windy.',
      },
      {
        id: 'tough',
        label: 'Tough fibre',
        note: 'Skins, husks and stalks. Mostly passes through and keeps things moving.',
      },
    ],
  },
  {
    id: 'group',
    name: 'Food groups',
    sub: 'Fruit, veg, beans, grains and more. Every plant food counts.',
    of: (plant) => [plant.group],
    look: 'food',
    need: 1,
    slots: [
      { id: 'fruit', label: 'Fruit' },
      { id: 'veg', label: 'Veg' },
      { id: 'pulses', label: 'Beans and lentils' },
      { id: 'grains', label: 'Grains' },
      { id: 'nuts', label: 'Nuts and seeds' },
      { id: 'herbs', label: 'Herbs and spices' },
      { id: 'mushrooms', label: 'Mushrooms' },
      { id: 'seaweed', label: 'Seaweed' },
    ],
  },
  {
    id: 'colour',
    name: 'Colours',
    sub: 'Each colour comes from different plant chemicals.',
    of: (plant) => [plant.colour],
    look: 'colour',
    need: 1,
    slots: [
      { id: 'green', label: 'Green' },
      { id: 'red', label: 'Red' },
      { id: 'orange', label: 'Orange' },
      { id: 'yellow', label: 'Yellow' },
      { id: 'purple', label: 'Purple' },
      { id: 'brown', label: 'Brown' },
      { id: 'white', label: 'White' },
    ],
  },
];

export const collectionsCopy = {
  setsLede:
    'Each food you collect fills a slot in several sets at once. Tap a slot to see what fills it.',
  setsFoot:
    'Fibre and gut bacteria details are simplified, and everyone responds a bit differently.',
  stillToFind: 'Still to find',
};
