import type { CardElevation, CardTone, IconName, NoticeRequest } from '@fibermax/design-system';

export const cardElevations: readonly CardElevation[] = ['flat', 'low', 'card', 'floating'];

export const cardTones: readonly CardTone[] = ['raised', 'surface', 'variant'];

export const sampleMeals = [
  { name: 'Porridge with pear', time: 'Breakfast', grams: 9 },
  { name: 'Lentil soup', time: 'Lunch', grams: 8 },
  { name: 'Apple and almonds', time: 'Snack', grams: 6 },
  { name: 'Chickpea curry', time: 'Dinner', grams: 11 },
  { name: 'Rye crackers', time: 'Snack', grams: 4 },
  { name: 'Raspberries', time: 'Dessert', grams: 5 },
  { name: 'Black bean tacos', time: 'Dinner', grams: 12 },
  { name: 'Overnight oats', time: 'Breakfast', grams: 7 },
] as const;

export type FibreFood = {
  name: string;
  icon: IconName;
  fibre: string;
  effect: string;
  footnote: string;
};

export const fibreFoods: readonly FibreFood[] = [
  {
    name: 'Oats',
    icon: 'sprout',
    fibre: '4 g of fibre in a bowl',
    effect: 'Beta-glucan feeds the microbes that help keep your gut lining strong.',
    footnote: 'Counts as one plant this week.',
  },
  {
    name: 'Lentils',
    icon: 'star',
    fibre: '8 g of fibre in half a cup',
    effect: 'Resistant starch reaches your large gut and becomes food for good bacteria.',
    footnote: 'Pulses count once, however many kinds you eat.',
  },
  {
    name: 'Kiwi',
    icon: 'target',
    fibre: '2 g of fibre in one fruit',
    effect: 'Early evidence says two a day can help keep you regular.',
    footnote: 'Eat the skin for a little more.',
  },
];

export const sampleNotices: readonly { label: string; notice: NoticeRequest }[] = [
  {
    label: 'Swap done',
    notice: { message: 'Pear instead of crisps', detail: 'today', icon: 'check' },
  },
  { label: 'New food', notice: { message: 'New for your collection: kiwi', icon: 'star' } },
  {
    label: 'Long notice',
    notice: {
      message: 'Three new foods for your collection, and one more plant towards thirty this week',
    },
  },
];
