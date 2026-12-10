import type { FontWeightToken } from './font-family.tokens';
import type { TypeStyle } from './type-role.utils';

type SceneRole = {
  size: number;
  leading: number;
  weight: FontWeightToken;
  emphasized?: FontWeightToken;
  trackingEm?: number;
  numeric?: boolean;
};

const MAX_GROWTH = 1.6;

const scene = ({
  size,
  leading,
  weight,
  emphasized = 'extrabold',
  trackingEm = 0,
  numeric = false,
}: SceneRole): TypeStyle => ({
  fontSize: size,
  lineHeight: leading,
  letterSpacing: Math.round(size * trackingEm * 1000) / 1000,
  weight,
  emphasizedWeight: emphasized,
  maxFontSize: Math.round(size * MAX_GROWTH),
  heading: false,
  numeric,
});

export const onboardingTypeScale = {
  spokenWords: scene({ size: 31, leading: 40.3, weight: 'extrabold', trackingEm: -0.015 }),
  sceneFigure: scene({ size: 54, leading: 54, weight: 'bold', trackingEm: -0.035, numeric: true }),
  scenePrefix: scene({ size: 22, leading: 22, weight: 'semibold', trackingEm: -0.01 }),
  sceneUnit: scene({ size: 26, leading: 26, weight: 'bold' }),
  sceneCaption: scene({ size: 15, leading: 18, weight: 'bold' }),
  sceneHint: scene({ size: 14, leading: 14, weight: 'bold' }),
  sceneLine: scene({ size: 15.5, leading: 21.7, weight: 'semibold' }),
  sceneAction: scene({ size: 18, leading: 22, weight: 'bold' }),
  sceneQuestion: scene({ size: 22, leading: 25.3, weight: 'bold', trackingEm: -0.01 }),
  sceneBubble: scene({ size: 15, leading: 15, weight: 'bold' }),
  paceName: scene({ size: 17, leading: 18.7, weight: 'bold', trackingEm: -0.005 }),
  paceCount: scene({ size: 13.5, leading: 16.2, weight: 'extrabold' }),
  paceWeeks: scene({ size: 12.5, leading: 16.25, weight: 'semibold' }),
  chipWord: scene({ size: 16, leading: 16, weight: 'extrabold', trackingEm: -0.015 }),
  chipLabel: scene({ size: 16, leading: 16, weight: 'bold' }),
  chipGrams: scene({ size: 14.5, leading: 16, weight: 'bold' }),
  cardTitle: scene({ size: 17.5, leading: 20.13, weight: 'bold' }),
  cardWhy: scene({ size: 13, leading: 17.55, weight: 'semibold' }),
  cardGrams: scene({ size: 21, leading: 21, weight: 'bold', numeric: true }),
  miniTitle: scene({ size: 15.5, leading: 15.5, weight: 'bold' }),
  laterTitle: scene({ size: 31, leading: 32.55, weight: 'bold', trackingEm: -0.02 }),
  habitTitle: scene({ size: 15, leading: 16.5, weight: 'bold' }),
  habitGrams: scene({ size: 16, leading: 16, weight: 'bold', numeric: true }),
  habitLock: scene({ size: 12.5, leading: 12.5, weight: 'extrabold' }),
  usualLine: scene({ size: 15.5, leading: 18.6, weight: 'bold', numeric: true }),
  usualFigure: scene({ size: 19, leading: 19, weight: 'bold', numeric: true }),
} as const satisfies Record<string, TypeStyle>;
