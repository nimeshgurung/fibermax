import { Text, space, typeScale, useTextScale } from '@fibermax/design-system';
import type { TypeScaleToken } from '@fibermax/design-system';
import { View } from 'react-native';

type TypeRolesProps = {
  emphasized: boolean;
};

const ROLES = Object.keys(typeScale) as TypeScaleToken[];

const SAMPLE_FOR_NUMERALS = '18 g';
const SAMPLE_FOR_TEXT = 'Max loves a bowl of oats';

export function TypeRoles({ emphasized }: TypeRolesProps) {
  const { sizeOf } = useTextScale();
  return (
    <View style={{ gap: space.lg }}>
      {ROLES.map((role) => {
        const spec = typeScale[role];
        const size = sizeOf(role);
        const weight = emphasized ? spec.emphasizedWeight : spec.weight;
        return (
          <View key={role} style={{ gap: space.xxs }}>
            <Text variant={role} emphasized={emphasized} numberOfLines={2}>
              {spec.numeric ? SAMPLE_FOR_NUMERALS : SAMPLE_FOR_TEXT}
            </Text>
            <Text variant="caption1" color="textMuted" tabularNumbers>
              {`${role} · ${Math.round(size.fontSize)}/${Math.round(size.lineHeight)} · ${weight} · up to ${spec.maxFontSize}`}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
