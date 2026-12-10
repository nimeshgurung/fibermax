import { useCallback, useEffect } from 'react';
import { AccessibilityInfo } from 'react-native';
import { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { springConfig, timingConfig, usePrefersReducedMotion } from '../../motion';
import { useScreenReaderEnabled } from '../screen-reader';
import { noticeDuration, spokenNotice } from './notice.utils';
import type { NoticeRequest } from './notice.utils';

const RESTING_SCALE = 0.86;

export function useNoticeLifecycle(
  notice: NoticeRequest,
  dropDistance: number,
  onHidden: () => void,
) {
  const reduceMotion = usePrefersReducedMotion();
  const screenReaderEnabled = useScreenReaderEnabled();
  const shown = useSharedValue(0);
  const spoken = spokenNotice(notice);
  const visibleFor = noticeDuration(notice, screenReaderEnabled);

  const hide = useCallback(() => {
    shown.set(
      withTiming(0, timingConfig('brief', { easing: 'accelerate' }), (finished) => {
        if (finished) scheduleOnRN(onHidden);
      }),
    );
  }, [onHidden, shown]);

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(spoken);
  }, [spoken]);

  useEffect(() => {
    shown.set(
      reduceMotion
        ? withTiming(1, timingConfig('standard'))
        : withSpring(1, springConfig('bouncy')),
    );
  }, [reduceMotion, shown]);

  useEffect(() => {
    const timer = setTimeout(hide, visibleFor);
    return () => {
      clearTimeout(timer);
    };
  }, [hide, visibleFor]);

  const style = useAnimatedStyle(() => {
    const amount = shown.get();
    const travel = reduceMotion ? 0 : (1 - amount) * -dropDistance;
    const scale = reduceMotion ? 1 : RESTING_SCALE + (1 - RESTING_SCALE) * amount;
    return { opacity: Math.min(1, amount), transform: [{ translateY: travel }, { scale }] };
  });

  return { style, spoken, hide };
}
