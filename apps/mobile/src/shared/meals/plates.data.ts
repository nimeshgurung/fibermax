import beansAvocadoSweetcorn from '../../../assets/meals/beans-avocado-sweetcorn.jpg';
import lentilsRiceSpinach from '../../../assets/meals/lentils-rice-spinach.jpg';
import type { Plate } from './meals.types';

export const samplePlates: readonly [Plate, ...Plate[]] = [
  {
    label: 'Lentils, rice and spinach',
    source: lentilsRiceSpinach,
    foods: [
      { label: 'Lentils', grams: 8, group: 'legumes', emoji: '🍲' },
      { label: 'Brown rice', grams: 3, group: 'grains', emoji: '🍚' },
      { label: 'Spinach', grams: 2, group: 'vegetables', emoji: '🥬' },
    ],
    spots: [
      [0.3, 0.5],
      [0.64, 0.3],
      [0.65, 0.71],
    ],
    circle: [0.498, 0.498, 0.421],
  },
  {
    label: 'Beans, avocado and sweetcorn',
    source: beansAvocadoSweetcorn,
    foods: [
      { label: 'Beans', grams: 8, group: 'legumes', emoji: '🫘' },
      { label: 'Avocado', grams: 5, group: 'fruit', emoji: '🥑' },
      { label: 'Sweetcorn', grams: 2, group: 'vegetables', emoji: '🌽' },
    ],
    spots: [
      [0.3, 0.52],
      [0.69, 0.32],
      [0.65, 0.73],
    ],
    circle: [0.5, 0.5, 0.433],
  },
];
