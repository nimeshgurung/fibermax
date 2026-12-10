import { Numeral, Text, radius, space, useTextScale, useTheme } from '@fibermax/design-system';
import type { TextAlign, TextColor } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';

const LONG_TEXT =
  'Rolled oats with chia, raspberries, a spoon of peanut butter and a handful of toasted pumpkin seeds';

const COLOURS: readonly TextColor[] = ['text', 'textMuted', 'primaryStrong', 'primary'];
const ALIGNMENTS: readonly TextAlign[] = ['left', 'center', 'right'];

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: space.sm }}>
      <Text variant="title3">{title}</Text>
      {children}
    </View>
  );
}

export function TextBehaviours() {
  const { color } = useTheme();
  const { isAccessibilitySize } = useTextScale();
  return (
    <View style={{ gap: space.xxl }}>
      <Group title="Truncation">
        <Text numberOfLines={1}>{LONG_TEXT}</Text>
        <Text numberOfLines={2}>{LONG_TEXT}</Text>
        <Text numberOfLines={1} ellipsizeMode="middle">
          {LONG_TEXT}
        </Text>
      </Group>
      <Group title="Colours">
        {COLOURS.map((name) => (
          <Text key={name} color={name}>
            {name}
          </Text>
        ))}
      </Group>
      <Group title="Alignment">
        {ALIGNMENTS.map((align) => (
          <View
            key={align}
            style={{
              backgroundColor: color.surfaceRaised,
              borderRadius: radius.sm,
              padding: space.sm,
            }}
          >
            <Text align={align}>{align}</Text>
          </View>
        ))}
      </Group>
      <Group title="Row that stacks">
        <View
          style={{
            flexDirection: isAccessibilitySize ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: isAccessibilitySize ? 'flex-start' : 'center',
            gap: space.xs,
            padding: space.md,
            borderRadius: radius.md,
            backgroundColor: color.surfaceRaised,
          }}
        >
          <Text variant="headline">Fibre today</Text>
          <Numeral variant="title2" value={18} unit="g" spokenUnit="grams" />
        </View>
      </Group>
    </View>
  );
}
