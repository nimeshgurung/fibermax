import { Icon } from '../../icons';
import type { IconName } from '../../icons';
import { hapticForInteraction } from '../../interactions';
import { Pressable, Text } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, radius, size, space } from '../../tokens';
import { chipColors, chipLeadingIcon } from './chip.utils';

export type ChipProps = {
  label: string;
  selected: boolean;
  onSelectedChange: (selected: boolean) => void;
  icon?: IconName;
  disabled?: boolean;
};

export function Chip({ label, selected, onSelectedChange, icon, disabled = false }: ChipProps) {
  const { color } = useTheme();
  const tone = chipColors(selected, disabled);
  const leading = chipLeadingIcon(selected, icon);
  return (
    <Pressable
      haptic={hapticForInteraction.selectionChange}
      disabled={disabled}
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={() => {
        onSelectedChange(!selected);
      }}
      style={{
        minHeight: controlHeight.compact,
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.xxs,
        paddingLeft: leading ? space.sm : space.md,
        paddingRight: space.md,
        borderRadius: radius.full,
        borderWidth: size.border,
        borderColor: color[tone.border],
        backgroundColor: color[tone.container],
      }}
    >
      {leading ? <Icon name={leading} size="sm" color={tone.content} weight="bold" /> : null}
      <Text variant="subheadline" color={tone.content}>
        {label}
      </Text>
    </Pressable>
  );
}
