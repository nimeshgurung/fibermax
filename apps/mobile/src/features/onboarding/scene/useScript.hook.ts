import { useCallback, useEffect, useRef } from 'react';

export type ScriptStep = {
  nap: (ms: number) => Promise<boolean>;
  alive: () => boolean;
};

export function useScript() {
  const runRef = useRef(0);
  const timersRef = useRef(new Set<ReturnType<typeof setTimeout>>());

  const stop = useCallback(() => {
    runRef.current += 1;
    timersRef.current.forEach(clearTimeout);
    timersRef.current.clear();
  }, []);

  useEffect(() => stop, [stop]);

  const run = useCallback(
    (script: (step: ScriptStep) => Promise<void>) => {
      stop();
      const id = runRef.current;
      const alive = () => runRef.current === id;
      const nap = (ms: number) =>
        new Promise<boolean>((resolve) => {
          const timer = setTimeout(() => {
            timersRef.current.delete(timer);
            resolve(alive());
          }, ms);
          timersRef.current.add(timer);
        });
      void script({ nap, alive });
    },
    [stop],
  );

  return { run, stop };
}
