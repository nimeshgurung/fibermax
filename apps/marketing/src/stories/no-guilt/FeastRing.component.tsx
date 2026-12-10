import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { Img, interpolate, staticFile } from 'remotion';
import { Food } from './Food.component';
import type { StoryLayout } from './layout.utils';
import { popOut } from './motion.utils';
import type { FoodKind } from './story-colors.utils';

type FeastRingProps = { foods: number; plate: number; clock: number; layout: StoryLayout };

const pop = popOut;

const ring: readonly (readonly [FoodKind, number, number, number])[] = [
  ['blueberry', -0.5, -0.4, 0],
  ['leaf', 0.5, -0.42, 30],
  ['bean', -0.56, -0.04, -20],
  ['oat', 0.56, -0.08, 25],
  ['raspberry', 0.2, -0.44, 0],
  ['leaf', -0.2, -0.46, -60],
];

const plates = [
  ['meals/lentils-rice-spinach.png', -0.5, -8],
  ['meals/beans-avocado-sweetcorn.png', 0.5, 9],
] as const;

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

function Plates({ plate, layout }: { plate: number; layout: StoryLayout }) {
  const size = layout.maxSize * 0.36;
  return (
    <>
      {plates.map(([src, side, tilt], index) => {
        const landed = Math.min(1, Math.max(0, plate - index * 0.55));
        if (landed <= 0) return null;
        const drop = interpolate(landed, [0, 1], [-layout.height * 0.5, 0]);
        return (
          <div
            key={src}
            style={{
              position: 'absolute',
              left: layout.centerX + side * layout.maxSize * 0.84 - size / 2,
              top: layout.groundY - size * 0.92 + drop,
              width: size,
              height: size,
              borderRadius: 999,
              border: `${layout.unit * 10}px solid ${fixedColors.white}`,
              boxShadow: `0 ${layout.unit * 18}px ${layout.unit * 36}px ${withAlpha(fixedColors.black, 0.22)}`,
              overflow: 'hidden',
              transform: `rotate(${tilt + (1 - landed) * 30}deg) scale(${interpolate(landed, [0, 1], [1.3, 1])})`,
            }}
          >
            <Img src={staticFile(src)} style={{ width: '100%', height: '100%' }} />
          </div>
        );
      })}
    </>
  );
}

export function FeastRing({ foods, plate, clock, layout }: FeastRingProps) {
  const size = layout.unit * 96;
  return (
    <>
      <Plates plate={plate} layout={layout} />
      {ring.map(([kind, dx, dy, tilt], index) => {
        const appear = interpolate(foods, [index * 0.07, index * 0.07 + 0.4], [0, 1], clamp);
        if (appear <= 0) return null;
        const bob = Math.sin((clock + index * 11) / 14) * 10;
        return (
          <Food
            key={`${kind}-${dx}`}
            kind={kind}
            size={size}
            style={{
              position: 'absolute',
              left: layout.centerX + dx * layout.maxSize - size / 2,
              top: layout.groundY - layout.maxSize * 0.55 + dy * layout.maxSize + bob,
              transform: `scale(${pop(appear)}) rotate(${tilt + bob}deg)`,
            }}
          />
        );
      })}
    </>
  );
}
