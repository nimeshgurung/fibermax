import type { Food } from './meals.types';

type SpokenMeal = {
  text: string;
  hits: readonly (readonly [word: number, food: Food])[];
};

const oats: Food = { label: 'Oats', grams: 4, group: 'grains', emoji: '🥣' };
const raspberries: Food = { label: 'Raspberries', grams: 4, group: 'fruit', emoji: '🍓' };
const flaxseed: Food = { label: 'Flaxseed', grams: 3, group: 'nuts-seeds', emoji: '🌱' };
const pear: Food = { label: 'Pear', grams: 5, group: 'fruit', emoji: '🍐' };
const almonds: Food = { label: 'Almonds', grams: 3, group: 'nuts-seeds', emoji: '🌰' };
const chickpeas: Food = { label: 'Chickpeas', grams: 6, group: 'legumes', emoji: '🧆' };
const carrots: Food = { label: 'Carrots', grams: 3, group: 'vegetables', emoji: '🥕' };
const cheese: Food = { label: 'Cheese', grams: 0, group: 'not-plant', emoji: '🧀' };
const whiteBread: Food = { label: 'White bread', grams: 1, group: 'not-plant', emoji: '🍞' };

export const spokenMeals: readonly [SpokenMeal, ...SpokenMeal[]] = [
  {
    text: 'I had porridge with raspberries and a spoon of flaxseed',
    hits: [
      [2, oats],
      [4, raspberries],
      [9, flaxseed],
    ],
  },
  {
    text: 'Just a pear and a handful of almonds',
    hits: [
      [2, pear],
      [7, almonds],
    ],
  },
  {
    text: 'Hummus with carrot sticks',
    hits: [
      [0, chickpeas],
      [2, carrots],
    ],
  },
  {
    text: 'Cheese on white toast',
    hits: [
      [0, cheese],
      [3, whiteBread],
    ],
  },
];
