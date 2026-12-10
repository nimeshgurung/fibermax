import { Icon } from '../../icons';
import type { IconName } from '../../icons';
import { hapticForInteraction } from '../../interactions';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, size } from '../../tokens';

type StepButtonProps = {
  icon: IconName;
  enabled: boolean;
  onPress: () => void;
};

export function StepButton({ icon, enabled, onPress }: StepButtonProps) {
  const { color } = useTheme();
  return (
    <Pressable
      feedback="none"
      haptic={hapticForInteraction.selectionChange}
      disabled={!enabled}
      onPress={onPress}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={({ pressed }) => ({
        width: size.touchTarget,
        height: controlHeight.compact,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: pressed ? color.outline : 'transparent',
      })}
    >
      <Icon name={icon} size="md" color={enabled ? 'textAccent' : 'textDisabled'} weight="bold" />
    </Pressable>
  );
}
