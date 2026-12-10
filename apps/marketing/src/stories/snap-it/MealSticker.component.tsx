import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import type { CSSProperties } from 'react';
import { useId } from 'react';
import { Img, staticFile } from 'remotion';
import { brandColors } from '../../shared/brand';
import type { BlobShape, Meal } from './meals.data';
import { photoUnits } from './meals.data';
import { clamp01 } from './motion.utils';

type MealStickerProps = {
  meal: Meal;
  size: number;
  lift: number;
  sheen?: number;
  style?: CSSProperties;
};

const cutMargin = 8;
const borderWidth = 26;

function BlobClip({ id, blobs, grow }: { id: string; blobs: readonly BlobShape[]; grow: number }) {
  return (
    <clipPath id={id} clipPathUnits="objectBoundingBox">
      {blobs.map((blob) => (
        <ellipse
          key={`${blob.cx}-${blob.cy}`}
          cx={blob.cx / photoUnits}
          cy={blob.cy / photoUnits}
          rx={(blob.rx + grow) / photoUnits}
          ry={(blob.ry + grow) / photoUnits}
          transform={`rotate(${blob.rotate} ${blob.cx / photoUnits} ${blob.cy / photoUnits})`}
        />
      ))}
    </clipPath>
  );
}

const layer: CSSProperties = { position: 'absolute', inset: 0 };

export function StickerSlot({ meal, size }: { meal: Meal; size: number }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const color = brandColors(0);
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <defs>
          <BlobClip id={`${id}slot`} blobs={meal.blobs} grow={cutMargin + borderWidth} />
        </defs>
      </svg>
      <div
        style={{
          ...layer,
          clipPath: `url(#${id}slot)`,
          background: `linear-gradient(170deg, ${withAlpha(color.ink, 0.16)}, ${withAlpha(color.ink, 0.04)} 40%), ${color.tint}`,
        }}
      />
    </div>
  );
}

export function MealSticker({ meal, size, lift, sheen = -1, style }: MealStickerProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const settled = clamp01(lift);
  const ink = brandColors(0).ink;
  const shadow = `drop-shadow(0 ${2 + 8 * settled}px ${3 + 6 * settled}px ${withAlpha(ink, 0.1 + 0.12 * settled)}) drop-shadow(0 ${4 + 56 * settled}px ${6 + 44 * settled}px ${withAlpha(ink, 0.1 + 0.22 * settled)})`;
  const sheenX = -60 + 220 * sheen;
  return (
    <div style={{ position: 'relative', width: size, height: size, filter: shadow, ...style }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <defs>
          <BlobClip id={`${id}food`} blobs={meal.blobs} grow={cutMargin} />
          <BlobClip id={`${id}cut`} blobs={meal.blobs} grow={cutMargin + borderWidth * settled} />
        </defs>
      </svg>
      <div style={{ ...layer, background: fixedColors.white, clipPath: `url(#${id}cut)` }} />
      <Img
        src={staticFile(meal.src)}
        style={{ ...layer, width: size, height: size, clipPath: `url(#${id}food)` }}
      />
      <div
        style={{
          ...layer,
          clipPath: `url(#${id}cut)`,
          background: `linear-gradient(115deg, transparent ${sheenX}%, ${withAlpha(fixedColors.white, 0.7)} ${sheenX + 10}%, transparent ${sheenX + 20}%)`,
        }}
      />
    </div>
  );
}
