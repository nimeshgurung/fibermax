import type { FoodItem, Meal, MascotPose } from '@fibermax/design-system';

export const FIBRE_GOAL = 30;

type SampleFood = FoodItem & { emoji: string };

export const sampleFoods: readonly SampleFood[] = [
  { name: 'oats', grams: 4, family: 4, emoji: '🥣' },
  { name: 'raspberries', grams: 4, family: 0, emoji: '🍓' },
  { name: 'lentil soup', grams: 8, family: 7, emoji: '🍲' },
  { name: 'pear', grams: 6, family: 2, emoji: '🍐' },
  { name: 'chickpeas', grams: 6, family: 5, emoji: '🧆' },
  { name: 'broccoli', grams: 3, family: 3, emoji: '🥦' },
  { name: 'almonds', grams: 4, family: 1, emoji: '🌰' },
];

export const toastBreakfast: Meal = {
  id: 'toast',
  time: '08:10',
  emoji: '🍞',
  items: [{ name: 'white toast', grams: 1, family: null }],
};

export const photoLunch: readonly FoodItem[] = [
  { name: 'bean salad', grams: 7, family: 6 },
  { name: 'rocket', grams: 1, family: 3 },
];

export const galleryMeals: readonly Meal[] = [
  {
    id: 'breakfast',
    time: '07:40',
    emoji: '🥣',
    items: [
      { name: 'oats', grams: 4, family: 4 },
      { name: 'banana', grams: 3, family: 2 },
      { name: 'walnuts', grams: 2, family: 1 },
    ],
  },
  {
    id: 'lunch',
    time: '13:05',
    sticker: { emoji: '🥗' },
    items: photoLunch,
  },
  {
    id: 'snack',
    time: '16:20',
    items: [{ name: 'crisps', grams: 0, family: null }],
  },
];

export const pastDaysFibre: readonly number[] = [22, 14, 27, 9, 18, 30, 12];

export const maxLines: readonly { below: number; line: string }[] = [
  { below: 6, line: 'I’m running on toast.' },
  { below: 16, line: 'Better. Keep it coming.' },
  { below: FIBRE_GOAL, line: 'Now we’re talking.' },
  { below: Number.POSITIVE_INFINITY, line: 'I feel amazing.' },
];

export const POKE_LINE = 'Hey, that tickles!';

export const poseChoices: readonly { label: string; value: MascotPose | 'auto' }[] = [
  { label: 'Auto', value: 'auto' },
  { label: 'Idle', value: 'idle' },
  { label: 'Open', value: 'open' },
  { label: 'Joy', value: 'joy' },
  { label: 'Tired', value: 'tired' },
];
