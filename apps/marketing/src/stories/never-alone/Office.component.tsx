import { withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { videoFormat } from '../../shared/format';
import {
  FoodRain,
  hairTones,
  Person,
  setColors,
  skinTones,
  type Drop,
  type SetColors,
} from '../../shared/film';
import { Sandwich } from './Sandwich.component';

type OfficeProps = { palette: PaletteName; adding: number; smile: number };

const DESK_Y = 1500;

function Tub({ colour, rim }: { colour: string; rim: string }) {
  return (
    <g transform="rotate(-50)">
      <path d="M-40 -50 L40 -50 L32 30 L-32 30 Z" fill={colour} stroke={rim} strokeWidth={6} />
      <rect x={-46} y={-60} width={92} height={16} rx={8} fill={rim} />
    </g>
  );
}
const SEAT_Y = 1730;
const SCALE = 1.75;

function tubDrops(from: number): Drop[] {
  return [0, 6, 12, 18, 24].map((at, i) => ({
    food: i % 2 === 0 ? 'chickpea' : 'seeds',
    family: i % 2 === 0 ? 2 : 5,
    at: from + at,
    x: 330 + (i % 3) * 26,
    from: 1330,
    land: DESK_Y - 10,
  }));
}

function OfficeWall({ c, width }: { c: SetColors; width: number }) {
  return (
    <g>
      <rect
        x={90}
        y={260}
        width={360}
        height={420}
        rx={18}
        fill={c.wall}
        stroke={c.greyDeep}
        strokeWidth={14}
      />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={104}
          y={300 + i * 64}
          width={332}
          height={12}
          fill={withAlpha(c.greyDeep, 0.8)}
        />
      ))}
      <rect x={0} y={1120} width={width} height={8} fill={c.greyDeep} />
    </g>
  );
}

export function Office({ palette, adding, smile }: OfficeProps) {
  const c = setColors(palette);
  const { width, height } = videoFormat;
  const look = {
    skin: skinTones[1] ?? c.soft,
    hair: hairTones[0] ?? c.ink,
    top: c.cloth(1),
    bottom: c.dark,
    hairStyle: 'short' as const,
  };
  const eating = adding === 0;
  const pose = {
    sitting: true,
    eyes: smile > 0.5 ? ('happy' as const) : ('down' as const),
    mouth: smile > 0.5 ? ('smile' as const) : ('flat' as const),
    armL: { x: -60, y: -300 },
    armR: eating ? { x: 46, y: -420 } : { x: -110, y: -250 },
    lookX: eating ? 0 : -14,
  };
  return (
    <AbsoluteFill style={{ background: c.grey }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <OfficeWall c={c} width={width} />
        <Person
          x={540}
          y={SEAT_Y}
          scale={SCALE}
          look={look}
          pose={pose}
          holdR={eating ? <Sandwich scale={0.9} /> : <Tub colour={c.paper} rim={c.soft} />}
          holdL={<rect x={-26} y={-44} width={52} height={88} rx={10} fill={c.dark} />}
        />
        <rect x={-20} y={DESK_Y} width={width + 40} height={height - DESK_Y} fill={c.greyDeep} />
        <rect x={-20} y={DESK_Y} width={width + 40} height={26} fill={c.metal} />
        <rect x={760} y={1140} width={300} height={220} rx={18} fill={c.dark} />
        <rect x={885} y={1360} width={50} height={140} fill={c.dark} />
        <circle cx={860} cy={420} r={110} fill={c.wall} stroke={c.greyDeep} strokeWidth={14} />
        <path
          d="M860 420 L860 345 M860 420 L905 440"
          stroke={c.dark}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <rect x={60} y={DESK_Y - 110} width={90} height={110} rx={14} fill={c.cloth(3)} />
        <path
          d={`M150 ${DESK_Y - 85} q40 0 40 30 q0 30 -40 30`}
          fill="none"
          stroke={c.cloth(3)}
          strokeWidth={14}
        />
        {eating ? null : (
          <g>
            <ellipse cx={360} cy={DESK_Y + 18} rx={140} ry={30} fill={c.plate} />
            <g transform={`translate(360 ${DESK_Y - 14})`}>
              <Sandwich scale={1.4} />
            </g>
          </g>
        )}
      </svg>
      {eating ? null : (
        <FoodRain drops={tubDrops(0)} frame={adding * 40} palette={palette} size={84} />
      )}
    </AbsoluteFill>
  );
}
