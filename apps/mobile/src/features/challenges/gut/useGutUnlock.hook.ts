import { usePrefersReducedMotion } from '@fibermax/design-system';
import type { MascotHandle, MascotPose } from '@fibermax/design-system';
import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { milestoneView } from '../challenges.utils';
import { burstFlights } from './gut-feed.utils';
import type { Point } from './gut-feed.utils';
import { gutTiming } from './gut.motion';
import type { Crowd } from './useCrowd.hook';

type UnlockDeps = {
  total: number;
  crowd: Crowd;
  burstFrom: Point;
  maxRef: RefObject<MascotHandle | null>;
  setPose: (pose: MascotPose) => void;
  say: (text: string, hold?: number) => void;
  later: (ms: number, run: () => void) => void;
};

const BURST = 80;
const SECOND_HOP = 560;
const SETTLE = 1800;
const JUMP = 34;

export function useGutUnlock({ total, crowd, burstFrom, maxRef, setPose, say, later }: UnlockDeps) {
  const still = usePrefersReducedMotion();
  const [unlock, setUnlock] = useState({ name: '', beat: 0 });
  const next = milestoneView(total).next;
  const seenRef = useRef(next);
  const beatRef = useRef(0);

  useEffect(() => {
    if (seenRef.current === next) return;
    const reached = seenRef.current;
    seenRef.current = next;
    beatRef.current += 1;
    const beat = beatRef.current;
    later(0, () => {
      setUnlock({ name: reached, beat });
    });
    burstFlights({ x: burstFrom.x, y: burstFrom.y }, BURST, still, Math.random).forEach(
      ({ kind, ...flight }) => {
        crowd.add(kind, flight);
      },
    );
    setPose('joy');
    maxRef.current?.jump(JUMP);
    later(SECOND_HOP, () => maxRef.current?.hop());
    later(SETTLE, () => {
      setPose('idle');
    });
    say('We did that. All of us.', gutTiming.unlockSay);
  }, [burstFrom.x, burstFrom.y, crowd, later, maxRef, next, say, setPose, still]);

  return {
    unlock: unlock.name || null,
    unlocks: unlock.beat,
    closeUnlock: () => {
      setUnlock((now) => ({ ...now, name: '' }));
    },
  };
}
