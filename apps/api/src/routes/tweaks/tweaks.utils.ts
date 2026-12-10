import type { TweaksRequest, TweaksResponse } from '@fibermax/api-contract';

const roundToTenth = (grams: number) => Math.round(grams * 10) / 10;

export function settleTweaks(output: TweaksResponse): TweaksResponse {
  const seen = new Set<string>();
  const tweaks = output.tweaks.map((tweak, position) => {
    const id = seen.has(tweak.id) ? `${tweak.id}-${position + 1}` : tweak.id;
    seen.add(id);
    return { ...tweak, id, grams: roundToTenth(tweak.grams) };
  });
  return { tweaks };
}

export function tweaksUserMessage(body: TweaksRequest): string {
  const totalGrams = roundToTenth(body.foods.reduce((sum, food) => sum + food.grams, 0));
  return JSON.stringify({
    foods: body.foods.map(({ label, grams, group }) => ({ label, grams, group })),
    totalGrams,
    goalGrams: body.goalGrams,
  });
}
