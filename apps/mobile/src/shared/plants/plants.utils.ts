import { plantAliases, plantCatalogue } from './plants.data';
import type { CataloguePlant, EatenPlant } from './plants.types';

const UNLISTED_KINDS_FROM = 100;
const UNLISTED_KIND_SPREAD = 50;

function cataloguePlant(label: string): CataloguePlant | null {
  const key = label.trim().toLowerCase();
  const name = plantAliases[key] ?? key;
  return plantCatalogue.find((plant) => plant.name === name) ?? null;
}

function unlistedKind(label: string): number {
  let hash = 0;
  for (const letter of label) hash = (hash * 31 + letter.charCodeAt(0)) % UNLISTED_KIND_SPREAD;
  return UNLISTED_KINDS_FROM + hash;
}

export function eatenPlant(label: string): EatenPlant {
  const plant = cataloguePlant(label);
  return {
    name: label,
    kind: plant?.kind ?? unlistedKind(label),
    colour: plant?.colour ?? null,
    plant,
  };
}

type DatedMeal = {
  day: string;
  minute: number;
  foods: readonly { label: string; group: string }[];
};

export function plantsInOrder(meals: readonly DatedMeal[], fromDay: string): readonly EatenPlant[] {
  const seen = new Map<string, EatenPlant>();
  [...meals]
    .filter((meal) => meal.day >= fromDay)
    .sort((a, b) => a.day.localeCompare(b.day) || a.minute - b.minute)
    .forEach((meal) => {
      meal.foods
        .filter((food) => food.group !== 'not-plant')
        .forEach((food) => {
          const eaten = eatenPlant(food.label);
          if (!eaten.plant) return;
          const key = `kind-${eaten.kind}`;
          if (!seen.has(key)) seen.set(key, { ...eaten, name: eaten.plant.name });
        });
    });
  return [...seen.values()];
}

export function capitalise(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function orList(items: readonly string[]): string {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} or ${items.at(-1) ?? ''}`;
}

export function andList(items: readonly string[]): string {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1) ?? ''}`;
}
