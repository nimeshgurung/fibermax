import { choreography, usePrefersReducedMotion } from '@fibermax/design-system';
import { useRef, useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { springAll } from './ask-max.motion';

export const pillGeometry = {
  bottom: 98,
  height: 52,
  listenWidth: 358,
  restWidth: 170,
  textLeft: 56,
  textWidth: 244,
  textPad: 24,
  restPad: 20,
} as const;

export type FlightRect = { x: number; y: number; width: number; height: number };

const QUICK_WORD = 20;

type SpringName = 'pillListen' | 'pillRest';

export function usePill() {
  const reduceMotion = usePrefersReducedMotion();
  const screen = useWindowDimensions();
  const [live, setLive] = useState(false);
  const [words, setWords] = useState<readonly { id: number; text: string }[]>([]);
  const w = useSharedValue<number>(pillGeometry.restWidth);
  const h = useSharedValue<number>(pillGeometry.height);
  const talking = useSharedValue(0);
  const labelWidthRef = useRef(0);
  const textHeightRef = useRef(0);
  const liveRef = useRef(false);

  const pause = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, reduceMotion ? 0 : ms));
  const restWidth = () =>
    labelWidthRef.current
      ? Math.round(pillGeometry.textLeft + labelWidthRef.current + pillGeometry.restPad)
      : pillGeometry.restWidth;
  const go = (to: { w?: number; h?: number }, name: SpringName) =>
    springAll({ w, h }, to, name, reduceMotion);

  const measureLabel = (width: number) => {
    labelWidthRef.current = width;
    if (!liveRef.current) w.set(restWidth());
  };
  const measureText = (height: number) => {
    textHeightRef.current = height;
    if (liveRef.current)
      void go({ h: Math.max(pillGeometry.height, height + pillGeometry.textPad) }, 'pillListen');
  };

  const listen = async (text: string) => {
    liveRef.current = true;
    setWords([]);
    setLive(true);
    await go({ w: pillGeometry.listenWidth, h: pillGeometry.height }, 'pillListen');
    await pause(choreography.listenLead);
    talking.set(1);
    for (const word of text.split(' ')) {
      setWords((shown) => [...shown, { id: shown.length, text: word }]);
      await new Promise((resolve) =>
        setTimeout(
          resolve,
          reduceMotion
            ? QUICK_WORD
            : choreography.wordGap + Math.random() * choreography.wordJitter,
        ),
      );
    }
    talking.set(0);
    await pause(choreography.afterWords);
  };

  const send = (): FlightRect => {
    const height = h.get();
    const top = screen.height - pillGeometry.bottom - height;
    const rect = {
      x: screen.width / 2 - pillGeometry.listenWidth / 2 + pillGeometry.textLeft,
      y: top + (height - textHeightRef.current) / 2,
      width: pillGeometry.textWidth,
      height: textHeightRef.current,
    };
    liveRef.current = false;
    setWords([]);
    setLive(false);
    void go({ w: restWidth(), h: pillGeometry.height }, 'pillRest');
    return rect;
  };

  const shapeStyle = useAnimatedStyle(() => ({
    width: w.get(),
    height: h.get(),
    borderRadius: h.get() / 2,
    left: screen.width / 2 - w.get() / 2,
  }));

  return { live, words, talking, listen, send, measureLabel, measureText, shapeStyle };
}

export type Pill = ReturnType<typeof usePill>;
