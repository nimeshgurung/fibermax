import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { controlsFor, MaxMotion, readParts } from './max-motion.utils';
import type { MaxControls } from './max-motion.utils';

const POSES = ['idle', 'open', 'joy', 'tired'] as const;
const MOOD = 0.6;
const LONGEST_STEP = 0.05;

type MaxFigureProps = { motionRef: RefObject<MaxControls | null>; still: boolean };

export function MaxFigure({ motionRef, still }: MaxFigureProps) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parts = readParts(bodyRef.current, shadowRef.current);
    if (!parts) return undefined;
    const max = new MaxMotion(parts, still);
    motionRef.current = controlsFor(max);
    let frame = 0;
    let last = 0;
    const tick = (ms: number) => {
      const time = ms / 1000;
      const dt = Math.min(LONGEST_STEP, Math.max(0, time - last));
      last = time;
      max.step(time, dt, MOOD);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      motionRef.current = null;
    };
  }, [motionRef, still]);

  return (
    <div className="max" aria-hidden="true">
      <div className="max-shadow" ref={shadowRef} />
      <div className="max-body" ref={bodyRef}>
        {POSES.map((pose) => (
          <img key={pose} data-pose={pose} src={`/mascot/${pose}.webp`} alt="" draggable={false} />
        ))}
        <i className="lid l" />
        <i className="lid r" />
      </div>
    </div>
  );
}
