import {
  familyColors,
  palettes,
  withAlpha,
  type PaletteName,
} from '@fibermax/design-system/tokens';
import { videoFormat } from '../../shared/format';
import {
  Crowd,
  FoodRain,
  GutRoom,
  MaxActor,
  setColors,
  span,
  type MaxMove,
} from '../../shared/film';
import { door, guests, soupDrops } from './hall.utils';
import { beats } from './timeline.data';

type HallProps = { frame: number; palette: PaletteName };

const FLAGS = 9;

function Bunting({
  mood,
  palette,
  y,
  line,
}: {
  mood: number;
  palette: PaletteName;
  y: number;
  line: string;
}) {
  const { families, nonPlant } = familyColors(palettes[palette], mood);
  const step = videoFormat.width / FLAGS;
  return (
    <g>
      <path
        d={`M0 ${y} Q${videoFormat.width / 2} ${y + 90} ${videoFormat.width} ${y}`}
        fill="none"
        stroke={withAlpha(line, 0.6)}
        strokeWidth={5}
      />
      {Array.from({ length: FLAGS }, (_, i) => {
        const x = step * (i + 0.5);
        const sag = 90 * (1 - ((x - videoFormat.width / 2) / (videoFormat.width / 2)) ** 2) * 0.5;
        return (
          <path
            key={`flag-${x}`}
            d={`M${x - 40} ${y + sag} L${x + 40} ${y + sag} L${x} ${y + sag + 90} Z`}
            fill={mood < 0.2 ? nonPlant.chip : families[i % families.length]?.chip}
          />
        );
      })}
    </g>
  );
}

function Notes({ frame, on, ink }: { frame: number; on: number; ink: string }) {
  return (
    <g fill={ink} opacity={on}>
      {[180, 420, 700, 900].map((x, i) => {
        const y = 900 - ((frame * 2 + i * 120) % 360);
        return (
          <g key={`note-${x}`} transform={`translate(${x + Math.sin(frame / 10 + i) * 20} ${y})`}>
            <ellipse cx={0} cy={0} rx={18} ry={13} transform="rotate(-20)" />
            <rect x={13} y={-70} width={6} height={70} />
          </g>
        );
      })}
    </g>
  );
}

export function Hall({ frame, palette }: HallProps) {
  const c = setColors(palette);
  const { width, height } = videoFormat;
  const mood = 0.12 + span(frame, beats.feast + 10, beats.friends[0] + 40) * 0.88;
  const open = span(frame, ...beats.doors);
  const lit = span(frame, beats.feast + 20, beats.friends[0]);
  const move: MaxMove = frame < beats.feast + 30 ? 'doze' : 'dance';
  return (
    <GutRoom mood={mood} palette={palette} frame={frame}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <rect x={0} y={1080} width={width} height={height - 1080} fill={withAlpha(c.wood, 0.75)} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={`board-${i}`}
            x={0}
            y={1140 + i * 140}
            width={width}
            height={6}
            fill={withAlpha(c.woodDeep, 0.35)}
          />
        ))}
        <rect
          x={door.x - 190}
          y={640}
          width={380}
          height={440}
          rx={30}
          fill={c.warm}
          opacity={0.3 + open * 0.7}
        />
        <rect
          x={door.x - 190}
          y={640}
          width={190 * (1 - open * 0.8)}
          height={440}
          rx={20}
          fill={c.woodDeep}
        />
        <rect
          x={door.x + 190 - 190 * (1 - open * 0.8)}
          y={640}
          width={190 * (1 - open * 0.8)}
          height={440}
          rx={20}
          fill={c.woodDeep}
        />
        {[200, 880].map((x) => (
          <g key={`lamp-${x}`}>
            <circle cx={x} cy={560} r={120} fill={withAlpha(c.warm, 0.1 + lit * 0.5)} />
            <circle cx={x} cy={560} r={40} fill={lit > 0.3 ? c.warm : c.metal} />
            <rect x={x - 3} y={360} width={6} height={160} fill={c.dark} />
          </g>
        ))}
        <Bunting mood={mood} palette={palette} y={380} line={c.ink} />
        <Notes frame={frame} on={lit} ink={withAlpha(c.ink, 0.5)} />
      </svg>
      <Crowd
        members={guests(frame, beats.arrive)}
        frame={frame}
        mood={mood}
        palette={palette}
        cheer={lit}
        sleepy={1 - lit}
      />
      <FoodRain drops={soupDrops(beats.feast)} frame={frame} palette={palette} size={110} />
      <MaxActor
        move={move}
        frame={frame}
        at={{ x: width / 2, y: height - 80, size: 560 }}
        palette={palette}
      />
    </GutRoom>
  );
}
