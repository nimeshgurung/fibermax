import {
  PalettePicker,
  SegmentedControl,
  SettingsGroup,
  useThemeControls,
} from '@fibermax/design-system';
import { schemeOptions } from './settings.data';
import { StackedRow } from './StackedRow.component';

export function LookSettings() {
  const { schemePreference, setSchemePreference } = useThemeControls();
  return (
    <SettingsGroup title="Look" footer="Max brightens as you eat more fibre, in every palette.">
      <StackedRow title="Appearance">
        <SegmentedControl
          options={schemeOptions}
          value={schemePreference}
          onChange={setSchemePreference}
          accessibilityLabel="Appearance"
        />
      </StackedRow>
      <StackedRow title="Palette">
        <PalettePicker accessibilityLabel="Palette" />
      </StackedRow>
    </SettingsGroup>
  );
}
