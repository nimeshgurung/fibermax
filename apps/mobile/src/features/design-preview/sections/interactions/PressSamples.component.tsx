import {
  Pressable,
  Text,
  controlHeight,
  iconSize,
  layout,
  radius,
  size,
  space,
  useTheme,
} from '@fibermax/design-system';
import type { PressableState } from '@fibermax/design-system';
import { View } from 'react-native';

const DISABLED_OPACITY = 0.4;
const ICON_BUTTON = iconSize.xl;

type PressSampleProps = {
  onPress: () => void;
};

function useFocusRing() {
  const { color } = useTheme();
  return ({ focused }: PressableState) => ({
    borderWidth: size.focusRing,
    borderColor: focused ? color.text : 'transparent',
  });
}

export function ButtonSample({ onPress }: PressSampleProps) {
  const { color } = useTheme();
  const focusRing = useFocusRing();
  return (
    <Pressable
      feedback="button"
      onPress={onPress}
      style={(state) => [
        focusRing(state),
        {
          height: controlHeight.large,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: radius.full,
          backgroundColor: color.primaryStrong,
        },
      ]}
    >
      <Text variant="headline" color="onPrimary">
        Button
      </Text>
    </Pressable>
  );
}

export function CardSample({ onPress }: PressSampleProps) {
  const { color } = useTheme();
  const focusRing = useFocusRing();
  return (
    <Pressable
      feedback="card"
      accessibilityLabel="Card"
      onPress={onPress}
      style={(state) => [
        focusRing(state),
        {
          padding: layout.cardPadding,
          gap: space.xxs,
          borderRadius: radius.lg,
          borderCurve: 'continuous',
          backgroundColor: state.pressed ? color.surfaceVariant : color.surfaceRaised,
        },
      ]}
    >
      <Text variant="headline">Card</Text>
      <Text variant="subheadline" color="textMuted">
        Scales less and tints while held
      </Text>
    </Pressable>
  );
}

export function IconSample({ onPress }: PressSampleProps) {
  const { color } = useTheme();
  return (
    <View
      style={{
        width: size.touchTarget,
        height: size.touchTarget,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: size.border,
        borderStyle: 'dashed',
        borderColor: color.textMuted,
        borderRadius: radius.sm,
      }}
    >
      <Pressable
        feedback="icon"
        accessibilityLabel="Add"
        onPress={onPress}
        style={{
          width: ICON_BUTTON,
          height: ICON_BUTTON,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: radius.full,
          backgroundColor: color.surfaceVariant,
        }}
      >
        <Text variant="headline">+</Text>
      </Pressable>
    </View>
  );
}

export function DisabledSample({ onPress }: PressSampleProps) {
  const { color } = useTheme();
  return (
    <Pressable
      disabled
      onPress={onPress}
      style={({ disabled }) => ({
        flex: 1,
        height: controlHeight.regular,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        backgroundColor: color.surfaceRaised,
        opacity: disabled ? DISABLED_OPACITY : 1,
      })}
    >
      <Text variant="subheadline">Disabled</Text>
    </Pressable>
  );
}
