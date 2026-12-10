import { Icon, Text, iconNames, iconSize, radius, space, useTheme } from '@fibermax/design-system';
import type { ColorRoles, IconName, IconWeight } from '@fibermax/design-system';
import { View } from 'react-native';

type IconLook = {
  weight: IconWeight;
  color: keyof ColorRoles;
  selected: boolean;
};

const SIZE_STEPS = Object.keys(iconSize) as (keyof typeof iconSize)[];
const TAB_ICONS: readonly IconName[] = ['calendar', 'vine', 'jar'];
const ROLE_SAMPLES: readonly (keyof ColorRoles)[] = ['text', 'textMuted', 'primaryStrong', 'brand'];
const ROLE_ICONS: readonly IconName[] = ['mic', 'camera', 'gear', 'star', 'check', 'sprout'];

export function IconGrid({ look }: { look: IconLook }) {
  const { color } = useTheme();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
      {iconNames.map((name) => (
        <View
          key={name}
          style={{
            width: 76,
            alignItems: 'center',
            gap: space.xxs,
            paddingVertical: space.sm,
            borderRadius: radius.md,
            borderCurve: 'continuous',
            backgroundColor: color.surfaceRaised,
          }}
        >
          <Icon name={name} size="xl" {...look} />
          <Text variant="caption2" color="textMuted" align="center">
            {name}
          </Text>
        </View>
      ))}
    </View>
  );
}

export function IconSizeTable({ look }: { look: IconLook }) {
  return (
    <View style={{ gap: space.sm }}>
      <View style={{ flexDirection: 'row', gap: space.md }}>
        <View style={{ width: 96 }} />
        {SIZE_STEPS.map((step) => (
          <View key={step} style={{ width: iconSize.xl, alignItems: 'center' }}>
            <Text variant="caption2" color="textMuted">{`${step} ${iconSize[step]}`}</Text>
          </View>
        ))}
      </View>
      {iconNames.map((name) => (
        <View key={name} style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
          <View style={{ width: 96 }}>
            <Text variant="footnote">{name}</Text>
          </View>
          {SIZE_STEPS.map((step) => (
            <View key={step} style={{ width: iconSize.xl, alignItems: 'center' }}>
              <Icon name={name} size={step} {...look} />
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

export function TabIconStates({ weight }: { weight: IconWeight }) {
  return (
    <View style={{ gap: space.sm }}>
      {[false, true].map((selected) => (
        <View
          key={String(selected)}
          style={{ flexDirection: 'row', alignItems: 'center', gap: space.xl }}
        >
          <View style={{ width: 96 }}>
            <Text variant="footnote" color="textMuted">
              {selected ? 'Selected' : 'Not selected'}
            </Text>
          </View>
          {TAB_ICONS.map((name) => (
            <Icon
              key={name}
              name={name}
              size="tab"
              weight={weight}
              selected={selected}
              color={selected ? 'primaryStrong' : 'textMuted'}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

export function IconColorRoles({ weight }: { weight: IconWeight }) {
  return (
    <View style={{ gap: space.sm }}>
      {ROLE_SAMPLES.map((role) => (
        <View key={role} style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
          <View style={{ width: 96 }}>
            <Text variant="footnote" color="textMuted">
              {role}
            </Text>
          </View>
          {ROLE_ICONS.map((name) => (
            <Icon key={name} name={name} size="lg" weight={weight} color={role} />
          ))}
        </View>
      ))}
    </View>
  );
}
