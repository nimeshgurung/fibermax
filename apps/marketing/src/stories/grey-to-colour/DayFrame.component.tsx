import { hsl, mix, withAlpha } from '@fibermax/design-system/tokens';
import { AbsoluteFill, interpolate, spring } from 'remotion';
import { brandColors, Caption } from '../../shared/brand';
import { videoFormat } from '../../shared/format';
import type { DayState } from './day-state.utils';
import { FoodView } from './Food.component';
import { MaxView } from './MaxView.component';
import { Splash } from './Splash.component';
import { beats, endCopy, stageSize } from './timeline.constants';
import { WorldCanvas } from './WorldCanvas.component';

type DayFrameProps = { day: DayState; height: number };

const ink = brandColors(1).ink;
const moonlight = hsl(40, 70, 94);
const groundShade = hsl(200, 30, 14);
const warmGlow = hsl(44, 96, 76);

function TimeLabel({ day, top }: { day: DayState; top: number }) {
  if (!day.label) return null;
  const color = mix(ink, moonlight, day.night);
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity: day.label.opacity,
      }}
    >
      <Caption
        text={day.label.text}
        size="line"
        style={{
          fontSize: 46,
          letterSpacing: 2,
          color,
          padding: '14px 34px',
          borderRadius: 999,
          background: withAlpha(mix(moonlight, ink, day.night), 0.62),
        }}
      />
    </div>
  );
}

function EndCard({ day, top }: { day: DayState; top: number }) {
  if (day.endCard <= 0) return null;
  const pop = spring({
    frame: day.frame - beats.endCard,
    fps: videoFormat.fps,
    config: { damping: 12, mass: 0.8 },
  });
  const line = interpolate(day.endCard, [0.4, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 60,
        right: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 28,
      }}
    >
      <Caption
        text={endCopy.title}
        size="hero"
        style={{
          color: moonlight,
          opacity: day.endCard,
          transform: `scale(${0.85 + 0.15 * pop})`,
          textShadow: `0 0 60px ${withAlpha(warmGlow, 0.6)}`,
        }}
      />
      <Caption
        text={endCopy.line}
        size="line"
        style={{ color: moonlight, opacity: line, transform: `translateY(${(1 - line) * 30}px)` }}
      />
    </div>
  );
}

export function DayFrame({ day, height }: DayFrameProps) {
  const offset = (height - stageSize.height) / 2;
  const compact = height < stageSize.height;
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: offset,
          width: stageSize.width,
          height: stageSize.height,
        }}
      >
        <WorldCanvas day={day} />
        <Splash frame={day.frame} />
        <MaxView
          max={day.max}
          colour={day.maxTint}
          night={day.night}
          shadow={withAlpha(groundShade, 0.5)}
          glow={warmGlow}
        />
        {day.food ? <FoodView food={day.food} /> : null}
      </div>
      <TimeLabel day={day} top={compact ? 56 : 150} />
      <EndCard day={day} top={compact ? 60 : 300} />
    </AbsoluteFill>
  );
}
