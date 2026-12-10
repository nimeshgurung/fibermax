import beansAvocadoSweetcorn from '../../../assets/meals/beans-avocado-sweetcorn.jpg';
import lentilsRiceSpinach from '../../../assets/meals/lentils-rice-spinach.jpg';
import type { Plate } from './meals.types';

export const samplePlates: readonly [Plate, ...Plate[]] = [
  {
    label: 'Lentils, rice and spinach',
    source: lentilsRiceSpinach,
    foods: [
      { label: 'Red lentil dal', grams: 8, group: 'legumes', emoji: '🍲' },
      { label: 'Brown rice', grams: 3, group: 'grains', emoji: '🍚' },
      { label: 'Spinach', grams: 2, group: 'vegetables', emoji: '🥬' },
    ],
  },
  {
    label: 'Beans, avocado and sweetcorn',
    source: beansAvocadoSweetcorn,
    foods: [
      { label: 'Black beans', grams: 7, group: 'legumes', emoji: '🫘' },
      { label: 'Avocado', grams: 5, group: 'fruit', emoji: '🥑' },
      { label: 'Sweetcorn', grams: 2, group: 'vegetables', emoji: '🌽' },
    ],
  },
];
