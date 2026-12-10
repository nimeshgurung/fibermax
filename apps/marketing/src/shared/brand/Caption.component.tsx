import type { PaletteName } from '@fibermax/design-system/tokens';
import type { CSSProperties } from 'react';
import { brandColors } from './brand-colors.utils';
import { brandFont } from './brand-font.utils';
import { assertShortCopy } from './caption.utils';

const captionSize = { hero: 120, title: 84, line: 56 } as const;

type CaptionProps = {
  text: string;
  size: keyof typeof captionSize;
  progress?: number;
  palette?: PaletteName;
  style?: CSSProperties;
};

export function Caption({ text, size, progress = 1, palette, style }: CaptionProps) {
  return (
    <div
      style={{
        fontFamily: brandFont,
        fontWeight: size === 'line' ? 800 : 900,
        fontSize: captionSize[size],
        lineHeight: 1.05,
        letterSpacing: size === 'line' ? 0 : -2,
        color: brandColors(progress, palette).ink,
        textAlign: 'center',
        textWrap: 'balance',
        ...style,
      }}
    >
      {assertShortCopy(text)}
    </div>
  );
}
