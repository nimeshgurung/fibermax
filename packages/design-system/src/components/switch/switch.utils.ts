import type { SwitchGeometry } from './switch.constants';

type KnobFrame = {
  width: number;
  offset: number;
};

export function switchKnobFrame(
  onProgress: number,
  pressProgress: number,
  geometry: SwitchGeometry,
): KnobFrame {
  'worklet';
  const stretch = geometry.stretch * pressProgress;
  return {
    width: geometry.knobSize + stretch,
    offset: (geometry.travel - stretch) * onProgress,
  };
}

export function switchAppearance(disabled: boolean) {
  return {
    onTrack: disabled ? 'primaryContainer' : 'primaryStrong',
    knobElevation: disabled ? 'flat' : 'low',
  } as const;
}
