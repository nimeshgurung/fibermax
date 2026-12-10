import { describe, expect, it } from 'vitest';
import { foodCatalogue } from './meals.data';
import { getMealsState, logMeal, resetToday } from './meals.store';
import { summariseMeals } from './meals.utils';

const usualFoods = [
  { words: 'porridge', label: 'Porridge', grams: 4, group: 'grains' as const },
  { words: 'crisps', label: 'Crisps', grams: 1, group: 'not-plant' as const },
];

const today = () => summariseMeals(getMealsState(), usualFoods, new Date());

describe('meals store', () => {
  it('adds a food to today and updates the total, the plants and the week', () => {
    resetToday();
    const pear = foodCatalogue.find((food) => food.label === 'Pear');
    if (!pear) throw new Error('The catalogue needs a pear.');
    const before = today();

    const meal = logMeal([pear]);
    const after = today();

    expect(after.todayGrams).toBe(before.todayGrams + pear.grams);
    expect(after.todayPlants.length).toBe(before.todayPlants.length + 1);
    expect(after.today.map((entry) => entry.id)).toContain(meal.id);
    expect(after.weekPlants.map((food) => food.label)).toContain('Pear');
    expect(getMealsState().freshId).toBe(meal.id);

    resetToday();
    expect(today().todayGrams).toBe(before.todayGrams);
  });
});
