export type Art = { src: string; w: number; h: number; ax: number; ay: number };

export type Place = {
  x: number;
  y: number;
  scale: number;
  turn?: number;
  sx?: number;
  sy?: number;
  opacity?: number;
};

export type Pose = { art: Art; from: number; fade?: number };
