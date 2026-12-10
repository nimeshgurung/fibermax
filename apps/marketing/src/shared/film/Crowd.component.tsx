import {
  familyColors,
  fixedColors,
  palettes,
  type PaletteName,
} from '@fibermax/design-system/tokens';
import { videoFormat } from '../format';
import { Microbe } from '../microbes';
import { pop } from './timing.utils';

export type Member = {
  x: number;
  y: number;
  shape: number;
  family: number;
  arrive?: number;
  size?: number;
  angle?: number;
};

type CrowdProps = {
  members: readonly Member[];
  frame: number;
  mood: number;
  palette: PaletteName;
  cheer?: number;
  sleepy?: number;
};

function Face({ x, y, sleepy, ink }: { x: number; y: number; sleepy: number; ink: string }) {
  if (sleepy > 0.5) {
    return (
      <g stroke={ink} strokeWidth={3} strokeLinecap="round" fill="none">
        <path d={`M${x - 13} ${y} q5 4 10 0`} />
        <path d={`M${x + 3} ${y} q5 4 10 0`} />
      </g>
    );
  }
  return (
    <g>
      {[-8, 8].map((dx) => (
        <g key={dx}>
          <circle cx={x + dx} cy={y} r={7} fill={fixedColors.white} />
          <circle cx={x + dx + 1} cy={y + 1} r={3.6} fill={ink} />
        </g>
      ))}
    </g>
  );
}

export function Crowd({ members, frame, mood, palette, cheer = 0, sleepy = 0 }: CrowdProps) {
  const { families, nonPlant } = familyColors(palettes[palette], mood);
  const { width, height } = videoFormat;
  return (
    <svg
      width={width}
      height={height}
      style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
    >
      {members.map((member, index) => {
        const grow = member.arrive === undefined ? 1 : pop(frame, member.arrive);
        if (grow <= 0) return null;
        const swatch =
          mood < 0.2 ? nonPlant : (families[member.family % families.length] ?? nonPlant);
        const phase = frame / 9 + index * 1.7;
        const hop = Math.abs(Math.sin(phase)) * 34 * cheer;
        const bob = Math.sin(phase / 2) * 4 * (1 - sleepy);
        const y = member.y - hop + bob + sleepy * 10;
        const size = (member.size ?? 4.6) * grow;
        return (
          <g key={`${member.x}-${member.y}`}>
            <Microbe
              shape={member.shape}
              x={member.x}
              y={y}
              angle={(member.angle ?? 0) + Math.sin(phase) * 8 * cheer}
              scale={size}
              fill={swatch.microbe}
              outline={swatch.microbeOutline}
              opacity={1 - sleepy * 0.35}
            />
            {grow > 0.6 ? (
              <Face x={member.x} y={y - 2} sleepy={sleepy} ink={swatch.microbeOutline} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
