export type Mood = 'joy' | 'tired';

export type Reply = { label: string; to: TurnId } | { label: string; signUp: true };

export type Turn = {
  lines: readonly string[];
  mood?: Mood;
  replies?: readonly Reply[];
};

export type TurnId =
  | 'hello'
  | 'trillions'
  | 'hungry'
  | 'fibre'
  | 'tapSpeak'
  | 'photo'
  | 'why'
  | 'variety'
  | 'half'
  | 'plan'
  | 'collections'
  | 'close'
  | 'notYet';

const signUp: Reply = { label: 'Get FiberMax', signUp: true };

export const turns: Readonly<Record<TurnId, Turn>> = {
  hello: {
    lines: ['Hey, I’m Max. I live in your gut with trillions of microbes.'],
    replies: [
      { label: 'Hi Max', to: 'hungry' },
      { label: 'Trillions?!', to: 'trillions' },
    ],
  },
  trillions: {
    lines: ['Give or take. It’s busy in here, but cosy.'],
    mood: 'joy',
    replies: [{ label: 'Sounds cosy', to: 'hungry' }],
  },
  hungry: {
    lines: ['They’re hungry, and fibre is their food.', 'Tap Speak and tell me what you ate.'],
    replies: [
      { label: 'What’s fibre?', to: 'fibre' },
      { label: 'Can I show you?', to: 'photo' },
    ],
  },
  fibre: {
    lines: [
      'It’s the part of plants you can’t digest. Your microbes can.',
      'Oats, beans, fruit, veg, nuts, seeds. All fibre.',
    ],
    replies: [
      { label: 'Got it', to: 'tapSpeak' },
      { label: 'Why does it matter?', to: 'why' },
    ],
  },
  tapSpeak: {
    lines: ['Go on, tap Speak. I’m all ears. Well, mostly fur.'],
    mood: 'joy',
    replies: [
      { label: 'Or a photo?', to: 'photo' },
      { label: 'Why does it matter?', to: 'why' },
    ],
  },
  photo: {
    lines: ['Or snap your plate. Hit Photo.'],
    replies: [{ label: 'Why does it matter?', to: 'why' }],
  },
  why: {
    lines: [
      'Your microbes turn fibre into compounds that help keep your gut lining happy.',
      'Happy lining, happy me.',
    ],
    replies: [{ label: 'Any fibre will do?', to: 'variety' }],
  },
  variety: {
    lines: [
      'Different plants feed different microbes. So mix it up.',
      'About 30 different plants a week is a nice aim. Nuts, seeds and herbs count.',
    ],
    replies: [
      { label: '30?!', to: 'half' },
      { label: 'Easy', to: 'half' },
    ],
  },
  half: {
    lines: [
      'Most of us get about half the fibre we need.',
      'No guilt, though. Every plant counts.',
    ],
    replies: [{ label: 'What else is in there?', to: 'plan' }],
  },
  plan: {
    lines: ['Peek at the Plan tab. Small swaps, one at a time.'],
    replies: [
      { label: 'And Collections?', to: 'collections' },
      { label: 'I’m sold', to: 'close' },
    ],
  },
  collections: {
    lines: ['Collections fills up with every new plant you try. Very satisfying.'],
    replies: [{ label: 'Nice', to: 'close' }],
  },
  close: {
    lines: ['Ready to feed me for real?'],
    mood: 'joy',
    replies: [signUp, { label: 'Not yet', to: 'notYet' }],
  },
  notYet: {
    lines: ['Fair. I’ll be right here. Slightly hungry.'],
    mood: 'tired',
    replies: [signUp, { label: 'Start over', to: 'hello' }],
  },
};

export const topicOrder: readonly TurnId[] = [
  'photo',
  'why',
  'variety',
  'half',
  'plan',
  'collections',
  'close',
];

export const topicLabels: Readonly<Partial<Record<TurnId, string>>> = {
  photo: 'What about Photo?',
  why: 'Why does it matter?',
  variety: 'Any fibre will do?',
  half: 'How much do I need?',
  plan: 'What else is in there?',
  collections: 'And Collections?',
  close: 'I’m in',
};

export const reactions = {
  lookAtThem: 'Look at them go.',
  firstMeal: 'See them multiply? That’s your gut getting busier.',
  moreMeal: 'Now we’re talking.',
  nibble: 'Barely a nibble for them.',
  noGuilt: 'No guilt. Toast days happen.',
  full: 'Full house! That’s your fibre for today.',
  party: 'My microbes are throwing a party.',
  poked: 'Hey, that’s me in there!',
  gentle: 'Be gentle. I bruise like a pear.',
  camera: 'Ooh, show me that plate.',
  planTab: 'That’s your plan. Small swaps, one at a time.',
  collectionsTab: 'Every new plant you try gets a spot in here.',
  theme: 'New colours! Do I look good?',
  nudge: 'Psst. Still here. Still hungry.',
} as const;

export const pokeLines: readonly string[] = [
  'Poking is not feeding.',
  'Still hungry.',
  'Ow. Also: lunch?',
  'Hee. That tickles.',
  'Again!',
  'Stop. No, don’t.',
];
