import { stickerColors, withAlpha, type StickerTone } from '@fibermax/design-system/tokens';
import type { ReactNode } from 'react';
import { stickerFont } from './sticker-font.utils';
import { stickerPop } from './sticker-pop.utils';
import { span } from './timing.utils';

type StickerProps = {
  tone: StickerTone;
  frame: number;
  window: readonly [number, number];
  turn?: number;
  look?: keyof typeof looks;
  children: ReactNode;
};

const looks = {
  headline: { fontSize: 84, padding: '10px 26px 14px', borderRadius: 22, edge: 7, weight: 700 },
  line: { fontSize: 66, padding: '10px 26px 14px', borderRadius: 22, edge: 7, weight: 700 },
  chip: { fontSize: 36, padding: '8px 24px 10px', borderRadius: 16, edge: 6, weight: 700 },
  pill: { fontSize: 38, padding: '14px 26px 16px', borderRadius: 22, edge: 5, weight: 600 },
} as const;

const LEAVE = 6;

export function Sticker({ tone, frame, window, turn = 0, look = 'line', children }: StickerProps) {
  const [from, to] = window;
  if (frame < from || frame >= to) return null;
  const { fontSize, padding, borderRadius, edge, weight } = looks[look];
  const pop = stickerPop(frame, from);
  const leave = span(frame, to - LEAVE, to);
  return (
    <div
      style={{
        padding,
        borderRadius,
        background: stickerColors[tone],
        color: stickerColors.ink,
        boxShadow: `0 0 0 ${edge}px ${stickerColors.edge}, 0 12px 24px ${withAlpha(stickerColors.ink, 0.19)}`,
        fontFamily: stickerFont,
        fontWeight: weight,
        fontSize,
        lineHeight: 1,
        letterSpacing: fontSize > 60 ? -1 : 0,
        whiteSpace: 'nowrap',
        fontVariantNumeric: 'tabular-nums',
        opacity: Math.min(1, span(frame, from, from + 4) * (1 - leave)),
        transform: `rotate(${turn - (1 - pop) * 6}deg) scale(${(0.5 + 0.5 * pop) * (1 - 0.15 * leave)})`,
      }}
    >
      {children}
    </div>
  );
}
