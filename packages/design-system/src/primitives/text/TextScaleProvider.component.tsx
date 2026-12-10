import type { ReactNode } from 'react';
import { TextScaleContext } from './text-scale.context';

type TextScaleProviderProps = {
  fontScale: number;
  children: ReactNode;
};

export function TextScaleProvider({ fontScale, children }: TextScaleProviderProps) {
  return <TextScaleContext value={fontScale}>{children}</TextScaleContext>;
}
