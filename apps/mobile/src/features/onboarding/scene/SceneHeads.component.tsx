import { Text, spring, usePrefersReducedMotion } from '@fibermax/design-system';
import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { sceneLayout } from '../onboarding.motion';
import { tallyHead } from '../onboarding.utils';
import { useScene } from './scene.context';
import { TextGlow } from './TextGlow.component';
import { useReveal } from './useReveal.hook';
import { useSceneMute } from './useSceneMute.hook';
import { useTweenNumber } from './useTweenNumber.hook';

const HEAD_IN = { fadeIn: 350, moveIn: 600, easing: 'overshoot', out: 250 } as const;

type HeadProps = { on: boolean; children: ReactNode; above: string; below: string };

function Head({ on, children, above, below }: HeadProps) {
  const mute = useSceneMute();
  const { fade, move } = useReveal(on, HEAD_IN);
  const style = useAnimatedStyle(() => ({
    opacity: fade.get(),
    transform: [{ translateY: 12 * (1 - move.get()) }, { scale: 0.94 + 0.06 * move.get() }],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      accessibilityElementsHidden={!on}
      importantForAccessibility={on ? 'auto' : 'no-hide-descendants'}
      style={[
        { position: 'absolute', left: 0, right: 0, top: sceneLayout.headTop, alignItems: 'center' },
        style,
      ]}
    >
      <View style={{ alignItems: 'center' }}>
        <TextGlow />
        <Text variant="sceneCaption" color="text">
          {above}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 6 }}>
          {children}
        </View>
        <View style={{ marginTop: 8 }}>
          <Text variant="sceneCaption" ink={mute}>
            {below}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

function Figure({ value }: { value: number }) {
  return (
    <Text variant="sceneFigure" color="text">
      {String(value)}
    </Text>
  );
}

function Unit() {
  return (
    <View style={{ marginLeft: 4 }}>
      <Text variant="sceneUnit" color="text">
        g
      </Text>
    </View>
  );
}

const BUMP = { scale: 0.16, upMs: 110 } as const;

function useBump(value: number) {
  const reduceMotion = usePrefersReducedMotion();
  const pop = useSharedValue(0);
  const lastRef = useRef(value);
  useEffect(() => {
    if (value === lastRef.current) return;
    const grew = value > lastRef.current;
    lastRef.current = value;
    if (!grew || reduceMotion) return;
    pop.set(withSequence(withTiming(1, { duration: BUMP.upMs }), withSpring(0, spring.bouncy)));
  }, [pop, reduceMotion, value]);
  return useAnimatedStyle(() => ({ transform: [{ scale: 1 + BUMP.scale * pop.get() }] }));
}

export function SceneHeads() {
  const { look } = useScene();
  const on = look.head === 'tally' && look.words.length === 0 && !look.typing;
  const eaten = Math.round(look.tallyGrams);
  const tally = useTweenNumber(eaten, 420);
  const bump = useBump(eaten);
  return (
    <Head on={on} above={look.dayKnown ? tallyHead.above : tallyHead.soFar} below={tallyHead.below}>
      <View
        accessible={on}
        accessibilityLabel={on ? tallyHead.spoken(eaten) : undefined}
        style={{ flexDirection: 'row', alignItems: 'baseline' }}
      >
        <Animated.View style={[{ flexDirection: 'row', alignItems: 'baseline' }, bump]}>
          <Figure value={tally} />
          <Unit />
        </Animated.View>
      </View>
    </Head>
  );
}
