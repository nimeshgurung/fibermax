import { ambientDuration } from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import { useEffect } from 'react';
import type { RefObject } from 'react';

export function useThinking(maxRef: RefObject<MascotHandle | null>, thinking: boolean) {
  useEffect(() => {
    if (!thinking) return;
    maxRef.current?.chew();
    const timer = setInterval(() => {
      maxRef.current?.chew();
    }, ambientDuration.pulse);
    return () => {
      clearInterval(timer);
    };
  }, [maxRef, thinking]);
}
