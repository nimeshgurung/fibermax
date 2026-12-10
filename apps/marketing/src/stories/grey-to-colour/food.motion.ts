import { Easing, interpolate, spring } from 'remotion';
import { videoFormat } from '../../shared/format';
import { maxLayout, meals } from './timeline.constants';
import type { FoodKind } from './timeline.constants';

export type FoodState = {
  kind: FoodKind;
  x: number;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const enterLead = 38;
const gulpLead = 9;
const hoverY = 500;

export function foodAt(frame: number): FoodState | undefined {
  const index = meals.findIndex((meal) => frame >= meal.eat - enterLead && frame < meal.eat);
  const meal = meals[index];
  if (!meal) return undefined;
  const side = index % 2 === 0 ? -1 : 1;
  const drop = spring({
    frame: frame - (meal.eat - enterLead),
    fps: videoFormat.fps,
    config: { damping: 11, mass: 0.9, stiffness: 120 },
  });
  const gulp = interpolate(frame, [meal.eat - gulpLead, meal.eat], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.32, 0, 0.67, 0),
  });
  const hoverX = maxLayout.centerX + side * (1 - drop) * 320;
  const hoverYNow = interpolate(drop, [0, 1], [-320, hoverY]) + Math.sin(frame / 5) * 6;
  return {
    kind: meal.kind,
    x: hoverX,
    y: interpolate(gulp, [0, 1], [hoverYNow, maxLayout.belly + 40]),
    scale: interpolate(gulp, [0, 1], [1, 0.12]) * interpolate(drop, [0, 1], [0.7, 1]),
    rotate: side * (1 - drop) * 40 + Math.sin(frame / 7) * 3,
    opacity: interpolate(gulp, [0.75, 1], [1, 0], clamp),
  };
}
