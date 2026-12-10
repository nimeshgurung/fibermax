import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { brandFont } from '../../shared/brand';
import type { SetColors } from '../../shared/film';

type CalendarProps = {
  day: string;
  prev: string;
  flip: number;
  look: { c: SetColors; accent: string; x: number; y: number; scale: number };
};

const W = 300;
const H = 340;

function Page({ day, look }: { day: string; look: CalendarProps['look'] }) {
  const size = day.length > 7 ? 44 : 54;
  return (
    <g>
      <rect width={W} height={H} rx={26} fill={fixedColors.white} />
      <path
        d={`M0 26 Q0 0 26 0 L${W - 26} 0 Q${W} 0 ${W} 26 L${W} 96 L0 96 Z`}
        fill={look.accent}
      />
      <text
        x={W / 2}
        y={70}
        textAnchor="middle"
        fontFamily={brandFont}
        fontWeight={900}
        fontSize={size}
        fill={fixedColors.white}
      >
        {day}
      </text>
      {[0, 1, 2, 3].flatMap((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={30 + col * 50}
            y={124 + row * 52}
            width={36}
            height={36}
            rx={8}
            fill={withAlpha(look.c.soft, row === 0 && col === 0 ? 0.9 : 0.25)}
          />
        )),
      )}
    </g>
  );
}

export function Calendar({ day, prev, flip, look }: CalendarProps) {
  return (
    <g transform={`translate(${look.x} ${look.y}) scale(${look.scale})`}>
      <rect x={8} y={14} width={W} height={H} rx={26} fill={look.c.shadow} />
      <Page day={day} look={look} />
      {flip < 1 ? (
        <g transform={`scale(1 ${1 - flip})`} opacity={1 - flip * 0.4}>
          <Page day={prev} look={look} />
        </g>
      ) : null}
      {[70, W - 70].map((x) => (
        <rect key={x} x={x - 9} y={-22} width={18} height={44} rx={9} fill={look.c.dark} />
      ))}
    </g>
  );
}
