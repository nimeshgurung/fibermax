import { View } from 'react-native';
import { Icon } from '../../icons';
import { hapticForInteraction } from '../../interactions';
import { Pressable, Text } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, radius, space } from '../../tokens';
import { fillColor } from '../control-style';
import { surfaceShadow } from '../surface-shadow';
import type { ActionButtonProps } from './button.types';
import { actionButtonAppearance } from './button.utils';
import { BusySpinner } from './BusySpinner.component';

export function ActionButton(props: ActionButtonProps) {
  const theme = useTheme();
  const look = actionButtonAppearance(props);
  const disc = controlHeight.large;
  return (
    <Pressable
      onPress={props.onPress}
      disabled={look.inactive}
      haptic={hapticForInteraction.primaryAction}
      accessibilityLabel={props.label}
      accessibilityHint={props.accessibilityHint}
      accessibilityState={{ busy: look.busy }}
      style={{ alignItems: 'center', alignSelf: 'flex-start', gap: space.xxs }}
    >
      <View
        style={{
          width: disc,
          height: disc,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: radius.full,
          backgroundColor: fillColor(theme.color, look.tone.container),
          boxShadow: surfaceShadow(look.elevation, theme),
        }}
      >
        {look.busy ? (
          <BusySpinner color={look.tone.content} />
        ) : (
          <Icon name={props.icon} size="xl" color={look.tone.content} weight="semibold" />
        )}
      </View>
      <View
        style={{
          paddingHorizontal: space.sm,
          paddingVertical: space.xxxs,
          borderRadius: radius.full,
          backgroundColor: theme.color.surfaceRaised,
        }}
      >
        <Text variant="caption1" color={look.caption} emphasized>
          {props.label}
        </Text>
      </View>
    </Pressable>
  );
}
