import type { FoodGroup } from '@fibermax/api-contract';
import type { PlantColour } from '@fibermax/design-system';

export type AskKind = 'suggest' | 'swap' | 'variety' | 'ready';

export type Swap = {
  id: string;
  title: string;
  grams: number;
  kind: number;
  colour: PlantColour;
  group: FoodGroup;
  usual: string;
  nick: string;
  match: readonly string[];
  why: string;
};

export const swaps: readonly Swap[] = [
  {
    id: 'flax',
    title: 'Seeds on your porridge',
    grams: 3,
    kind: 2,
    colour: 'brown',
    group: 'nuts-seeds',
    usual: 'porridge',
    nick: 'seeds',
    match: ['Flaxseed'],
    why: 'A spoon of flaxseed or chia, and the bowl you already eat works harder.',
  },
  {
    id: 'beans',
    title: 'Beans in your pasta',
    grams: 6,
    kind: 10,
    colour: 'red',
    group: 'legumes',
    usual: 'pasta',
    nick: 'beans',
    match: ['Baked beans', 'Bean chilli'],
    why: 'Half a tin of beans: cheap, filling, and slow-fermenting, so gentler on your gut.',
  },
  {
    id: 'pear',
    title: 'A pear instead of crisps',
    grams: 5,
    kind: 3,
    colour: 'green',
    group: 'fruit',
    usual: 'crisps',
    nick: 'pear',
    match: ['Pear'],
    why: 'Keep the skin on. That is where a lot of the fibre is.',
  },
  {
    id: 'hummus',
    title: 'Hummus and carrot sticks',
    grams: 9,
    kind: 5,
    colour: 'brown',
    group: 'legumes',
    usual: 'snacks',
    nick: 'hummus',
    match: ['Hummus'],
    why: 'Two plants in one snack, and chickpeas are a fibre heavyweight.',
  },
  {
    id: 'berries',
    title: 'Frozen berries on breakfast',
    grams: 4,
    kind: 21,
    colour: 'purple',
    group: 'fruit',
    usual: 'porridge',
    nick: 'berries',
    match: [],
    why: 'Frozen is as good as fresh, cheaper, and adds a colour you are missing.',
  },
  {
    id: 'kiwi',
    title: 'Kiwi, skin and all',
    grams: 3,
    kind: 19,
    colour: 'green',
    group: 'fruit',
    usual: 'snacks',
    nick: 'kiwi',
    match: ['Kiwi'],
    why: 'Eating the skin gives you about half as much fibre again.',
  },
  {
    id: 'chia',
    title: 'Chia in your yoghurt',
    grams: 5,
    kind: 18,
    colour: 'brown',
    group: 'nuts-seeds',
    usual: 'yoghurt',
    nick: 'chia',
    match: [],
    why: 'Better in yoghurt than water: you get the yoghurt’s microbes too.',
  },
  {
    id: 'rye',
    title: 'Rye bread instead of white',
    grams: 4,
    kind: 23,
    colour: 'brown',
    group: 'grains',
    usual: 'toast',
    nick: 'rye',
    match: [],
    why: 'Same toast, about four times the fibre.',
  },
  {
    id: 'cabbage',
    title: 'Red cabbage in your wrap',
    grams: 2,
    kind: 20,
    colour: 'purple',
    group: 'vegetables',
    usual: 'lunch',
    nick: 'cabbage',
    match: [],
    why: 'A handful of crunch, and your first purple plant this week.',
  },
  {
    id: 'lentils',
    title: 'Lentils in your soup',
    grams: 8,
    kind: 7,
    colour: 'orange',
    group: 'legumes',
    usual: 'soup',
    nick: 'lentil',
    match: ['Lentil soup'],
    why: 'A handful of red lentils melts into soup. You won’t notice it’s there.',
  },
];

export const colourOrder: readonly { id: PlantColour; label: string }[] = [
  { id: 'green', label: 'Green' },
  { id: 'red', label: 'Red' },
  { id: 'orange', label: 'Orange' },
  { id: 'yellow', label: 'Yellow' },
  { id: 'purple', label: 'Purple' },
  { id: 'brown', label: 'Grains, seeds and beans' },
];

export const foodColours: Readonly<Record<string, PlantColour>> = {
  Oats: 'brown',
  'Wholemeal toast': 'brown',
  Raspberries: 'red',
  Pear: 'green',
  Banana: 'yellow',
  Apple: 'red',
  Kiwi: 'green',
  'Lentil soup': 'orange',
  'Baked beans': 'red',
  Hummus: 'brown',
  Broccoli: 'green',
  'Carrot sticks': 'orange',
  Almonds: 'brown',
  Flaxseed: 'brown',
  'Bean chilli': 'red',
  'Brown rice': 'brown',
  Peas: 'green',
  Walnuts: 'brown',
  'Side salad': 'green',
  'Tomato sauce': 'red',
};

export const numberWords = ['no', 'one', 'two', 'three', 'four', 'five', 'six'] as const;

export const askOrder: Readonly<Record<string, readonly AskKind[]>> = {
  today: ['suggest', 'variety'],
  plan: ['ready'],
  collections: ['variety', 'suggest'],
};

export const askFallback: readonly AskKind[] = ['suggest', 'swap', 'variety', 'ready'];
