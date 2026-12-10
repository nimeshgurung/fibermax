import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { interpolate } from 'remotion';
import { Food } from './Food.component';
import type { StoryLayout } from './layout.utils';
import { easeOut as flyOut } from './motion.utils';
import type { FoodKind } from './story-colors.utils';

type BurstProps = { burst: number; layout: StoryLayout };

const kinds: readonly FoodKind[] = ['blueberry', 'leaf', 'raspberry', 'bean', 'oat', 'leaf'];
const count = 16;

export function Burst({ burst, layout }: BurstProps) {
  if (burst <= 0 || burst >= 1) return null;
  const originX = layout.centerX;
  const originY = layout.groundY - layout.maxSize * 0.45;
  const reach = layout.maxSize * 0.95;
  const ringSize = interpolate(burst, [0, 0.5], [0, layout.maxSize * 2.4], {
    extrapolateRight: 'clamp',
    easing: flyOut,
  });
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: originX - ringSize / 2,
          top: originY - ringSize / 2,
          width: ringSize,
          height: ringSize,
          borderRadius: 999,
          border: `${layout.unit * 14}px solid ${withAlpha(fixedColors.white, 0.8)}`,
          opacity: interpolate(burst, [0, 0.45], [1, 0], { extrapolateRight: 'clamp' }),
        }}
      />
      {Array.from({ length: count }, (_, index) => {
        const angle = (index / count) * Math.PI * 2 + (index % 2) * 0.2;
        const distance = reach * (0.75 + (index % 3) * 0.18) * flyOut(burst);
        const fall = burst ** 2 * layout.maxSize * 0.5;
        const size = layout.unit * (index % 3 === 0 ? 92 : 70);
        return (
          <Food
            key={index}
            kind={kinds[index % kinds.length] ?? 'blueberry'}
            size={size}
            style={{
              position: 'absolute',
              left: originX + Math.cos(angle) * distance - size / 2,
              top: originY + Math.sin(angle) * distance * 0.9 + fall - size / 2,
              opacity: interpolate(burst, [0, 0.08, 0.75, 1], [0, 1, 1, 0]),
              transform: `rotate(${index * 40 + burst * 300}deg) scale(${interpolate(burst, [0, 0.15, 1], [0.3, 1.1, 0.8])})`,
            }}
          />
        );
      })}
    </>
  );
}
