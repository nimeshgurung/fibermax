import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { brandColors, Caption } from '../../shared/brand';

type SpeechBubbleProps = {
  text: string;
  reveal: number;
};

export function SpeechBubble({ text, reveal }: SpeechBubbleProps) {
  const ink = brandColors(0).ink;
  return (
    <div
      style={{
        position: 'relative',
        padding: '28px 44px',
        borderRadius: 48,
        background: fixedColors.white,
        boxShadow: `0 18px 40px ${withAlpha(ink, 0.16)}`,
        transform: `scale(${reveal}) rotate(${(1 - reveal) * -14}deg)`,
        transformOrigin: '12% 100%',
        opacity: Math.min(1, reveal * 2),
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 34,
          bottom: -14,
          width: 40,
          height: 40,
          borderRadius: 8,
          background: fixedColors.white,
          transform: 'rotate(45deg)',
        }}
      />
      <Caption text={text} size="line" style={{ position: 'relative', fontSize: 64 }} />
    </div>
  );
}
