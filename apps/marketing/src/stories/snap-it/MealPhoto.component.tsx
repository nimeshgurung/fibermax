import { withAlpha } from '@fibermax/design-system/tokens';
import { Img, staticFile } from 'remotion';
import { brandColors } from '../../shared/brand';
import type { Meal } from './meals.data';
import { photoUnits } from './meals.data';

type MealPhotoProps = {
  meal: Meal;
  size: number;
  shape: 'plate' | 'photo';
};

function photoGeometry(meal: Meal, size: number, shape: MealPhotoProps['shape']) {
  const unit = size / photoUnits;
  const { cx, cy, r } = meal.plate;
  const plate = { box: 2 * r * unit, radius: '50%', left: -(cx - r) * unit, top: -(cy - r) * unit };
  const photo = { box: size, radius: '64px', left: 0, top: 0 };
  return shape === 'plate' ? plate : photo;
}

export function MealPhoto({ meal, size, shape }: MealPhotoProps) {
  const { box, radius, left, top } = photoGeometry(meal, size, shape);
  const shadow = withAlpha(brandColors(0).ink, 0.16);
  return (
    <div
      style={{
        position: 'relative',
        width: box,
        height: box,
        borderRadius: radius,
        overflow: 'hidden',
        boxShadow: `0 24px 60px ${shadow}`,
      }}
    >
      <Img
        src={staticFile(meal.src)}
        style={{ position: 'absolute', width: size, height: size, left, top }}
      />
    </div>
  );
}
