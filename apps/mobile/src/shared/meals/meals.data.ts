import type { FoodGroup } from '@fibermax/api-contract';
import type { DayMenu, Food } from './meals.types';

export const weeklyPlantGoal = 30;

export const groupEmoji: Readonly<Record<FoodGroup, string>> = {
  grains: '🌾',
  legumes: '🫘',
  vegetables: '🥦',
  fruit: '🍎',
  'nuts-seeds': '🌰',
  'not-plant': '🍽️',
};

export const groupNames: Readonly<Record<FoodGroup, string>> = {
  grains: 'Grains',
  legumes: 'Beans and lentils',
  vegetables: 'Veg',
  fruit: 'Fruit',
  'nuts-seeds': 'Nuts and seeds',
  'not-plant': 'Other',
};

export const foodCatalogue: readonly Food[] = [
  { label: 'Oats', grams: 4, group: 'grains', emoji: '🥣' },
  { label: 'Wholemeal toast', grams: 4, group: 'grains', emoji: '🍞' },
  { label: 'Raspberries', grams: 4, group: 'fruit', emoji: '🍓' },
  { label: 'Pear', grams: 6, group: 'fruit', emoji: '🍐' },
  { label: 'Banana', grams: 3, group: 'fruit', emoji: '🍌' },
  { label: 'Apple', grams: 4, group: 'fruit', emoji: '🍎' },
  { label: 'Kiwi', grams: 2, group: 'fruit', emoji: '🥝' },
  { label: 'Lentil soup', grams: 8, group: 'legumes', emoji: '🍲' },
  { label: 'Baked beans', grams: 5, group: 'legumes', emoji: '🫘' },
  { label: 'Hummus', grams: 3, group: 'legumes', emoji: '🧆' },
  { label: 'Broccoli', grams: 3, group: 'vegetables', emoji: '🥦' },
  { label: 'Carrot sticks', grams: 2, group: 'vegetables', emoji: '🥕' },
  { label: 'Almonds', grams: 4, group: 'nuts-seeds', emoji: '🌰' },
  { label: 'Flaxseed', grams: 3, group: 'nuts-seeds', emoji: '🌱' },
];

export const usualMealMinutes: readonly number[] = [490, 760, 930, 1110, 1200];

const dish = (label: string, grams: number, group: FoodGroup): Food => ({
  label,
  grams,
  group,
  emoji: groupEmoji[group],
});

export const pastWeekMenus: readonly DayMenu[] = [
  [
    { minute: 1210, foods: [dish('Pizza', 2, 'not-plant'), dish('Side salad', 2, 'vegetables')] },
    { minute: 770, foods: [dish('Pasta', 2, 'not-plant'), dish('Tomato sauce', 2, 'vegetables')] },
    { minute: 495, foods: [dish('White toast', 1, 'not-plant')] },
  ],
  [
    {
      minute: 1170,
      foods: [
        dish('Salmon', 0, 'not-plant'),
        dish('Broccoli', 3, 'vegetables'),
        dish('Peas', 4, 'vegetables'),
      ],
    },
    { minute: 785, foods: [dish('Bean chilli', 8, 'legumes'), dish('Brown rice', 3, 'grains')] },
    {
      minute: 460,
      foods: [
        dish('Oats', 4, 'grains'),
        dish('Banana', 2, 'fruit'),
        dish('Walnuts', 1, 'nuts-seeds'),
      ],
    },
  ],
];
