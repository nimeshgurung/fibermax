import { dailyGoalGrams } from '@fibermax/api-contract';
import {
  Button,
  Icon,
  Numeral,
  Text,
  hapticForInteraction,
  playHaptic,
  space,
  stagger,
  useCountUp,
  usePrefersReducedMotion,
  useThemeControls,
} from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { ScrollView, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { OnboardingStage } from '../OnboardingStage.component';
import { maxLines } from '../onboarding.constants';
import {
  fillExampleTweaks,
  loadTweaks,
  toggleTweak,
  useOnboardingState,
} from '../onboarding.store';
import { keptTweaks, plusTheseLabel, sumGrams, winsLine } from '../onboarding.utils';
import { TroubleActions } from '../TroubleActions.component';
import { useThinking } from '../useThinking.hook';
import { TweakCard } from './TweakCard.component';

function GramsHeadline({
  base,
  withTweaks,
  kept,
}: {
  base: number;
  withTweaks: number;
  kept: number;
}) {
  const shown = useCountUp(withTweaks);
  return (
    <View style={{ alignItems: 'center', gap: space.xxs }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
        <Numeral value={base} unit="g" spokenUnit="grams" variant="display" color="textMuted" />
        <Icon name="arrow-right" size="xl" color="textMuted" accessibilityLabel="to" />
        <Numeral
          value={shown}
          unit="g"
          spokenUnit="grams"
          variant="display"
          color="primaryStrong"
        />
      </View>
      <Text variant="subheadline" emphasized color="textMuted">
        {plusTheseLabel(kept)}
      </Text>
    </View>
  );
}

function stepLine(status: string, keptCount: number, total: number): string {
  if (status === 'failed') return maxLines.tweaksTrouble;
  if (status === 'loading') return maxLines.findingWins;
  if (total > 0 && keptCount === 0) return maxLines.keepOne;
  return winsLine(total);
}

export function TweaksStepScreen() {
  const router = useRouter();
  const maxRef = useRef<MascotHandle>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { setProgress } = useThemeControls();
  const { draft, tweaks: status } = useOnboardingState();
  const tweaks = draft.tweaks ?? [];
  const kept = keptTweaks(tweaks, draft.skipped);
  const withTweaks = draft.baseGrams + sumGrams(kept);

  useEffect(() => {
    void loadTweaks();
  }, []);

  useEffect(() => {
    if (status === 'failed') playHaptic(hapticForInteraction.failure);
  }, [status]);

  useEffect(() => {
    setProgress(Math.min(1, withTweaks / dailyGoalGrams));
  }, [setProgress, withTweaks]);

  useThinking(maxRef, status === 'loading');

  return (
    <OnboardingStage
      line={stepLine(status, kept.length, tweaks.length)}
      pose={status === 'failed' ? 'idle' : kept.length > 0 ? 'joy' : 'open'}
      maxSize="small"
      maxRef={maxRef}
      top={
        <>
          <GramsHeadline base={draft.baseGrams} withTweaks={withTweaks} kept={kept.length} />
          <ScrollView
            style={{ flexGrow: 0, marginHorizontal: -space.lg }}
            contentContainerStyle={{ gap: space.md, padding: space.lg }}
          >
            {tweaks.map((tweak, index) => (
              <Animated.View
                key={tweak.id}
                entering={reduceMotion ? undefined : FadeInDown.delay(index * stagger.beat)}
              >
                <TweakCard
                  tweak={tweak}
                  kept={!draft.skipped.includes(tweak.id)}
                  onToggle={() => {
                    toggleTweak(tweak.id);
                  }}
                />
              </Animated.View>
            ))}
          </ScrollView>
        </>
      }
    >
      {status === 'failed' ? (
        <TroubleActions
          onRetry={() => {
            void loadTweaks();
          }}
          onExample={fillExampleTweaks}
        />
      ) : (
        <Button
          label="Sounds good"
          size="large"
          fullWidth
          loading={status === 'loading'}
          disabled={kept.length === 0}
          onPress={() => {
            router.push('/onboarding/pace');
          }}
        />
      )}
    </OnboardingStage>
  );
}
