import type { Swap } from './ask-max.data';
import type { AskCard, AskPlan, AskWeek } from './ask-max.utils';

export type Bloat = 'none' | 'a bit' | 'lots';

export type CardActions = {
  plan: AskPlan;
  week: AskWeek;
  close: () => void;
  morph: (card: AskCard) => void;
  add: (swap: Swap) => void;
  swapIn: (old: Swap, next: Swap) => void;
};
