import { fixedColors, withAlpha } from '@fibermax/design-system';

const PILL_FILL = 0.7;

export function glassShadow(ink: string) {
  return [
    {
      offsetX: 0,
      offsetY: 1,
      blurRadius: 0,
      color: withAlpha(fixedColors.white, 0.9),
      inset: true,
    },
    {
      offsetX: 0,
      offsetY: -1,
      blurRadius: 0,
      color: withAlpha(fixedColors.white, 0.25),
      inset: true,
    },
    {
      offsetX: 0,
      offsetY: 0,
      blurRadius: 0,
      spreadDistance: 0.5,
      color: withAlpha(fixedColors.white, 0.55),
      inset: true,
    },
    { offsetX: 0, offsetY: 12, blurRadius: 32, color: withAlpha(ink, 0.14) },
    { offsetX: 0, offsetY: 1, blurRadius: 3, color: withAlpha(ink, 0.08) },
  ];
}

export function glassPill(ink: string) {
  return {
    backgroundColor: withAlpha(fixedColors.white, PILL_FILL),
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 10, color: withAlpha(ink, 0.1) },
      {
        offsetX: 0,
        offsetY: 0,
        blurRadius: 0,
        spreadDistance: 0.5,
        color: withAlpha(fixedColors.white, 0.8),
        inset: true,
      },
    ],
  };
}
