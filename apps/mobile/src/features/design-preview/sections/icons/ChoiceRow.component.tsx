import { Pressable, Text, radius, space, useTheme } from '@fibermax/design-system';
import { View } from 'react-native';

type ChoiceRowProps<Option extends string> = {
  label: string;
  options: readonly Option[];
  value: Option;
  onChange: (option: Option) => void;
};

export function ChoiceRow<Option extends string>({
  label,
  options,
  value,
  onChange,
}: ChoiceRowProps<Option>) {
  const { color } = useTheme();
  return (
    <View style={{ gap: space.xs }}>
      <Text variant="footnote" color="textMuted">
        {label}
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.xs }}>
        {options.map((option) => {
          const chosen = option === value;
          return (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityState={{ selected: chosen }}
              onPress={() => {
                onChange(option);
              }}
              style={{
                paddingHorizontal: space.md,
                paddingVertical: space.xs,
                borderRadius: radius.full,
                backgroundColor: chosen ? color.primaryStrong : color.surfaceVariant,
              }}
            >
              <Text variant="footnote" color={chosen ? 'onPrimary' : 'text'}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
