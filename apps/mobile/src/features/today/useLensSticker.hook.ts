import { lensBeats } from '@fibermax/design-system';
import { useCallback, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import type { View } from 'react-native';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';
import type { StickerLeg } from './LensSticker.component';
import { lensMeasure as lens } from './today-scene.constants';
import { wait, windowRect } from './useFeeding.hook';

type ViewHandle = ComponentRef<typeof View>;

export function useLensSticker() {
  const leg = useSharedValue<StickerLeg | null>(null);
  const legProgress = useSharedValue(0);
  const slotRef = useRef<ViewHandle | null>(null);
  const [landing, setLanding] = useState(false);

  const fly = useCallback(
    (next: StickerLeg, ms: number) => {
      leg.set(next);
      legProgress.set(0);
      legProgress.set(withTiming(1, { duration: ms, easing: Easing.linear }));
      return wait(ms);
    },
    [leg, legProgress],
  );

  const land = useCallback(async () => {
    await wait(0);
    const slot = await windowRect(slotRef.current);
    if (slot) {
      const to = { x: slot.x + slot.width / 2, y: slot.y + slot.height / 2, ...lens.slot };
      await fly({ from: lens.park, to, arc: lens.arc, curve: 'swing' }, lensBeats.land);
    }
    leg.set(null);
    setLanding(false);
  }, [fly, leg]);

  const drop = useCallback(() => {
    leg.set(null);
    setLanding(false);
  }, [leg]);

  return { leg, legProgress, slotRef, landing, setLanding, fly, land, drop };
}
