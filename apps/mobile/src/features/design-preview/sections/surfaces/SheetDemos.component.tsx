import { ModalSheet } from '@fibermax/design-system';
import { useState } from 'react';
import { Modal } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SettingsSample } from './SettingsSample.component';
import { SurfaceDemo } from './SurfaceDemo.component';
import { TodaySheetScene } from './TodaySheetScene.component';

const fullHeight = { flex: 1 } as const;

export function SheetDemos() {
  const [todayOpen, setTodayOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const closeToday = () => {
    setTodayOpen(false);
  };
  return (
    <SurfaceDemo
      title="Sheets"
      caption="The Today sheet snaps between detents and hands its scroll to the drag at the top. The modal sheet drags down to dismiss, with a title row and close button."
      actions={[
        {
          label: 'Open the Today sheet',
          onPress: () => {
            setTodayOpen(true);
          },
        },
        {
          label: 'Open the settings sheet',
          onPress: () => {
            setSettingsOpen(true);
          },
        },
      ]}
    >
      <Modal visible={todayOpen} animationType="slide" onRequestClose={closeToday}>
        <GestureHandlerRootView style={fullHeight}>
          <TodaySheetScene onClose={closeToday} />
        </GestureHandlerRootView>
      </Modal>
      <ModalSheet
        visible={settingsOpen}
        title="Settings"
        closeLabel="Close settings"
        onDismiss={() => {
          setSettingsOpen(false);
        }}
      >
        <SettingsSample />
      </ModalSheet>
    </SurfaceDemo>
  );
}
