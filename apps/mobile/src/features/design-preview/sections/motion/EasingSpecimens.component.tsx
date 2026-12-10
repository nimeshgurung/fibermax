import {
  duration,
  easing,
  space,
  timingConfig,
  usePrefersReducedMotion,
} from '@fibermax/design-system';
import type { EasingToken } from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { DemoCard } from './DemoCard.component';
import { MotionTrack } from './MotionTrack.component';
import { easingDurations } from './motion-preview.data';

const EASING_NAMES = Object.keys(easing) as EasingToken[];

function EasingRow({ name }: { name: EasingToken }) {
  const reduceMotion = usePrefersReducedMotion();
  const progress = useSharedValue(0);
  const length = easingDurations[name];
  useEffect(() => {
    progress.set(
      withSequence(
        withTiming(0, { duration: 0 }),
        withTiming(1, timingConfig(length, { easing: name, reduceMotion })),
      ),
    );
  }, [length, name, progress, reduceMotion]);
  const [x1, y1, x2, y2] = easing[name];
  return (
    <MotionTrack
      label={name}
      detail={`${length} ${duration[length]} ms · ${x1}, ${y1}, ${x2}, ${y2}`}
      progress={progress}
    />
  );
}

export function EasingSpecimens() {
  const [round, setRound] = useState(0);
  return (
    <DemoCard
      title="Easings"
      caption="Each dot plays its curve at the duration it is used with. The ring marks the end, so overshoot is visible."
      actions={[
        {
          label: 'Replay easings',
          onPress: () => {
            setRound((current) => current + 1);
          },
        },
      ]}
    >
      <View key={round} style={{ gap: space.md }}>
        {EASING_NAMES.map((name) => (
          <EasingRow key={name} name={name} />
        ))}
      </View>
    </DemoCard>
  );
}
