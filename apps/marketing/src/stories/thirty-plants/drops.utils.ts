import { interpolate, random, spring } from 'remotion';
import { videoFormat } from '../../shared/format';
import type { Food } from './foods.data';
import { foods } from './foods.data';
import { beats, stage, totalPlants } from './stage.constants';
import { week } from './week.data';

type DropStyle = 'quick' | 'slow' | 'final';

type Drop = {
  index: number;
  food: Food;
  x: number;
  y: number;
  rotation: number;
  turn: number;
  fromX: number;
  fromY: number;
  release: number;
  land: number;
  style: DropStyle;
};

type StickerPose = {
  x: number;
  y: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
};

const rowOrders = [
  [2, 0, 4, 1, 3],
  [1, 3, 0, 4, 2],
  [4, 1, 3, 0, 2],
  [0, 3, 1, 4, 2],
  [3, 0, 2, 4, 1],
  [0, 4, 1, 3, 2],
] as const;

const landingTilt = 18;
const fps = videoFormat.fps;

function slotFor(index: number) {
  const row = Math.floor(index / 5);
  const column = rowOrders[row]?.[index % 5] ?? 2;
  const offset = column - 2;
  const rowShift = (row % 2 === 0 ? -14 : 14) * (1 - Math.abs(offset) / 2);
  return {
    x: stage.jarX + offset * stage.slotStep + rowShift + (random(`x${index}`) - 0.5) * 14,
    y: stage.firstRowY - row * stage.rowStep + (random(`y${index}`) - 0.5) * 14,
  };
}

const releases = week.flatMap((day) =>
  day.drops.map((release) => ({ release, fall: day.fall, slow: day.slow })),
);

function styleFor(index: number, slow: boolean): DropStyle {
  if (index === totalPlants - 1) return 'final';
  return slow ? 'slow' : 'quick';
}

const startHeight: Record<DropStyle, number> = {
  quick: stage.dropFrom,
  slow: stage.slowFrom,
  final: stage.hoverY,
};

function startFor(style: DropStyle, slotX: number, index: number) {
  const drift = style === 'final' ? 0 : (random(`f${index}`) - 0.5) * 240;
  const fromX = style === 'final' ? stage.jarX : slotX + drift;
  return { fromX, fromY: startHeight[style] };
}

function dropFor(food: Food, index: number): Drop[] {
  const timing = releases[index];
  if (!timing) return [];
  const slot = slotFor(index);
  const style = styleFor(index, timing.slow);
  return [
    {
      index,
      food,
      ...slot,
      ...startFor(style, slot.x, index),
      rotation: (random(`r${index}`) - 0.5) * 50,
      turn: random(`t${index}`) > 0.5 ? 1 : -1,
      release: timing.release,
      land: timing.release + timing.fall,
      style,
    },
  ];
}

export const drops: readonly Drop[] = foods.flatMap(dropFor);

const windUp = 2.4;

const fallEasing: Record<DropStyle, (input: number) => number> = {
  quick: (t) => t * t,
  slow: (t) => (1 - Math.cos(Math.PI * t)) / 2,
  final: (t) => t * t * ((windUp + 1) * t - windUp),
};

const easeOut = (t: number) => 1 - (1 - t) * (1 - t);

function airPose(drop: Drop, frame: number): StickerPose {
  const t = (frame - drop.release) / (drop.land - drop.release);
  const fallen = fallEasing[drop.style](t);
  const sway = drop.style === 'slow' ? Math.sin(t * Math.PI * 3) * 90 * (1 - t) : 0;
  const spin = drop.style === 'slow' ? 120 : 220;
  const appear = Math.min(1, (frame - drop.release) / 4);
  return {
    x: drop.fromX + (drop.x - drop.fromX) * easeOut(t) + sway,
    y: drop.fromY + (drop.y - drop.fromY) * fallen,
    rotation: drop.rotation + drop.turn * (landingTilt + (1 - t) * spin),
    scaleX: appear * (1 - 0.06 * t),
    scaleY: appear * (1 + 0.08 * t),
  };
}

function hoverPose(drop: Drop, frame: number): StickerPose {
  const since = frame - beats.finalHover;
  const pop = spring({ frame: since, fps, config: { damping: 9, stiffness: 160 } });
  return {
    x: drop.fromX,
    y: drop.fromY + Math.sin(since / 6) * 12,
    rotation: drop.rotation + drop.turn * landingTilt + Math.sin(since / 9) * 10,
    scaleX: pop,
    scaleY: pop,
  };
}

function landedPose(drop: Drop, frame: number): StickerPose {
  const since = frame - drop.land;
  const strength = drop.style === 'final' ? 1.7 : 1;
  const impact = spring({ frame: since, fps, config: { damping: 7, stiffness: 320, mass: 0.6 } });
  const give = 1 - impact;
  const bounce = Math.abs(Math.sin((since * Math.PI) / 9)) * Math.exp(-since / 6) * 28 * strength;
  return {
    x: drop.x,
    y: drop.y - bounce,
    rotation: drop.rotation + drop.turn * landingTilt * give,
    scaleX: 1 + 0.2 * give * strength,
    scaleY: 1 - 0.22 * give * strength,
  };
}

export function stickerPose(drop: Drop, frame: number): StickerPose | undefined {
  if (frame >= drop.land) return landedPose(drop, frame);
  if (frame >= drop.release) return airPose(drop, frame);
  if (drop.style === 'final' && frame >= beats.finalHover) return hoverPose(drop, frame);
  return undefined;
}

export function landedCount(frame: number): number {
  return drops.filter((drop) => frame >= drop.land).length;
}

export function lastLanding(frame: number): number {
  return drops.reduce((latest, drop) => (frame >= drop.land ? drop.land : latest), -1);
}

export function worldProgress(frame: number): number {
  const filled = drops.reduce((sum, drop) => {
    const ramp = drop.style === 'final' ? 26 : 12;
    return (
      sum +
      interpolate(frame - drop.land, [0, ramp], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    );
  }, 0);
  return interpolate(filled, [0, totalPlants - 1, totalPlants], [0.02, 0.56, 1]);
}

function decayingWave(since: number, period: number, decay: number): number {
  if (since < 0 || since > decay * 5) return 0;
  return Math.sin(since * period) * Math.exp(-since / decay);
}

export function jarTilt(frame: number): number {
  return drops.reduce((sum, drop) => {
    const amplitude = drop.style === 'final' ? 2.6 : 0.9;
    return sum + amplitude * drop.turn * decayingWave(frame - drop.land, 0.6, 9);
  }, 0);
}

export function landingHop(frame: number): number {
  return drops.reduce((highest, drop) => {
    const since = frame - drop.land;
    if (since < 0 || since > 14) return highest;
    const height = drop.style === 'final' ? 90 : 26;
    return Math.max(highest, Math.sin((since * Math.PI) / 14) * height);
  }, 0);
}
