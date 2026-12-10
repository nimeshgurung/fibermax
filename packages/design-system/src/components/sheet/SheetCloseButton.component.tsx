import { Icon } from '../../icons';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, radius } from '../../tokens';

type SheetCloseButtonProps = {
  label: string;
  onPress: () => void;
};

export function SheetCloseButton({ label, onPress }: SheetCloseButtonProps) {
  const { color } = useTheme();
  return (
    <Pressable
      feedback="icon"
      onPress={onPress}
      accessibilityLabel={label}
      style={{
        width: controlHeight.compact,
        height: controlHeight.compact,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        backgroundColor: color.surfaceVariant,
      }}
    >
      <Icon name="close" size="sm" color="text" />
    </Pressable>
  );
}
