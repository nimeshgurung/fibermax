import { withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { brandColors } from '../brand';
import { Grams } from './Grams.component';

const GOAL = 30;

type GramMeterProps = { grams: number; palette: PaletteName; mood: number };

export function GramMeter({ grams, palette, mood }: GramMeterProps) {
  const color = brandColors(mood, palette);
  const fill = Math.min(1, grams / GOAL);
  return (
    <div style={{ width: 920, display: 'flex', flexDirection: 'column', gap: 28 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 18 }}>
        <Grams grams={grams} size={200} />
        <span style={{ fontSize: 60, fontWeight: 800, color: withAlpha(color.ink, 0.55) }}>
          of {GOAL} g a day
        </span>
      </div>
      <div
        style={{
          height: 44,
          borderRadius: 22,
          background: withAlpha(color.ink, 0.08),
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${fill * 100}%`,
            height: '100%',
            borderRadius: 22,
            background: color.deep,
          }}
        />
      </div>
    </div>
  );
}
