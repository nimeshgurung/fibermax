import type { ControlHeightToken } from '../../tokens';
import { controlColors, controlMetrics } from '../control-style';
import type { ControlVariant } from '../control-style';

type ButtonStateOptions = {
  variant?: ControlVariant;
  disabled?: boolean;
  loading?: boolean;
};

type InlineButtonOptions = ButtonStateOptions & {
  size?: ControlHeightToken;
  fullWidth?: boolean;
};

export function actionColors(variant: ControlVariant, disabled: boolean) {
  if (variant === 'plain' && !disabled) {
    return { container: 'surfaceRaised', content: 'textAccent' } as const;
  }
  return controlColors(variant, disabled);
}

export function inlineButtonAppearance({
  variant = 'primary',
  size = 'regular',
  disabled = false,
  loading = false,
  fullWidth = false,
}: InlineButtonOptions) {
  return {
    variant,
    size,
    busy: loading,
    inactive: disabled || loading,
    tone: controlColors(variant, disabled),
    metrics: controlMetrics[size],
    alignSelf: fullWidth ? 'stretch' : 'flex-start',
    labelOpacity: loading ? 0 : 1,
  } as const;
}

export function actionButtonAppearance({
  variant = 'primary',
  disabled = false,
  loading = false,
}: ButtonStateOptions) {
  return {
    busy: loading,
    inactive: disabled || loading,
    tone: actionColors(variant, disabled),
    caption: disabled ? 'textDisabled' : 'text',
    elevation: disabled ? 'flat' : 'floating',
  } as const;
}
