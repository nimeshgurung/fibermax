import {
  frameSpringConfig,
  useDismissDrag,
  usePrefersReducedMotion,
} from '@fibermax/design-system';
import { useEffect, useMemo, useRef } from 'react';
import { useWindowDimensions } from 'react-native';
import { closeScreen } from '@/shared/navigation';
import { sheetGeometry } from './settings.styles';

const START_BELOW = 30;
const CLOSE_BELOW = 70;
const GONE_WITHIN = 4;

function useSteppedSheet(sheetHeight: number) {
  const reduceMotion = usePrefersReducedMotion();
  return useMemo(
    () => ({
      startOffset: sheetHeight + START_BELOW,
      closeOffset: sheetHeight + CLOSE_BELOW,
      open: frameSpringConfig('sheetOpen', 'sheet', { reduceMotion }),
      close: frameSpringConfig('sheetClose', 'sheet', {
        finishPast: sheetHeight - GONE_WITHIN,
        reduceMotion,
      }),
    }),
    [reduceMotion, sheetHeight],
  );
}

export function useSettingsSheet() {
  const { height } = useWindowDimensions();
  const sheetHeight = height - sheetGeometry.top;
  const pendingRef = useRef<(() => void) | null>(null);
  const stepped = useSteppedSheet(sheetHeight);
  const drag = useDismissDrag({
    sheetHeight,
    stepped,
    onDismiss: () => {
      const next = pendingRef.current;
      pendingRef.current = null;
      closeScreen();
      next?.();
    },
  });
  const { present } = drag;
  useEffect(() => {
    present();
  }, [present]);
  const closeThen = (next: () => void) => {
    pendingRef.current = next;
    drag.dismiss();
  };
  return { ...drag, sheetHeight, closeThen };
}
