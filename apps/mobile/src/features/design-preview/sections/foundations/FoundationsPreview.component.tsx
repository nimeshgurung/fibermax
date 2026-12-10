import { Text, layout, radius, space, useTheme } from '@fibermax/design-system';
import { View } from 'react-native';

const SPACE_STEPS = Object.entries(space).filter(([, value]) => value > 0);
const RADIUS_STEPS = Object.entries(radius).filter(([, value]) => value > 0 && value < 100);

export function FoundationsPreview() {
  const { color } = useTheme();
  return (
    <View style={{ gap: layout.sectionGap }}>
      <View style={{ gap: space.sm }}>
        <Text variant="headline">Spacing</Text>
        {SPACE_STEPS.map(([name, value]) => (
          <View key={name} style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
            <View style={{ width: 64 }}>
              <Text variant="footnote" color="textMuted">{`${name} ${value}`}</Text>
            </View>
            <View style={{ width: value * 4, height: space.sm, backgroundColor: color.primary }} />
          </View>
        ))}
      </View>
      <View style={{ gap: space.sm }}>
        <Text variant="headline">Corner radius</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.md }}>
          {RADIUS_STEPS.map(([name, value]) => (
            <View key={name} style={{ alignItems: 'center', gap: space.xxs }}>
              <View
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: value,
                  borderCurve: 'continuous',
                  backgroundColor: color.surfaceVariant,
                }}
              />
              <Text variant="caption1" color="textMuted">{`${name} ${value}`}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
