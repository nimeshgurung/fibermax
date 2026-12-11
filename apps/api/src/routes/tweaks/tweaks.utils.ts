import { roundGrams, totalGrams } from '@fibermax/api-contract';
import type { TweaksRequest, TweaksResponse } from '@fibermax/api-contract';

export function settleTweaks(output: TweaksResponse): TweaksResponse {
  const seen = new Set<string>();
  const tweaks = output.tweaks.map((tweak, position) => {
    const id = seen.has(tweak.id) ? `${tweak.id}-${position + 1}` : tweak.id;
    seen.add(id);
    return { ...tweak, id, grams: roundGrams(tweak.grams) };
  });
  return { tweaks };
}

export function tweaksUserMessage(body: TweaksRequest): string {
  return JSON.stringify({
    foods: body.foods.map(({ label, grams, group }) => ({ label, grams, group })),
    totalGrams: totalGrams(body.foods),
    goalGrams: body.goalGrams,
  });
}
