import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { Person, setColors, type PersonPose } from '../../shared/film';
import { videoFormat } from '../../shared/format';
import { room } from './bedtime-colors.utils';
import { family } from './family.utils';
import { PictureBook } from './PictureBook.component';

type BedroomProps = { frame: number; palette: PaletteName; open: number; refusing: boolean };

const bookCentre = { x: 470, y: 1300 };
const ZOOM = { scale: 1.4, x: 540, y: 1500, drop: 120 };
const zoomed = {
  transform: `translateY(${ZOOM.drop}px) scale(${ZOOM.scale})`,
  transformOrigin: `${ZOOM.x}px ${ZOOM.y}px`,
};

export const pageCentre = {
  x: ZOOM.x + (635 - ZOOM.x) * ZOOM.scale,
  y: ZOOM.y + (1300 - ZOOM.y) * ZOOM.scale + ZOOM.drop,
};

function Walls() {
  const { width } = videoFormat;
  return (
    <g>
      <rect x={620} y={180} width={400} height={700} rx={20} fill={room.curtainDeep} />
      <path d="M620 180 Q700 520 650 880 L800 880 Q760 520 820 180Z" fill={room.curtain} />
      <path d="M1020 180 Q940 520 990 880 L840 880 Q880 520 820 180Z" fill={room.curtain} />
      <rect x={600} y={160} width={440} height={26} rx={13} fill={room.woodDeep} />
      <rect
        x={110}
        y={330}
        width={260}
        height={210}
        rx={14}
        fill={room.paper}
        stroke={room.wood}
        strokeWidth={14}
      />
      <path
        d="M240 370 l20 50 52 4 -40 32 14 52 -46 -30 -46 30 14 -52 -40 -32 52 -4z"
        fill={room.lamp}
      />
      <rect x={0} y={1060} width={width} height={10} fill={room.creamDeep} />
    </g>
  );
}

function Bed() {
  const { width, height } = videoFormat;
  return (
    <g>
      <rect x={600} y={1000} width={500} height={520} rx={60} fill={room.wood} />
      <rect x={650} y={1260} width={380} height={140} rx={60} fill={room.pillow} />
      <rect x={-20} y={1450} width={width + 40} height={height - 1450} fill={room.woodDeep} />
    </g>
  );
}

export function Bedroom({ frame, palette, open, refusing }: BedroomProps) {
  const c = setColors(palette);
  const { width, height } = videoFormat;
  const people = family(palette);
  const talking = Math.sin(frame / 3) > 0 ? 'open' : 'smile';
  const parentPose: Partial<PersonPose> = refusing
    ? {
        sitting: true,
        eyes: 'open',
        mouth: 'smile',
        lookX: 16,
        armL: { x: -40, y: -215 },
        armR: { x: 150, y: -215 },
      }
    : {
        sitting: true,
        eyes: 'down',
        mouth: open > 0.5 ? talking : 'smile',
        lookX: 10,
        armL: { x: -40, y: -215 },
        armR: { x: 150, y: -215 },
      };
  const childPose: Partial<PersonPose> = refusing
    ? {
        sitting: true,
        eyes: 'open',
        mouth: 'flat',
        lookX: 18,
        lean: 6,
        armL: { x: 46, y: -282 },
        armR: { x: -46, y: -296 },
      }
    : { sitting: true, eyes: 'down', mouth: 'smile', lookX: -16, lean: -6 };
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(70% 45% at 22% 30%, ${room.glow} 0%, ${room.glowSoft} 100%), ${room.cream}`,
      }}
    >
      <AbsoluteFill style={zoomed}>
        <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
          <Walls />
          <Bed />
          <Person x={800} y={1560} scale={1.1} look={people.child} pose={childPose} />
          <path
            d={`M560 1400 Q820 1360 1100 1390 L1100 ${height} L560 ${height}Z`}
            fill={c.cloth(2)}
          />
          <path
            d="M560 1400 Q820 1360 1100 1390"
            fill="none"
            stroke={room.pillow}
            strokeWidth={22}
          />
          <Person x={380} y={1770} scale={1.55} look={people.parent} pose={parentPose} />
        </svg>
        <PictureBook centre={bookCentre} open={open} palette={palette} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
