import { View } from 'react-native';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { radius } from '../../tokens';
import { badgeAppearance } from './badge.utils';
import type { BadgeTone } from './badge.utils';

export type BadgeProps = {
  label?: string;
  count?: number;
  maxCount?: number;
  tone?: BadgeTone;
  ringed?: boolean;
  accessibilityLabel?: string;
};

export function Badge(props: BadgeProps) {
  const { color } = useTheme();
  const look = badgeAppearance(props);
  return (
    <View
      accessible={look.spokenLabel !== undefined}
      accessibilityRole="text"
      accessibilityLabel={look.spokenLabel}
      style={{
        ...look.frame,
        alignSelf: 'flex-start',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        borderColor: color.surfaceRaised,
        backgroundColor: color[look.roles.container],
      }}
    >
      {look.text === undefined ? null : (
        <Text
          variant="caption2"
          color={look.roles.content}
          align="center"
          emphasized
          tabularNumbers
        >
          {look.text}
        </Text>
      )}
    </View>
  );
}
