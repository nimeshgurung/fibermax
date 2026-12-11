import { useCallback, useState } from 'react';
import type { Hero } from '../challenges.types';
import { useTimeout } from './useTimeout.hook';

const JOY_HOLD = 1500;

export function useHero(initial: string) {
  const [hero, setHero] = useState<Hero>({ text: initial, pose: 'idle', beat: 0 });
  const after = useTimeout();
  const say = useCallback(
    (text: string, joy = false) => {
      setHero((now) => ({ text, pose: joy ? 'joy' : 'idle', beat: joy ? now.beat + 1 : now.beat }));
      after(joy ? JOY_HOLD : null, () => {
        setHero((now) => ({ ...now, pose: 'idle' }));
      });
    },
    [after],
  );
  return { hero, say };
}
