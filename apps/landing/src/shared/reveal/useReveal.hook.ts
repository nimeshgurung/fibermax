import { useEffect, useRef } from 'react';

const VISIBLE_SHARE = 0.25;

export function useReveal<Element extends HTMLElement>() {
  const ref = useRef<Element>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          element.dataset.shown = 'true';
          observer.disconnect();
        }
      },
      { threshold: VISIBLE_SHARE },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, []);

  return ref;
}
