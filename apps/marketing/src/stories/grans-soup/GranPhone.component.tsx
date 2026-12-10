import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { Person, type SetColors } from '../../shared/film';
import { gran } from './people.data';

type GranPhoneProps = { c: SetColors; frame: number; x: number; y: number };

export function GranPhone({ c, frame, x, y }: GranPhoneProps) {
  const talk = Math.sin(frame / 3) > 0;
  const point = Math.sin(frame / 8);
  return (
    <g transform={`translate(${x} ${y}) rotate(-6)`}>
      <rect
        x={60}
        y={-250}
        width={150}
        height={250}
        rx={40}
        fill={withAlpha(c.soft, 0.45)}
        stroke={withAlpha(fixedColors.white, 0.8)}
        strokeWidth={6}
      />
      <rect x={-120} y={-420} width={230} height={420} rx={34} fill={c.dark} />
      <clipPath id="gran-screen">
        <rect x={-106} y={-404} width={202} height={388} rx={24} />
      </clipPath>
      <g clipPath="url(#gran-screen)">
        <rect x={-106} y={-404} width={202} height={388} fill={c.wall} />
        <Person
          x={-5}
          y={60}
          scale={0.62}
          look={gran(c)}
          pose={{
            mouth: talk ? 'open' : 'grin',
            eyes: point > 0.6 ? 'happy' : 'open',
            armR: { x: 150 + point * 20, y: -520 - point * 30 },
          }}
        />
      </g>
    </g>
  );
}
