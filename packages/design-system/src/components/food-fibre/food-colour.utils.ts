import type { FamilyColors, FamilySwatch } from '../../tokens';
import type { FoodFamily } from './food-fibre.types';

export function foodSwatch(colors: FamilyColors, family: FoodFamily): FamilySwatch {
  if (family === null) return colors.nonPlant;
  const count = colors.families.length;
  return colors.families[((family % count) + count) % count] ?? colors.nonPlant;
}

export function initialOf(name: string): string {
  const [first = ''] = Array.from(name.trim());
  return first.toLocaleUpperCase();
}
