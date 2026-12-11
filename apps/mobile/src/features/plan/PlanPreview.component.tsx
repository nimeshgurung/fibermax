import { ThemeScope } from '@fibermax/design-system';
import { useMemo } from 'react';
import Animated from 'react-native-reanimated';
import { useProfile } from '@/shared/profile';
import type { Profile } from '@/shared/profile';
import { PlanSurfaceContext } from './plan-surface.context';
import { startingPlan } from './plan.store';
import { UsualDayBoard } from './progress/UsualDayBoard.component';
import { useSurfaceRoot } from './useSurfaceRoot.hook';

type PlanPreviewProps = { start: Pick<Profile, 'baseGrams' | 'tweaks'>; bottomRoom: number };

const PANE_PADDING = { paddingTop: 6, paddingHorizontal: 16 } as const;
const PANE_BOTTOM = 18;
const stay = () => undefined;

export function PlanPreview({ start, bottomRoom }: PlanPreviewProps) {
  const { scrollRef, surface, onPressCapture } = useSurfaceRoot();
  const profile = useProfile();
  const plan = useMemo(() => startingPlan({ ...profile, ...start }), [profile, start]);
  return (
    <ThemeScope scheme="light">
      <ThemeScope progress={1}>
        <PlanSurfaceContext value={surface}>
          <Animated.ScrollView
            ref={scrollRef}
            onStartShouldSetResponderCapture={onPressCapture}
            contentContainerStyle={[PANE_PADDING, { paddingBottom: PANE_BOTTOM + bottomRoom }]}
            showsVerticalScrollIndicator={false}
            contentInsetAdjustmentBehavior="never"
          >
            <UsualDayBoard plan={plan} freshHabit={null} onNext={stay} />
          </Animated.ScrollView>
        </PlanSurfaceContext>
      </ThemeScope>
    </ThemeScope>
  );
}
