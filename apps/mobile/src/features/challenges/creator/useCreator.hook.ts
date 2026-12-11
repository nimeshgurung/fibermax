import { useCallback, useState } from 'react';
import { creatorChallenges } from '../challenges.data';
import {
  finishCreator,
  getChallenges,
  joinChallenge,
  logFoods,
  markBeanDay,
  skipBeanWeek,
  useChallenges,
} from '../challenges.store';
import type { CreatorChallenge } from '../challenges.types';
import { useHero } from '../kit/useHero.hook';
import { useChallengeWeek } from '../useChallengeWeek.hook';
import { creatorView, joinLine, nextFresh, stepPlan } from './creator.utils';
import type { CreatorFresh } from './creator.utils';

const FINISH_DELAY = 700;

function anyJoined(joined: Readonly<Record<string, boolean>>) {
  return creatorChallenges.some((challenge) => joined[challenge.id]);
}

export function useCreator() {
  const state = useChallenges();
  const week = useChallengeWeek();
  const { hero, say } = useHero(
    anyJoined(state.joined) ? 'Nice. Keep logging.' : 'Pick one that sounds fun.',
  );
  const [fresh, setFresh] = useState<CreatorFresh | null>(null);
  const [finished, setFinished] = useState<CreatorChallenge | null>(null);

  const join = useCallback(
    (challenge: CreatorChallenge) => {
      joinChallenge(challenge.id);
      say(joinLine(creatorView(challenge, week, getChallenges()).have), true);
    },
    [say, week],
  );

  const step = useCallback(
    (challenge: CreatorChallenge) => {
      const plan = stepPlan(challenge, week, getChallenges());
      if (!plan) return;
      if (plan.beanDay === null) logFoods(plan.foods);
      else markBeanDay(plan.beanDay);
      setFresh((now) => nextFresh(now, challenge.id, plan.index));
      if (!plan.finish) {
        say(plan.line);
        return;
      }
      finishCreator(challenge.id);
      setTimeout(() => {
        setFinished(challenge);
      }, FINISH_DELAY);
    },
    [say, week],
  );

  const skip = useCallback(() => {
    skipBeanWeek();
    setFresh((now) => nextFresh(now, 'bean', 3));
    say('Thursday had lentil soup. Saturday now, one bean day to go.');
  }, [say]);

  const closeFinish = useCallback(() => {
    setFinished(null);
    say('Nice. Keep logging.');
  }, [say]);

  return { state, week, hero, fresh, finished, join, step, skip, closeFinish };
}
