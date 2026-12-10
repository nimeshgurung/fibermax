import { useEffect, type RefObject } from 'react';

export function useProgress(
  video: RefObject<HTMLVideoElement | null>,
  bar: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const element = video.current;
      const fill = bar.current;
      if (element && fill && element.duration > 0) {
        fill.style.transform = `scaleX(${element.currentTime / element.duration})`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [video, bar]);
}
