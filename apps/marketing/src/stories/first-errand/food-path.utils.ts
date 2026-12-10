import { interpolate } from 'remotion';
import { berryHeight } from './Bramble.component';
import { cameraX } from './errand-camera.utils';
import type { ErrandLayout, Find } from './errand.constants';
import { beats } from './errand.constants';
import { clamp, ease, wobble } from './max-motion.utils';
import { slotCenter, slotSize } from './StickerTray.component';

type FoodPose = {
  x: number;
  y: number;
  size: number;
  rotate: number;
};

const restSize = { oats: 300, beans: 250, berries: 210, leaf: 250 } as const;
const leafFall = { from: 428, to: 482 } as const;

export function berrySway(frame: number): number {
  return 40 * wobble(frame, 327) + 70 * wobble(frame, 419);
}

export function restingFood(find: Find, frame: number, layout: ErrandLayout): FoodPose {
  const size = restSize[find.kind];
  const g = layout.groundY;
  if (find.kind === 'berries') {
    return {
      x: find.x + berrySway(frame),
      y: berryHeight(layout),
      size,
      rotate: berrySway(frame) * 0.2,
    };
  }
  if (find.kind === 'leaf') {
    const t = interpolate(frame, [leafFall.from, leafFall.to], [0, 1], clamp);
    const drift = 1 - t;
    return {
      x: find.x + Math.sin(frame * 0.13) * 140 * drift,
      y: interpolate(t, [0, 1], [-220, g - layout.maxSize * 0.86 - size * 0.3]),
      size,
      rotate: Math.sin(frame * 0.13 + 1) * 34 * drift,
    };
  }
  const lift = find.kind === 'oats' ? 0.47 : 0.3;
  return { x: find.x, y: g - size * lift, size, rotate: Math.sin(frame * 0.08) * 3 };
}

type Flight = {
  find: Find;
  frame: number;
  layout: ErrandLayout;
  start: FoodPose;
  index: number;
};

export function flyingFood({ find, frame, layout, start, index }: Flight): FoodPose {
  const t = interpolate(frame, [find.at, find.at + beats.flight], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const [slotX, slotY] = slotCenter(layout, index);
  const pop = interpolate(t, [0, 0.15, 1], [1, 1.2, (slotSize * 0.7) / start.size]);
  return {
    x: interpolate(t, [0, 1], [start.x, slotX]),
    y: interpolate(t, [0, 1], [start.y, slotY]) - Math.sin(Math.PI * t) * 320,
    size: start.size * pop,
    rotate: start.rotate + t * 360,
  };
}

export function pickupPoint(find: Find, layout: ErrandLayout): FoodPose {
  const rest = restingFood(find, find.at, layout);
  return { ...rest, x: rest.x - cameraX(find.at) };
}
