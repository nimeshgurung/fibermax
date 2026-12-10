import { useEffect, type RefObject } from 'react';

export function useAutoplay(video: RefObject<HTMLVideoElement | null>, enabled: boolean) {
  useEffect(() => {
    const element = video.current;
    if (!element || !enabled) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void element.play().catch(() => undefined);
        else element.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [video, enabled]);
}
