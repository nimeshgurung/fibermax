import { ThemeScope } from '@fibermax/design-system';
import { useMemo, useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useProfile } from '@/shared/profile';
import type { Profile } from '@/shared/profile';
import { PlanSurfaceContext } from './plan-surface.context';
import { startingPlan } from './plan.store';
import { UsualDayBoard } from './progress/UsualDayBoard.component';
import { useSurfaceRoot } from './useSurfaceRoot.hook';

type PlanPreviewProps = { start: Pick<Profile, 'baseGrams' | 'tweaks'>; room: number };

const PANE_PADDING = { paddingHorizontal: 16, paddingBottom: 14 } as const;

export function PlanPreview({ start, room }: PlanPreviewProps) {
  const { scrollRef, surface, onPressCapture } = useSurfaceRoot();
  const profile = useProfile();
  const plan = useMemo(() => startingPlan({ ...profile, ...start }), [profile, start]);
  const [board, setBoard] = useState(0);
  const fits = board > 0 ? Math.min(1, (room - PANE_PADDING.paddingBottom) / board) : 1;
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
            scrollEnabled={false}
          >
            <View
              onLayout={(event) => {
                setBoard(event.nativeEvent.layout.height);
              }}
              style={{ transform: [{ scale: fits }], transformOrigin: 'center top' }}
            >
              <UsualDayBoard plan={plan} freshHabit={null} footnote={false} />
            </View>
          </Animated.ScrollView>
        </PlanSurfaceContext>
      </ThemeScope>
    </ThemeScope>
  );
}
