import { Icon, useTheme } from '@fibermax/design-system';
import type { IconName } from '@fibermax/design-system';
import { View } from 'react-native';
import { settingsPaint, sheetGeometry } from './settings.styles';

const GLYPH = 18;
const GLYPH_SCALE = GLYPH / 20;

export function RowIcon({ name, quiet = false }: { name: IconName; quiet?: boolean }) {
  const theme = useTheme();
  const paint = settingsPaint(theme);
  const from = quiet ? paint.quietIconFrom : theme.color.brand;
  const to = quiet ? theme.color.mute : theme.color.deep;
  return (
    <View
      importantForAccessibility="no-hide-descendants"
      style={{
        width: sheetGeometry.iconTile,
        height: sheetGeometry.iconTile,
        borderRadius: sheetGeometry.iconCorner,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: `linear-gradient(150deg, ${from}, ${to})`,
        boxShadow: [{ offsetX: 0, offsetY: 1, blurRadius: 0, inset: true, color: paint.iconSheen }],
      }}
    >
      <View style={{ transform: [{ scale: GLYPH_SCALE }] }}>
        <Icon name={name} size="md" color="onPrimaryStrong" />
      </View>
    </View>
  );
}
