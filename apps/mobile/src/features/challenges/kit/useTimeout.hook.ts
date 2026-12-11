import { useCallback, useEffect, useRef } from 'react';

export function useTimeout() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );
  return useCallback((ms: number | null, run: () => void) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = ms === null ? null : setTimeout(run, ms);
  }, []);
}
