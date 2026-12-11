import { roundGrams, totalGrams } from '@fibermax/api-contract';
import { feedingBeats } from '@fibermax/design-system/tokens';
import type { MascotPose } from '@fibermax/design-system';
import type { Food } from '@/shared/meals';

const TIRED_BELOW_SHARE = 0.2;
const LOW_MOOD_SHARE = 0.3;
const TOAST_BELOW_GRAMS = 6;
const BETTER_BELOW_GRAMS = 16;
const GOOD_DAY_GRAMS = 16;
const NIBBLE_GRAMS = 1;
const JOY_HOP = 430;
const JOY_ECHO = 360;
const POKE_HOP = 260;
const LISTEN_TILT = -3;
const POKE_KICK = { low: -1.4, happy: -2.2 } as const;

export type ScenePhase = 'home' | 'listen' | 'lens' | 'eat';

export type PoseOverride = MascotPose | 'listen' | 'chew' | null;

const pokeLines = {
  low: ['Poking is not feeding.', 'Still hungry.', 'Ow. Also: lunch?'],
  happy: ['Hee. That tickles.', 'Again!', 'Stop. No, don’t.'],
} as const;

export function greeting(grams: number, goal: number): string {
  if (grams < TOAST_BELOW_GRAMS) return 'I’m running on toast.';
  if (grams < BETTER_BELOW_GRAMS) return 'Better. Keep it coming.';
  if (grams < goal) return 'Now we’re talking.';
  return 'I feel amazing.';
}

export function pastDayLine(weekday: string, grams: number): string {
  return grams >= GOOD_DAY_GRAMS ? `${weekday} was a good day.` : `${weekday} was thin.`;
}

export function isLowMood(grams: number, goal: number): boolean {
  return grams / Math.max(1, goal) < LOW_MOOD_SHARE;
}

export function pokeLine(low: boolean, pokes: number): string {
  const lines = low ? pokeLines.low : pokeLines.happy;
  return lines[pokes % lines.length] ?? lines[0];
}

type MealOutcome = {
  mealGrams: number;
  dayGrams: number;
  goal: number;
  newPlants: number;
};

function ateWell(mealGrams: number): boolean {
  return mealGrams > NIBBLE_GRAMS;
}

export type MaxMove = { kick: number; hops: readonly { at: number; height: number }[] };

const plantKey = (food: Food) => food.label.trim().toLocaleLowerCase();

function newPlantCount(before: readonly Food[], foods: readonly Food[]): number {
  const known = new Set(before.map(plantKey));
  const fresh = new Set(
    foods
      .filter((food) => food.group !== 'not-plant')
      .map(plantKey)
      .filter((key) => !known.has(key)),
  );
  return fresh.size;
}

export function mealReaction(
  foods: readonly Food[],
  day: { grams: number; goal: number; plants: readonly Food[] },
) {
  const mealGrams = totalGrams(foods);
  const line = mealLine({
    mealGrams,
    dayGrams: roundGrams(day.grams + mealGrams),
    goal: day.goal,
    newPlants: newPlantCount(day.plants, foods),
  });
  if (!ateWell(mealGrams)) {
    return { pose: 'tired' as const, line, hold: feedingBeats.sulk, move: { kick: 0, hops: [] } };
  }
  const hops = [
    { at: 0, height: JOY_HOP },
    { at: feedingBeats.joyEcho, height: JOY_ECHO },
  ];
  return { pose: 'joy' as const, line, hold: feedingBeats.cheer, move: { kick: 0, hops } };
}

export function pokeReaction(low: boolean, pokes: number) {
  const move: MaxMove = low
    ? { kick: POKE_KICK.low, hops: [] }
    : { kick: POKE_KICK.happy, hops: [{ at: 0, height: POKE_HOP }] };
  return { move, line: pokeLine(low, pokes) };
}

export function mealLine({ mealGrams, dayGrams, goal, newPlants }: MealOutcome): string {
  if (!ateWell(mealGrams)) return 'Barely a nibble.';
  if (dayGrams >= goal && dayGrams - mealGrams < goal) return 'Full house!';
  if (newPlants > 1) return `Mmm. ${newPlants} new crowds moved in.`;
  if (newPlants === 1) return 'Mmm. A new crowd moved in.';
  return 'That hit the spot!';
}

export function shownPose(override: PoseOverride, grams: number, goal: number): MascotPose {
  if (override === 'listen') return 'open';
  if (override === 'chew') return 'idle';
  if (override) return override;
  return grams / Math.max(1, goal) < TIRED_BELOW_SHARE ? 'tired' : 'idle';
}

export function mealName(foods: readonly Food[]): string {
  const names = foods.map((food) => food.label.toLowerCase());
  const last = names.pop() ?? '';
  const joined = names.length ? `${names.join(', ')} and ${last}` : last;
  return joined.charAt(0).toUpperCase() + joined.slice(1);
}

export function sceneLook(phase: ScenePhase, override: PoseOverride, speaking: boolean) {
  const busy = phase !== 'home';
  return {
    busy,
    dimmed: phase === 'listen' || phase === 'lens',
    tilt: override === 'listen' ? LISTEN_TILT : 0,
    lineVisible: !busy || speaking,
    joyLift: override === 'joy',
    chewing: override === 'chew',
  };
}
