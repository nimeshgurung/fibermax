import { useCallback, useEffect, useRef, useState } from 'react';

export function useMaxSpeech() {
  const [held, setHeld] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((text: string, hold: number) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setHeld(text);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setHeld(null);
    }, hold);
  }, []);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  return { held, say };
}
