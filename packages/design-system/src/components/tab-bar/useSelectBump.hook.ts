import { useEffect, useRef } from 'react';
import { useBump } from '../../motion';

const ICON_BOUNCE = 1.15;

export function useSelectBump(selected: boolean) {
  const { style, bump } = useBump(ICON_BOUNCE);
  const wasSelectedRef = useRef(selected);
  useEffect(() => {
    if (selected && !wasSelectedRef.current) bump();
    wasSelectedRef.current = selected;
  }, [bump, selected]);
  return style;
}
