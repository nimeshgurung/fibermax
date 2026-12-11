import { useCallback, useEffect, useRef, useState } from 'react';
import { useTimeout } from '../kit/useTimeout.hook';
import { gutTiming } from './gut.motion';

type Bubble = { text: string; on: boolean };

export function useBubble() {
  const [bubble, setBubble] = useState<Bubble>({ text: '', on: false });
  const after = useTimeout();
  const say = useCallback(
    (text: string, hold: number = gutTiming.say) => {
      setBubble({ text, on: true });
      after(hold, () => {
        setBubble((now) => ({ ...now, on: false }));
      });
    },
    [after],
  );
  return { bubble, say };
}

export function useLater() {
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(
    () => () => {
      timersRef.current.forEach(clearTimeout);
    },
    [],
  );
  return useCallback((ms: number, run: () => void) => {
    timersRef.current.push(setTimeout(run, ms));
  }, []);
}
