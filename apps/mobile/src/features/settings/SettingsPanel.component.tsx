import { Text, size, space, useTheme } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { sheetGeometry, settingsPaint } from './settings.styles';

type SettingsPanelProps = {
  title?: string;
  first?: boolean;
  quiet?: boolean;
  children: ReactNode;
};

const HEADER_TOP = 22;
const HEADER_BOTTOM = 7;
const QUIET_GAP = 26;

function PanelTitle({ title, first }: { title: string; first: boolean }) {
  return (
    <View
      style={{
        paddingTop: first ? space.xs : HEADER_TOP,
        paddingBottom: HEADER_BOTTOM,
        paddingHorizontal: space.lg,
      }}
    >
      <Text variant="groupLabel" color="mute" accessibilityRole="header">
        {title}
      </Text>
    </View>
  );
}

export function SettingsPanel({
  title,
  first = false,
  quiet = false,
  children,
}: SettingsPanelProps) {
  const theme = useTheme();
  const paint = settingsPaint(theme);
  return (
    <View style={{ paddingTop: quiet ? QUIET_GAP : 0 }}>
      {title ? <PanelTitle title={title} first={first} /> : null}
      <View
        style={{
          borderRadius: sheetGeometry.groupCorner,
          borderCurve: 'continuous',
          overflow: 'hidden',
          backgroundColor: quiet ? paint.groupQuiet : paint.group,
          boxShadow: [
            { offsetX: 0, offsetY: 1, blurRadius: 0, inset: true, color: paint.groupSheen },
            {
              offsetX: 0,
              offsetY: 0,
              blurRadius: 0,
              spreadDistance: size.hairline,
              inset: true,
              color: paint.groupSheen,
            },
            { offsetX: 0, offsetY: 1, blurRadius: 3, color: paint.softShadow },
          ],
        }}
      >
        {children}
      </View>
    </View>
  );
}
