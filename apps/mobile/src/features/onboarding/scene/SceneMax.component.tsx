import { Mascot, mascotSize, usePrefersReducedMotion } from '@fibermax/design-system';
import { useEffect } from 'react';
import { useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { markLaunchLanding, useLaunched } from '@/shared/launch';
import { sceneLayout } from '../onboarding.motion';
import { useScene } from './scene.context';
import { SceneBubble } from './SceneBubble.component';
import { usePlanSwap } from './usePlanSwap.hook';

const SIZE = mascotSize.regular;
const LISTEN_TILT = -3;

const DIVE = SIZE - sceneLayout.maxFeet - sceneLayout.earsPeek;
const STANDING_ROOM = 48;
const BOB_MS = 1300;

function useDive() {
  const swap = usePlanSwap();
  const reduceMotion = usePrefersReducedMotion();
  const bob = useSharedValue(0);
  useEffect(() => {
    if (reduceMotion) return;
    bob.set(
      withRepeat(withTiming(1, { duration: BOB_MS, easing: Easing.inOut(Easing.sin) }), -1, true),
    );
  }, [bob, reduceMotion]);
  return useDerivedValue(() => {
    const under = Math.max(0, 1 - Math.abs(swap.get() - 1));
    return { under, drop: under * (DIVE + sceneLayout.earsBob * (2 * bob.get() - 1)) };
  });
}

export function SceneMax() {
  const { width } = useWindowDimensions();
  const { look, sheet, hop, level, maxRef } = useScene();
  const launched = useLaunched();
  const dive = useDive();

  const clipStyle = useAnimatedStyle(() => ({
    height: sheet.get() + STANDING_ROOM * (1 - dive.get().under),
  }));
  const maxStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: sheet.get() - SIZE + sceneLayout.maxFeet + dive.get().drop }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: 'absolute', left: 0, right: 0, top: 0, overflow: 'hidden' }, clipStyle]}
    >
      <Animated.View
        ref={markLaunchLanding}
        style={[
          { position: 'absolute', left: (width - SIZE) / 2, top: 0, opacity: launched ? 1 : 0 },
          maxStyle,
        ]}
      >
        <Mascot
          ref={maxRef}
          pose={look.pose}
          tilt={look.listening ? LISTEN_TILT : 0}
          loudness={level}
          hopHeight={hop}
        />
      </Animated.View>
    </Animated.View>
  );
}

export function SceneSay() {
  const { width } = useWindowDimensions();
  const { look, sheet, hop } = useScene();
  const joyLift = look.pose === 'joy' ? sceneLayout.bubbleJoyLift : 0;

  const bottom = useDerivedValue(
    () =>
      sheet.get() -
      SIZE +
      sceneLayout.maxFeet +
      SIZE * sceneLayout.bubbleLift -
      hop.get() * sceneLayout.bubbleHopShare -
      joyLift,
  );

  return <SceneBubble text={look.line} bottom={bottom} width={width} />;
}
