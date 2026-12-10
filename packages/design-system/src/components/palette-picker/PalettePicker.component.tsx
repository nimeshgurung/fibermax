import { View } from 'react-native';
import { Text } from '../../primitives';
import { useThemeControls } from '../../theme';
import { palettes, space } from '../../tokens';
import type { PaletteName } from '../../tokens';
import { ColourSwatch } from '../colour-swatch';

export type PalettePickerProps = {
  accessibilityLabel?: string;
};

const PALETTE_NAMES = Object.keys(palettes) as readonly PaletteName[];

export function PalettePicker({ accessibilityLabel = 'Colour theme' }: PalettePickerProps) {
  const { theme, setPalette } = useThemeControls();
  return (
    <View style={{ gap: space.xxs }}>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={accessibilityLabel}
        style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.xxs }}
      >
        {PALETTE_NAMES.map((name) => (
          <ColourSwatch
            key={name}
            colour={palettes[name].swatch}
            accessibilityLabel={palettes[name].label}
            selected={theme.palette.name === name}
            onPress={() => {
              setPalette(name);
            }}
          />
        ))}
      </View>
      <Text variant="footnote" color="textMuted" importantForAccessibility="no">
        {theme.palette.label}
      </Text>
    </View>
  );
}
