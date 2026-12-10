import { duration, timingConfig, usePrefersReducedMotion } from '@fibermax/design-system';
import { useEffect } from 'react';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { tileGeometry } from './settings.styles';
import { keyframeValue, useKeyframes } from './useKeyframes.hook';
import { usePop } from './usePop.hook';

const TILE_PEAK = 1.05;
const PRESSED = 0.95;
const PRESS_LENGTH = 300;
const RING_LENGTH = 300;
const BADGE_LENGTH = 400;

const HOP_OFFSETS = [0, 0.15, 0.45, 0.8, 1] as const;
const HOP_Y = [0, 2, -14, 0, 0] as const;
const HOP_SX = [1, 1.08, 0.96, 1.06, 1] as const;
const HOP_SY = [1, 0.9, 1.05, 0.93, 1] as const;

function useHop() {
  const { progress, play } = useKeyframes(duration.flight, 'cssEaseOut');
  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: keyframeValue(progress, HOP_OFFSETS, HOP_Y) },
      { scaleX: keyframeValue(progress, HOP_OFFSETS, HOP_SX) },
      { scaleY: keyframeValue(progress, HOP_OFFSETS, HOP_SY) },
    ],
  }));
  return { style, hop: play };
}

export function useTileMotion(selected: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const chosen = useSharedValue(selected ? 1 : 0);
  const badge = useSharedValue(selected ? 1 : 0);
  const press = useSharedValue(1);
  const tilePop = usePop(TILE_PEAK, duration.pop);
  const mascot = useHop();

  useEffect(() => {
    chosen.set(
      withTiming(selected ? 1 : 0, timingConfig(RING_LENGTH, { easing: 'springy', reduceMotion })),
    );
    badge.set(
      withTiming(selected ? 1 : 0, timingConfig(BADGE_LENGTH, { easing: 'snap', reduceMotion })),
    );
  }, [badge, chosen, reduceMotion, selected]);

  const outerRing = useAnimatedStyle(() => {
    const spread = -tileGeometry.ring * chosen.get();
    return {
      top: spread,
      bottom: spread,
      left: spread,
      right: spread,
      borderRadius: tileGeometry.corner - spread,
    };
  });
  const innerRing = useAnimatedStyle(() => {
    const spread = -tileGeometry.ringGap * chosen.get();
    return {
      top: spread,
      bottom: spread,
      left: spread,
      right: spread,
      borderRadius: tileGeometry.corner - spread,
    };
  });
  const badgeStyle = useAnimatedStyle(() => ({ transform: [{ scale: badge.get() }] }));
  const pressStyle = useAnimatedStyle(() => ({ transform: [{ scale: press.get() }] }));

  return {
    outerRing,
    innerRing,
    badgeStyle,
    pressStyle,
    popStyle: tilePop.style,
    mascotStyle: mascot.style,
    pressIn: () => {
      press.set(
        withTiming(PRESSED, timingConfig(PRESS_LENGTH, { easing: 'bounce', reduceMotion })),
      );
    },
    pressOut: () => {
      press.set(withTiming(1, timingConfig(PRESS_LENGTH, { easing: 'bounce', reduceMotion })));
    },
    celebrate: () => {
      tilePop.pop();
      mascot.hop();
    },
  };
}
