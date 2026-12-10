import {
  duration,
  keyframeValue,
  useKeyframes,
  usePrefersReducedMotion,
} from '@fibermax/design-system';
import { useCallback, useEffect, useRef } from 'react';
import { useAnimatedStyle } from 'react-native-reanimated';
import { cardNudge, habitFlip } from '../plan.motion';

type FlipHandlers = { onTurned: () => void; onSettled: () => void };

function cardTransform(turn: number, scale: number) {
  'worklet';
  if (turn !== 0) {
    return [{ perspective: habitFlip.perspective }, { rotateY: `${turn}deg` }, { scale }];
  }
  return scale === 1 ? [] : [{ scale }];
}

export function useHabitFlip({ onTurned, onSettled }: FlipHandlers) {
  const reduceMotion = usePrefersReducedMotion();
  const away = useKeyframes(0);
  const back = useKeyframes(1);
  const nudge = useKeyframes();
  const phase = useKeyframes(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(
    () => () => {
      timersRef.current.forEach(clearTimeout);
    },
    [],
  );
  const later = (ms: number, run: () => void) => {
    timersRef.current.push(setTimeout(run, ms));
  };
  const start = useCallback(() => {
    if (reduceMotion) {
      onTurned();
      onSettled();
      return;
    }
    const wait = duration[habitFlip.wait];
    const turn = duration[habitFlip.away.length];
    phase.progress.set(0);
    later(wait, () => {
      away.play(habitFlip.away);
    });
    later(wait + turn, () => {
      phase.progress.set(1);
      onTurned();
      back.play(habitFlip.back);
    });
    later(wait + turn + duration[habitFlip.thenProgress], onSettled);
  }, [away, back, onSettled, onTurned, phase.progress, reduceMotion]);
  const style = useAnimatedStyle(() => {
    const turning = phase.progress.get() < 1;
    const turn = turning
      ? keyframeValue(away.progress.get(), habitFlip.awayTurn.offsets, habitFlip.awayTurn.values)
      : keyframeValue(back.progress.get(), habitFlip.backTurn.offsets, habitFlip.backTurn.values);
    const scale = keyframeValue(
      nudge.progress.get(),
      cardNudge.scale.offsets,
      cardNudge.scale.values,
    );
    return { transform: cardTransform(turn, scale) };
  });
  const playNudge = () => {
    nudge.play(cardNudge.play);
  };
  return { style, start, nudge: playNudge };
}
