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
      caption="The safe-area screen shell with the page gradient, scrolling or static, and the Plan style large title that collapses to an inline title with a trailing action."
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
