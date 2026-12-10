import { useCallback, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import type { View } from 'react-native';
import type { PopoverAnchor } from './popover.utils';

export function usePopoverAnchor() {
  const anchorRef = useRef<ComponentRef<typeof View>>(null);
  const [anchor, setAnchor] = useState<PopoverAnchor | null>(null);

  const open = useCallback(() => {
    anchorRef.current?.measureInWindow((x, y, width, height) => {
      setAnchor({ x, y, width, height });
    });
  }, []);

  const close = useCallback(() => {
    setAnchor(null);
  }, []);

  const toggle = useCallback(() => {
    if (anchor) close();
    else open();
  }, [anchor, close, open]);

  return { anchorRef, anchor, open, close, toggle };
}
