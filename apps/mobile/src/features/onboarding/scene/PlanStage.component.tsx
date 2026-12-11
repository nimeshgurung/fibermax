import {
  Pressable,
  Text,
  hapticForInteraction,
  sceneChoreography,
  timingConfig,
  usePrefersReducedMotion,
} from '@fibermax/design-system';
import { useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PlanPreview } from '@/features/plan';
import { useOnboardingState } from '../onboarding.store';
import { keptTweaks } from '../onboarding.utils';
import { useScene } from './scene.context';
import { TextGlow } from './TextGlow.component';

const SWAP = { inMs: 340, rise: 14, headTop: 10, headHeight: 52, headSides: 22, tuck: 32 } as const;

function useSwap(on: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const shown = useSharedValue(on ? 1 : 0);
  useEffect(() => {
    shown.set(
      on
        ? withDelay(
            sceneChoreography.stepOut,
            withTiming(1, timingConfig(SWAP.inMs, { easing: 'decelerate', reduceMotion })),
          )
        : withTiming(
            0,
            timingConfig(sceneChoreography.stepOut, { easing: 'cssEase', reduceMotion }),
          ),
    );
  }, [on, reduceMotion, shown]);
  return shown;
}

export function SceneCast({ children }: { children: ReactNode }) {
  const { look } = useScene();
  const shown = useSwap(look.step !== 'plan');
  const style = useAnimatedStyle(() => ({ opacity: shown.get() }));
  return (
    <Animated.View
      pointerEvents={look.step === 'plan' ? 'none' : 'box-none'}
      accessibilityElementsHidden={look.step === 'plan'}
      importantForAccessibility={look.step === 'plan' ? 'no-hide-descendants' : 'auto'}
      style={[StyleSheet.absoluteFill, style]}
    >
      {children}
    </Animated.View>
  );
}

export function PlanStage({ onBack }: { onBack: () => void }) {
  const { look, sheet } = useScene();
  const { draft } = useOnboardingState();
  const insets = useSafeAreaInsets();
  const open = look.step === 'plan';
  const shown = useSwap(open);
  const top = insets.top + SWAP.headTop;
  const start = useMemo(
    () => ({
      baseGrams: draft.baseGrams,
      tweaks: keptTweaks(draft.tweaks ?? [], draft.skipped),
    }),
    [draft.baseGrams, draft.skipped, draft.tweaks],
  );
  const style = useAnimatedStyle(() => ({
    height: Math.max(0, sheet.get() - top + SWAP.tuck),
    opacity: shown.get(),
    transform: [{ translateY: (1 - shown.get()) * SWAP.rise }],
  }));

  if (look.step !== 'tweaks' && !open) return null;
  return (
    <Animated.View
      pointerEvents={open ? 'auto' : 'none'}
      accessibilityElementsHidden={!open}
      importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
      style={[{ position: 'absolute', left: 0, right: 0, top }, style]}
    >
      <View
        style={{
          height: SWAP.headHeight,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginHorizontal: SWAP.headSides,
        }}
      >
        <TextGlow />
        <Text variant="largeTitle" color="text" accessibilityRole="header">
          Your plan
        </Text>
        <Pressable
          feedback="button"
          haptic={hapticForInteraction.selectionChange}
          accessibilityRole="button"
          accessibilityLabel="Change my swaps"
          onPress={onBack}
          style={{ height: 44, justifyContent: 'center', paddingLeft: 12 }}
        >
          <Text variant="sceneHint" color="textMuted">
            Change swaps
          </Text>
        </Pressable>
      </View>
      <View style={{ flex: 1 }}>
        <PlanPreview start={start} bottomRoom={SWAP.tuck} />
      </View>
    </Animated.View>
  );
}
