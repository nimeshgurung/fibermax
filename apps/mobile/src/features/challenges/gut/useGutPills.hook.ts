import { useCallback, useEffect, useRef, useState } from 'react';
import { plantCatalogue } from '@/shared/plants';
import { gutCrowdNames } from '../challenges.data';
import { addToGut } from '../challenges.store';
import { gutTiming } from './gut.motion';

export type GutPill = { id: number; kind: number; who: string; text: string; me: boolean };

const KEEP = 4;
const pick = <T>(items: readonly T[]): T | undefined =>
  items[Math.floor(Math.random() * items.length)];
const between = (low: number, high: number) => low + Math.random() * (high - low);
const knownPlants = plantCatalogue.filter((plant) => plant.kind < 25);

export function useGutPills(running: boolean, onCrowd: (kind: number) => void) {
  const [pills, setPills] = useState<GutPill[]>([]);
  const [feeding, setFeeding] = useState(312);
  const nextIdRef = useRef(0);

  const push = useCallback((pill: Omit<GutPill, 'id'>) => {
    nextIdRef.current += 1;
    const id = nextIdRef.current;
    setPills((now) => [{ ...pill, id }, ...now].slice(0, KEEP));
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const plant = pick(knownPlants);
      if (plant) {
        push({
          kind: plant.kind,
          who: pick(gutCrowdNames) ?? 'Sam',
          text: ` added ${plant.name}`,
          me: false,
        });
        onCrowd(plant.kind);
        if (Math.random() < 0.35) onCrowd(plant.kind);
      }
      addToGut(1 + Math.floor(Math.random() * 3));
      setFeeding(300 + Math.floor(Math.random() * 40));
      timer = setTimeout(tick, between(gutTiming.tickMin, gutTiming.tickMax));
    };
    timer = setTimeout(tick, gutTiming.firstTick);
    return () => {
      clearTimeout(timer);
    };
  }, [onCrowd, push, running]);

  return { pills, feeding, push };
}
