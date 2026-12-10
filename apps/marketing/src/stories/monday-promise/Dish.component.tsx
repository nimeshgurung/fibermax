import { fixedColors, hsl } from '@fibermax/design-system/tokens';
import type { SetColors } from '../../shared/film';
import type { Dish as DishKind } from './timeline.data';

const pasta = hsl(42, 82, 70);
const sauce = hsl(8, 70, 56);
const toast = hsl(32, 60, 62);
const crumb = hsl(40, 70, 84);
const cereal = hsl(36, 70, 72);

function Bowl({ c, fill }: { c: SetColors; fill: string }) {
  return (
    <g>
      <ellipse cx={0} cy={-6} rx={130} ry={30} fill={fill} />
      <path
        d="M-140 -10 Q-130 80 0 84 Q130 80 140 -10 Z"
        fill={c.plate}
        stroke={c.soft}
        strokeWidth={6}
      />
    </g>
  );
}

export function Dish({ kind, c }: { kind: DishKind; c: SetColors }) {
  if (kind === 'pasta') {
    return (
      <g>
        <Bowl c={c} fill={sauce} />
        {[-70, -20, 30, 80].map((x) => (
          <path
            key={x}
            d={`M${x - 26} -16 q13 -26 26 0 t26 0`}
            fill="none"
            stroke={pasta}
            strokeWidth={12}
            strokeLinecap="round"
          />
        ))}
      </g>
    );
  }
  if (kind === 'bowl') return <Bowl c={c} fill={cereal} />;
  if (kind === 'toast') {
    return (
      <g>
        <ellipse cx={0} cy={20} rx={160} ry={34} fill={c.plate} stroke={c.soft} strokeWidth={6} />
        <rect x={-80} y={-40} width={160} height={60} rx={22} fill={toast} />
        <rect x={-66} y={-30} width={132} height={40} rx={16} fill={crumb} />
      </g>
    );
  }
  if (kind === 'pan') {
    return (
      <g>
        <rect x={130} y={-10} width={150} height={24} rx={12} fill={c.dark} />
        <ellipse cx={0} cy={0} rx={150} ry={36} fill={sauce} />
        <path d="M-150 0 Q-146 70 0 74 Q146 70 150 0" fill={c.dark} />
      </g>
    );
  }
  return (
    <ellipse
      cx={0}
      cy={20}
      rx={150}
      ry={32}
      fill={fixedColors.white}
      stroke={c.soft}
      strokeWidth={6}
    />
  );
}
