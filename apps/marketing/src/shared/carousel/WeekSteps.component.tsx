import { withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { brandColors } from '../brand';
import { Grams } from './Grams.component';

type WeekStepsProps = { grams: readonly number[]; palette: PaletteName };

export function WeekSteps({ grams, palette }: WeekStepsProps) {
  const color = brandColors(1, palette);
  const top = Math.max(...grams);
  return (
    <div style={{ width: 920, height: 400, display: 'flex', alignItems: 'flex-end', gap: 40 }}>
      {grams.map((value, index) => (
        <div
          key={value}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <Grams grams={value} size={64} sign colour={color.deep} />
          <div
            style={{
              width: '100%',
              height: 60 + (200 * value) / top,
              borderRadius: 32,
              background: withAlpha(color.brand, 0.35 + (0.65 * (index + 1)) / grams.length),
            }}
          />
          <span style={{ fontSize: 40, fontWeight: 800, color: withAlpha(color.ink, 0.6) }}>
            Week {index + 1}
          </span>
        </div>
      ))}
    </div>
  );
}
