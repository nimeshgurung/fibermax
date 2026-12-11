import { useState } from 'react';
import { Modal } from 'react-native';
import { ScreenStage } from './ScreenStage.component';
import { SurfaceDemo } from './SurfaceDemo.component';

export function ScreenDemo() {
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
  };
  return (
    <SurfaceDemo
      title="Screen and large title"
      caption="The shared screen header: a large title on the left that slides under a slim blurred bar as you scroll, where a small centred title takes over."
      actions={[
        {
          label: 'Open a screen',
          onPress: () => {
            setOpen(true);
          },
        },
      ]}
    >
      <Modal visible={open} animationType="slide" onRequestClose={close}>
        <ScreenStage onClose={close} />
      </Modal>
    </SurfaceDemo>
  );
}
