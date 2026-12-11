import type { ReactNode } from 'react';
import { Room, Sprite, storybookColors, type View } from '../../shared/storybook';
import { sets } from './art.data';
import { Crew } from './Crew.component';
import type { Cues } from './crew.data';

type GutSetProps = { frame: number; view: View; warm: number; cues: Cues; children?: ReactNode };

const BACK = { x: 0, y: 0, scale: 1 };

export function GutSet({ frame, view, warm, cues, children }: GutSetProps) {
  return (
    <Room view={view} back={sets.gutGrey} wall={storybookColors.mauve}>
      <Sprite art={sets.gutLit} at={{ ...BACK, opacity: warm }} />
      <Crew frame={frame} cues={cues} />
      {children}
    </Room>
  );
}
