import {
  ambientDuration,
  easingCurve,
  keyframeValue,
  radius,
  useLoopPhase,
  usePrefersReducedMotion,
} from '@fibermax/design-system';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { halo } from '../plan.motion';

const HALO_GAP = 7;
const HALO_RING = 2;
const GROW_SHARE = 0.7;

export function GoalHalo({ colour, size }: { colour: string; size: number }) {
  const reduceMotion = usePrefersReducedMotion();
  const phase = useLoopPhase(ambientDuration.halo, !reduceMotion);
  const easeOut = easingCurve('cssEaseOut');
  const style = useAnimatedStyle(() => {
    const p = phase.get();
    const t = p < GROW_SHARE ? GROW_SHARE * easeOut(p / GROW_SHARE) : p;
    return {
      opacity: reduceMotion ? 0.9 : keyframeValue(t, halo.opacity.offsets, halo.opacity.values),
      transform: [{ scale: keyframeValue(t, halo.scale.offsets, halo.scale.values) }],
    };
  });
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: -HALO_GAP,
          top: -HALO_GAP,
          width: size + HALO_GAP * 2,
          height: size + HALO_GAP * 2,
          borderRadius: radius.full,
          boxShadow: [
            { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: HALO_RING, color: colour },
          ],
        },
        style,
      ]}
    />
  );
}
