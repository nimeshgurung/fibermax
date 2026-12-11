import { timingConfig, usePrefersReducedMotion } from '@fibermax/design-system';
import { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import type { DimensionValue } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { sparkMotion } from './kit.motion';
import { seeded } from '../gut/crowd.utils';
import { useChallengeInk } from './useChallengeInk.hook';

type SparkBurst = {
  id: number;
  x: DimensionValue;
  y: DimensionValue;
  colour: string;
  count?: number;
};

function Spark({ angle, reach, colour }: { angle: number; reach: number; colour: string }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withTiming(1, timingConfig(sparkMotion.length, { easing: 'glide' })));
  }, [t]);
  const style = useAnimatedStyle(() => {
    const at = t.get();
    return {
      opacity: 1 - at,
      transform: [
        { translateX: Math.cos(angle) * reach * at },
        { translateY: Math.sin(angle) * reach * at },
        { scale: 1.2 - at },
      ],
    };
  });
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: -sparkMotion.size / 2,
          top: -sparkMotion.size / 2,
          width: sparkMotion.size,
          height: sparkMotion.size,
          borderRadius: sparkMotion.size / 2,
          backgroundColor: colour,
        },
        style,
      ]}
    />
  );
}

const SEED_STEP = 7919;

export function Sparks({ burst }: { burst: SparkBurst | null }) {
  const ink = useChallengeInk();
  const reduceMotion = usePrefersReducedMotion();
  const rays = useMemo(() => {
    if (!burst) return [];
    const count = burst.count ?? sparkMotion.count;
    const random = seeded(burst.id * SEED_STEP + 1);
    return Array.from({ length: count }, (_, index) => ({
      key: `${burst.id}-${index}`,
      angle: (index / count) * Math.PI * 2 + (random() - 0.5) * 0.4,
      reach: sparkMotion.near + random() * (sparkMotion.far - sparkMotion.near),
      colour: index % 3 ? burst.colour : ink.deep,
    }));
  }, [burst, ink.deep]);
  if (!burst || reduceMotion) return null;
  return (
    <View
      key={burst.id}
      pointerEvents="none"
      style={{ position: 'absolute', left: burst.x, top: burst.y, zIndex: 5 }}
    >
      {rays.map((ray) => (
        <Spark key={ray.key} angle={ray.angle} reach={ray.reach} colour={ray.colour} />
      ))}
    </View>
  );
}
