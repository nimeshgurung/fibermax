import type { ReactNode } from 'react';
import { useOverlayStyle } from './scene-layer.context';

export function Overlay({ children }: { children: ReactNode }) {
  return <div style={useOverlayStyle()}>{children}</div>;
}
