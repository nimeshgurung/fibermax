import { withAlpha } from '@fibermax/design-system/tokens';
import { brandColors, brandFont } from '../../shared/brand';

type GramCounterProps = {
  grams: number;
  progress: number;
  pop?: number;
};

const goal = 30;
const barWidth = 520;

export function GramCounter({ grams, progress, pop = 0 }: GramCounterProps) {
  const color = brandColors(progress);
  const filled = Math.min(1, grams / goal);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 18,
        fontFamily: brandFont,
        color: color.ink,
        transform: `scale(${1 + 0.12 * pop})`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, lineHeight: 1 }}>
        <span
          style={{
            fontSize: 132,
            fontWeight: 900,
            fontVariantNumeric: 'tabular-nums',
            letterSpacing: -4,
          }}
        >
          {Math.round(grams)}
        </span>
        <span style={{ fontSize: 64, fontWeight: 800 }}>g</span>
      </div>
      <div
        style={{
          width: barWidth,
          height: 20,
          borderRadius: 10,
          background: withAlpha(color.ink, 0.1),
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: barWidth * filled,
            height: '100%',
            borderRadius: 10,
            background: `linear-gradient(90deg, ${color.brand}, ${color.deep})`,
          }}
        />
      </div>
    </div>
  );
}
