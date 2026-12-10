import { withAlpha } from '@fibermax/design-system/tokens';
import { AbsoluteFill, interpolate } from 'remotion';
import { Scene } from '../../shared/brand';
import { Food } from './Food.component';
import type { StoryLayout } from './layout.utils';
import { glowPaint, groundPaint, nightPaint } from './story-colors.utils';

type WorldProps = { progress: number; layout: StoryLayout };

const sprouts = [
  [0.1, 0.5, -18],
  [0.22, 0.25, 12],
  [0.8, 0.3, -8],
  [0.92, 0.6, 20],
] as const;

function Ground({ progress, layout }: WorldProps) {
  const paint = groundPaint(progress);
  const { width, height, groundY } = layout;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ellipse
        cx={width * 0.15}
        cy={groundY + height * 0.08}
        rx={width * 0.75}
        ry={height * 0.12}
        fill={paint.back}
      />
      <ellipse
        cx={width * 0.95}
        cy={groundY + height * 0.1}
        rx={width * 0.7}
        ry={height * 0.12}
        fill={paint.back}
      />
    </svg>
  );
}

function FrontHill({ progress, layout }: WorldProps) {
  const paint = groundPaint(progress);
  const { width, height, groundY } = layout;
  return (
    <div
      style={{
        position: 'absolute',
        left: width * -0.6,
        top: groundY,
        width: width * 2.2,
        height: height * 0.7,
        borderRadius: '50%',
        background: `linear-gradient(180deg, ${paint.back} 0%, ${paint.front} 22%, ${paint.deep} 100%)`,
        boxShadow: `inset 0 ${layout.unit * 10}px 0 ${withAlpha(paint.rim, 0.35)}`,
      }}
    />
  );
}

function Sprouts({ progress, layout }: WorldProps) {
  const size = layout.unit * 70;
  return (
    <>
      {sprouts.map(([x, depth, tilt]) => (
        <Food
          key={x}
          kind="leaf"
          size={size}
          progress={progress}
          style={{
            position: 'absolute',
            left: layout.width * x - size / 2,
            top: layout.groundY + layout.height * 0.06 * depth - size * 0.9,
            transform: `rotate(${tilt - 45}deg)`,
          }}
        />
      ))}
    </>
  );
}

export function LittleWorld({ progress, layout }: WorldProps) {
  const glow = interpolate(progress, [0, 1], [0.35, 0.7]);
  return (
    <Scene progress={progress}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% ${(layout.bodyY / layout.height) * 100}%, ${glowPaint(glow)} 0%, ${glowPaint(0)} ${layout.maxSize * 0.8}px)`,
        }}
      />
      <Ground progress={progress} layout={layout} />
      <FrontHill progress={progress} layout={layout} />
      <Sprouts progress={progress} layout={layout} />
    </Scene>
  );
}

const stars = [
  [0.07, 0.2],
  [0.3, 0.035],
  [0.93, 0.17],
  [0.88, 0.46],
  [0.24, 0.5],
  [0.66, 0.42],
  [0.62, 0.025],
] as const;

export function Night({ dusk, layout }: { dusk: number; layout: StoryLayout }) {
  if (dusk <= 0) return null;
  const paint = nightPaint();
  const moonSize = layout.unit * 104;
  const rise = interpolate(dusk, [0, 1], [80, 0]);
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${withAlpha(paint.top, 0.9 * dusk)} 0%, ${withAlpha(paint.bottom, 0.72 * dusk)} 70%, ${withAlpha(paint.bottom, 0.5 * dusk)} 100%)`,
        }}
      />
      {stars.map(([x, y], index) => (
        <div
          key={x}
          style={{
            position: 'absolute',
            left: layout.width * x,
            top: layout.height * y * 0.8 + rise,
            width: 8 + (index % 3) * 4,
            height: 8 + (index % 3) * 4,
            borderRadius: 999,
            background: paint.star,
            opacity: dusk * (0.5 + (index % 2) * 0.4),
          }}
        />
      ))}
      <svg
        width={moonSize}
        height={moonSize}
        viewBox="0 0 100 100"
        style={{
          position: 'absolute',
          left: layout.width * 0.06,
          top: layout.groundY - layout.maxSize * 0.98 + rise,
          opacity: dusk,
        }}
      >
        <mask id="moon-cut">
          <rect width="100" height="100" fill={paint.star} />
          <circle cx="66" cy="38" r="38" fill={paint.cut} />
        </mask>
        <circle cx="46" cy="52" r="40" fill={paint.moon} mask="url(#moon-cut)" />
      </svg>
    </AbsoluteFill>
  );
}
