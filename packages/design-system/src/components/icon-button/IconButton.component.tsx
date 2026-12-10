import { Icon } from '../../icons';
import type { IconName } from '../../icons';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, radius } from '../../tokens';
import type { ControlHeightToken } from '../../tokens';
import { controlColors, controlMetrics, fillColor } from '../control-style';
import type { ControlVariant } from '../control-style';

export type IconButtonProps = {
  icon: IconName;
  accessibilityLabel: string;
  onPress?: () => void;
  variant?: ControlVariant;
  size?: ControlHeightToken;
  disabled?: boolean;
  accessibilityHint?: string;
};

export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  variant = 'secondary',
  size = 'regular',
  disabled = false,
  accessibilityHint,
}: IconButtonProps) {
  const { color } = useTheme();
  const tone = controlColors(variant, disabled);
  const diameter = controlHeight[size];
  return (
    <Pressable
      feedback="icon"
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      style={{
        width: diameter,
        height: diameter,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        backgroundColor: fillColor(color, tone.container),
      }}
    >
      <Icon name={icon} size={controlMetrics[size].icon} color={tone.content} weight="semibold" />
    </Pressable>
  );
}
