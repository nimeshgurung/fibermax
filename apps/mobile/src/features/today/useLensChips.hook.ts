import { useCallback, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import { useWindowDimensions } from 'react-native';
import type { View } from 'react-native';
import type { Food, Plate } from '@/shared/meals';
import { lensMeasure as lens, sceneMeasure } from './today-scene.constants';
import { windowRect } from './useFeeding.hook';
import type { FeedSource } from './useFeeding.hook';

type ViewHandle = ComponentRef<typeof View>;
type ChipSize = { width: number; height: number };

type LensChipState = { key: string; food: Food; fill: string; at: { x: number; y: number } };

export function chipOverPhoto(plate: Plate, index: number, centre: { x: number; y: number }) {
  const [gx, gy] = plate.circle;
  const [fx = 0.5, fy = 0.5] = plate.spots[index] ?? [];
  return {
    x: centre.x + ((fx - 0.5) / lens.plateInset + 0.5 - gx) * lens.image,
    y: centre.y - lens.lift + ((fy - 0.5) / lens.plateInset + 0.5 - gy) * lens.image,
  };
}

export function useLensChips() {
  const { width } = useWindowDimensions();
  const [chips, setChips] = useState<readonly LensChipState[]>([]);
  const sizesRef = useRef<ChipSize[]>([]);
  const chipsRef = useRef<(ViewHandle | null)[]>([]);

  const reset = useCallback(() => {
    sizesRef.current = [];
    setChips([]);
  }, []);

  const add = useCallback((chip: LensChipState) => {
    setChips((shown) => [...shown, chip]);
  }, []);

  const lineUp = useCallback(() => {
    const sizes = sizesRef.current;
    const total = sizes.reduce((sum, size) => sum + size.width, 0);
    let x = width / 2 - (total + sceneMeasure.chipGap * (sizes.length - 1)) / 2;
    setChips((shown) =>
      shown.map((chip, index) => {
        const size = sizes[index] ?? { width: 0, height: 0 };
        const at = { x: x + size.width / 2, y: sceneMeasure.chipRowY + size.height / 2 };
        x += size.width + sceneMeasure.chipGap;
        return { ...chip, at };
      }),
    );
  }, [width]);

  const sources = useCallback(async (foods: readonly Food[]) => {
    const found: FeedSource[] = [];
    for (const [index, food] of foods.entries()) {
      const from = await windowRect(chipsRef.current[index] ?? null);
      if (from) found.push({ food, from, key: `chip-${index}` });
    }
    return found;
  }, []);

  const onChipSize = useCallback((index: number, size: ChipSize) => {
    sizesRef.current[index] = size;
  }, []);

  const onChipRef = useCallback((index: number, view: ViewHandle | null) => {
    chipsRef.current[index] = view;
  }, []);

  return { chips, reset, add, lineUp, sources, onChipSize, onChipRef };
}
