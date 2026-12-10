import { dailyGoalGrams } from '@fibermax/api-contract';
import { Button, Text, space } from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import { useRef, useState } from 'react';
import { View } from 'react-native';
import { OnboardingStage } from '../OnboardingStage.component';
import { maxLines, paceChoices } from '../onboarding.constants';
import { choosePace, useOnboardingState } from '../onboarding.store';
import { keptTweaks, weeksToGoal } from '../onboarding.utils';
import { useOnboardingExit } from '../useOnboardingExit.hook';
import { PaceTile } from './PaceTile.component';

export function PaceStepScreen() {
  const maxRef = useRef<MascotHandle>(null);
  const { finish } = useOnboardingExit();
  const { draft } = useOnboardingState();
  const [picked, setPicked] = useState(false);
  const choice = paceChoices.find((option) => option.pace === draft.pace) ?? paceChoices[1];
  const tweakGrams = keptTweaks(draft.tweaks ?? [], draft.skipped).map((tweak) => tweak.grams);

  return (
    <OnboardingStage
      line={picked ? choice.line : maxLines.pickPace}
      pose={picked && draft.pace > 1 ? 'joy' : 'idle'}
      maxRef={maxRef}
    >
      <Text variant="title2" align="center" nativeID="pace-question">
        How many new tweaks a week?
      </Text>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabelledBy="pace-question"
        style={{ flexDirection: 'row', gap: space.sm, alignSelf: 'stretch' }}
      >
        {paceChoices.map((option) => (
          <PaceTile
            key={option.pace}
            name={option.name}
            perWeek={option.pace}
            goalGrams={dailyGoalGrams}
            weeks={weeksToGoal({
              baseGrams: draft.baseGrams,
              goalGrams: dailyGoalGrams,
              tweakGrams,
              pace: option.pace,
            })}
            selected={option.pace === draft.pace}
            onSelect={() => {
              choosePace(option.pace);
              setPicked(true);
              if (option.pace > 1) maxRef.current?.hop();
              else maxRef.current?.poke();
            }}
          />
        ))}
      </View>
      <Button label="Start my plan" size="large" fullWidth onPress={finish} />
    </OnboardingStage>
  );
}
