import { Screen, SegmentedControl } from '@fibermax/design-system';
import type { SegmentOption } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import { SettingsButton, useTabChromeInset } from '@/shared/navigation';
import { useProfile } from '@/shared/profile';
import { ladderRungs, weekRange } from './plan.utils';
import { PlanWeek } from './PlanWeek.component';
import { UsualDayLadder } from './UsualDayLadder.component';

type PlanPane = 'progress' | 'week';

const paneOptions: readonly SegmentOption<PlanPane>[] = [
  { value: 'progress', label: 'Progress' },
  { value: 'week', label: 'This week' },
];

export function PlanScreen() {
  const { baseGrams, goalGrams, tweaks, pace } = useProfile();
  const chromeInset = useTabChromeInset();
  const [today] = useState(() => new Date());
  const [pane, setPane] = useState<PlanPane>('progress');
  return (
    <Screen
      scroll
      title="Plan"
      subtitle={`Week 1 · ${weekRange(today)}`}
      trailing={<SettingsButton />}
      gap="lg"
    >
      <SegmentedControl
        options={paneOptions}
        value={pane}
        onChange={setPane}
        accessibilityLabel="Plan view"
      />
      {pane === 'progress' ? (
        <UsualDayLadder rungs={ladderRungs(baseGrams, goalGrams, tweaks)} />
      ) : (
        <PlanWeek tweaks={tweaks} pace={pace} today={today} />
      )}
      <View style={{ height: chromeInset }} />
    </Screen>
  );
}
