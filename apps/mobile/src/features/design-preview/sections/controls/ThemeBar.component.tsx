import {
  PalettePicker,
  SegmentedControl,
  Stepper,
  useThemeControls,
} from '@fibermax/design-system';
import { View } from 'react-native';
import { schemeOptions } from './controls-preview.data';
import { Specimen, SpecimenRow } from './Specimen.component';

const PERCENT = 100;
const PROGRESS_STEP = 10;

export function ThemeBar() {
  const { theme, schemePreference, setSchemePreference, setProgress } = useThemeControls();
  return (
    <Specimen
      title="Try every control in each theme"
      note="These are the controls themselves: the palette picker, a segmented control and a stepper drive the whole app theme."
    >
      <SpecimenRow label="Appearance">
        <View style={{ flex: 1 }}>
          <SegmentedControl
            options={schemeOptions}
            value={schemePreference}
            onChange={setSchemePreference}
            accessibilityLabel="Appearance"
          />
        </View>
      </SpecimenRow>
      <SpecimenRow label="Palette">
        <PalettePicker />
      </SpecimenRow>
      <SpecimenRow label="Fibre progress">
        <Stepper
          value={Math.round(theme.progress * PERCENT)}
          onChange={(percent) => {
            setProgress(percent / PERCENT);
          }}
          min={0}
          max={PERCENT}
          step={PROGRESS_STEP}
          unit="%"
          spokenUnit="percent"
          accessibilityLabel="Fibre progress"
        />
      </SpecimenRow>
    </Specimen>
  );
}
