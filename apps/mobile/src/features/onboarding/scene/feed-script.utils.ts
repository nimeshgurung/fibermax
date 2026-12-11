import { dailyGoalGrams } from '@fibermax/api-contract';
import type { TallyFood } from '@fibermax/api-contract';
import { feedingBeats, mascotSize } from '@fibermax/design-system';
import { emptyDayProgress } from '../onboarding.constants';
import type { ColonyMeal } from '../onboarding.constants';
import { foodKind } from '../food-kinds.utils';
import { maxMoves, sceneLayout, tallyBeats } from '../onboarding.motion';
import { kick } from './cue.utils';
import type { Cue } from './cue.utils';
import type { ScenePlus, ScenePoint } from './scene.types';

const CHEW_MS = feedingBeats.swallow + feedingBeats.chew + feedingBeats.rest;

export function maxPoint(cue: Pick<Cue, 'sheet' | 'centre'>, share: number): ScenePoint {
  const top = cue.sheet.get() - mascotSize.regular + sceneLayout.maxFeet;
  return { x: cue.centre, y: top + mascotSize.regular * share };
}

export function tenth(grams: number): number {
  return Math.round(grams * 10) / 10;
}

async function munch(cue: Cue): Promise<boolean> {
  cue.patch({ pose: 'idle' });
  cue.maxRef.current?.munch(CHEW_MS);
  kick(cue, maxMoves.swallowKick);
  if (!(await cue.nap(feedingBeats.swallow))) return false;
  kick(cue, maxMoves.chewKick);
  if (!(await cue.nap(feedingBeats.chew))) return false;
  kick(cue, maxMoves.settleKick);
  return cue.nap(feedingBeats.rest);
}

type Fed = { colony: readonly ColonyMeal[]; total: number; pluses: readonly ScenePlus[] };

async function land(cue: Cue, fed: Fed, food: TallyFood): Promise<boolean> {
  const before = Math.round(fed.total);
  const after = Math.round(tenth(fed.total + food.grams));
  fed.pluses = [
    ...fed.pluses,
    { key: Date.now() + fed.pluses.length, grams: after - before || food.grams },
  ];
  cue.patch({ pluses: fed.pluses });
  if (!(await cue.nap(feedingBeats.plusFlight))) return false;
  fed.total = tenth(fed.total + food.grams);
  cue.patch({
    tallyGrams: fed.total,
    progress: Math.max(emptyDayProgress, fed.total / dailyGoalGrams),
  });
  return true;
}

export async function feedMax(
  cue: Cue,
  foods: readonly TallyFood[],
  before: { meals: readonly ColonyMeal[]; grams: number },
): Promise<boolean> {
  const fed: Fed = { colony: before.meals, total: before.grams, pluses: [] };
  const landings: Promise<boolean>[] = [];
  cue.patch({ pose: 'open', pluses: [] });
  if (!(await cue.nap(feedingBeats.mouthOpen))) return false;
  const mouth = maxPoint(cue, sceneLayout.mouthShare);
  const eaten = await Promise.all(
    foods.map(async (food, index) => {
      if (!(await cue.nap(index * tallyBeats.betweenBites))) return false;
      await cue.chips.current[index]?.eat(mouth);
      if (!cue.alive()) return false;
      fed.colony = [...fed.colony, { grams: food.grams, kind: foodKind(food) }];
      cue.patch({ colony: fed.colony, burst: maxPoint(cue, sceneLayout.forkShare) });
      kick(cue, maxMoves.biteKick);
      landings.push(land(cue, fed, food));
      return true;
    }),
  );
  if (!eaten.every(Boolean) || !(await munch(cue))) return false;
  const landed = await Promise.all(landings);
  cue.patch({ pluses: [] });
  return landed.every(Boolean);
}
