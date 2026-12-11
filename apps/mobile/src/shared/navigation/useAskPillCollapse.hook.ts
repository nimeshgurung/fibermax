import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { useAnimatedReaction, useSharedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { pillCollapseStep } from './ask-pill.utils';
import { setAskPillMini } from './tab-chrome.store';

export function useAskPillCollapse(offset: SharedValue<number>) {
  const track = useSharedValue({ prev: 0, anchor: 0, dir: 0 });
  useAnimatedReaction(
    () => offset.get(),
    (y) => {
      const { track: next, mini } = pillCollapseStep(track.get(), y);
      track.set(next);
      if (mini !== null) setAskPillMini(mini);
    },
  );
  useFocusEffect(
    useCallback(
      () => () => {
        setAskPillMini(false);
      },
      [],
    ),
  );
}
