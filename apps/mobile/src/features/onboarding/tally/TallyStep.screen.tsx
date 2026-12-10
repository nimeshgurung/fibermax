import { dailyGoalGrams } from '@fibermax/api-contract';
import {
  Button,
  Numeral,
  Text,
  space,
  useCountUp,
  usePrefersReducedMotion,
} from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import { useRouter } from 'expo-router';
import { useMemo, useRef } from 'react';
import { View } from 'react-native';
import Animated, { FadeOut, LinearTransition } from 'react-native-reanimated';
import { OnboardingStage } from '../OnboardingStage.component';
import { typicalDailyGrams } from '../onboarding.constants';
import { useOnboardingState } from '../onboarding.store';
import { splitSaid } from '../onboarding.utils';
import { LiftedChip } from './LiftedChip.component';
import { SaidWords } from './SaidWords.component';
import { useTallyLift } from './useTallyLift.hook';

function TallyHeadline({ grams }: { grams: number }) {
  const shown = useCountUp(grams);
  return (
    <View style={{ alignItems: 'center', gap: space.xxs }}>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: space.xs }}>
        <Text variant="title3" color="textMuted">
          About
        </Text>
        <Numeral value={shown} unit="g" spokenUnit="grams" variant="hero" color="primaryStrong" />
      </View>
      <Text variant="subheadline" emphasized color="textMuted">
        on a normal day
      </Text>
    </View>
  );
}

export function TallyStepScreen() {
  const router = useRouter();
  const maxRef = useRef<MascotHandle>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { draft } = useOnboardingState();
  const pieces = useMemo(() => splitSaid(draft.said, draft.foods), [draft.said, draft.foods]);
  const lift = useTallyLift(draft.foods, dailyGoalGrams, maxRef);
  const grams = lift.done ? draft.baseGrams : lift.grams;

  return (
    <OnboardingStage
      line={lift.done ? draft.reply : ''}
      pose={lift.done ? 'joy' : 'open'}
      maxSize="small"
      maxRef={maxRef}
      top={
        <>
          <TallyHeadline grams={grams} />
          {lift.done ? null : (
            <Animated.View
              exiting={reduceMotion ? undefined : FadeOut}
              onLayout={({ nativeEvent }) => {
                lift.measureSentence(nativeEvent.layout);
              }}
            >
              <SaidWords
                pieces={pieces}
                foods={draft.foods}
                launched={lift.launched}
                onFoodLayout={lift.measureWord}
              />
            </Animated.View>
          )}
          <Animated.View
            layout={reduceMotion ? undefined : LinearTransition}
            onLayout={({ nativeEvent }) => {
              lift.measureColumn(nativeEvent.layout);
            }}
            style={{ gap: space.sm }}
          >
            {draft.foods.map((food, index) => (
              <LiftedChip
                key={`${food.words}:${food.label}`}
                food={food}
                index={index}
                from={lift.origins[index]}
                launched={index < lift.launched}
                onLanded={lift.onLanded}
              />
            ))}
          </Animated.View>
        </>
      }
    >
      <Text variant="callout" align="center">
        {`Most people manage about ${typicalDailyGrams} g. The goal is ${dailyGoalGrams} g.`}
      </Text>
      <Button
        label="Find easy wins"
        size="large"
        fullWidth
        disabled={!lift.done}
        onPress={() => {
          router.push('/onboarding/tweaks');
        }}
      />
    </OnboardingStage>
  );
}
