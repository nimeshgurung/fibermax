import { withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { videoFormat } from '../../shared/format';
import { Person, span, setColors, type SetColors } from '../../shared/film';
import { Held } from './Held.component';
import { mover, neighbour } from './props.utils';

type DoorwayProps = { frame: number; palette: PaletteName };

export const doorPerson = { x: 400, y: 1880, scale: 1.7 };

const OPEN_AT = 36;

function Bowl({ c, palette }: { c: SetColors; palette: PaletteName }) {
  return (
    <g>
      <g transform="translate(-24 -36)">
        <Held food="lentils" family={5} palette={palette} size={56} />
      </g>
      <g transform="translate(22 -30)">
        <Held food="broccoli" family={2} palette={palette} size={50} />
      </g>
      <path
        d="M-70 -20 L70 -20 Q60 50 0 52 Q-60 50 -70 -20 Z"
        fill={c.plate}
        stroke={c.soft}
        strokeWidth={6}
      />
    </g>
  );
}

function Doors({ c, open }: { c: SetColors; open: number }) {
  return (
    <g>
      <rect x={660} y={860} width={340} height={900} rx={14} fill={withAlpha(c.dark, 0.85)} />
      <rect
        x={660}
        y={860}
        width={340 * (1 - open * 0.82)}
        height={900}
        rx={14}
        fill={c.cloth(2)}
      />
      <circle cx={660 + 300 * (1 - open * 0.82)} cy={1330} r={14} fill={c.metal} />
      <rect x={640} y={840} width={380} height={30} rx={8} fill={c.wallDeep} />
    </g>
  );
}

export function Doorway({ frame, palette }: DoorwayProps) {
  const c = setColors(palette);
  const { width, height } = videoFormat;
  const open = span(frame, OPEN_AT, OPEN_AT + 14);
  const knock = frame < OPEN_AT ? Math.abs(Math.sin(frame / 3)) * 26 : 0;
  return (
    <AbsoluteFill style={{ background: c.wall }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <rect x={0} y={1760} width={width} height={height - 1760} fill={c.floor} />
        <Doors c={c} open={open} />
        {open > 0.5 ? (
          <Person
            x={830}
            y={1880}
            scale={1.6}
            look={neighbour(c)}
            pose={{
              mouth: 'grin',
              eyes: frame > OPEN_AT + 30 ? 'happy' : 'open',
              armR: { shoulder: 150, elbow: 30 },
            }}
          />
        ) : null}
        <Person
          {...doorPerson}
          look={mover(c)}
          pose={{
            mouth: 'smile',
            lookX: 18,
            armL: { x: 30, y: -300 },
            armR: open > 0.5 ? { x: 50, y: -290 } : { x: 150 + knock, y: -420 },
          }}
          holdL={<Bowl c={c} palette={palette} />}
        />
      </svg>
    </AbsoluteFill>
  );
}
