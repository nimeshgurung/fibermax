import { withAlpha } from '@fibermax/design-system/tokens';
import type { MoodColors } from '@fibermax/design-system/tokens';
import type { CSSProperties } from 'react';
import { spring } from 'remotion';
import { brandColors, brandFont } from '../../shared/brand';
import { videoFormat } from '../../shared/format';
import { landedCount, lastLanding } from './drops.utils';
import { storyPalette, totalPlants } from './stage.constants';
import { week } from './week.data';

const fps = videoFormat.fps;

type WeekHeaderProps = { frame: number; progress: number; style?: CSSProperties };

function currentDay(frame: number): number {
  return week.reduce((active, day, index) => (frame >= day.start ? index : active), -1);
}

type DayTone = 'past' | 'active' | 'future';

function toneOf(index: number, active: number): DayTone {
  if (index === active) return 'active';
  return index < active ? 'past' : 'future';
}

function dayChip(tone: DayTone, color: MoodColors, pop: number): CSSProperties {
  const chips: Record<DayTone, CSSProperties> = {
    active: { color: color.tint, background: color.deep, transform: `scale(${0.85 + pop * 0.15})` },
    past: { color: withAlpha(color.ink, 0.7) },
    future: { color: withAlpha(color.ink, 0.32) },
  };
  return chips[tone];
}

function DayLabels({ frame, progress }: WeekHeaderProps) {
  const color = brandColors(progress, storyPalette);
  const active = currentDay(frame);
  const day = week[active];
  const pop = spring({
    frame: frame - (day?.start ?? 0),
    fps,
    config: { damping: 10, stiffness: 200 },
  });
  return (
    <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
      {week.map((entry, index) => (
        <div
          key={entry.name}
          style={{
            width: 92,
            padding: '10px 0',
            borderRadius: 999,
            textAlign: 'center',
            fontSize: 30,
            fontWeight: 800,
            ...dayChip(toneOf(index, active), color, pop),
          }}
        >
          {entry.name}
        </div>
      ))}
    </div>
  );
}

function Counter({ frame, progress }: WeekHeaderProps) {
  const color = brandColors(progress, storyPalette);
  const count = landedCount(frame);
  const bump = spring({
    frame: frame - lastLanding(frame),
    fps,
    config: { damping: 8, stiffness: 260 },
  });
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 12 }}>
      <span
        style={{
          fontSize: 112,
          fontWeight: 900,
          letterSpacing: -3,
          color: count === totalPlants ? color.deep : color.ink,
          fontVariantNumeric: 'tabular-nums',
          display: 'inline-block',
          transform: `scale(${1.18 - bump * 0.18})`,
        }}
      >
        {count}
      </span>
      <span style={{ fontSize: 44, fontWeight: 800, color: withAlpha(color.ink, 0.5) }}>
        / {totalPlants} plants
      </span>
    </div>
  );
}

export function WeekHeader({ frame, progress, style }: WeekHeaderProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        fontFamily: brandFont,
        ...style,
      }}
    >
      <DayLabels frame={frame} progress={progress} />
      <Counter frame={frame} progress={progress} />
    </div>
  );
}
