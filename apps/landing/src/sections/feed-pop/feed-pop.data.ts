import type { LoggedFood } from '../../shared/phone';

export type Fed = { id: number; name: string; plant: boolean };

type Decal = {
  id: string;
  x: number;
  y: number;
  turn: number;
} & ({ text: string } | { pose: 'open' | 'mood'; size: number });

export const decals: readonly Decal[] = [
  { id: 'talk', text: 'Talk, don’t type', x: 5, y: 80, turn: -6 },
  { id: 'fibre', text: 'Fibre, not calories', x: 67, y: 9, turn: 5 },
  { id: 'thirty', text: '30 plants a week', x: 71, y: 82, turn: -5 },
  { id: 'mood', pose: 'mood', size: 170, x: 82, y: 17, turn: 8 },
  { id: 'open', pose: 'open', size: 140, x: 59, y: 73, turn: -8 },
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
