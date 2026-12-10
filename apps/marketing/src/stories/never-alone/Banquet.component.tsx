import { fixedColors, withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { videoFormat } from '../../shared/format';
import {
  Crowd,
  FoodRain,
  GutRoom,
  MaxActor,
  setColors,
  type Drop,
  type MaxMove,
} from '../../shared/film';
import { edge, guests, plates, table } from './banquet.utils';

type BanquetProps = {
  frame: number;
  palette: PaletteName;
  mood: number;
  cheer: number;
  join: number;
  drops: readonly Drop[];
  max: MaxMove;
};

export function Banquet({ frame, palette, mood, cheer, join, drops, max }: BanquetProps) {
  const c = setColors(palette);
  const { width, height } = videoFormat;
  const farL = edge(1.3, -1, 1);
  const farR = edge(1.3, 1, 1);
  return (
    <GutRoom mood={mood} palette={palette} frame={frame}>
      <Crowd members={guests(join)} frame={frame} mood={mood} palette={palette} cheer={cheer} />
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <path
          d={`M${table.centre - table.nearHalf} ${table.nearY} L${farL.x} ${farL.y} L${farR.x} ${farR.y} L${table.centre + table.nearHalf} ${table.nearY} Z`}
          fill={fixedColors.white}
          stroke={withAlpha(c.soft, 0.6)}
          strokeWidth={10}
          strokeLinejoin="round"
        />
        <path
          d={`M${table.centre - 70} ${table.nearY} L${table.centre - 26} ${farL.y} L${table.centre + 26} ${farR.y} L${table.centre + 70} ${table.nearY} Z`}
          fill={withAlpha(c.soft, 0.35)}
        />
        <path
          d={`M${table.centre - table.nearHalf} ${table.nearY} L${table.centre + table.nearHalf} ${table.nearY} L${table.centre + table.nearHalf - 10} ${table.nearY + 90} L${table.centre - table.nearHalf + 10} ${table.nearY + 90} Z`}
          fill={c.wallDeep}
        />
        {plates().map((plate) => (
          <g key={`${plate.x}-${plate.y}`}>
            <ellipse
              cx={plate.x}
              cy={plate.y}
              rx={86 * plate.scale}
              ry={34 * plate.scale}
              fill={c.wall}
              stroke={withAlpha(c.soft, 0.8)}
              strokeWidth={5}
            />
          </g>
        ))}
      </svg>
      <FoodRain drops={drops} frame={frame} palette={palette} size={120} />
      <MaxActor
        move={max}
        frame={frame}
        at={{ x: width / 2, y: height - 60, size: 560 }}
        palette={palette}
      />
    </GutRoom>
  );
}
