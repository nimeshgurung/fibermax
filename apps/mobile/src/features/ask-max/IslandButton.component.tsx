import {
  Pressable,
  Text,
  controlHeight,
  fixedColors,
  radius,
  space,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';

const QUIET_FILL = 0.13;

type IslandButtonProps = {
  label: string;
  onPress: () => void;
  primary?: boolean;
};

export function IslandButton({ label, onPress, primary = false }: IslandButtonProps) {
  const { color } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={label}
      style={{
        minHeight: controlHeight.regular,
        justifyContent: 'center',
        paddingHorizontal: space.lg,
        paddingVertical: space.sm,
        borderRadius: radius.lg,
        backgroundColor: primary ? color.primary : withAlpha(fixedColors.white, QUIET_FILL),
      }}
    >
      <Text variant="callout" emphasized ink={primary ? color.onPrimary : fixedColors.white}>
        {label}
      </Text>
    </Pressable>
  );
}
