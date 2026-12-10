import { defaultPaletteName, familyColor, palettes } from '@fibermax/design-system/tokens';
import { interpolate } from 'remotion';
import { maxLayout, meals } from './timeline.constants';

const palette = palettes[defaultPaletteName];
const dropCount = 14;
const splashLength = 26;

const drops = Array.from({ length: dropCount }, (_, index) => ({
  angle: (index / dropCount) * Math.PI * 2 + (index % 3) * 0.2,
  reach: 340 + ((index * 97) % 220),
  size: 22 + ((index * 13) % 26),
  color: familyColor(palette, index, 1),
}));

export function Splash({ frame }: { frame: number }) {
  const meal = meals.find((cue) => frame >= cue.eat && frame < cue.eat + splashLength);
  if (!meal) return null;
  const t = (frame - meal.eat) / splashLength;
  const travel = 1 - (1 - t) ** 3;
  const fade = interpolate(t, [0, 0.6, 1], [1, 0.9, 0]);
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {drops.map((drop) => (
        <circle
          key={drop.angle}
          cx={maxLayout.centerX + Math.cos(drop.angle) * drop.reach * travel}
          cy={maxLayout.belly - 80 + Math.sin(drop.angle) * drop.reach * travel + 160 * t * t}
          r={drop.size * (1 - 0.6 * t)}
          fill={drop.color}
          opacity={fade}
        />
      ))}
    </svg>
  );
}
