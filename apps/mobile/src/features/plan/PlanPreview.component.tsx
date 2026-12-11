import { ThemeScope } from '@fibermax/design-system';
import { useMemo } from 'react';
import Animated from 'react-native-reanimated';
import { useProfile } from '@/shared/profile';
import type { Profile } from '@/shared/profile';
import { PlanSurfaceContext } from './plan-surface.context';
import { startingPlan } from './plan.store';
import { UsualDayBoard } from './progress/UsualDayBoard.component';
import { useSurfaceRoot } from './useSurfaceRoot.hook';

type PlanPreviewProps = { start: Pick<Profile, 'baseGrams' | 'tweaks'> };

const PANE_PADDING = { paddingHorizontal: 16, paddingBottom: 14 } as const;
const stay = () => undefined;

export function PlanPreview({ start }: PlanPreviewProps) {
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
            contentContainerStyle={PANE_PADDING}
            showsVerticalScrollIndicator={false}
            contentInsetAdjustmentBehavior="never"
            bounces={false}
          >
            <UsualDayBoard plan={plan} freshHabit={null} onNext={stay} footnote={false} />
          </Animated.ScrollView>
        </PlanSurfaceContext>
      </ThemeScope>
    </ThemeScope>
  );
}
