import { useMemo, useRef } from 'react';
import type { ReactNode } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';
import { PlanPreview } from '@/features/plan';
import { sceneFrame, sceneLayout, sheetStops } from '../onboarding.motion';
import { useOnboardingState } from '../onboarding.store';
import { keptTweaks } from '../onboarding.utils';
import { useScene } from './scene.context';
import { usePlanSwap } from './usePlanSwap.hook';

const SWIPE = { slop: 16, far: 48, quietMs: 400 } as const;
const HEADER_GAP = 10;

type Turn = { onSwaps: () => void; onPlan: () => void };

function usePageSwipe({ onSwaps, onPlan }: Turn) {
  const swipedAtRef = useRef(0);
  const noteSwipe = () => {
    swipedAtRef.current = Date.now();
  };
  const gesture = usePanGesture({
    activeOffsetX: [-SWIPE.slop, SWIPE.slop],
    failOffsetY: [-SWIPE.slop, SWIPE.slop],
    onActivate: () => {
      scheduleOnRN(noteSwipe);
    },
    onDeactivate: (event) => {
      if (event.translationX < -SWIPE.far) scheduleOnRN(onPlan);
      else if (event.translationX > SWIPE.far) scheduleOnRN(onSwaps);
      scheduleOnRN(noteSwipe);
    },
  });
  const settled = () => Date.now() - swipedAtRef.current > SWIPE.quietMs;
  return { gesture, settled };
}

type SwapsPageProps = Turn & { children: (settled: () => boolean) => ReactNode };

export function SwapsPage({ onSwaps, onPlan, children }: SwapsPageProps) {
  const { width } = useWindowDimensions();
  const { look } = useScene();
  const swap = usePlanSwap();
  const { gesture, settled } = usePageSwipe({ onSwaps, onPlan });
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: -width * swap.get() }] }));
  const away = look.step === 'plan';
  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        pointerEvents={away ? 'none' : 'box-none'}
        accessibilityElementsHidden={away}
        importantForAccessibility={away ? 'no-hide-descendants' : 'auto'}
        style={[StyleSheet.absoluteFill, style]}
      >
        {children(settled)}
      </Animated.View>
    </GestureDetector>
  );
}

export function PlanPage({ onSwaps, onPlan }: Turn) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { look, sheet } = useScene();
  const { draft } = useOnboardingState();
  const swap = usePlanSwap();
  const { gesture } = usePageSwipe({ onSwaps, onPlan });
  const open = look.step === 'plan';
  const top = insets.top + sceneLayout.headerLift + sceneLayout.headerHeight + HEADER_GAP;
  const start = useMemo(
    () => ({
      baseGrams: draft.baseGrams,
      tweaks: keptTweaks(draft.tweaks ?? [], draft.skipped),
    }),
    [draft.baseGrams, draft.skipped, draft.tweaks],
  );
  const room = height - (sceneFrame.height - sheetStops.plan) - top - sceneLayout.earsRoom;
  const style = useAnimatedStyle(() => ({
    height: Math.max(0, sheet.get() - top - sceneLayout.earsRoom),
    transform: [{ translateX: width * (1 - swap.get()) }],
  }));

  if (look.step !== 'tweaks' && look.step !== 'join' && !open) return null;
  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        pointerEvents={open ? 'auto' : 'none'}
        accessibilityElementsHidden={!open}
        importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
        style={[{ position: 'absolute', left: 0, right: 0, top }, style]}
      >
        <PlanPreview start={start} room={room} />
      </Animated.View>
    </GestureDetector>
  );
}
