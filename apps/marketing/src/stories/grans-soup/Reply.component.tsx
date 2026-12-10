import { fixedColors, hsl, withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { videoFormat } from '../../shared/format';
import { Person, pop, setColors } from '../../shared/film';
import { Bowl } from './Bowl.component';
import { gran } from './people.data';
import { beats } from './timeline.data';

type ReplyProps = { frame: number; palette: PaletteName };

const heart = hsl(352, 78, 62);
const HEART = 'M0 30 C-46 0 -40 -38 0 -18 C40 -38 46 0 0 30 Z';
const HEARTS = [0, 1, 2, 3, 4];

export function Reply({ frame, palette }: ReplyProps) {
  const c = setColors(palette);
  const { width, height } = videoFormat;
  const sent = pop(frame, beats.reply);
  return (
    <AbsoluteFill style={{ background: c.wallDeep }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <rect x={110} y={560} width={860} height={1500} rx={90} fill={c.dark} />
        <rect x={140} y={590} width={800} height={1440} rx={66} fill={c.wall} />
        <rect x={140} y={590} width={800} height={150} rx={66} fill={c.paper} />
        <clipPath id="gran-avatar">
          <circle cx={240} cy={665} r={50} />
        </clipPath>
        <g clipPath="url(#gran-avatar)">
          <rect x={180} y={600} width={120} height={120} fill={c.wallDeep} />
          <Person x={240} y={895} scale={0.42} look={gran(c)} pose={{ mouth: 'grin' }} />
        </g>
        <text x={320} y={685} fontSize={52} fontWeight={800} fill={c.ink} fontFamily="Figtree">
          Gran
        </text>
        <g transform={`translate(640 ${1000 - (1 - sent) * 40})`} opacity={sent}>
          <rect x={-250} y={-200} width={500} height={400} rx={50} fill={c.cloth(4)} />
          <rect x={-226} y={-176} width={452} height={352} rx={34} fill={c.paper} />
          <g transform="translate(0 30)">
            <Bowl c={c} scale={1.5} />
          </g>
        </g>
        <g transform="translate(140 0)">
          <rect
            x={30}
            y={1290}
            width={600}
            height={170}
            rx={60}
            fill={fixedColors.white}
            opacity={pop(frame, beats.hearts - 4)}
          />
          {HEARTS.map((i) => {
            const grow = pop(frame, beats.hearts + i * 5, 14);
            return (
              <path
                key={`heart-${i}`}
                d={HEART}
                fill={heart}
                transform={`translate(${115 + i * 108} 1378) scale(${grow * 1.3})`}
              />
            );
          })}
        </g>
        <rect x={140} y={1880} width={800} height={150} fill={withAlpha(c.paper, 0.8)} />
      </svg>
    </AbsoluteFill>
  );
}
