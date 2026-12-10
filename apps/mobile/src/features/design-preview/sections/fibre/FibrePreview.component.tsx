import { ReducedMotionProvider, layout } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import { ColourControls } from '../colour/ColourControls.component';
import { ReduceMotionToggle } from '../motion/ReduceMotionToggle.component';
import {
  MascotDemo,
  PortraitDemo,
  SpeechBubbleDemo,
  StickerDemo,
} from './CharacterDemos.component';
import {
  CounterDemo,
  FoodChipDemo,
  MealRowDemo,
  TabBarDemo,
  WeekStripDemo,
} from './DisplayDemos.component';
import { GutColonyDemo } from './GutColonyDemo.component';
import { TodayScene } from './TodayScene.component';

export function FibrePreview() {
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);
  return (
    <ReducedMotionProvider reduceMotion={reduceMotion}>
      <View style={{ gap: layout.sectionGap }}>
        <TodayScene />
        <ColourControls />
        <ReduceMotionToggle mode={reduceMotion} onChange={setReduceMotion} />
        <MascotDemo />
        <GutColonyDemo />
        <PortraitDemo />
        <SpeechBubbleDemo />
        <CounterDemo />
        <WeekStripDemo />
        <MealRowDemo />
        <FoodChipDemo />
        <StickerDemo />
        <TabBarDemo />
      </View>
    </ReducedMotionProvider>
  );
}
