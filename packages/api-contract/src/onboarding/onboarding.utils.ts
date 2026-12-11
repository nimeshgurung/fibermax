export function roundGrams(grams: number): number {
  return Math.round(grams * 10) / 10;
}

export function totalGrams(items: readonly { grams: number }[]): number {
  return roundGrams(items.reduce((sum, item) => sum + item.grams, 0));
}
