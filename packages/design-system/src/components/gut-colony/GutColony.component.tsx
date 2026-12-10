import { GutColonyCanvas } from './GutColonyCanvas.component';
import type { ColonyInput } from './useColonyPicture.hook';

export type GutColonyProps = ColonyInput;

export function GutColony(props: GutColonyProps) {
  return <GutColonyCanvas {...props} />;
}
