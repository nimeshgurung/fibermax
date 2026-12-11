import { Text, radius, smoothstep, usePrefersReducedMotion } from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { gutTiming } from './gut.motion';

export type GutChip = { id: number; name: string; kind: number; flying: boolean };
type Spot = { x: number; y: number; w: number; h: number };

const ARC = 80;
const SWING = 30;

function Chip({
  chip,
  order,
  mouth,
  rowTop,
}: {
  chip: GutChip;
  order: number;
  mouth: { x: number; y: number };
  rowTop: number;
}) {
  const ink = useChallengeInk();
  const still = usePrefersReducedMotion();
  const [spot, setSpot] = useState<Spot | null>(null);
  const shown = useSharedValue(0);
  const t = useSharedValue(0);
  useEffect(() => {
    shown.set(
      withDelay(
        still ? 0 : order * gutTiming.chipStagger,
        withSpring(1, { damping: 13, stiffness: 220 }),
      ),
    );
  }, [order, shown, still]);
  useEffect(() => {
    if (chip.flying)
      t.set(
        withTiming(1, {
          duration: still ? 0 : gutTiming.flight,
          easing: Easing.inOut(Easing.quad),
        }),
      );
  }, [chip.flying, still, t]);
  const style = useAnimatedStyle(() => {
    const p = t.get();
    if (!spot) return { opacity: shown.get(), transform: [{ scale: 0.6 + 0.4 * shown.get() }] };
    const x0 = spot.x + spot.w / 2;
    const y0 = rowTop + spot.y + spot.h / 2;
    const cx = (x0 + mouth.x) / 2 + (x0 < mouth.x ? -SWING : SWING);
    const cy = Math.min(y0, mouth.y) - ARC;
    const u = 1 - p;
    const x = u * u * x0 + 2 * u * p * cx + p * p * mouth.x;
    const y = u * u * y0 + 2 * u * p * cy + p * p * mouth.y;
    const scale = (0.6 + 0.4 * shown.get()) * (1 - 0.75 * smoothstep(0.2, 1, p));
    return {
      opacity: Math.min(shown.get(), 1 - smoothstep(0.8, 1, p)),
      transform: [{ translateX: x - x0 }, { translateY: y - y0 }, { scale }],
    };
  });
  return (
    <Animated.View
      onLayout={(event) => {
        const { x, y, width, height } = event.nativeEvent.layout;
        setSpot({ x, y, w: width, h: height });
      }}
      style={[
        {
          paddingVertical: 8,
          paddingHorizontal: 14,
          borderRadius: radius.full,
          backgroundColor: ink.chip(chip.kind),
          boxShadow: [{ offsetX: 0, offsetY: 6, blurRadius: 14, color: ink.shadow(0.16) }],
        },
        style,
      ]}
    >
      <Text variant="subheadline" emphasized ink={ink.ink} size={14} leading={17}>
        {chip.name.charAt(0).toUpperCase() + chip.name.slice(1)}
      </Text>
    </Animated.View>
  );
}

export function FlyingChips({
  chips,
  top,
  mouth,
}: {
  chips: readonly GutChip[];
  top: number;
  mouth: { x: number; y: number };
}) {
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        zIndex: 6,
        left: 0,
        right: 0,
        top,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
      }}
    >
      {chips.map((chip, order) => (
        <Chip key={chip.id} chip={chip} order={order} mouth={mouth} rowTop={top} />
      ))}
    </View>
  );
}
