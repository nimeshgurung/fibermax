import {
  Pressable,
  Text,
  controlHeight,
  hapticForInteraction,
  hapticNames,
  radius,
  space,
  useTheme,
} from '@fibermax/design-system';
import type { HapticName } from '@fibermax/design-system';
import { View } from 'react-native';
import { DemoBlock, SpecRows } from './DemoBlock.component';

const HAPTIC_LABELS: Record<HapticName, string> = {
  selection: 'Selection',
  impactLight: 'Light tap',
  impactMedium: 'Medium tap',
  impactHeavy: 'Heavy tap',
  success: 'Success',
  warning: 'Warning',
  error: 'Error',
};

export function HapticsDemo() {
  const { color } = useTheme();
  return (
    <DemoBlock
      title="Haptics"
      caption="Tap each one on a phone to feel it. The web build stays silent."
    >
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
        {hapticNames.map((name) => (
          <Pressable
            key={name}
            haptic={name}
            accessibilityLabel={`Play ${HAPTIC_LABELS[name]} haptic`}
            style={{
              minHeight: controlHeight.regular,
              justifyContent: 'center',
              paddingHorizontal: space.lg,
              borderRadius: radius.full,
              backgroundColor: color.surfaceRaised,
            }}
          >
            <Text variant="subheadline">{HAPTIC_LABELS[name]}</Text>
          </Pressable>
        ))}
      </View>
      <Text variant="footnote" color="textMuted">
        Which interaction plays which haptic
      </Text>
      <SpecRows rows={hapticForInteraction} />
    </DemoBlock>
  );
}
