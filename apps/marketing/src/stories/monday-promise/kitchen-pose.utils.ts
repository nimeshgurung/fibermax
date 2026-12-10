import type { PersonPose } from '../../shared/film';
import type { KitchenSet } from './timeline.data';

export const person = { x: 600, y: 1720, scale: 1.72 };
export const counterY = 1400;
export const dishAt = { x: 470, y: 1380 };

export const handOver = {
  x: (dishAt.x - person.x) / person.scale,
  y: -300,
};

export function handAbs(local: { x: number; y: number }) {
  return { x: person.x + local.x * person.scale, y: person.y + local.y * person.scale };
}

const poses: Record<KitchenSet, Partial<PersonPose>> = {
  leaves: {
    armL: { x: -170, y: -520 },
    armR: { x: 30, y: -290 },
    eyes: 'open',
    mouth: 'flat',
  },
  takeaway: {
    armL: { shoulder: 6, elbow: 4 },
    armR: { x: 150, y: -400 },
    eyes: 'down',
    mouth: 'sad',
    lean: -4,
  },
  add: {
    armL: handOver,
    armR: { shoulder: 10, elbow: 0 },
    eyes: 'happy',
    mouth: 'smile',
    lookX: -12,
  },
  edamame: {
    armL: { x: -60, y: -300 },
    armR: { shoulder: 12, elbow: 0 },
    eyes: 'happy',
    mouth: 'grin',
  },
};

export function kitchenPose(set: KitchenSet, holdingApple: boolean): Partial<PersonPose> {
  if (holdingApple) {
    return {
      ...poses.add,
      armL: { shoulder: 8, elbow: 0 },
      armR: { x: 60, y: -430 },
      mouth: 'grin',
      lookX: 10,
    };
  }
  return poses[set];
}
