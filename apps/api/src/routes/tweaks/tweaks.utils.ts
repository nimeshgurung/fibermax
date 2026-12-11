import { roundGrams, totalGrams } from '@fibermax/api-contract';
import type { TweaksRequest, TweaksResponse } from '@fibermax/api-contract';

export function settleTweaks(output: TweaksResponse): TweaksResponse {
  const seen = new Set<string>();
  const tweaks = output.tweaks.map((tweak, position) => {
    let id = tweak.id;
    for (let suffix = position + 1; seen.has(id); suffix += 1) id = `${tweak.id}-${suffix}`;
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
