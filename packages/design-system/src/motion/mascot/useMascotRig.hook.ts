import { useCallback, useEffect, useRef } from 'react';
import { useFrameCallback, useSharedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { restingRig, stepRig } from './mascot-rig.utils';
import type { RigKick, RigState } from './mascot-rig.utils';

type RigOptions = {
  pose: number;
  energy: number;
  blinking: boolean;
  height: SharedValue<number>;
  reduceMotion: boolean;
};

const LONGEST_FRAME = 0.05;

function dueImpulse(queue: readonly RigKick[], from: number, to: number) {
  'worklet';
  let impulse = 0;
  const waiting: RigKick[] = [];
  for (const kick of queue) {
    const at = kick.at < 0 ? from + kick.delay : kick.at;
    if (at <= to) impulse += kick.impulse;
    else waiting.push({ ...kick, at });
  }
  return { impulse, waiting };
}

export function useMascotRig({ pose, energy, blinking, height, reduceMotion }: RigOptions) {
  const state = useSharedValue<RigState>(restingRig(pose));
  const kicks = useSharedValue<RigKick[]>([]);
  const chew = useSharedValue({ id: 0, seconds: 0 });
  const target = useSharedValue(pose);
  const lively = useSharedValue(energy);
  const blinks = useSharedValue(blinking);
  const chewIdRef = useRef(0);

  useEffect(() => {
    target.set(pose);
    lively.set(energy);
    blinks.set(blinking);
    if (reduceMotion) state.set(restingRig(pose));
  }, [blinking, blinks, energy, lively, pose, reduceMotion, state, target]);

  useFrameCallback((frame) => {
    const dt = Math.min(LONGEST_FRAME, (frame.timeSincePreviousFrame ?? 16) / 1000);
    const now = state.get();
    const queue = kicks.get();
    const { impulse, waiting } = dueImpulse(queue, now.clock, now.clock + dt);
    if (queue.length > 0) kicks.set(waiting);
    state.set(
      stepRig(
        now,
        {
          pose: target.get(),
          energy: lively.get(),
          height: height.get(),
          impulse,
          blinking: blinks.get(),
          chew: chew.get(),
        },
        dt,
      ),
    );
  }, !reduceMotion);

  const kick = useCallback(
    (impulse: number, delayMs = 0) => {
      if (reduceMotion) return;
      kicks.modify((queue) => {
        'worklet';
        queue.push({ at: -1, delay: delayMs / 1000, impulse });
        return queue;
      });
    },
    [kicks, reduceMotion],
  );

  const munch = useCallback(
    (ms: number) => {
      chewIdRef.current += 1;
      chew.set({ id: chewIdRef.current, seconds: ms / 1000 });
    },
    [chew],
  );

  return { state, kick, munch };
}
