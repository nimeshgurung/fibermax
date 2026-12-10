import { dismissDragPhysics, sheetDragPhysics, spring } from '@fibermax/design-system';
import { useState } from 'react';
import { Modal, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DemoBlock, SpecRows } from './DemoBlock.component';
import { DemoButton } from './DemoControls.component';
import { SettingsSheetStage } from './SettingsSheetStage.component';
import { TodaySheetStage } from './TodaySheetStage.component';

const fullHeight = { flex: 1 } as const;

export function SheetDragDemo() {
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
  };
  return (
    <DemoBlock
      title="Draggable sheet"
      caption="Snaps between Full and Peek, tucks away while busy. Opens full screen so the drag has room."
    >
      <SpecRows rows={{ ...sheetDragPhysics, ...spring.sheet }} />
      <View style={{ flexDirection: 'row' }}>
        <DemoButton
          label="Open the Today sheet"
          onPress={() => {
            setOpen(true);
          }}
        />
      </View>
      <Modal visible={open} animationType="slide" onRequestClose={close}>
        <GestureHandlerRootView style={fullHeight}>
          <TodaySheetStage onClose={close} />
        </GestureHandlerRootView>
      </Modal>
    </DemoBlock>
  );
}

export function DismissDragDemo() {
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
  };
  return (
    <DemoBlock
      title="Drag to dismiss"
      caption="The settings sheet behaviour: a modal sheet that closes when dragged down."
    >
      <SpecRows rows={dismissDragPhysics} />
      <View style={{ flexDirection: 'row' }}>
        <DemoButton
          label="Open the settings sheet"
          onPress={() => {
            setOpen(true);
          }}
        />
      </View>
      <Modal visible={open} transparent animationType="none" onRequestClose={close}>
        <GestureHandlerRootView style={fullHeight}>
          {open ? <SettingsSheetStage onClosed={close} /> : null}
        </GestureHandlerRootView>
      </Modal>
    </DemoBlock>
  );
}
