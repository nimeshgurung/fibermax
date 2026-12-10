import { duration, keyframeValue, useKeyframes } from '@fibermax/design-system';
import { useEffect } from 'react';
import { useAnimatedStyle } from 'react-native-reanimated';
import { habitFlip, paneSwap, rungLabelIn } from '../plan.motion';
import { useFreshPop } from '../useFreshPop.hook';

const TILE_DELAY = 80;
const AFTER_SWAP = duration[paneSwap.in.length] + habitFlip.thenPop;

function useLabelIn(fresh: boolean, tileDelay: number, restUntilStart: boolean) {
  const label = useKeyframes(fresh && !restUntilStart ? 0 : 1);
  const { play } = label;
  useEffect(() => {
    if (!fresh) return undefined;
    if (!restUntilStart) {
      play({ ...rungLabelIn.play, delay: tileDelay + TILE_DELAY });
      return undefined;
    }
    const timer = setTimeout(() => {
      play({ ...rungLabelIn.play, delay: TILE_DELAY });
    }, tileDelay);
    return () => {
      clearTimeout(timer);
    };
  }, [fresh, play, restUntilStart, tileDelay]);
  return useAnimatedStyle(() => {
    const t = label.progress.get();
    return {
      opacity: keyframeValue(t, rungLabelIn.opacity.offsets, rungLabelIn.opacity.values),
      transform: [
        { translateX: keyframeValue(t, rungLabelIn.shift.offsets, rungLabelIn.shift.values) },
      ],
    };
  });
}

export function useRungEntrance(fresh: boolean, settleFirst = false) {
  const tileDelay = settleFirst ? AFTER_SWAP : TILE_DELAY;
  const tileStyle = useFreshPop(fresh, tileDelay, settleFirst);
  const labelStyle = useLabelIn(fresh, tileDelay, settleFirst);
  return { tileStyle, labelStyle };
}
