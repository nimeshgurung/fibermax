import { ReducedMotionProvider, layout } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import { CountUpDemo } from './CountUpDemo.component';
import { EasingSpecimens } from './EasingSpecimens.component';
import { FoodFlightDemo } from './FoodFlightDemo.component';
import { MascotIdleDemo } from './MascotIdleDemo.component';
import { ReduceMotionToggle } from './ReduceMotionToggle.component';
import { SceneBrighteningDemo } from './SceneBrighteningDemo.component';
import { SpringSpecimens } from './SpringSpecimens.component';
import { StickerLandingDemo } from './StickerLandingDemo.component';
import { TimingScales } from './TimingScales.component';

export function MotionPreview() {
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);
  return (
    <ReducedMotionProvider reduceMotion={reduceMotion}>
      <View style={{ gap: layout.sectionGap }}>
        <ReduceMotionToggle mode={reduceMotion} onChange={setReduceMotion} />
        <FoodFlightDemo />
        <CountUpDemo />
        <StickerLandingDemo />
        <SceneBrighteningDemo />
        <MascotIdleDemo />
        <EasingSpecimens />
        <SpringSpecimens />
        <TimingScales />
      </View>
    </ReducedMotionProvider>
  );
}
