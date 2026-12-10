import type { LoggedFood } from '../../shared/phone';

export type Fed = { id: number; name: string; plant: boolean };

export type Plate = { id: number; src: string };

type Spot = readonly [x: number, y: number, turn: number];

type Decal = {
  id: string;
  x: number;
  y: number;
  turn: number;
} & ({ text: string } | { pose: 'open' | 'mood'; size: number });

export const decals: readonly Decal[] = [
  { id: 'talk', text: 'Talk, don’t type', x: 68, y: 9, turn: 5 },
  { id: 'fibre', text: 'Fibre, not calories', x: 19, y: 17, turn: -5 },
  { id: 'thirty', text: '30 plants a week', x: 75, y: 85, turn: -4 },
  { id: 'mood', pose: 'mood', size: 160, x: 85, y: 30, turn: 8 },
  { id: 'open', pose: 'open', size: 130, x: 61, y: 66, turn: -8 },
];

export const BURST = [
  [180, -120],
  [240, -40],
  [210, 60],
  [140, 140],
  [300, -90],
  [320, 20],
  [260, 120],
  [120, -60],
] as const;

const FOOD_COLOURS = 4;

const FOOD_SPOTS: readonly Spot[] = [
  [68, 30, -4],
  [4, 74, 5],
  [74, 44, 6],
  [66, 57, -3],
  [9, 84, -4],
  [70, 70, 4],
  [80, 54, -7],
  [77, 17, 3],
];

const PLATE_SPOTS: readonly Spot[] = [
  [28, 67, -9],
  [86, 62, 8],
];

const spotVars = ([x, y, turn]: Spot) => ({
  '--x': `${String(x)}vw`,
  '--y': `${String(y)}vh`,
  '--turn': `${String(turn)}deg`,
});

const spotOf = (spots: readonly Spot[], id: number) => spots[id % spots.length] ?? [0, 0, 0];

export const foodSpot = (item: Fed) => spotVars(spotOf(FOOD_SPOTS, item.id));

export const plateSpot = (plate: Plate) => spotVars(spotOf(PLATE_SPOTS, plate.id - 1));

export function headlineFor(meals: number, full: boolean): readonly [string, string] {
  if (full) return ['Max is', 'stuffed.'];
  if (meals > 0) return ['More,', 'please.'];
  return ['Max is', 'starving.'];
}

export function fedFrom(foods: readonly LoggedFood[], firstId: number): Fed[] {
  return foods.map((food, index) => ({ id: firstId + index, name: food.name, plant: food.plant }));
}

export function foodClass(item: Fed) {
  return `c${String(item.id % FOOD_COLOURS)}${item.plant ? '' : ' meh'}`;
}

type Offset = { x: number; y: number };

export function decalView(decal: Decal, state: { fed: boolean; held: string; offset: Offset }) {
  const words = 'text' in decal;
  const mood = state.fed ? 'joy' : 'tired';
  const vars: Record<string, string | number> = {
    '--x': `${String(decal.x)}vw`,
    '--y': `${String(decal.y)}vh`,
    '--turn': `${String(decal.turn)}deg`,
    '--dx': `${String(state.offset.x)}px`,
    '--dy': `${String(state.offset.y)}px`,
    '--size': words ? 'auto' : `${String(decal.size)}px`,
  };
  return {
    className: `fp-decal d-${decal.id} ${words ? 'words' : 'figure'}${state.held === decal.id ? ' held' : ''}`,
    vars,
    text: words ? decal.text : null,
    pose: !words && decal.pose === 'mood' ? mood : 'open',
  };
}
