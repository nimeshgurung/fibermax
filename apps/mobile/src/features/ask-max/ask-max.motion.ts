import { frameSpringConfig, withFrameSpring } from '@fibermax/design-system';
import type { SpringName } from '@fibermax/design-system';
import type { SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

export function springAll<Key extends string>(
  values: Record<Key, SharedValue<number>>,
  targets: Partial<Record<Key, number>>,
  name: SpringName,
  reduceMotion: boolean,
): Promise<void> {
  const physics = frameSpringConfig(name, 'fine', { reduceMotion });
  const moves = (Object.keys(targets) as Key[]).map(
    (key) =>
      new Promise<void>((resolve) => {
        values[key].set(
          withFrameSpring(targets[key] ?? 0, physics, () => {
            'worklet';
            scheduleOnRN(resolve);
          }),
        );
      }),
  );
  return Promise.all(moves).then(() => undefined);
}
