import { createContext, use, type CSSProperties } from 'react';
import type { View } from './Room.component';

export type AnchorProbe = { view?: View };

type SceneLayer =
  | { mode: 'full' }
  | { mode: 'probe'; probe: AnchorProbe }
  | { mode: 'plate'; anchor: View }
  | { mode: 'clip'; anchor: View; src: string; rate: number };

export const SceneLayerContext = createContext<SceneLayer>({ mode: 'full' });

export function useSceneLayer(): SceneLayer {
  return use(SceneLayerContext);
}

export function useOverlayStyle(): CSSProperties {
  const { mode } = useSceneLayer();
  if (mode === 'clip') return { visibility: 'visible' };
  if (mode === 'full') return {};
  return { visibility: 'hidden' };
}
