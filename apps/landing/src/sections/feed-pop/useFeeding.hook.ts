import { useEffect, useRef, useState } from 'react';
import { listenTo } from '../../shared/phone';
import type { PhoneProps } from '../../shared/phone';
import { fedFrom } from './feed-pop.data';
import type { Fed } from './feed-pop.data';

const GIVE_UP_MS = 14000;
const SHOWN = 6;

const plantNames = (fed: readonly Fed[]) =>
  fed.filter((item) => item.plant).map((item) => item.name);

export function useFeeding({ link, controls }: PhoneProps) {
  const [fed, setFed] = useState<Fed[]>([]);
  const [meals, setMeals] = useState(0);
  const [full, setFull] = useState(false);
  const [feeding, setFeeding] = useState(false);
  const [burst, setBurst] = useState(0);
  const [plants, setPlants] = useState<ReadonlySet<string>>(() => new Set());
  const idRef = useRef(0);
  const giveUpRef = useRef(0);

  useEffect(() => {
    if (!link) return undefined;
    return listenTo(link, (event) => {
      if (event.type === 'goal') setFull(true);
      if (event.type !== 'logged') return;
      clearTimeout(giveUpRef.current);
      setFeeding(false);
      setMeals((count) => count + 1);
      const fresh = fedFrom(event.foods, idRef.current);
      idRef.current += fresh.length;
      setFed((shown) => [...fresh.reverse(), ...shown].slice(0, SHOWN));
      setPlants((known) => new Set([...known, ...plantNames(fresh)]));
    });
  }, [link]);

  useEffect(
    () => () => {
      clearTimeout(giveUpRef.current);
    },
    [],
  );

  const feed = (how: 'speak' | 'photo') => {
    if (feeding || !controls?.[how]()) return;
    setFeeding(true);
    if (how === 'speak') setBurst((count) => count + 1);
    giveUpRef.current = window.setTimeout(() => {
      setFeeding(false);
    }, GIVE_UP_MS);
  };

  return { fed, meals, full, feeding, burst, plants: plants.size, feed };
}
