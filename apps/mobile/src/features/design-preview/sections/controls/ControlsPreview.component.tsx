import { layout } from '@fibermax/design-system';
import { View } from 'react-native';
import { ActionButtonGallery, ButtonGallery, IconButtonGallery } from './ButtonGallery.component';
import { BadgeGallery, ChipGallery, SwatchGallery } from './ChipGallery.component';
import { SegmentedGallery, StepperGallery, SwitchGallery } from './SelectionGallery.component';
import { ThemeBar } from './ThemeBar.component';

export function ControlsPreview() {
  return (
    <View style={{ gap: layout.sectionGap }}>
      <ThemeBar />
      <ButtonGallery />
      <ActionButtonGallery />
      <IconButtonGallery />
      <SegmentedGallery />
      <SwitchGallery />
      <StepperGallery />
      <ChipGallery />
      <BadgeGallery />
      <SwatchGallery />
    </View>
  );
}
