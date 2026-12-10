import type { ColorRole } from '../../theme';
import type { FoodFamily, FoodItem } from '../food-fibre';
import { initialOf, spokenAmount } from '../food-fibre';
import type { Meal } from './meal-row.types';

export const capitalise = (text: string) => text.charAt(0).toLocaleUpperCase() + text.slice(1);

function joinWithAnd(names: readonly string[]): string {
  if (names.length < 2) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1] ?? ''}`;
}

function mealGrams(items: readonly FoodItem[]): number {
  return items.reduce((total, item) => total + item.grams, 0);
}

export function mealRowText(meal: Meal, expanded: boolean) {
  const grams = mealGrams(meal.items);
  const names = joinWithAnd(meal.items.map((item) => item.name));
  return {
    title: capitalise(names),
    grams: grams > 0 ? `+${grams} g` : '0 g',
    gramsRole: (grams > 0 ? 'primaryStrong' : 'textMuted') as ColorRole,
    label: `${meal.time}, ${names}, ${spokenAmount(grams, 'g')}`,
    hint: expanded ? 'Hides each food' : 'Shows each food',
  };
}

type MealLeadContent =
  { kind: 'sticker'; label: string; family: FoodFamily } | { kind: 'badge'; glyph: string };

const NO_FOOD: FoodItem = { name: '', grams: 0, family: null };

export function mealLeadContent({ items, sticker, emoji }: Meal): MealLeadContent {
  const firstFood = items[0] ?? NO_FOOD;
  if (sticker) {
    return {
      kind: 'sticker',
      label: `Your photo of ${joinWithAnd(items.map((item) => item.name))}`,
      family: firstFood.family,
    };
  }
  return { kind: 'badge', glyph: emoji ?? initialOf(firstFood.name) };
}
