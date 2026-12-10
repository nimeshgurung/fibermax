import type { mascotSize } from '../../tokens';

export type MascotPose = 'idle' | 'open' | 'joy' | 'tired';

export type MascotSize = keyof typeof mascotSize;

export type MascotHandle = {
  poke: () => void;
  hop: () => void;
  chew: () => void;
};
