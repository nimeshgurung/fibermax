import { hapticForInteraction } from '../../interactions';
import type { HapticName } from '../../interactions';
import type { ControlVariant } from '../control-style';

export const variantHaptic: Readonly<Record<ControlVariant, HapticName | undefined>> = {
  primary: hapticForInteraction.primaryAction,
  secondary: undefined,
  tinted: undefined,
  plain: undefined,
};
