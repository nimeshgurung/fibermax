import { View } from 'react-native';
import { Icon } from '../../icons';
import type { IconName } from '../../icons';
import { Pressable, Text } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, cornerCurve, radius, space } from '../../tokens';
import { fillColor } from '../control-style';
import { variantHaptic } from './button.constants';
import type { InlineButtonProps } from './button.types';
import { inlineButtonAppearance } from './button.utils';
import { BusySpinner } from './BusySpinner.component';

type Appearance = ReturnType<typeof inlineButtonAppearance>;

type ButtonLabelProps = {
  label: string;
  icon: IconName | undefined;
  look: Appearance;
};

function ButtonLabel({ label, icon, look }: ButtonLabelProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: space[look.metrics.gap],
        opacity: look.labelOpacity,
      }}
    >
      {icon ? (
        <Icon name={icon} size={look.metrics.icon} color={look.tone.content} weight="semibold" />
      ) : null}
      <Text variant={look.metrics.label} color={look.tone.content} align="center" emphasized>
        {label}
      </Text>
    </View>
  );
}

export function InlineButton(props: InlineButtonProps) {
  const { color } = useTheme();
  const look = inlineButtonAppearance(props);
  return (
    <Pressable
      onPress={props.onPress}
      disabled={look.inactive}
      haptic={variantHaptic[look.variant]}
      accessibilityLabel={props.label}
      accessibilityHint={props.accessibilityHint}
      accessibilityState={{ busy: look.busy }}
      style={{
        minHeight: controlHeight[look.size],
        alignSelf: look.alignSelf,
        justifyContent: 'center',
        paddingHorizontal: space[look.metrics.padding],
        paddingVertical: space.xxs,
        borderRadius: radius.full,
        borderCurve: cornerCurve,
        backgroundColor: fillColor(color, look.tone.container),
      }}
    >
      <ButtonLabel label={props.label} icon={props.icon} look={look} />
      {look.busy ? <BusySpinner color={look.tone.content} /> : null}
    </Pressable>
  );
}
