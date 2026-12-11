import { roundGrams, totalGrams } from '@fibermax/api-contract';
import type { TallyFood, TallyRequest, TallyResponse } from '@fibermax/api-contract';

function liftWords(food: TallyFood, said: string): TallyFood | undefined {
  if (said.includes(food.words)) return food;
  const start = said.toLowerCase().indexOf(food.words.toLowerCase());
  if (start < 0) return undefined;
  return { ...food, words: said.slice(start, start + food.words.length) };
}

export function settleTally(output: TallyResponse, body: TallyRequest): TallyResponse {
  const foods = output.foods
    .map((food) => liftWords(food, body.said))
    .filter((food) => food !== undefined)
    .map((food) => ({ ...food, grams: roundGrams(food.grams) }));

  return { ...output, foods, totalGrams: totalGrams(foods) };
}

export function tallyUserMessage(body: TallyRequest): string {
  return JSON.stringify({ said: body.said });
}
