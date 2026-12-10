import type { Arm, PersonPose, Point } from './person.types';

export const restPose: PersonPose = {
  armL: { shoulder: 8, elbow: 0 },
  armR: { shoulder: 8, elbow: 0 },
  eyes: 'open',
  mouth: 'smile',
  lookX: 0,
  lean: 0,
  sitting: false,
};

export const shoulderY = -372;
const upperArm = 104;
const foreArm = 96;

const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (value: number) => (value * 180) / Math.PI;

function reach(target: Point, side: -1 | 1) {
  const dx = (target.x - side * 70) * side;
  const dy = target.y - shoulderY;
  const d = Math.min(Math.hypot(dx, dy), upperArm + foreArm - 1);
  const base = deg(Math.atan2(dx, dy));
  const open = deg(Math.acos((upperArm ** 2 + d ** 2 - foreArm ** 2) / (2 * upperArm * d)));
  const shoulder = base + open;
  const ex = Math.sin(rad(shoulder)) * upperArm;
  const ey = shoulderY + Math.cos(rad(shoulder)) * upperArm;
  const lower = deg(Math.atan2(dx - ex, dy + shoulderY - ey));
  return { shoulder, elbow: lower - shoulder };
}

export function armJoints(limb: Arm, side: -1 | 1) {
  const arm = 'shoulder' in limb ? limb : reach(limb, side);
  const start = { x: side * 70, y: shoulderY };
  const upper = rad(arm.shoulder);
  const elbow = {
    x: start.x + Math.sin(upper) * upperArm * side,
    y: start.y + Math.cos(upper) * upperArm,
  };
  const lower = rad(arm.shoulder + arm.elbow);
  const hand = {
    x: elbow.x + Math.sin(lower) * foreArm * side,
    y: elbow.y + Math.cos(lower) * foreArm,
  };
  return { start, elbow, hand };
}
