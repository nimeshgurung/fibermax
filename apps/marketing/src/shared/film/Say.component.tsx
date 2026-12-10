import { fixedColors, withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { Caption } from '../brand';
import { shown } from './timing.utils';

type SayProps = {
  text: string;
  frame: number;
  window: readonly [number, number];
  palette: PaletteName;
  y?: number;
};

export function Say({ text, frame, window, palette, y = 230 }: SayProps) {
  const visible = shown(frame, window[0], window[1]);
  if (visible <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        right: 70,
        top: y,
        display: 'flex',
        justifyContent: 'center',
        opacity: visible,
        transform: `translateY(${(1 - visible) * 30}px)`,
      }}
    >
      <div
        style={{
          background: withAlpha(fixedColors.white, 0.92),
          borderRadius: 48,
          padding: '28px 44px',
          boxShadow: `0 18px 50px ${withAlpha(fixedColors.black, 0.12)}`,
        }}
      >
        <Caption text={text} size="title" palette={palette} style={{ fontSize: 72 }} />
      </div>
    </div>
  );
}
