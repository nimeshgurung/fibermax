import { IconButton, useTheme, withAlpha } from '@fibermax/design-system';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { dayMeals, flowSteps } from '../onboarding.constants';
import { sceneLayout } from '../onboarding.motion';
import { useScene } from './scene.context';

const BAR = { gap: 6, height: 5, done: 0.5, ahead: 0.14, left: 6, right: 20, back: 44 } as const;
const SWAPS = dayMeals.length;
const PLAN = dayMeals.length + 1;

type StepHeaderProps = { canGoBack: boolean; onBack: () => void };

function barAlpha(index: number, at: number): number {
  if (index === at) return 1;
  return index < at ? BAR.done : BAR.ahead;
}

export function StepHeader({ canGoBack, onBack }: StepHeaderProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const { look } = useScene();
  if (!look.guide && !look.dayKnown) return null;

  const onPlan = look.step === 'plan' || look.step === 'join';
  const at = onPlan ? PLAN : look.dayKnown ? SWAPS : look.meal;
  const name = flowSteps[at] ?? '';
  return (
    <View
      pointerEvents="box-none"
      style={{
        position: 'absolute',
        left: BAR.left,
        right: BAR.right,
        top: insets.top + sceneLayout.headerLift,
        height: BAR.back,
        flexDirection: 'row',
        alignItems: 'center',
        gap: BAR.gap,
      }}
    >
      <View style={{ width: BAR.back, height: BAR.back, opacity: at > 0 ? 1 : 0 }}>
        <IconButton
          icon="chevron-left"
          variant="plain"
          accessibilityLabel="Back"
          accessibilityHint={at > 0 ? `Goes back to ${flowSteps[at - 1] ?? ''}` : undefined}
          disabled={!canGoBack}
          onPress={onBack}
        />
      </View>
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={`Step ${at + 1} of ${flowSteps.length}, ${name}`}
        style={{ flex: 1, flexDirection: 'row', gap: BAR.gap }}
      >
        {flowSteps.map((step, index) => (
          <View
            key={step}
            style={{
              flex: 1,
              height: BAR.height,
              borderRadius: BAR.height / 2,
              backgroundColor: withAlpha(color.text, barAlpha(index, at)),
            }}
          />
        ))}
      </View>
    </View>
  );
}
