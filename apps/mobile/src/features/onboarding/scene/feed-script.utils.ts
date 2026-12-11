import { dailyGoalGrams } from '@fibermax/api-contract';
import type { TallyFood } from '@fibermax/api-contract';
import { feedingBeats, mascotSize } from '@fibermax/design-system';
import { emptyDayProgress } from '../onboarding.constants';
import type { ColonyMeal } from '../onboarding.constants';
import { foodKind } from '../food-kinds.utils';
import { maxMoves, sceneLayout, tallyBeats } from '../onboarding.motion';
import { kick } from './cue.utils';
import type { Cue } from './cue.utils';
import type { ScenePoint } from './scene.types';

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

export async function feedMax(
  cue: Cue,
  foods: readonly TallyFood[],
  meals: readonly ColonyMeal[],
): Promise<boolean> {
  let colony = meals;
  let total = 0;
  cue.patch({ pose: 'open' });
  if (!(await cue.nap(feedingBeats.mouthOpen))) return false;
  const mouth = maxPoint(cue, sceneLayout.mouthShare);
  const eaten = await Promise.all(
    foods.map(async (food, index) => {
      if (!(await cue.nap(index * tallyBeats.betweenBites))) return false;
      await cue.chips.current[index]?.eat(mouth);
      if (!cue.alive()) return false;
      total = tenth(total + food.grams);
      colony = [...colony, { grams: food.grams, kind: foodKind(food) }];
      cue.patch({
        tallyGrams: total,
        progress: Math.max(emptyDayProgress, total / dailyGoalGrams),
        colony,
        burst: maxPoint(cue, sceneLayout.forkShare),
      });
      kick(cue, maxMoves.biteKick);
      return true;
    }),
  );
  return eaten.every(Boolean) && munch(cue);
}
