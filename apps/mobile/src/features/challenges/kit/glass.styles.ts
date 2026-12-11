import { fixedColors, withAlpha } from '@fibermax/design-system';

const white = (alpha: number) => withAlpha(fixedColors.white, alpha);

export function glassShadow(ink: string) {
  return [
    { offsetX: 0, offsetY: 1, blurRadius: 0, color: white(0.9), inset: true },
    { offsetX: 0, offsetY: -1, blurRadius: 0, color: white(0.25), inset: true },
    { offsetX: 0, offsetY: 12, blurRadius: 32, color: withAlpha(ink, 0.14) },
    { offsetX: 0, offsetY: 1, blurRadius: 3, color: withAlpha(ink, 0.08) },
  ];
}
