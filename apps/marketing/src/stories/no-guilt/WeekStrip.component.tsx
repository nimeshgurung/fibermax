import { withAlpha } from '@fibermax/design-system/tokens';
import { brandColors, brandFont } from '../../shared/brand';
import { Food } from './Food.component';
import type { StoryLayout } from './layout.utils';
import type { WeekState } from './no-guilt.types';

type WeekStripProps = { week: WeekState; world: number; layout: StoryLayout };

type Mark = 'monday' | 'wednesday' | 'none';

const letters: readonly { id: string; letter: string; mark: Mark; ahead: number }[] = [
  { id: 'mon', letter: 'M', mark: 'monday', ahead: 1 },
  { id: 'tue', letter: 'T', mark: 'none', ahead: 1 },
  { id: 'wed', letter: 'W', mark: 'wednesday', ahead: 1 },
  { id: 'thu', letter: 'T', mark: 'none', ahead: 0.5 },
  { id: 'fri', letter: 'F', mark: 'none', ahead: 0.5 },
  { id: 'sat', letter: 'S', mark: 'none', ahead: 0.5 },
  { id: 'sun', letter: 'S', mark: 'none', ahead: 0.5 },
];
const dot = 54;
const step = 104;

type DayDotProps = { index: number; week: WeekState; world: number };

function DayDot({ index, week, world }: DayDotProps) {
  const color = brandColors(Math.max(world, 0.4));
  const day = letters[index] ?? { mark: 'none', ahead: 0.5 };
  const fills: Record<Mark, number> = { monday: week.monday, wednesday: 0, none: 0 };
  const berries: Record<Mark, number> = { monday: 0, wednesday: week.wednesday, none: 0 };
  const fill = fills[day.mark];
  const berry = berries[day.mark];
  return (
    <div
      style={{
        position: 'absolute',
        left: index * step + (step - dot) / 2,
        top: 58,
        width: dot,
        height: dot,
        borderRadius: 999,
        background: withAlpha(color.soft, day.ahead),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: dot,
          height: dot,
          borderRadius: 999,
          background: color.brand,
          transform: `scale(${fill})`,
        }}
      />
      <Food
        kind="blueberry"
        size={dot * 0.95}
        style={{ position: 'absolute', transform: `scale(${berry})` }}
      />
    </div>
  );
}

export function WeekStrip({ week, world, layout }: WeekStripProps) {
  const color = brandColors(Math.max(world, 0.4));
  const width = step * letters.length;
  return (
    <div
      style={{
        position: 'absolute',
        left: layout.centerX - width / 2,
        top: layout.weekY,
        width,
        height: 136,
        borderRadius: 48,
        background: withAlpha(color.tint, 0.82),
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: week.today * step + (step - dot) / 2 - 9,
          top: 49,
          width: dot + 18,
          height: dot + 18,
          borderRadius: 999,
          border: `5px solid ${color.deep}`,
          boxSizing: 'border-box',
        }}
      />
      {letters.map(({ id, letter }, index) => (
        <div
          key={id}
          style={{
            position: 'absolute',
            left: index * step,
            top: 14,
            width: step,
            textAlign: 'center',
            fontFamily: brandFont,
            fontWeight: 800,
            fontSize: 28,
            color: index === Math.round(week.today) ? color.ink : color.mute,
          }}
        >
          {letter}
        </div>
      ))}
      {letters.map(({ id }, index) => (
        <DayDot key={id} index={index} week={week} world={world} />
      ))}
    </div>
  );
}
