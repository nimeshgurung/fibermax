import { withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { videoFormat } from '../../shared/format';
import { Person, pop, setColors, type SetColors } from '../../shared/film';
import { Plant } from './Plant.component';
import { cardboard, cardboardDeep, mover } from './props.utils';

type FlatProps = { frame: number; palette: PaletteName; growAt: readonly number[]; smile: boolean };

export const flatPerson = { x: 400, y: 1800, scale: 1.7 };

const FLOOR = 1660;
const plantSpots = [
  { x: 690, y: 976, size: 0.75 },
  { x: 850, y: 976, size: 0.65 },
  { x: 245, y: 1200, size: 0.9 },
  { x: 950, y: 976, size: 0.55 },
  { x: 560, y: 1660, size: 1.1 },
];

function Takeaways({ c }: { c: SetColors }) {
  return (
    <g>
      <rect x={640} y={1480} width={340} height={300} rx={12} fill={cardboard} />
      <rect x={640} y={1480} width={340} height={24} fill={cardboardDeep} />
      <rect x={790} y={1480} width={40} height={300} fill={withAlpha(cardboardDeep, 0.5)} />
      {[700, 810, 920].map((x) => (
        <g key={x} transform={`translate(${x} 1480)`}>
          <path
            d="M-46 0 L-54 -84 L54 -84 L46 0 Z"
            fill={c.plate}
            stroke={c.metal}
            strokeWidth={4}
          />
          <path
            d="M-54 -84 L-30 -110 L30 -110 L54 -84 Z"
            fill={c.wall}
            stroke={c.metal}
            strokeWidth={4}
          />
        </g>
      ))}
    </g>
  );
}

function Room({ c }: { c: SetColors }) {
  const { width, height } = videoFormat;
  return (
    <g>
      <rect x={0} y={FLOOR} width={width} height={height - FLOOR} fill={c.floor} />
      <rect
        x={560}
        y={560}
        width={420}
        height={420}
        rx={14}
        fill={c.soft}
        stroke={c.wallDeep}
        strokeWidth={16}
      />
      {[600, 680, 760, 850, 920].map((x, i) => (
        <rect
          key={x}
          x={x}
          y={760 + (i % 3) * 50}
          width={56}
          height={220 - (i % 3) * 50}
          fill={withAlpha(c.ink, 0.25)}
        />
      ))}
      <rect x={540} y={976} width={460} height={26} rx={8} fill={c.wallDeep} />
      <rect x={140} y={1200} width={210} height={200} rx={10} fill={cardboard} />
      <rect x={160} y={1400} width={260} height={260} rx={10} fill={cardboardDeep} />
      <rect x={64} y={980} width={14} height={680} fill={c.dark} />
      <path d="M10 980 L132 980 L110 880 L32 880 Z" fill={c.warm} />
      <circle cx={71} cy={990} r={120} fill={withAlpha(c.warm, 0.25)} />
    </g>
  );
}

function Frames({ c, growAt, frame }: { c: SetColors; growAt: readonly number[]; frame: number }) {
  return (
    <g>
      {growAt.slice(1, 4).map((at, i) => {
        const grow = pop(frame, at + 6);
        return (
          <rect
            key={at}
            x={150 + i * 130}
            y={600 + (i % 2) * 70}
            width={100 * grow}
            height={120 * grow}
            rx={8}
            fill={c.cloth(i + 1)}
            stroke={c.plate}
            strokeWidth={10}
          />
        );
      })}
    </g>
  );
}

export function Flat({ frame, palette, growAt, smile }: FlatProps) {
  const c = setColors(palette);
  const { width, height } = videoFormat;
  const pose = smile
    ? { eyes: 'happy' as const, mouth: 'grin' as const, armR: { shoulder: 150, elbow: 20 } }
    : { eyes: 'down' as const, mouth: 'flat' as const, lookX: 16 };
  return (
    <AbsoluteFill style={{ background: c.wall }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <Room c={c} />
        <Frames c={c} growAt={growAt} frame={frame} />
        <Takeaways c={c} />
        <Person {...flatPerson} look={mover(c)} pose={pose} />
        {plantSpots.map((spot, i) => {
          const at = growAt[i];
          const grow = at === undefined ? 0 : pop(frame, at, 14) * spot.size;
          return <Plant key={`${spot.x}-${spot.y}`} x={spot.x} y={spot.y} grow={grow} />;
        })}
      </svg>
    </AbsoluteFill>
  );
}
