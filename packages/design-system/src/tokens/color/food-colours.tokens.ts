export const foodColours = {
  green: '#4FAF5B',
  red: '#E0524C',
  orange: '#EF953B',
  yellow: '#EDC33F',
  purple: '#8A55C2',
  brown: '#A9825A',
  white: '#E3DCCB',
} as const;

export type FoodColourName = keyof typeof foodColours;

export const rewardStar = '#EDB82E';

export const glyphHighlight = 'rgba(255,255,255,0.4)';

export const swatchShine = 'rgba(255,255,255,0.45)';
