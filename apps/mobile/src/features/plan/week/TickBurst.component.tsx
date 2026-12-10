import { Text, nextFrame, keyframeValue, radius, timingConfig } from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { plusFloat, sparkBurst } from '../plan.motion';

const SPARK = 7;
const PLUS_ABOVE = 30;

type Spark = { id: string; dx: number; dy: number; length: number; deep: boolean };

function sparksFor(next: () => number): Spark[] {
  return Array.from({ length: sparkBurst.count }, (_, index) => {
    const angle = (index / sparkBurst.count) * Math.PI * 2 + (next() * 2 - 1) * sparkBurst.jitter;
    const reach = sparkBurst.minReach + next() * sparkBurst.extraReach;
    return {
      id: `spark-${String(index)}`,
      dx: Math.cos(angle) * reach,
      dy: Math.sin(angle) * reach,
      length: sparkBurst.minLength + next() * sparkBurst.extraLength,
      deep: index % 3 === 0,
    };
  });
}

function SparkDot({ spark, colour }: { spark: Spark; colour: string }) {
  const t = useSharedValue(0);
  useEffect(
    () =>
      nextFrame(() => {
        t.set(withTiming(1, timingConfig(spark.length, { easing: sparkBurst.easing })));
      }),
    [spark.length, t],
  );
  const style = useAnimatedStyle(() => ({
    opacity: 1 - t.get(),
    transform: [
      { translateX: spark.dx * t.get() },
      { translateY: spark.dy * t.get() },
      { scale: sparkBurst.startScale + (sparkBurst.endScale - sparkBurst.startScale) * t.get() },
    ],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: -SPARK / 2,
          top: -SPARK / 2,
          width: SPARK,
          height: SPARK,
          borderRadius: radius.full,
          backgroundColor: colour,
        },
        style,
      ]}
    />
  );
}

function PlusFloat({ label, colour }: { label: string; colour: string }) {
  const t = useSharedValue(0);
  useEffect(
    () =>
      nextFrame(() => {
        t.set(
          withTiming(1, timingConfig(plusFloat.play.length, { easing: plusFloat.play.easing })),
        );
      }),
    [t],
  );
  const style = useAnimatedStyle(() => ({
    opacity: keyframeValue(t.get(), plusFloat.opacity.offsets, plusFloat.opacity.values),
    transform: [
      { translateY: keyframeValue(t.get(), plusFloat.rise.offsets, plusFloat.rise.values) },
      { scale: keyframeValue(t.get(), plusFloat.scale.offsets, plusFloat.scale.values) },
    ],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        { position: 'absolute', top: -PLUS_ABOVE, left: -60, width: 120, alignItems: 'center' },
        style,
      ]}
    >
      <Text
        variant="hero"
        ink={colour}
        size={15}
        leading={15}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {label}
      </Text>
    </Animated.View>
  );
}

type TickBurstProps = { chip: string; deep: string; label: string };

export function TickBurst({ chip, deep, label }: TickBurstProps) {
  const [sparks] = useState(() => sparksFor(Math.random));
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: '50%', top: 17 }}>
      {sparks.map((spark) => (
        <SparkDot key={spark.id} spark={spark} colour={spark.deep ? deep : chip} />
      ))}
      <PlusFloat label={label} colour={chip} />
    </View>
  );
}
