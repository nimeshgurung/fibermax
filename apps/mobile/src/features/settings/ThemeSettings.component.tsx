import { Text, palettes, useThemeControls } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { paletteOrder } from './settings.data';
import { SettingsPanel } from './SettingsPanel.component';
import { ThemeTile } from './ThemeTile.component';

const TILE_GAP = 10;
const COLUMNS = 3;
const STACK = { paddingTop: 13, paddingBottom: 14, paddingHorizontal: 14 } as const;

const paletteRows = Array.from({ length: Math.ceil(paletteOrder.length / COLUMNS) }, (_, row) =>
  paletteOrder.slice(row * COLUMNS, row * COLUMNS + COLUMNS),
);

function StackLabel({ title, trailing }: { title: string; trailing?: string }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: 10,
        marginBottom: 11,
      }}
    >
      <Text variant="rowTitle">{title}</Text>
      {trailing ? (
        <Text variant="trailingValue" color="mute" importantForAccessibility="no">
          {trailing}
        </Text>
      ) : null}
    </View>
  );
}

function Stack({ children }: { children: ReactNode }) {
  return <View style={STACK}>{children}</View>;
}

export function ThemeSettings() {
  const { theme, setPalette } = useThemeControls();
  return (
    <SettingsPanel title="Look">
      <Stack>
        <StackLabel title="Theme" trailing={theme.palette.label} />
        <View accessibilityRole="radiogroup" accessibilityLabel="Theme" style={{ gap: TILE_GAP }}>
          {paletteRows.map((row) => (
            <View key={row.join()} style={{ flexDirection: 'row', gap: TILE_GAP }}>
              {row.map((name) => (
                <ThemeTile
                  key={name}
                  palette={palettes[name]}
                  selected={theme.palette.name === name}
                  onPick={() => {
                    setPalette(name);
                  }}
                />
              ))}
            </View>
          ))}
        </View>
      </Stack>
    </SettingsPanel>
  );
}
