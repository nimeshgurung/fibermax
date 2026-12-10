import { createContext, use } from 'react';

type KeepInView = (top: number, height: number) => void;

export type OutsidePress = (() => void) | null;

export type PlanSurface = {
  keepInView: KeepInView;
  onOutsidePress: (handler: OutsidePress) => void;
  markInside: () => boolean;
};

const detached: PlanSurface = {
  keepInView: () => undefined,
  onOutsidePress: () => undefined,
  markInside: () => false,
};

export const PlanSurfaceContext = createContext<PlanSurface>(detached);

export const usePlanSurface = () => use(PlanSurfaceContext);
