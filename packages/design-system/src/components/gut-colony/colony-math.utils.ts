import { hslChannels } from '../../tokens';
import { colonyMeasure } from './gut-colony.constants';
import type { ColonySlot, ColonyZone } from './gut-colony.types';

const LCG_MULTIPLIER = 1664525;
const LCG_INCREMENT = 1013904223;
const UINT_RANGE = 4294967296;
const HASH_X = 127.1;
const HASH_Y = 311.7;
const HASH_SCALE = 43758.5453;

function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * LCG_MULTIPLIER + LCG_INCREMENT) >>> 0;
    return state / UINT_RANGE;
  };
}

export function hash(n: number, k: number): number {
  'worklet';
  const value = Math.sin(n * HASH_X + k * HASH_Y) * HASH_SCALE;
  return value - Math.floor(value);
}

export function noise(x: number, seed: number): number {
  'worklet';
  const whole = Math.floor(x);
  const part = x - whole;
  const eased = part * part * (3 - 2 * part);
  const from = hash(whole, seed);
  return (from + (hash(whole + 1, seed) - from) * eased) * 2 - 1;
}

function farEnough(slots: readonly ColonySlot[], u: number, v: number, spacing: number): boolean {
  const { slotFieldWidth, slotFieldHeight } = colonyMeasure;
  return slots.every(
    (slot) =>
      ((slot.u - u) * slotFieldWidth) ** 2 + ((slot.v - v) * slotFieldHeight) ** 2 >
      spacing * spacing,
  );
}

export function colonySlots(): readonly ColonySlot[] {
  const random = seededRandom(colonyMeasure.slotSeed);
  const slots: ColonySlot[] = [];
  let spacing: number = colonyMeasure.slotSpacing;
  for (let index = 0; index < colonyMeasure.slotCount; index += 1) {
    let tries = 0;
    let u = 0;
    let v = 0;
    let placed = false;
    while (!placed && tries < colonyMeasure.slotMaxTries) {
      u = random();
      v = random();
      placed = farEnough(slots, u, v, spacing);
      tries += 1;
      if (tries % colonyMeasure.slotRetryEvery === 0) spacing *= colonyMeasure.slotSpacingShrink;
    }
    slots.push({ u, v });
  }
  return slots;
}

export function slotPoint(slot: ColonySlot, zone: ColonyZone): { x: number; y: number } {
  'worklet';
  const x = zone.left + (zone.right - zone.left) * slot.u;
  const halfWidth = (zone.left + zone.right) / 2;
  const radius = colonyMeasure.archRadius;
  const dx = Math.min(Math.abs(x - halfWidth), radius - colonyMeasure.archInset);
  const roof =
    zone.floor -
    colonyMeasure.archFeet -
    Math.sqrt(radius * radius - dx * dx) -
    colonyMeasure.archHeadroom;
  const bottom = zone.bottom + (Math.min(zone.bottom, roof) - zone.bottom) * zone.arch;
  return { x, y: zone.top + (bottom - zone.top) * slot.v };
}

export function hslToRgb(
  hue: number,
  saturation: number,
  lightness: number,
): [number, number, number] {
  'worklet';
  const percent = (value: number) => Math.min(100, Math.max(0, value)) / 100;
  return hslChannels(hue, percent(saturation), percent(lightness));
}

export function colonyKinds(foods: readonly { grams: number; kind: number }[]): readonly number[] {
  const kinds: number[] = Array.from({ length: colonyMeasure.baseMicrobes }, () => -1);
  for (const food of foods) {
    const count = Math.round(food.grams * colonyMeasure.microbesPerGram);
    for (let made = 0; made < count && kinds.length < colonyMeasure.slotCount; made += 1) {
      kinds.push(food.kind);
    }
  }
  return kinds;
}
