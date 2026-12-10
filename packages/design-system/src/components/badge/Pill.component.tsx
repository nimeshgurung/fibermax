import { View } from 'react-native';
import { Icon } from '../../icons';
import type { IconName } from '../../icons';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { radius, space } from '../../tokens';
import { badgeTones } from './badge.utils';
import type { BadgeTone } from './badge.utils';

export type PillProps = {
  label: string;
  icon?: IconName;
  tone?: BadgeTone;
};

export function Pill({ label, icon, tone = 'tinted' }: PillProps) {
  const { color } = useTheme();
  const roles = badgeTones[tone];
  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={label}
      style={{
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.xxs,
        paddingVertical: space.xxs,
        paddingLeft: icon ? space.sm : space.md,
        paddingRight: space.md,
        borderRadius: radius.full,
        backgroundColor: color[roles.container],
      }}
    >
      {icon ? <Icon name={icon} size="sm" color={roles.content} weight="bold" /> : null}
      <Text variant="footnote" color={roles.content} emphasized>
        {label}
      </Text>
    </View>
  );
}
