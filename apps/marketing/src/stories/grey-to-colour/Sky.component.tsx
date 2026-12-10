import { mix, withAlpha } from '@fibermax/design-system/tokens';
import { interpolate } from 'remotion';
import { stageSize } from './timeline.constants';
import type { WorldColors } from './world-colors.utils';

type SkyProps = {
  colors: WorldColors;
  id: string;
  frame: number;
  sun: number;
  moon: number;
  cloud: number;
};

type CloudProps = { x: number; y: number; scale: number; fill: string; shade: string };

const stars = Array.from({ length: 34 }, (_, index) => ({
  x: (index * 317 + 61) % stageSize.width,
  y: 120 + ((index * 211) % 860),
  r: 2.5 + (index % 4) * 1.4,
  phase: index * 1.7,
}));

function sunPosition(sun: number) {
  return { x: 110 + 860 * sun, y: 1190 - Math.sin(Math.PI * sun) * 800 };
}

function Cloud({ x, y, scale, fill, shade }: CloudProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={34} rx={190} ry={46} fill={shade} />
      <circle cx={-92} cy={0} r={70} fill={fill} />
      <circle cx={0} cy={-36} r={100} fill={fill} />
      <circle cx={104} cy={4} r={74} fill={fill} />
      <ellipse cx={0} cy={30} rx={186} ry={44} fill={fill} />
    </g>
  );
}

function Stars({ colors, frame }: { colors: WorldColors; frame: number }) {
  if (colors.night <= 0) return null;
  return (
    <g opacity={colors.night}>
      {stars.map((star) => (
        <circle
          key={`${star.x}-${star.y}`}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill={colors.moon}
          opacity={0.55 + 0.45 * Math.sin(frame / 9 + star.phase)}
        />
      ))}
    </g>
  );
}

function Moon({ colors, moon, id }: { colors: WorldColors; moon: number; id: string }) {
  if (moon <= 0) return null;
  const x = 200;
  const y = interpolate(moon, [0, 1], [1240, 700]);
  const r = 78;
  const crescent = `M ${x} ${y - r} A ${r} ${r} 0 1 0 ${x} ${y + r} A ${r * 0.5} ${r} 0 0 1 ${x} ${y - r} Z`;
  return (
    <g opacity={Math.min(1, moon * 2)}>
      <circle cx={x} cy={y} r={280} fill={`url(#${id}-halo-moon)`} />
      <path d={crescent} fill={colors.moon} />
    </g>
  );
}

export function Sky({ colors, id, frame, sun, moon, cloud }: SkyProps) {
  const sunAt = sunPosition(sun);
  const shade = mix(colors.cloud, colors.skyTop, 0.22);
  const drift = frame * 0.7;
  const dipX = interpolate(cloud, [0, 1, 2], [1500, sunAt.x - 10, -520]);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1={0} y1={0} x2={0} y2={1}>
          <stop offset="0%" stopColor={colors.skyTop} />
          <stop offset="55%" stopColor={colors.skyMid} />
          <stop offset="100%" stopColor={colors.skyBottom} />
        </linearGradient>
        <radialGradient id={`${id}-halo-sun`}>
          <stop offset="0%" stopColor={withAlpha(colors.sun, 0.55)} />
          <stop offset="100%" stopColor={withAlpha(colors.sun, 0)} />
        </radialGradient>
        <radialGradient id={`${id}-halo-moon`}>
          <stop offset="0%" stopColor={withAlpha(colors.moon, 0.35)} />
          <stop offset="100%" stopColor={withAlpha(colors.moon, 0)} />
        </radialGradient>
      </defs>
      <rect width={stageSize.width} height={1500} fill={`url(#${id}-sky)`} />
      <Stars colors={colors} frame={frame} />
      <circle cx={sunAt.x} cy={sunAt.y} r={330} fill={`url(#${id}-halo-sun)`} />
      <circle cx={sunAt.x} cy={sunAt.y} r={108} fill={colors.sun} />
      <Moon colors={colors} moon={moon} id={id} />
      <g opacity={1 - colors.night}>
        <Cloud x={1300 - drift} y={560} scale={0.8} fill={colors.cloud} shade={shade} />
        <Cloud x={2100 - drift} y={820} scale={0.6} fill={colors.cloud} shade={shade} />
        <Cloud x={dipX} y={sunAt.y + 40} scale={1.45} fill={colors.cloud} shade={shade} />
      </g>
    </g>
  );
}
