import { useEffect, useRef, useState } from 'react';
import { listenTo } from '../../shared/phone';
import type { PhoneProps } from '../../shared/phone';
import { fedFrom } from './feed-pop.data';
import type { Fed, Plate } from './feed-pop.data';

const GIVE_UP_MS = 14000;
const SHOWN = 8;
const PLATES_SHOWN = 2;

const plantNames = (fed: readonly Fed[]) =>
  fed.filter((item) => item.plant).map((item) => item.name);

export function useFeeding({ link, controls }: PhoneProps) {
  const [fed, setFed] = useState<Fed[]>([]);
  const [plates, setPlates] = useState<Plate[]>([]);
  const [meals, setMeals] = useState(0);
  const [full, setFull] = useState(false);
  const [feeding, setFeeding] = useState(false);
  const [burst, setBurst] = useState(0);
  const [plants, setPlants] = useState<ReadonlySet<string>>(() => new Set());
  const idRef = useRef(0);
  const plateIdRef = useRef(0);
  const giveUpRef = useRef(0);

  useEffect(() => {
    if (!link) return undefined;
    return listenTo(link, (event) => {
      if (event.type === 'goal') setFull(true);
      if (event.type === 'plate') {
        plateIdRef.current += 1;
        const plate = { id: plateIdRef.current, src: event.src, from: event.from };
        setPlates((shown) => [...shown, plate].slice(-PLATES_SHOWN));
      }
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

  const busy = () => {
    setFeeding(true);
    giveUpRef.current = window.setTimeout(() => {
      setFeeding(false);
    }, GIVE_UP_MS);
  };

  const feed = () => {
    if (feeding || !controls?.speak()) return;
    busy();
    setBurst((count) => count + 1);
  };

  const snap = () => {
    if (feeding || !controls?.snapPlate()) return;
    busy();
  };

  return { fed, plates, meals, full, feeding, burst, plants: plants.size, feed, snap };
}
