export type ColonySlot = { u: number; v: number };

export type ColonyZone = {
  left: number;
  right: number;
  top: number;
  bottom: number;
  floor: number;
  arch: number;
};

export type ColonyBurst = { x: number; y: number };

export type ColonyRgb = readonly [number, number, number];
