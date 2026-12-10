import { sceneChoreography, timingConfig, usePrefersReducedMotion } from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

type SceneStepProps = {
  on: boolean;
  children: ReactNode;
};

const STEP_DROP = 18;
const STEP_PAD = { top: 26, sides: 22 } as const;
const FADE_IN = 300;

export function SceneStep({ on, children }: SceneStepProps) {
  const reduceMotion = usePrefersReducedMotion();
  const fade = useSharedValue(0);
  const drop = useSharedValue(STEP_DROP);
  const [gone, setGone] = useState(!on);

  useEffect(() => {
    if (on) {
      const shown = setTimeout(() => {
        setGone(false);
      }, 0);
      fade.set(
        withDelay(
          sceneChoreography.stepInDelay,
          withTiming(1, timingConfig(FADE_IN, { easing: 'cssEase', reduceMotion })),
        ),
      );
      drop.set(
        withDelay(
          sceneChoreography.stepInDelay,
          withTiming(
            0,
            timingConfig(sceneChoreography.stepIn, { easing: 'springy', reduceMotion }),
          ),
        ),
      );
      return () => {
        clearTimeout(shown);
      };
    }
    fade.set(
      withTiming(0, timingConfig(sceneChoreography.stepOut, { easing: 'cssEase', reduceMotion })),
    );
    drop.set(
      withTiming(
        STEP_DROP,
        timingConfig(sceneChoreography.stepOut, { easing: 'cssEase', reduceMotion }),
      ),
    );
    const timer = setTimeout(() => {
      setGone(true);
    }, sceneChoreography.stepOut);
    return () => {
      clearTimeout(timer);
    };
  }, [drop, fade, on, reduceMotion]);

  const style = useAnimatedStyle(() => ({
    opacity: fade.get(),
    transform: [{ translateY: drop.get() }],
  }));

  return (
    <Animated.View
      pointerEvents={on ? 'box-none' : 'none'}
      accessibilityElementsHidden={!on}
      importantForAccessibility={on ? 'auto' : 'no-hide-descendants'}
      style={[
        {
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          paddingTop: STEP_PAD.top,
          paddingHorizontal: STEP_PAD.sides,
          alignItems: 'center',
          display: gone && !on ? 'none' : 'flex',
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
}
