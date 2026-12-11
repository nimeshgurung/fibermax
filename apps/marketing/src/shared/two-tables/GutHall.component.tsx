import type { ReactNode } from 'react';
import { Room, Sprite, storybookColors, type View } from '../storybook';
import { filmArt, inPlace } from './scene-art.utils';

type GutHallProps = { film: string; view: View; warm: number; children?: ReactNode };

export function GutHall({ film, view, warm, children }: GutHallProps) {
  const art = filmArt(film);
  const grey = art.layer('gut-grey');
  const here = inPlace(grey);
  const lit = { ...here, opacity: warm };
  return (
    <Room view={view} back={grey} wall={storybookColors.mauve}>
      <Sprite art={art.layer('gut-lit')} at={lit} />
      {children}
      {warm < 1 ? <Sprite art={art.layer('gut-chair-grey')} at={here} /> : null}
      <Sprite art={art.layer('gut-chair-lit')} at={lit} />
    </Room>
  );
}
