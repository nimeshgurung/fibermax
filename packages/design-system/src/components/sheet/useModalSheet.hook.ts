import { useCallback, useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDismissDrag } from '../../interactions';
import { space } from '../../tokens';

type ModalSheetOptions = {
  visible: boolean;
  onDismiss: () => void;
};

export function useModalSheet({ visible, onDismiss }: ModalSheetOptions) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const sheetHeight = height - insets.top - space.md;
  const [mounted, setMounted] = useState(visible);
  if (visible && !mounted) setMounted(true);

  const dismissed = useCallback(() => {
    setMounted(false);
    onDismiss();
  }, [onDismiss]);

  const { gesture, sheetStyle, backdropStyle, present, dismiss } = useDismissDrag({
    sheetHeight,
    onDismiss: dismissed,
  });

  useEffect(() => {
    if (visible) present();
    else if (mounted) dismiss();
  }, [dismiss, mounted, present, visible]);

  return { mounted, sheetHeight, gesture, sheetStyle, backdropStyle, dismiss };
}
