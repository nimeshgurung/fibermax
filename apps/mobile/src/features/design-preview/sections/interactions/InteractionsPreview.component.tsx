import { layout } from '@fibermax/design-system';
import { View } from 'react-native';
import { HapticsDemo } from './HapticsDemo.component';
import { LongPressDemo } from './LongPressDemo.component';
import { PressScaleDemo } from './PressScaleDemo.component';
import { DismissDragDemo, SheetDragDemo } from './SheetDemos.component';

export function InteractionsPreview() {
  return (
    <View style={{ gap: layout.sectionGap }}>
      <PressScaleDemo />
      <HapticsDemo />
      <LongPressDemo />
      <SheetDragDemo />
      <DismissDragDemo />
    </View>
  );
}
