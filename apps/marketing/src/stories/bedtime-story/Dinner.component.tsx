import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { Person, span } from '../../shared/film';
import { videoFormat } from '../../shared/format';
import { room } from './bedtime-colors.utils';
import { childAt, type Hold } from './dinner-pose.utils';
import { family } from './family.utils';
import { beats } from './timeline.data';

type DinnerProps = { frame: number; palette: PaletteName };

const ZOOM = { scale: 1.9, x: 520, y: 1300, drop: 60 };
const zoomed = {
  transform: `translateY(${ZOOM.drop}px) scale(${ZOOM.scale})`,
  transformOrigin: `${ZOOM.x}px ${ZOOM.y}px`,
};

export const childTummy = {
  x: ZOOM.x + (500 - ZOOM.x) * ZOOM.scale,
  y: ZOOM.y + (1240 - ZOOM.y) * ZOOM.scale + ZOOM.drop,
};
const TABLE_Y = 1295;
const PLATE = { x: 520, y: 1322 };
const PEA_SPOTS = [-70, -45, -20, 5, 30, 55, 80];

function Held({ hold }: { hold: Hold }) {
  if (hold === 'pea')
    return <circle r={13} fill={room.pea} stroke={room.peaDeep} strokeWidth={3} />;
  if (hold === 'none') return null;
  return (
    <g transform="rotate(-30)">
      <rect x={-6} y={-90} width={12} height={90} rx={6} fill={room.spoon} />
      <ellipse cx={0} cy={-96} rx={18} ry={24} fill={room.spoon} />
    </g>
  );
}

function Kitchen() {
  const { width, height } = videoFormat;
  return (
    <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="bedtime-evening" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={room.sky} />
          <stop offset="1" stopColor={room.skyDeep} />
        </linearGradient>
      </defs>
      <rect
        x={640}
        y={560}
        width={300}
        height={330}
        rx={18}
        fill="url(#bedtime-evening)"
        stroke={room.wood}
        strokeWidth={16}
      />
      <rect x={782} y={560} width={16} height={330} fill={room.wood} />
      <line x1={250} y1={0} x2={250} y2={640} stroke={room.woodDeep} strokeWidth={6} />
      <path d="M190 720 L310 720 L284 640 L216 640Z" fill={room.curtain} />
      <circle cx={250} cy={730} r={14} fill={room.lamp} />
    </svg>
  );
}

function Table({ peas }: { peas: number }) {
  const { width, height } = videoFormat;
  return (
    <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
      <rect x={-20} y={TABLE_Y} width={width + 40} height={height - TABLE_Y} fill={room.wood} />
      <rect x={-20} y={TABLE_Y} width={width + 40} height={22} fill={room.woodDeep} />
      <ellipse cx={PLATE.x} cy={PLATE.y + 10} rx={170} ry={46} fill={room.plateRim} />
      <ellipse cx={PLATE.x} cy={PLATE.y} rx={160} ry={40} fill={room.plate} />
      {PEA_SPOTS.slice(0, peas).map((dx) => (
        <circle
          key={dx}
          cx={PLATE.x + dx}
          cy={PLATE.y - 4 + (dx % 3) * 3}
          r={14}
          fill={room.pea}
          stroke={room.peaDeep}
          strokeWidth={3}
        />
      ))}
    </svg>
  );
}

export function Dinner({ frame, palette }: DinnerProps) {
  const { width, height } = videoFormat;
  const people = family(palette);
  const beat = childAt(frame);
  const enter = span(frame, beats.notice, beats.notice + 18);
  const surprised = frame < beats.notice + 16;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(60% 40% at 33% 26%, ${room.glow} 0%, ${room.glowSoft} 100%), ${room.cream}`,
      }}
    >
      <Kitchen />
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <Person
          x={500}
          y={1560}
          scale={1.15}
          look={people.child}
          pose={beat.pose}
          holdR={<Held hold={beat.hold} />}
        />
      </svg>
      {enter > 0 ? (
        <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
          <Person
            x={1340 - enter * 400}
            y={2080}
            scale={2.1}
            look={people.parent}
            pose={{ eyes: 'open', mouth: surprised ? 'open' : 'grin', lookX: -16, lean: -6 }}
          />
        </svg>
      ) : null}
      <AbsoluteFill style={zoomed}>
        <Table peas={beat.peas} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
