import { Numeral, Pressable, Text, radius, space, useTheme } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';

const COLUMN_VALUES = [11, 18, 104] as const;
const STEP_GRAMS = 1.5;

export function NumeralSamples() {
  const { color } = useTheme();
  const [grams, setGrams] = useState(11.5);
  return (
    <View style={{ gap: space.lg }}>
      <Numeral variant="hero" value={54} unit="g" spokenUnit="grams" />
      <Numeral variant="display" value={grams} fractionDigits={1} unit="g" spokenUnit="grams" />
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          setGrams((current) => current + STEP_GRAMS);
        }}
        style={{
          alignSelf: 'flex-start',
          paddingHorizontal: space.lg,
          paddingVertical: space.sm,
          borderRadius: radius.full,
          backgroundColor: color.primary,
        }}
      >
        <Text variant="headline" color="onPrimary">{`Add ${STEP_GRAMS} g`}</Text>
      </Pressable>
      <View style={{ flexDirection: 'row', gap: space.xl }}>
        <Numeral variant="title2" value={30} unit="g" spokenUnit="grams" color="primaryStrong" />
        <Numeral variant="callout" value={6} unit="plants" color="textMuted" />
      </View>
      <View style={{ alignSelf: 'flex-start', gap: space.xxs }}>
        {COLUMN_VALUES.map((value) => (
          <Numeral
            key={value}
            variant="title3"
            value={value}
            unit="g"
            spokenUnit="grams"
            align="right"
          />
        ))}
      </View>
    </View>
  );
}
