import { Pressable, Text, radius, size, space, useTheme } from '@fibermax/design-system';

type PreviewButtonProps = {
  label: string;
  onPress: () => void;
  selected?: boolean;
};

export function PreviewButton({ label, onPress, selected = false }: PreviewButtonProps) {
  const { color } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{
        minHeight: size.touchTarget,
        justifyContent: 'center',
        paddingHorizontal: space.lg,
        borderRadius: radius.full,
        backgroundColor: selected ? color.primaryStrong : color.surfaceVariant,
      }}
    >
      <Text variant="callout" color={selected ? 'onPrimary' : 'primaryStrong'}>
        {label}
      </Text>
    </Pressable>
  );
}
