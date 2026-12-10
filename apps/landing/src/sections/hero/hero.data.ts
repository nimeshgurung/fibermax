export type Food = { name: string; grams: number; kind: number };

export const foods: readonly Food[] = [
  { name: 'oats', grams: 4, kind: 0 },
  { name: 'lentils', grams: 8, kind: 7 },
  { name: 'raspberries', grams: 4, kind: 1 },
  { name: 'chickpeas', grams: 6, kind: 5 },
  { name: 'broccoli', grams: 3, kind: 13 },
  { name: 'apple', grams: 4, kind: 6 },
  { name: 'rye bread', grams: 4, kind: 23 },
  { name: 'beans', grams: 8, kind: 10 },
];

export const goalGrams = 30;

export function greeting(grams: number): string {
  if (grams < 6) return 'My microbes are hungry.';
  if (grams < 16) return 'Better. Keep it coming.';
  if (grams < goalGrams) return 'Now we’re talking.';
  return 'I feel amazing.';
}

export function afterMeal(grams: number, added: number, newKind: boolean): string {
  if (grams >= goalGrams && grams - added < goalGrams) return 'Full house! My gut is buzzing.';
  return newKind ? 'Mmm. A new crowd moved in.' : 'That hit the spot!';
}

export const pokeLines = {
  hungry: ['Poking is not feeding.', 'Still hungry.', 'Ow. Also: lunch?'],
  fed: ['Hee. That tickles.', 'Again!', 'Stop. No, don’t.'],
} as const;
