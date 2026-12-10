import { space, spring, springConfig, usePrefersReducedMotion } from '@fibermax/design-system';
import type { SpringName } from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { DemoCard } from './DemoCard.component';
import { MotionTrack } from './MotionTrack.component';

const SPRING_NAMES = Object.keys(spring) as SpringName[];

function dampingRatio(name: SpringName): string {
  const { stiffness, damping, mass } = spring[name];
  return (damping / (2 * Math.sqrt(stiffness * mass))).toFixed(2);
}

function SpringRow({ name, target }: { name: SpringName; target: number }) {
  const reduceMotion = usePrefersReducedMotion();
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.set(withSpring(target, springConfig(name, { reduceMotion })));
  }, [name, progress, reduceMotion, target]);
  const { stiffness, damping } = spring[name];
  return (
    <MotionTrack
      label={name}
      detail={`stiffness ${stiffness} · damping ${damping} · ratio ${dampingRatio(name)}`}
      progress={progress}
    />
  );
}

export function SpringSpecimens() {
  const [target, setTarget] = useState(1);
  return (
    <DemoCard
      title="Springs"
      caption="Physics springs, mass 1. Tap to send every dot the other way, even mid-flight: springs keep their velocity when interrupted."
      actions={[
        {
          label: 'Flip springs',
          onPress: () => {
            setTarget((current) => 1 - current);
          },
        },
      ]}
    >
      <View style={{ gap: space.md }}>
        {SPRING_NAMES.map((name) => (
          <SpringRow key={name} name={name} target={target} />
        ))}
      </View>
    </DemoCard>
  );
}
