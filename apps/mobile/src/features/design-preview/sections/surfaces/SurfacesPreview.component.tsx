import { layout } from '@fibermax/design-system';
import { View } from 'react-native';
import { CardDemo } from './CardDemo.component';
import { NoticeDemo } from './NoticeDemo.component';
import { PopoverDemo } from './PopoverDemo.component';
import { ScreenDemo } from './ScreenDemo.component';
import { SettingsSample } from './SettingsSample.component';
import { SheetDemos } from './SheetDemos.component';
import { SurfaceDemo } from './SurfaceDemo.component';

export function SurfacesPreview() {
  return (
    <View style={{ gap: layout.sectionGap }}>
      <CardDemo />
      <ScreenDemo />
      <SheetDemos />
      <SurfaceDemo
        title="Settings group and rows"
        caption="Grouped inset rows: navigation with a chevron, value, a toggle slot, destructive, and the inline reset confirm that needs a second tap and closes itself after a while."
      >
        <SettingsSample />
      </SurfaceDemo>
      <PopoverDemo />
      <NoticeDemo />
    </View>
  );
}
