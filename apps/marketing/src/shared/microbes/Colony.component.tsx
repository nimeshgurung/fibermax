import { familyColors, palettes, type PaletteName } from '@fibermax/design-system/tokens';
import { random } from 'remotion';
import { Microbe } from './Microbe.component';

type Box = { x: number; y: number; width: number; height: number };

type ColonyProps = {
  count: number;
  mood: number;
  palette: PaletteName;
  box: Box;
  keepClear?: Box;
  seed: string;
  size?: number;
};

const inside = (x: number, y: number, box: Box | undefined, pad: number) =>
  box !== undefined &&
  x > box.x - pad &&
  x < box.x + box.width + pad &&
  y > box.y - pad &&
  y < box.y + box.height + pad;

type Layout = { count: number; box: Box; keepClear?: Box; seed: string; gap: number };

function spots({ count, box, keepClear, seed, gap }: Layout) {
  const placed: { x: number; y: number }[] = [];
  for (let tries = 0; placed.length < count && tries < count * 80; tries++) {
    const x = box.x + random(`${seed}-x-${tries}`) * box.width;
    const y = box.y + random(`${seed}-y-${tries}`) * box.height;
    const crowded = placed.some((p) => (p.x - x) ** 2 + (p.y - y) ** 2 < gap * gap);
    if (!crowded && !inside(x, y, keepClear, gap / 2)) placed.push({ x, y });
  }
  return placed;
}

export function Colony({ count, mood, palette, box, keepClear, seed, size = 3.4 }: ColonyProps) {
  const { families, nonPlant } = familyColors(palettes[palette], mood);
  const grey = mood < 0.2;
  return (
    <g>
      {spots({ count, box, keepClear, seed, gap: size * 26 }).map((spot, index) => {
        const swatch = grey ? nonPlant : (families[index % families.length] ?? nonPlant);
        const depth = 0.72 + random(`${seed}-z-${index}`) * 0.4;
        return (
          <Microbe
            key={`${spot.x}-${spot.y}`}
            shape={grey ? index % 2 : index}
            x={spot.x}
            y={spot.y}
            angle={random(`${seed}-a-${index}`) * 360}
            scale={size * depth}
            fill={swatch.microbe}
            outline={swatch.microbeOutline}
            opacity={depth < 0.9 ? 0.8 : 1}
          />
        );
      })}
    </g>
  );
}
