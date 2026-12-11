import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { sway } from '../../shared/storybook';

type SteamProps = { x: number; y: number; frame: number; strength: number };

const wisps = [
  { id: 'left', dx: -46, height: 110, phase: 0 },
  { id: 'mid', dx: 4, height: 150, phase: 23 },
  { id: 'right', dx: 52, height: 100, phase: 47 },
] as const;

export function Steam({ x, y, frame, strength }: SteamProps) {
  if (strength <= 0) return null;
  return (
    <svg
      width={300}
      height={300}
      viewBox="-150 -260 300 300"
      style={{
        position: 'absolute',
        left: x - 150,
        top: y - 260,
        opacity: strength,
        filter: 'blur(7px)',
        overflow: 'visible',
      }}
    >
      {wisps.map((wisp) => {
        const bend = 26 * sway(frame, 9, wisp.phase);
        const rise = 12 * sway(frame, 13, wisp.phase);
        const top = -wisp.height - rise;
        return (
          <path
            key={wisp.id}
            d={`M ${wisp.dx} 0 C ${wisp.dx + bend} ${top * 0.3}, ${wisp.dx - bend} ${top * 0.65}, ${wisp.dx + bend * 0.5} ${top}`}
            fill="none"
            stroke={withAlpha(fixedColors.white, 0.6)}
            strokeWidth={13}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}
