import { layout } from '@fibermax/design-system';
import { View } from 'react-native';
import { ColourControls } from './ColourControls.component';
import { FamilySwatches } from './FamilySwatches.component';
import { RoleSwatches } from './RoleSwatches.component';

export function ColourPreview() {
  return (
    <View style={{ gap: layout.sectionGap }}>
      <ColourControls />
      <RoleSwatches />
      <FamilySwatches />
    </View>
  );
}
