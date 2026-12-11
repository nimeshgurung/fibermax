import { SegmentedControl, TabScreen, ThemeScope } from '@fibermax/design-system';
import type { SegmentOption } from '@fibermax/design-system';
import { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { HeaderBlur, SettingsButton, useAskPillCollapse } from '@/shared/navigation';
import { useWeekPlants } from '@/shared/plants';
import { useProfile } from '@/shared/profile';
import { PlanSurfaceContext } from './plan-surface.context';
import { usePlan } from './plan.store';
import type { PlanPane } from './plan.types';
import { todayIndexOf, usualGrams, weekLabel } from './plan.utils';
import { UsualDayBoard } from './progress/UsualDayBoard.component';
import { usePaneSwap } from './usePaneSwap.hook';
import { useSurfaceRoot } from './useSurfaceRoot.hook';
import { WeekPane } from './week/WeekPane.component';

const panes: readonly PlanPane[] = ['progress', 'week'];
const paneOptions: readonly SegmentOption<PlanPane>[] = [
  { value: 'progress', label: 'Progress' },
  { value: 'week', label: 'Week' },
];
const CONTENT_TOP = 142;
const PANE_PADDING = { paddingTop: 14, paddingHorizontal: 16, paddingBottom: 24 } as const;

function useFresh<Item>(items: readonly Item[]): ReadonlySet<Item> {
  const [seen, setSeen] = useState(items);
  const [fresh, setFresh] = useState<ReadonlySet<Item>>(() => new Set());
  if (seen !== items) {
    setSeen(items);
    setFresh(new Set(items.filter((item) => !seen.includes(item))));
  }
  return fresh;
}

export function PlanScreen() {
  const root = useSurfaceRoot();
  useAskPillCollapse(root.offset);
  const profile = useProfile();
  const { week: plants, now } = useWeekPlants();
  const todayIndex = todayIndexOf(now);
  const plan = usePlan(profile, todayIndex);
  const swap = usePaneSwap(panes, 'progress');
  const [freshHabit, setFreshHabit] = useState<string | null>(null);
  const kinds = useMemo(() => plants.map((plant) => plant.kind), [plants]);
  const colours = useMemo(
    () => [...new Set(plants.flatMap((plant) => (plant.colour ? [plant.colour] : [])))],
    [plants],
  );
  const freshKinds = useFresh(kinds);
  const freshColours = useFresh<string>(colours);
  const { choose } = swap;
  const onHabit = useCallback(
    (id: string) => {
      setFreshHabit(id);
      choose('progress');
    },
    [choose],
  );
  const fibreGoalMet = usualGrams(plan) >= plan.goal;
  return (
    <ThemeScope scheme="light">
      <View style={{ flex: 1 }} onStartShouldSetResponderCapture={root.onPressCapture}>
        <TabScreen
          title="Plan"
          scrollRef={root.scrollRef}
          trailing={<SettingsButton />}
          backdrop={<HeaderBlur />}
          contentTop={CONTENT_TOP}
          bottomFade
          segments={
            <SegmentedControl
              appearance="plain"
              options={paneOptions}
              value={swap.chosen}
              onChange={swap.choose}
              accessibilityLabel="Plan"
            />
          }
        >
          <ThemeScope progress={1}>
            <PlanSurfaceContext value={root.surface}>
              <View style={PANE_PADDING}>
                <Animated.View style={swap.style}>
                  {swap.shown === 'progress' ? (
                    <UsualDayBoard
                      plan={plan}
                      freshHabit={freshHabit}
                      onNext={() => {
                        swap.choose('week');
                      }}
                    />
                  ) : (
                    <WeekPane
                      plan={plan}
                      label={weekLabel(plan.week, now)}
                      todayIndex={todayIndex}
                      plants={plants}
                      plantGoalMet={fibreGoalMet}
                      fibreGoalMet={fibreGoalMet}
                      freshKinds={freshKinds}
                      freshColours={freshColours}
                      onHabit={onHabit}
                    />
                  )}
                </Animated.View>
              </View>
            </PlanSurfaceContext>
          </ThemeScope>
        </TabScreen>
      </View>
    </ThemeScope>
  );
}
