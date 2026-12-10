import {
  Icon,
  Pressable,
  Text,
  controlHeight,
  hapticForInteraction,
  radius,
  space,
  usePrefersReducedMotion,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

type SpeakButtonProps = {
  listening: boolean;
  busy: boolean;
  level: SharedValue<number>;
  hint: string;
  onPress: () => void;
};

const DISC = controlHeight.large * 1.5;
const HALO_GROWTH = 0.45;
const HALO_ALPHA = 0.32;

export function SpeakButton({ listening, busy, level, hint, onPress }: SpeakButtonProps) {
  const { color } = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const haloStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + (reduceMotion ? 0 : level.get()) * HALO_GROWTH }],
  }));
  return (
    <View style={{ alignItems: 'center', gap: space.sm }}>
      <View style={{ width: DISC, height: DISC, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View
          style={[
            {
              position: 'absolute',
              width: DISC,
              height: DISC,
              borderRadius: radius.full,
              backgroundColor: withAlpha(color.primary, listening ? HALO_ALPHA : 0),
            },
            haloStyle,
          ]}
        />
        <Pressable
          haptic={hapticForInteraction.primaryAction}
          disabled={busy}
          accessibilityLabel={listening ? 'Done talking' : 'Speak'}
          accessibilityHint={listening ? 'Stops listening and counts your fibre' : undefined}
          accessibilityState={{ busy }}
          onPress={onPress}
          style={{
            width: DISC,
            height: DISC,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: radius.full,
            backgroundColor: busy ? color.surfaceVariant : color.primaryStrong,
          }}
        >
          <Icon
            name={listening ? 'check' : 'mic'}
            size="xl"
            color={busy ? 'textDisabled' : 'onPrimaryStrong'}
            weight="semibold"
          />
        </Pressable>
      </View>
      <Text variant="subheadline" emphasized align="center">
        {hint}
      </Text>
    </View>
  );
}
