import { Img } from 'remotion';
import { fallPose, type Fall } from './fall.utils';

export type FallingItem = { id: string; src: string; size: number; fall: Fall; grade?: string };

type FallingProps = { items: readonly FallingItem[]; frame: number };

const BLURS = [3, 6, 10, 15, 22, 30] as const;

function blurFilter(blur: number): string | undefined {
  if (blur < 2) return undefined;
  const nearest = BLURS.reduce((best, level) =>
    Math.abs(level - blur) < Math.abs(best - blur) ? level : best,
  );
  return `url(#fall-blur-${nearest})`;
}

export function FallingBlurs() {
  return (
    <svg width={0} height={0} style={{ position: 'absolute' }}>
      <defs>
        {BLURS.map((level) => (
          <filter
            key={level}
            id={`fall-blur-${level}`}
            x="-30%"
            y="-150%"
            width="160%"
            height="400%"
          >
            <feGaussianBlur stdDeviation={`0 ${level}`} />
          </filter>
        ))}
      </defs>
    </svg>
  );
}

export function Falling({ items, frame }: FallingProps) {
  return (
    <>
      {items.map((item) => {
        const pose = fallPose(item.fall, frame);
        if (!pose) return null;
        return (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              left: pose.x - item.size / 2,
              top: pose.y - item.size,
              width: item.size,
              height: item.size,
              filter: blurFilter(pose.blur),
            }}
          >
            <Img
              src={item.src}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: '50% 100%',
                transformOrigin: '50% 70%',
                transform: `rotate(${pose.turn}deg)`,
                filter: item.grade,
              }}
            />
          </div>
        );
      })}
    </>
  );
}
