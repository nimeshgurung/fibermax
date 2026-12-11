import {
  Icon,
  Pressable,
  timingConfig,
  usePrefersReducedMotion,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { dayMeals, flowSteps } from '../onboarding.constants';
import { sceneLayout } from '../onboarding.motion';
import { useScene } from './scene.context';
import { useFedColors } from './useFedColors.hook';

const BAR = { gap: 5, height: 8, edge: 0.1 } as const;
const BACK = { size: 40, gap: 12, shadow: 0.14 } as const;
const SIDE = 16;
const SLOT_MS = 320;
const ARRIVE_MS = 260;
const SWAPS = dayMeals.length;
const PLAN = dayMeals.length + 1;

type StepHeaderProps = { back: { shown: boolean; ready: boolean; onPress: () => void } };

function useBackSlot(shown: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const slot = useSharedValue(shown ? 1 : 0);
  useEffect(() => {
    slot.set(
      withTiming(shown ? 1 : 0, timingConfig(SLOT_MS, { easing: 'decelerate', reduceMotion })),
    );
  }, [reduceMotion, shown, slot]);
  const width = useAnimatedStyle(() => ({ width: (BACK.size + BACK.gap) * slot.get() }));
  const fade = useAnimatedStyle(() => ({
    opacity: slot.get(),
    transform: [{ scale: 0.8 + 0.2 * slot.get() }],
  }));
  return { width, fade };
}

function StepBars({ at }: { at: number }) {
  const { color } = useTheme();
  const fill = useFedColors().deep;
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`Step ${at + 1} of ${flowSteps.length}, ${flowSteps[at] ?? ''}`}
      style={{ flex: 1, flexDirection: 'row', gap: BAR.gap }}
    >
      {flowSteps.map((step, index) => (
        <View
          key={step}
          style={{
            flex: 1,
            height: BAR.height,
            borderRadius: BAR.height / 2,
            backgroundColor: index <= at ? fill : color.surfaceRaised,
            boxShadow: [
              {
                offsetX: 0,
                offsetY: 1,
                blurRadius: 3,
                color: withAlpha(color.text, BAR.edge),
              },
            ],
          }}
        />
      ))}
    </View>
  );
}

export function StepHeader({ back }: StepHeaderProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const { look } = useScene();
  const slot = useBackSlot(back.shown);
  const onPlan = look.step === 'plan' || look.step === 'join';
  const at = onPlan ? PLAN : look.dayKnown ? SWAPS : look.meal;
  if (!look.guide && !look.dayKnown) return null;

  return (
    <Animated.View
      entering={FadeIn.duration(ARRIVE_MS)}
      pointerEvents="box-none"
      style={{
        position: 'absolute',
        left: SIDE,
        right: SIDE + 4,
        top: insets.top + sceneLayout.headerLift,
        height: sceneLayout.headerHeight,
        flexDirection: 'row',
        alignItems: 'center',
      }}
    >
      <Animated.View
        pointerEvents={back.shown ? 'auto' : 'none'}
        accessibilityElementsHidden={!back.shown}
        importantForAccessibility={back.shown ? 'auto' : 'no-hide-descendants'}
        style={slot.width}
      >
        <Animated.View style={[{ width: BACK.size }, slot.fade]}>
          <Pressable
            feedback="icon"
            accessibilityLabel="Back"
            accessibilityHint={at > 0 ? `Goes back to ${flowSteps[at - 1] ?? ''}` : undefined}
            accessibilityState={{ disabled: !back.ready }}
            disabled={!back.shown || !back.ready}
            onPress={back.onPress}
            style={{
              width: BACK.size,
              height: BACK.size,
              borderRadius: BACK.size / 2,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: color.surfaceRaised,
              boxShadow: [
                {
                  offsetX: 0,
                  offsetY: 4,
                  blurRadius: 12,
                  color: withAlpha(color.text, BACK.shadow),
                },
              ],
            }}
          >
            <Icon name="chevron-left" size="md" color="text" weight="bold" />
          </Pressable>
        </Animated.View>
      </Animated.View>
      <StepBars at={at} />
    </Animated.View>
  );
}
