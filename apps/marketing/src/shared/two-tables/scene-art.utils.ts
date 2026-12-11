import { staticFile } from 'remotion';
import { ROOM, type Art, type Place } from '../storybook';

type Pair = readonly [number, number];

const CORNER: Pair = [0, 0];
const BASE = 0.98;

export function filmArt(film: string) {
  const src = (name: string) => staticFile(`films/${film}/${name}.webp`);
  return {
    layer: (name: string, [ax, ay]: Pair = CORNER): Art => ({
      src: src(name),
      w: ROOM.width,
      h: ROOM.height,
      ax,
      ay,
    }),
    sprite: (name: string, [w, h]: Pair, unit = 1): Art => ({
      src: src(name),
      w: w * unit,
      h: h * unit,
      ax: 0.5,
      ay: BASE,
    }),
  };
}

export const inPlace = (art: Art): Place => ({ x: art.ax * art.w, y: art.ay * art.h, scale: 1 });
