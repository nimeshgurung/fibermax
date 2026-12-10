import { router } from 'expo-router';
import { resetToday } from '@/shared/meals';
import { resetProfile, updateProfile, useProfile } from '@/shared/profile';
import { ResetConfirm } from './ResetConfirm.component';
import { SettingsLine } from './SettingsLine.component';
import { SettingsPanel } from './SettingsPanel.component';
import { setJumpSnapshot, useJumpSnapshot } from './settings.store';
import { jumpedBase, usualDayGrams } from './settings.utils';

type DemoSettingsProps = {
  closeThen: (next: () => void) => void;
};

function useJump(closeThen: DemoSettingsProps['closeThen']) {
  const profile = useProfile();
  const snapshot = useJumpSnapshot();
  return {
    jumped: snapshot !== null,
    toggle: () => {
      if (snapshot) {
        updateProfile(snapshot);
        setJumpSnapshot(null);
        closeThen(() => undefined);
        return;
      }
      setJumpSnapshot({ baseGrams: profile.baseGrams, tweaks: profile.tweaks });
      const usual = usualDayGrams(profile.baseGrams, profile.tweaks);
      updateProfile({ baseGrams: jumpedBase(usual, profile.goalGrams), tweaks: [] });
      closeThen(() => {
        router.navigate('/plan');
      });
    },
  };
}

export function DemoSettings({ closeThen }: DemoSettingsProps) {
  const jump = useJump(closeThen);
  return (
    <SettingsPanel title="Demo">
      <SettingsLine
        icon="replay"
        title="Replay onboarding"
        subtitle="Meet Max again"
        chevron
        onPress={() => {
          closeThen(() => {
            resetProfile();
            router.replace('/onboarding');
          });
        }}
      />
      <SettingsLine
        separated
        icon="trend-up"
        title={jump.jumped ? 'Back to week 3' : 'Jump to goal reached'}
        subtitle={
          jump.jumped ? 'Undo the jump' : 'Skip ahead to when your usual day hits your goal'
        }
        chevron
        onPress={jump.toggle}
      />
      <ResetConfirm onConfirm={resetToday} />
    </SettingsPanel>
  );
}
