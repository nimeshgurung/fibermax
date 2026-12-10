import {
  Icon,
  Pressable,
  Text,
  controlHeight,
  radius,
  size,
  space,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { router } from 'expo-router';
import { View } from 'react-native';

const PILL_TRANSLUCENCY = 0.94;
const MIC_DISC = controlHeight.regular - space.sm;

export function AskMaxPill() {
  const { color } = useTheme();
  return (
    <Pressable
      accessibilityLabel="Ask Max"
      accessibilityHint="Ask a question about fibre"
      onPress={() => {
        router.push('/ask-max');
      }}
      style={{
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.sm,
        height: controlHeight.regular + space.xs,
        paddingLeft: space.xxs,
        paddingRight: space.lg,
        borderRadius: radius.full,
        borderWidth: size.hairline,
        borderColor: color.outline,
        backgroundColor: withAlpha(color.surface, PILL_TRANSLUCENCY),
      }}
    >
      <View
        style={{
          width: MIC_DISC,
          height: MIC_DISC,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: radius.full,
          backgroundColor: color.primary,
        }}
      >
        <Icon name="mic" size="md" color="onPrimary" />
      </View>
      <Text variant="headline">Ask Max</Text>
    </Pressable>
  );
}
