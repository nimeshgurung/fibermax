import type { StickerTone } from '@fibermax/design-system/tokens';
import { assertShortCopy } from '../brand';
import { Sticker } from './Sticker.component';

export type NarratorSide = 'left' | 'right';

type StickerCaptionProps = {
  lines: readonly string[];
  frame: number;
  window: readonly [number, number];
  tones: readonly [StickerTone, StickerTone];
  narrator?: NarratorSide;
  top?: number;
};

const TURNS = [-3, 2] as const;
const GAP = { line: 22, headline: 30 } as const;
const EDGE = 50;
const NARRATOR_ROOM = 290;

const CAPTION_STAGGER = 7;

const blocks = {
  none: { left: EDGE, right: EDGE, alignItems: 'center' },
  right: { left: EDGE, right: NARRATOR_ROOM, alignItems: 'flex-start' },
  left: { left: NARRATOR_ROOM, right: EDGE, alignItems: 'flex-end' },
} as const;

export function StickerCaption({
  lines,
  frame,
  window,
  tones,
  narrator,
  top = 338,
}: StickerCaptionProps) {
  const [from, to] = window;
  if (frame < from || frame >= to) return null;
  const look = narrator ? 'line' : 'headline';
  return (
    <div
      aria-label={assertShortCopy(lines.join(' '))}
      style={{
        position: 'absolute',
        top,
        display: 'flex',
        flexDirection: 'column',
        gap: GAP[look],
        ...blocks[narrator ?? 'none'],
      }}
    >
      {lines.map((line, order) => (
        <Sticker
          key={line}
          tone={tones[order % 2] ?? tones[0]}
          turn={TURNS[order % 2]}
          look={look}
          frame={frame}
          window={[from + order * CAPTION_STAGGER, to]}
        >
          {line}
        </Sticker>
      ))}
    </div>
  );
}
