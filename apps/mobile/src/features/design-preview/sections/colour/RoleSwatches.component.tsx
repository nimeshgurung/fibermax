import { Text, radius, space, useTheme } from '@fibermax/design-system';
import type { ColorRole } from '@fibermax/design-system';
import { View } from 'react-native';
import { roleGroups } from './colour-roles.data';
import { roleSample } from './role-sample.utils';

const SWATCH_SIZE = 56;

function RoleSwatch({ role }: { role: ColorRole }) {
  const { color } = useTheme();
  const sample = roleSample(role, color);
  return (
    <View
      accessible
      accessibilityLabel={`${role}, ${sample.summary}, ${sample.verdict}`}
      style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}
    >
      <View
        style={{
          width: SWATCH_SIZE,
          height: SWATCH_SIZE,
          borderRadius: radius.md,
          borderCurve: 'continuous',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: color[sample.fill],
          borderWidth: sample.ringWidth,
          borderColor: color[sample.ring],
        }}
      >
        <Text variant="headline" color={sample.ink}>
          Aa
        </Text>
      </View>
      <View style={{ flex: 1, gap: space.xxxs }}>
        <Text variant="callout">{role}</Text>
        <Text variant="footnote" color="textMuted">
          {sample.summary}
        </Text>
        <Text variant="caption1" color={sample.verdictTone}>
          {sample.verdict}
        </Text>
      </View>
    </View>
  );
}

export function RoleSwatches() {
  const { color } = useTheme();
  return (
    <View style={{ gap: space.xl }}>
      {roleGroups.map((group) => (
        <View key={group.title} style={{ gap: space.md }}>
          <Text variant="headline">{group.title}</Text>
          <View
            style={{
              padding: space.md,
              gap: space.md,
              borderRadius: radius.lg,
              borderCurve: 'continuous',
              backgroundColor: color.surface,
            }}
          >
            {group.roles.map((role) => (
              <RoleSwatch key={role} role={role} />
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}
