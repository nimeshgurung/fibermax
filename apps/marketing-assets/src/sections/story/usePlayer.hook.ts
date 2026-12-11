import { useRef, useState } from 'react';
import { useAutoplay } from './useAutoplay.hook';
import { useProgress } from './useProgress.hook';
import { useReducedMotion } from './useReducedMotion.hook';

export function usePlayer(autoplay: boolean) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  useAutoplay(videoRef, autoplay && !reducedMotion && !held);
  useProgress(videoRef, barRef);

  const toggle = () => {
    const element = videoRef.current;
    if (!element) return;
    setHeld(!element.paused);
    if (element.paused) void element.play();
    else element.pause();
  };

  return { videoRef, barRef, reducedMotion, playing, setPlaying, toggle };
}
