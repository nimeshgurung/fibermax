import type { crewArt } from './art.data';

export type Member = {
  id: keyof typeof crewArt;
  x: number;
  y: number;
  delay: number;
  phase: number;
};

export const crew: readonly Member[] = [
  { id: 'spike', x: 408, y: 1010, delay: 10, phase: 17 },
  { id: 'pip', x: 866, y: 1012, delay: 12, phase: 23 },
  { id: 'wiggle', x: 300, y: 1150, delay: 5, phase: 11 },
  { id: 'noodle', x: 996, y: 1160, delay: 2, phase: 2 },
  { id: 'bloop', x: 236, y: 1462, delay: 7, phase: 5 },
  { id: 'fuzz', x: 1052, y: 1452, delay: 0, phase: 8 },
];

export type Cues = { wake: number; flinch: number };
