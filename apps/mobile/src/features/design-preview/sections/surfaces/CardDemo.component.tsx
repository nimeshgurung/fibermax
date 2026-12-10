import { Card, countWithUnit, space, Text } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import { SurfaceDemo } from './SurfaceDemo.component';
import { cardElevations, cardTones } from './surfaces-preview.data';

export function CardDemo() {
  const [presses, setPresses] = useState(0);
  return (
    <SurfaceDemo
      title="Card"
      caption="Elevation tiers from the tokens, tinted with the palette in light mode and deepened in dark mode. Tones pick the surface role; the last card is pressable."
    >
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.md }}>
        {cardElevations.map((elevation) => (
          <View key={elevation} style={{ flexBasis: '46%', flexGrow: 1 }}>
            <Card elevation={elevation}>
              <Text variant="headline">{elevation}</Text>
              <Text variant="footnote" color="textMuted">
                elevation
              </Text>
            </Card>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: space.md }}>
        {cardTones.map((tone) => (
          <View key={tone} style={{ flex: 1 }}>
            <Card tone={tone} elevation="low" padding="md" corner="lg">
              <Text variant="subheadline">{tone}</Text>
            </Card>
          </View>
        ))}
      </View>
      <Card
        onPress={() => {
          setPresses((count) => count + 1);
        }}
        accessibilityLabel={`Pressable card, pressed ${countWithUnit(presses, 'times')}`}
        accessibilityHint="Counts each press"
      >
        <Text variant="headline">Press me</Text>
        <Text variant="subheadline" color="textMuted">
          {`Shrinks a little under your finger. Pressed ${countWithUnit(presses, 'times')}.`}
        </Text>
      </Card>
    </SurfaceDemo>
  );
}
