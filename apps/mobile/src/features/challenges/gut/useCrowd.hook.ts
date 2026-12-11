import {
  emptyPicture,
  hslChannels,
  usePrefersReducedMotion,
  useTheme,
} from '@fibermax/design-system';
import type { SkPicture, SkRSXform } from '@shopify/react-native-skia';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useFrameCallback, useSharedValue } from 'react-native-reanimated';
import { applyOrders, claimOrders, claimSlot, emptyCrowd } from './crowd-motion.utils';
import type { CrowdAdd, CrowdBug, CrowdOrder, CrowdState } from './crowd-motion.utils';
import { recordCrowd } from './crowd-paint.utils';
import type { CrowdGlow } from './crowd-paint.utils';
import { crowdKind, crowdSlots, seeded } from './crowd.utils';
import type { CrowdBox, CrowdPoint } from './crowd.utils';
import { useCrowdSheet } from './useCrowdSheet.hook';

type CrowdOptions = {
  width: number;
  height: number;
  box: CrowdBox;
  count: number;
  start: number;
  size?: number;
  seed?: number;
  running?: boolean;
};

const MAX_STEP = 0.05;

function useGlows(box: CrowdBox, width: number): CrowdGlow[] {
  const { palette } = useTheme();
  return useMemo(() => {
    const spot = (x: number, depth: number, radius: number, shift: number): CrowdGlow => ({
      x,
      y: box.y0 + (box.y1 - box.y0) * depth,
      radius,
      inner: Float32Array.of(...hslChannels(palette.hue + shift, 0.88, 0.8), 0.42),
      outer: Float32Array.of(...hslChannels(palette.hue, 0.8, 0.85), 0),
    });
    return [spot(width * 0.27, 0.35, width * 0.5, -6), spot(width * 0.75, 0.72, width * 0.45, 24)];
  }, [box.y0, box.y1, palette.hue, width]);
}

function useCrowdBook(slots: readonly CrowdPoint[], start: number, seed: number) {
  const bugsRef = useRef<CrowdBug[] | null>(null);
  const seedOrders = useMemo(() => {
    const random = seeded(seed + 1);
    return Array.from({ length: Math.min(start, slots.length) }, (_, slot): CrowdOrder => ({
      type: 'add',
      slot,
      kind: crowdKind(random),
      delay: 0,
      mine: false,
      seed: true,
      fly: null,
    }));
  }, [seed, slots.length, start]);
  const book = useCallback(() => {
    bugsRef.current ??= seedOrders.map((order) => ({
      slot: order.type === 'add' ? order.slot : 0,
      mine: false,
      gone: false,
    }));
    return bugsRef.current;
  }, [seedOrders]);
  const claim = useCallback(
    (mine: boolean) => claimSlot(book(), slots.length, mine, Math.random),
    [book, slots.length],
  );
  return { seedOrders, claim };
}

export function useCrowd({
  width,
  height,
  box,
  count,
  start,
  size = 1,
  seed = 7,
  running = true,
}: CrowdOptions) {
  const still = usePrefersReducedMotion();
  const sheet = useCrowdSheet();
  const glows = useGlows(box, width);
  const slots = useMemo(() => crowdSlots(box, count, seed), [box, count, seed]);
  const { seedOrders, claim } = useCrowdBook(slots, start, seed);
  const queue = useSharedValue<CrowdOrder[]>(seedOrders);
  const state = useSharedValue<CrowdState>(emptyCrowd());
  const pool = useSharedValue<SkRSXform[]>([]);
  const last = useSharedValue(-1);
  const picture = useSharedValue<SkPicture>(
    useMemo(() => emptyPicture(width, height), [width, height]),
  );
  const deep = useTheme().color.deep;

  const frame = useFrameCallback((info) => {
    const t = info.timestamp / 1000;
    const dt = last.get() < 0 ? 0 : Math.min(MAX_STEP, Math.max(0, t - last.get()));
    last.set(t);
    const scene = { t, dt, still, size, slots };
    const orders = queue.get();
    if (orders.length) queue.set([]);
    state.modify((crowd) => {
      'worklet';
      applyOrders(crowd, orders, scene);
      picture.set(
        recordCrowd(crowd, scene, { width, height, glows, deep, xforms: pool.get(), sheet }),
      );
      return crowd;
    }, false);
  }, running);

  useEffect(() => {
    frame.setActive(running);
  }, [frame, running]);

  const add = useCallback(
    (kind: number, options: CrowdAdd = {}) => {
      const claimed = claim(Boolean(options.mine));
      const orders = claimOrders(claimed, kind, options);
      queue.modify((list) => {
        'worklet';
        list.push(...orders);
        return list;
      });
      return slots[claimed.slot] ?? { x: 0, y: 0 };
    },
    [claim, queue, slots],
  );

  return { picture, add, slots };
}

export type Crowd = ReturnType<typeof useCrowd>;
