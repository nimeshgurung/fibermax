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
import { GlassBackdrop } from '@/shared/navigation';
import { dayMeals, flowSteps } from '../onboarding.constants';
import { sceneLayout } from '../onboarding.motion';
import { useScene } from './scene.context';

const BAR = { gap: 6, height: 6, done: 0.5, ahead: 0.16 } as const;
const PILL = { height: 40, side: 16, fill: 0.72 } as const;
const SLOT = { closed: PILL.side, open: PILL.height + 2, ms: 320 } as const;
const ARRIVE_MS = 260;
const SWAPS = dayMeals.length;
const PLAN = dayMeals.length + 1;

type StepHeaderProps = { canGoBack: boolean; onBack: () => void };

function barAlpha(index: number, at: number): number {
  if (index === at) return 1;
  return index < at ? BAR.done : BAR.ahead;
}

function useBackSlot(shown: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const slot = useSharedValue(shown ? 1 : 0);
  useEffect(() => {
    slot.set(
      withTiming(shown ? 1 : 0, timingConfig(SLOT.ms, { easing: 'decelerate', reduceMotion })),
    );
  }, [reduceMotion, shown, slot]);
  const width = useAnimatedStyle(() => ({
    width: SLOT.closed + (SLOT.open - SLOT.closed) * slot.get(),
  }));
  const fade = useAnimatedStyle(() => ({ opacity: slot.get() }));
  return { width, fade };
}

export function StepHeader({ canGoBack, onBack }: StepHeaderProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const { look } = useScene();
  const onPlan = look.step === 'plan' || look.step === 'join';
  const at = onPlan ? PLAN : look.dayKnown ? SWAPS : look.meal;
  const slot = useBackSlot(canGoBack);
  if (!look.guide && !look.dayKnown) return null;

  const name = flowSteps[at] ?? '';
  return (
    <Animated.View
      entering={FadeIn.duration(ARRIVE_MS)}
      pointerEvents="box-none"
      style={{
        position: 'absolute',
        left: PILL.side,
        right: PILL.side,
        top: insets.top + sceneLayout.headerLift,
        height: sceneLayout.headerHeight,
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          height: PILL.height,
          flexDirection: 'row',
          alignItems: 'center',
          paddingRight: PILL.side,
        }}
      >
        <GlassBackdrop ink={color.text} round={PILL.height / 2} fill={PILL.fill} />
        <Animated.View
          pointerEvents={canGoBack ? 'auto' : 'none'}
          accessibilityElementsHidden={!canGoBack}
          importantForAccessibility={canGoBack ? 'auto' : 'no-hide-descendants'}
          style={[{ height: PILL.height, overflow: 'hidden' }, slot.width]}
        >
          <Animated.View style={slot.fade}>
            <Pressable
              feedback="icon"
              accessibilityLabel="Back"
              accessibilityHint={at > 0 ? `Goes back to ${flowSteps[at - 1] ?? ''}` : undefined}
              disabled={!canGoBack}
              onPress={onBack}
              style={{
                width: PILL.height,
                height: PILL.height,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="chevron-left" size="md" color="text" weight="bold" />
            </Pressable>
          </Animated.View>
        </Animated.View>
        <View
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={`Step ${at + 1} of ${flowSteps.length}, ${name}`}
          style={{ flex: 1, flexDirection: 'row', gap: BAR.gap }}
        >
          {flowSteps.map((step, index) => (
            <View
              key={step}
              style={{
                flex: 1,
                height: BAR.height,
                borderRadius: BAR.height / 2,
                backgroundColor: withAlpha(color.text, barAlpha(index, at)),
              }}
            />
          ))}
        </View>
      </View>
    </Animated.View>
  );
}
