import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { videoFormat } from '../../shared/format';
import { Person, setColors, type SetColors } from '../../shared/film';
import { Held } from './Held.component';
import { mover } from './props.utils';

type MarketProps = { frame: number; palette: PaletteName };

export const marketPerson = { x: 790, y: 1900, scale: 1.7 };

const produce = [
  { food: 'pumpkin', family: 3, x: 560, y: 1200 },
  { food: 'carrot', family: 1, x: 120, y: 1200 },
  { food: 'tomato', family: 0, x: 230, y: 1200 },
  { food: 'beetroot', family: 6, x: 340, y: 1200 },
  { food: 'mushroom', family: 7, x: 450, y: 1200 },
  { food: 'leaf', family: 4, x: 175, y: 1090 },
  { food: 'onion', family: 2, x: 285, y: 1090 },
  { food: 'apple', family: 5, x: 395, y: 1090 },
  { food: 'pear', family: 1, x: 505, y: 1090 },
] as const;

function Stall({ c }: { c: SetColors }) {
  const stripes = Array.from({ length: 8 }, (_, i) => 30 + i * 80);
  return (
    <g>
      <rect x={40} y={700} width={20} height={720} fill={c.woodDeep} />
      <rect x={620} y={700} width={20} height={720} fill={c.woodDeep} />
      {stripes.map((x, i) => (
        <path
          key={x}
          d={`M${x} 700 L${x + 80} 700 L${x + 80} 820 Q${x + 40} 870 ${x} 820 Z`}
          fill={i % 2 === 0 ? c.cloth(0) : c.plate}
        />
      ))}
      <rect x={30} y={1250} width={620} height={40} rx={10} fill={c.wood} />
      <rect x={50} y={1290} width={580} height={200} fill={c.woodDeep} />
    </g>
  );
}

export function Market({ frame, palette }: MarketProps) {
  const c = setColors(palette);
  const { width, height } = videoFormat;
  const picked = frame > 34;
  const smelling = frame > 60;
  const pose = {
    armL: picked ? { x: -40, y: -300 } : { x: -128, y: -390 + Math.min(frame, 30) },
    armR: smelling ? { x: 34, y: -430 } : { shoulder: 10, elbow: 0 },
    eyes: smelling ? ('closed' as const) : ('open' as const),
    mouth: smelling ? ('grin' as const) : ('smile' as const),
    lookX: picked ? 0 : -18,
  };
  return (
    <AbsoluteFill style={{ background: c.wall }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <rect x={0} y={1500} width={width} height={height - 1500} fill={c.floor} />
        <Stall c={c} />
        {produce.map((item) =>
          item.food === 'pumpkin' && picked ? null : (
            <g key={item.food} transform={`translate(${item.x} ${item.y})`}>
              <Held food={item.food} family={item.family} palette={palette} size={110} />
            </g>
          ),
        )}
        <Person
          {...marketPerson}
          look={mover(c)}
          pose={pose}
          holdL={
            picked ? <Held food="pumpkin" family={3} palette={palette} size={104} /> : undefined
          }
          holdR={smelling ? <Held food="leaf" family={4} palette={palette} size={76} /> : undefined}
        />
      </svg>
    </AbsoluteFill>
  );
}
