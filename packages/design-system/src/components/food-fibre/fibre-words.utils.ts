const UNIT_WORDS: Readonly<Record<string, readonly [one: string, many: string]>> = {
  g: ['gram', 'grams'],
};

export function spokenAmount(amount: number, unit: string): string {
  const words = UNIT_WORDS[unit];
  if (!words) return `${amount} ${unit}`;
  return `${amount} ${amount === 1 ? words[0] : words[1]}`;
}

export function fibreValueText(grams: number, goal: number, unit = 'g'): string {
  return `${Math.round(grams)} of ${spokenAmount(goal, unit)}`;
}

export function goalCaption(goal: number, unit = 'g'): string {
  return `${unit} of ${goal} ${unit} fibre`;
}

export function goalRatio(grams: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(1, Math.max(0, grams / goal));
}
