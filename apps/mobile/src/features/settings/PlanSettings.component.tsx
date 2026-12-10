import { Text } from '@fibermax/design-system';
import { View } from 'react-native';
import { updateProfile, useProfile } from '@/shared/profile';
import { ChoiceTrack } from './ChoiceTrack.component';
import { GoalStepper } from './GoalStepper.component';
import { RowIcon } from './RowIcon.component';
import { paceChoices } from './settings.data';
import { SettingsLine, Separator } from './SettingsLine.component';
import { SettingsPanel } from './SettingsPanel.component';
import { goalRange, paceHint, usualDayGrams } from './settings.utils';
import { VoiceSwitch } from './VoiceSwitch.component';

const STACK_PADDING = { paddingTop: 13, paddingBottom: 14, paddingHorizontal: 14 } as const;

function PaceStack() {
  const { baseGrams, goalGrams, tweaks, pace } = useProfile();
  const hint = paceHint(usualDayGrams(baseGrams, tweaks), goalGrams, pace);
  return (
    <View style={STACK_PADDING}>
      <Separator />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 11 }}>
        <RowIcon name="sprout" />
        <Text variant="rowTitle">New tweaks a week</Text>
      </View>
      <ChoiceTrack
        tall
        choices={paceChoices}
        value={String(pace) as '1' | '2' | '3'}
        onChange={(value) => {
          updateProfile({ pace: Number(value) as 1 | 2 | 3 });
        }}
        accessibilityLabel="New tweaks a week"
      />
      <View style={{ marginTop: 9 }}>
        <Text variant="hint" color="mute" accessibilityLiveRegion="polite">
          {hint.lead}
          {hint.bold ? (
            <Text variant="hint" emphasized>
              {hint.bold}
            </Text>
          ) : null}
          {hint.tail}
        </Text>
      </View>
    </View>
  );
}

export function PlanSettings() {
  const { goalGrams, talksBack } = useProfile();
  return (
    <SettingsPanel title="Your plan" first>
      <SettingsLine
        icon="target"
        title="Daily goal"
        subtitle={`Usual advice: ${goalRange.usual} g`}
        accessory={
          <GoalStepper
            value={goalGrams}
            min={goalRange.min}
            max={goalRange.max}
            onChange={(grams) => {
              updateProfile({ goalGrams: grams });
            }}
          />
        }
      />
      <PaceStack />
      <SettingsLine
        separated
        icon="speech"
        title="Max talks back"
        subtitle={talksBack ? 'Spoken replies when you ask' : 'Replies in text only'}
        accessory={
          <VoiceSwitch
            value={talksBack}
            accessibilityLabel="Max talks back"
            onChange={(on) => {
              updateProfile({ talksBack: on });
            }}
          />
        }
      />
    </SettingsPanel>
  );
}
