import { withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { videoFormat } from '../../shared/format';
import { FoodChip } from '../../shared/food';
import { FoodRain, Person, setColors, span, type Drop, type SetColors } from '../../shared/film';
import { Bowl, Pot } from './Bowl.component';
import { GranPhone } from './GranPhone.component';
import { grandchild } from './people.data';
import { beats } from './timeline.data';

type KitchenProps = { frame: number; palette: PaletteName };

const COUNTER = 1440;
const ME = { x: 620, y: 1720, scale: 1.7 };
const POT_X = 290;

const lentils: Drop[] = [0, 4, 8, 12, 16, 20].map((at, i) => ({
  food: 'lentils',
  family: 1,
  at: beats.pour[0] + at,
  x: POT_X + 20 + (i % 3) * 30,
  from: 1180,
  land: COUNTER - 150,
  gone: beats.pour[0] + at + 30,
}));

function armL(frame: number) {
  if (frame >= beats.pour[0] && frame < beats.taste) return { x: -190, y: -300 };
  return { shoulder: 10, elbow: 0 };
}

function Onion({ frame, palette }: { frame: number; palette: PaletteName }) {
  const roll = span(frame, beats.onion[0], beats.onion[1]);
  if (roll >= 1) return null;
  const x = 600 + roll * 520;
  const fall = Math.max(0, x - 1000) * 1.8;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 60,
        top: COUNTER - 112 + fall,
        transform: `rotate(${roll * 540}deg)`,
      }}
    >
      <FoodChip item={{ food: 'onion', family: 3 }} palette={palette} size={120} />
    </div>
  );
}

type Stage = 'stir' | 'pour' | 'taste' | 'snap';

function stageAt(frame: number): Stage {
  if (frame >= beats.snap) return 'snap';
  if (frame >= beats.taste) return 'taste';
  return frame >= beats.pour[0] ? 'pour' : 'stir';
}

const faces = {
  stir: { mouth: 'open', eyes: 'open', lookX: 16 },
  pour: { mouth: 'open', eyes: 'open', lookX: 16 },
  taste: { mouth: 'smile', eyes: 'closed', lookX: 0 },
  snap: { mouth: 'smile', eyes: 'open', lookX: 16 },
} as const;

function heldLeft(stage: Stage, c: SetColors) {
  if (stage === 'snap')
    return <rect x={-50} y={-90} width={100} height={170} rx={18} fill={c.dark} />;
  return stage === 'pour' ? <Sack c={c} /> : undefined;
}

function Cook({ frame, c }: { frame: number; c: SetColors }) {
  const stage = stageAt(frame);
  const tasting = stage === 'taste';
  return (
    <Person
      x={ME.x}
      y={ME.y}
      scale={ME.scale}
      look={grandchild(c)}
      pose={{
        ...faces[stage],
        armL: stage === 'snap' ? { x: -40, y: -420 } : armL(frame),
        armR: tasting ? { x: 30, y: -430 } : { shoulder: 12, elbow: -20 },
      }}
      holdL={heldLeft(stage, c)}
      holdR={tasting ? <ellipse cx={-26} cy={-10} rx={30} ry={16} fill={c.metal} /> : undefined}
    />
  );
}

function Sack({ c }: { c: SetColors }) {
  return (
    <g transform="rotate(130)">
      <path
        d="M-34 -40 L34 -40 L40 50 Q0 62 -40 50 Z"
        fill={c.paper}
        stroke={c.woodDeep}
        strokeWidth={6}
      />
    </g>
  );
}

export function Kitchen({ frame, palette }: KitchenProps) {
  const c = setColors(palette);
  const { width, height } = videoFormat;
  const snapping = frame >= beats.snap;
  return (
    <AbsoluteFill style={{ background: c.wall }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((col) =>
          [0, 1, 2, 3].map((row) => (
            <rect
              key={`${col}-${row}`}
              x={col * 140 - 20}
              y={980 + row * 120}
              width={128}
              height={108}
              rx={10}
              fill={withAlpha(c.wallDeep, 0.7)}
            />
          )),
        )}
        <rect
          x={110}
          y={260}
          width={330}
          height={380}
          rx={24}
          fill={c.paper}
          stroke={c.wood}
          strokeWidth={18}
        />
        <rect x={640} y={470} width={340} height={22} rx={8} fill={c.woodDeep} />
        {[680, 770, 860].map((x) => (
          <rect
            key={x}
            x={x}
            y={370}
            width={60}
            height={100}
            rx={14}
            fill={withAlpha(c.cloth(x), 0.7)}
          />
        ))}
        <Cook frame={frame} c={c} />
        <rect x={-20} y={COUNTER} width={width + 40} height={height - COUNTER} fill={c.wood} />
        <rect x={-20} y={COUNTER} width={width + 40} height={30} fill={c.woodDeep} />
        <g transform={`translate(${POT_X} ${COUNTER + 6})`}>
          {snapping ? <Bowl c={c} scale={1.5} /> : <Pot c={c} />}
        </g>
        {snapping ? null : <GranPhone c={c} frame={frame} x={880} y={COUNTER + 4} />}
      </svg>
      {snapping ? null : <Onion frame={frame} palette={palette} />}
      <FoodRain drops={lentils} frame={frame} palette={palette} size={92} />
    </AbsoluteFill>
  );
}
