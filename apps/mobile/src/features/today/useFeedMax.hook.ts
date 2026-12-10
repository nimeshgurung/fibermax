import { ambientDuration, duration, useArcFlight } from '@fibermax/design-system';
import type { MascotHandle, Rect } from '@fibermax/design-system';
import { useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import type { View } from 'react-native';
import { logMeal } from '@/shared/meals';
import type { Food } from '@/shared/meals';
import type { MaxReaction } from './today.utils';

type ViewHandle = ComponentRef<typeof View>;

const MOUTH_HEIGHT_SHARE = 0.55;
const CHIP_WIDTH = 132;
const CHIP_HEIGHT = 36;

function windowRect(view: ViewHandle | null): Promise<Rect | null> {
  return new Promise((resolve) => {
    if (!view) {
      resolve(null);
      return;
    }
    view.measureInWindow((x, y, width, height) => {
      resolve({ x, y, width, height });
    });
  });
}

function chipAround(button: Rect): Rect {
  return {
    x: button.x + button.width / 2 - CHIP_WIDTH / 2,
    y: button.y + button.height / 2 - CHIP_HEIGHT / 2,
    width: CHIP_WIDTH,
    height: CHIP_HEIGHT,
  };
}

export function useFeedMax(plantsToday: readonly Food[]) {
  const flight = useArcFlight();
  const maxRef = useRef<MascotHandle>(null);
  const mouthRef = useRef<ViewHandle>(null);
  const launchRef = useRef<ViewHandle>(null);
  const [flying, setFlying] = useState<Food | null>(null);
  const [reaction, setReaction] = useState<MaxReaction>(null);
  const [lastGrams, setLastGrams] = useState(0);
  const quietTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const react = (next: MaxReaction) => {
    setReaction(next);
    if (quietTimerRef.current) clearTimeout(quietTimerRef.current);
    quietTimerRef.current = setTimeout(() => {
      setReaction(null);
    }, ambientDuration.breatheTired);
  };

  const land = (food: Food) => {
    const newPlant =
      food.group !== 'not-plant' && !plantsToday.some((plant) => plant.label === food.label);
    logMeal([food]);
    maxRef.current?.chew();
    setFlying(null);
    setLastGrams(food.grams);
    react(newPlant ? 'newPlant' : 'fed');
  };

  const feed = async (food: Food) => {
    await new Promise((resolve) => setTimeout(resolve, duration.moderate));
    const [button, mascot] = await Promise.all([
      windowRect(launchRef.current),
      windowRect(mouthRef.current),
    ]);
    if (!button || !mascot) {
      land(food);
      return;
    }
    setFlying(food);
    flight.launch(
      chipAround(button),
      { x: mascot.x + mascot.width / 2, y: mascot.y + mascot.height * MOUTH_HEIGHT_SHARE },
      () => {
        land(food);
      },
    );
  };

  const poke = () => {
    react('poked');
    maxRef.current?.poke();
  };

  return { flight, flying, maxRef, mouthRef, launchRef, reaction, lastGrams, feed, poke };
}
