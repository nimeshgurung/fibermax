import type { FoodKind } from './errand.constants';
import { world } from './errand.constants';
import type { Pose } from './max-motion.utils';

export type StillScene = {
  caption: string;
  progress: number;
  maxX: number;
  cam: number;
  lift: number;
  pose: Pose;
  bloomed: number;
  filled: number;
  held?: FoodKind;
  spotted?: FoodKind;
  berryHanging?: boolean;
  homeLight: number;
};

export const stillScenes: readonly StillScene[] = [
  {
    caption: "Max's first errand.",
    progress: 0,
    maxX: 330,
    cam: -230,
    lift: 0,
    pose: 'open',
    bloomed: 0,
    filled: 0,
    homeLight: 0,
  },
  {
    caption: 'First, some oats.',
    progress: 0.12,
    maxX: 1100,
    cam: 620,
    lift: 40,
    pose: 'joy',
    bloomed: 1,
    filled: 0,
    held: 'oats',
    homeLight: 0,
  },
  {
    caption: 'Then a pod of beans.',
    progress: 0.12,
    maxX: 2090,
    cam: 1760,
    lift: 0,
    pose: 'open',
    bloomed: 1,
    filled: 1,
    spotted: 'beans',
    homeLight: 0,
  },
  {
    caption: 'Just out of reach.',
    progress: 0.32,
    maxX: 3350,
    cam: 2900,
    lift: -14,
    pose: 'tired',
    bloomed: 2,
    filled: 2,
    berryHanging: true,
    homeLight: 0,
  },
  {
    caption: 'One big jump.',
    progress: 0.62,
    maxX: 3350,
    cam: 2900,
    lift: 290,
    pose: 'joy',
    bloomed: 3,
    filled: 2,
    held: 'berries',
    homeLight: 0,
  },
  {
    caption: 'Home, all by himself.',
    progress: 1,
    maxX: world.homeStop,
    cam: world.homeCamera,
    lift: 0,
    pose: 'joy',
    bloomed: 4,
    filled: 4,
    homeLight: 1,
  },
];
