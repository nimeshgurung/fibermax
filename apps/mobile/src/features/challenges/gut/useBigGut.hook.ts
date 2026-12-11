import type { MascotHandle, MascotPose } from '@fibermax/design-system';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { RefObject } from 'react';
import { joinChallenge, useChallenges } from '../challenges.store';
import { ctaFor } from './gut-feed.utils';
import type { Point } from './gut-feed.utils';
import { gutTiming } from './gut.motion';
import type { Crowd } from './useCrowd.hook';
import { useGutFeed } from './useGutFeed.hook';
import { useGutPills } from './useGutPills.hook';
import { useGutUnlock } from './useGutUnlock.hook';
import { useBubble, useLater } from './useGutVoice.hook';

type BigGutOptions = {
  crowd: Crowd;
  focused: boolean;
  maxRef: RefObject<MascotHandle | null>;
  mouth: Point;
  burstFrom: Point;
  clampY: readonly [number, number];
};

const JOIN_HOLD = 1400;
const JUMP = 30;

export function useBigGut({ crowd, focused, maxRef, mouth, burstFrom, clampY }: BigGutOptions) {
  const state = useChallenges();
  const [pose, setPose] = useState<MascotPose>('idle');
  const { bubble, say } = useBubble();
  const later = useLater();
  const onCrowd = useCallback(
    (kind: number) => {
      crowd.add(kind);
    },
    [crowd],
  );
  const { pills, feeding, push } = useGutPills(focused, onCrowd);
  const feed = useGutFeed({ crowd, maxRef, mouth, clampY, setPose, say, push });
  const total = state.gutTotal;
  const unlock = useGutUnlock({ total, crowd, burstFrom, maxRef, setPose, say, later });
  const joined = state.joined.gut;

  useEffect(() => {
    if (!joined)
      later(gutTiming.greet, () => {
        say('Everyone’s plants, one gut. Want in?');
      });
  }, [joined, later, say]);

  const press = useCallback(() => {
    if (joined) {
      void feed.feed();
      return;
    }
    joinChallenge('gut');
    setPose('joy');
    maxRef.current?.jump(JUMP);
    say('You’re in. Feed me and everyone sees it bloom.');
    later(JOIN_HOLD, () => {
      setPose('idle');
    });
  }, [feed, joined, later, maxRef, say]);

  const cta = useMemo(
    () => ({ ...ctaFor(joined, state.gutMeals, feed.busy), onPress: press }),
    [feed.busy, joined, press, state.gutMeals],
  );

  return {
    total,
    pose,
    bubble,
    pills,
    feeding,
    chips: feed.chips,
    yours: feed.yours,
    cta,
    ...unlock,
  };
}
