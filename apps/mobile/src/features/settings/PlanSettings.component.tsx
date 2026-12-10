import { SegmentedControl, SettingsGroup, SettingsRow, Stepper } from '@fibermax/design-system';
import { updateProfile, useProfile } from '@/shared/profile';
import { goalRange, paceOptions } from './settings.data';
import { StackedRow } from './StackedRow.component';

const GRAMS_PER_TWEAK = 5;

function paceNote(baseGrams: number, goalGrams: number, pace: number): string {
  const gap = goalGrams - baseGrams;
  if (gap <= 0)
    return `Your usual day already reaches ${goalGrams} g. New tweaks are for variety now.`;
  const weeks = Math.max(1, Math.ceil(gap / (pace * GRAMS_PER_TWEAK)));
  const span = weeks === 1 ? '1 week' : `${weeks} weeks`;
  return `Your usual day is about ${baseGrams} g. At this pace, roughly ${span} to ${goalGrams} g, if each tweak sticks.`;
}

export function PlanSettings() {
  const { goalGrams, baseGrams, pace } = useProfile();
  return (
    <SettingsGroup title="Your plan">
      <SettingsRow
        icon="target"
        variant="toggle"
        title="Daily goal"
        subtitle={`Usual advice: ${goalRange.usual} g`}
        accessory={
          <Stepper
            value={goalGrams}
            onChange={(grams) => {
              updateProfile({ goalGrams: grams });
            }}
            min={goalRange.min}
            max={goalRange.max}
            unit="g"
            spokenUnit="grams"
            accessibilityLabel="Daily goal"
          />
        }
      />
      <StackedRow title="New tweaks a week" note={paceNote(baseGrams, goalGrams, pace)}>
        <SegmentedControl
          options={paceOptions}
          value={String(pace) as '1' | '2' | '3'}
          onChange={(value) => {
            updateProfile({ pace: Number(value) as 1 | 2 | 3 });
          }}
          accessibilityLabel="New tweaks a week"
        />
      </StackedRow>
    </SettingsGroup>
  );
}
