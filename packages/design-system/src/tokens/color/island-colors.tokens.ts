export const islandColors = {
  surface: '#07050A',
  raised: '#1C1A1F',
  onAccent: '#0D0910',
  avatarGround: '#141018',
  shadow: '#08040C',
} as const;

export const plantColours = {
  green: '#4FAF5B',
  red: '#E0524C',
  orange: '#EF953B',
  yellow: '#EDC33F',
  purple: '#8A55C2',
  brown: '#A9825A',
} as const;

export type PlantColour = keyof typeof plantColours;
