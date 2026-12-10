import type { IconName } from '../../icons';
import type { ControlHeightToken } from '../../tokens';
import type { ControlVariant } from '../control-style';

type ButtonBaseProps = {
  label: string;
  onPress?: () => void;
  variant?: ControlVariant;
  disabled?: boolean;
  loading?: boolean;
  accessibilityHint?: string;
};

export type InlineButtonProps = ButtonBaseProps & {
  size?: ControlHeightToken;
  icon?: IconName;
  fullWidth?: boolean;
};

export type ActionButtonProps = ButtonBaseProps & {
  size: 'action';
  icon: IconName;
};

export type ButtonProps = InlineButtonProps | ActionButtonProps;
