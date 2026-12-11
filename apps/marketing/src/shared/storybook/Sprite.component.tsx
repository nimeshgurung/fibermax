import { Img } from 'remotion';
import type { Art, Place } from './sprite.types';

type SpriteProps = { art: Art; at: Place; filter?: string };

export function Sprite({ art, at, filter }: SpriteProps) {
  const width = art.w * at.scale;
  const height = art.h * at.scale;
  return (
    <Img
      src={art.src}
      style={{
        position: 'absolute',
        left: at.x - art.ax * width,
        top: at.y - art.ay * height,
        width,
        height,
        opacity: at.opacity ?? 1,
        filter,
        transformOrigin: `${art.ax * 100}% ${art.ay * 100}%`,
        transform: `rotate(${at.turn ?? 0}deg) scale(${at.sx ?? 1}, ${at.sy ?? 1})`,
      }}
    />
  );
}
