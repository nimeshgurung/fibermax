export const iconArtColor = {
  leaf: '#4FAF5B',
  stem: '#3E8E49',
  beanGreen: '#4FAF5B',
  beanRed: '#E0524C',
  beanYellow: '#EDC33F',
} as const;

export type IconArtColor = keyof typeof iconArtColor;
