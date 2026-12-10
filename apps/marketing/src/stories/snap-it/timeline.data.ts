import type { ComponentProps } from 'react';
import type { Mascot } from '../../shared/brand';
import type { Meal } from './meals.data';
import { beanPlate, lentilPlate } from './meals.data';

export type MascotPose = ComponentProps<typeof Mascot>['pose'];

export type Round = {
  meal: Meal;
  plateIn: number;
  frameIn: number;
  shutter: number;
  lift: number;
  launch: number;
  gulp: number;
  enter: { x: number; y: number; rotate: number };
  arcX: number;
  spin: number;
  liftScale: number;
  progressTo: number;
};

export const rounds: readonly [Round, Round] = [
  {
    meal: lentilPlate,
    plateIn: 8,
    frameIn: 54,
    shutter: 92,
    lift: 104,
    launch: 142,
    gulp: 164,
    enter: { x: 0, y: 760, rotate: 0 },
    arcX: 720,
    spin: 26,
    liftScale: 1.08,
    progressTo: 0.4,
  },
  {
    meal: beanPlate,
    plateIn: 262,
    frameIn: 292,
    shutter: 318,
    lift: 328,
    launch: 360,
    gulp: 381,
    enter: { x: 1000, y: 0, rotate: 70 },
    arcX: -740,
    spin: -372,
    liftScale: 1.16,
    progressTo: 1,
  },
];

export const posesFromFrame: readonly (readonly [number, MascotPose])[] = [
  [0, 'tired'],
  [108, 'open'],
  [164, 'idle'],
  [190, 'joy'],
  [228, 'open'],
  [381, 'idle'],
  [402, 'joy'],
];

export const hops = [
  { start: 190, height: 60, count: 1 },
  { start: 402, height: 120, count: 2 },
  { start: 520, height: 70, count: 1 },
] as const;

export const beats = {
  hungryIn: 4,
  hungryOut: 54,
  bubbleIn: 226,
  bubbleOut: 290,
  glowingIn: 428,
  glowingOut: 500,
  endIn: 505,
  total: 660,
} as const;

export const videoStage = {
  plate: { x: 540, y: 1300 },
  photoSize: 790,
  viewfinder: 860,
  max: { x: 540, y: 380, size: 540 },
  counterY: 770,
  captionY: 770,
} as const;
