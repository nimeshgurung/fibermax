import { useEffect, useRef, useState } from 'react';
import { applyCssVars, moodVars } from '../../shared/theme';
import { scrollProgress, stageFor } from './hero-progress.utils';

export function useHeroProgress() {
  const ref = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = element.getBoundingClientRect();
      const progress = scrollProgress(top, height, window.innerHeight);
      applyCssVars(moodVars(progress));
      setStage(stageFor(progress));
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return { ref, stage };
}
