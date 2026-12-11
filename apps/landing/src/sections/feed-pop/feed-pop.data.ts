import type { LoggedFood, Rect } from '../../shared/phone';

export type Fed = { id: number; name: string; plant: boolean };

export type Plate = { id: number; src: string; from: Rect };

const PEELS = ['br', 'bl', 'tr', 'tl'] as const;

const CURLS = ['', ' curl-big', ' curl-small'] as const;

const peelOf = (n: number) =>
  `peel-${PEELS[n % PEELS.length] ?? 'br'}${CURLS[Math.floor(n / PEELS.length) % CURLS.length] ?? ''}`;

type Spot = readonly [x: number, y: number, turn: number];

type Decal = {
  id: string;
  peel?: number;
  x: number;
  y: number;
  turn: number;
} & ({ text: string } | { pose: 'open' | 'mood'; size: number });

export const decals: readonly Decal[] = [
  { id: 'thirty', peel: 0, text: '30 plants a week', x: 75, y: 85, turn: -4 },
  { id: 'mood', pose: 'mood', size: 160, x: 87, y: 18, turn: 8 },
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
  [70, 28, -4],
  [4, 76, 5],
  [84, 42, 6],
  [67, 53, -3],
  [22, 88, -6],
  [83, 65, 4],
  [70, 77, -7],
  [3, 20, 3],
];

const PLATE_SPOTS: readonly Spot[] = [
  [21, 69, -9],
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

const PICTURED = new Set([
  'oats',
  'raspberries',
  'flaxseed',
  'pear',
  'almonds',
  'chickpeas',
  'carrots',
  'lentils',
  'spinach',
  'brown rice',
  'beans',
  'avocado',
  'sweetcorn',
  'cheese',
  'white bread',
]);

export function foodPic(name: string) {
  const key = name.toLowerCase();
  return PICTURED.has(key) ? `/foods/${key.replace(' ', '-')}.webp` : null;
}

export function foodClass(item: Fed) {
  const look = foodPic(item.name) ? 'pic' : peelOf(item.id + 1);
  return `c${String(item.id % FOOD_COLOURS)}${item.plant ? '' : ' meh'} ${look}`;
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
    className: `fp-decal d-${decal.id} ${words ? `words ${peelOf(decal.peel ?? 0)}` : 'figure'}${state.held === decal.id ? ' held' : ''}`,
    vars,
    text: words ? decal.text : null,
    pose: !words && decal.pose === 'mood' ? mood : 'open',
  };
}
