import { withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { videoFormat } from '../../shared/format';
import {
  Crowd,
  FoodRain,
  GutRoom,
  MaxActor,
  pop,
  setColors,
  type MaxMove,
  type SetColors,
} from '../../shared/film';
import { homeMembers, houses, litAt, streetDrops, streetMembers, type House } from './street.utils';

export type MaxSpot = { move: MaxMove; x: number; y: number; size: number };

type StreetProps = {
  frame: number;
  palette: PaletteName;
  mood: number;
  party: number;
  max: MaxSpot;
};

function HouseArt({
  house,
  light,
  c,
  tint,
}: {
  house: House;
  light: number;
  c: SetColors;
  tint: string;
}) {
  const { x, base, width: w } = house;
  const shoulder = base - w * 0.5;
  const windowY = base - w * 0.62;
  return (
    <g>
      <circle cx={x} cy={windowY} r={w * 0.4} fill={withAlpha(c.warm, 0.3 * light)} />
      <path
        d={`M${x - w / 2} ${base} L${x - w / 2} ${shoulder} A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${shoulder} L${x + w / 2} ${base} Z`}
        fill={c.paper}
        stroke={tint}
        strokeWidth={w * 0.05}
        strokeLinejoin="round"
      />
      <circle cx={x} cy={windowY} r={w * 0.14} fill={withAlpha(c.dark, 0.55)} />
      <circle cx={x} cy={windowY} r={w * 0.14} fill={c.warm} opacity={light} />
      <rect
        x={x - w * 0.13}
        y={base - w * 0.38}
        width={w * 0.26}
        height={w * 0.38}
        rx={w * 0.12}
        fill={c.woodDeep}
      />
    </g>
  );
}

function Bunting({ c, party }: { c: SetColors; party: number }) {
  const flags = Array.from({ length: 14 }, (_, i) => ({ x: 40 + i * 74, colour: c.cloth(i % 4) }));
  return (
    <g opacity={party}>
      <path d="M20 1050 Q540 1180 1060 1050" fill="none" stroke={c.ink} strokeWidth={4} />
      {flags.map((flag) => {
        const t = (flag.x - 20) / 1040;
        const y = 1050 + 4 * 130 * t * (1 - t);
        return (
          <path
            key={flag.x}
            d={`M${flag.x - 22} ${y} L${flag.x + 22} ${y} L${flag.x} ${y + 46} Z`}
            fill={flag.colour}
          />
        );
      })}
    </g>
  );
}

export function Street({ frame, palette, mood, party, max }: StreetProps) {
  const c = setColors(palette);
  const { width, height } = videoFormat;
  return (
    <GutRoom mood={mood} palette={palette} frame={frame}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <rect
          x={0}
          y={1400}
          width={width}
          height={height - 1400}
          fill={withAlpha(c.wallDeep, 0.9)}
        />
        <rect x={0} y={1400} width={width} height={22} fill={c.soft} />
        {houses.map((house, i) => {
          const at = litAt(i);
          return (
            <HouseArt
              key={`${house.x}-${house.base}`}
              house={house}
              light={at === undefined ? 0 : pop(frame, at, 16)}
              c={c}
              tint={c.cloth(i)}
            />
          );
        })}
        <Bunting c={c} party={party} />
      </svg>
      <Crowd members={homeMembers()} frame={frame} mood={mood} palette={palette} cheer={party} />
      <Crowd members={streetMembers()} frame={frame} mood={mood} palette={palette} cheer={party} />
      <FoodRain drops={streetDrops()} frame={frame} palette={palette} size={110} />
      <MaxActor move={max.move} frame={frame} at={max} palette={palette} />
    </GutRoom>
  );
}
