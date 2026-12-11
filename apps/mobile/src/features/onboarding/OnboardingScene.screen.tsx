import { ScreenBackground, ThemeProvider, useThemeControls } from '@fibermax/design-system';
import type { PaletteName } from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import { useOnboardingState } from './onboarding.store';
import { keptTweaks } from './onboarding.utils';
import { CardLayer, ChipLayer, PlusLayer, SceneColony } from './scene/SceneLayers.component';
import { SceneHeads } from './scene/SceneHeads.component';
import { SceneMax, SceneSay } from './scene/SceneMax.component';
import { ScenePanel } from './scene/ScenePanel.component';
import { SceneProvider, useScene, useSceneState } from './scene/scene.context';
import type { SceneLook } from './scene/scene.types';
import { SpokenWords } from './scene/SpokenWords.component';
import { StepHeader } from './scene/StepHeader.component';
import { PlanPage, SwapsPage } from './scene/SwapPages.component';
import { useAskFlow } from './scene/useAskFlow.hook';
import { usePlanFlow } from './scene/usePlanFlow.hook';
import { useOpening } from './scene/useSceneScript.hook';
import { useThinking } from './useThinking.hook';

function useStage() {
  const scene = useScene();
  const { look, patch, moveSheet, maxRef } = scene;
  const { draft } = useOnboardingState();
  const { setProgress } = useThemeControls();
  const ask = useAskFlow();
  const plan = usePlanFlow(ask.play);
  const kept = keptTweaks(draft.tweaks ?? [], draft.skipped);
  const onPlan = look.step === 'plan';
  const troubled = look.trouble === 'tally';
  useOpening(ask.play);
  useThinking(maxRef, look.thinking);

  useEffect(() => {
    setProgress(look.progress);
  }, [look.progress, setProgress]);

  const actions = {
    ask: {
      listening: ask.voice.phase === 'listening',
      busy: look.thinking || ask.voice.phase === 'connecting' || ask.voice.phase === 'finishing',
      typed: ask.typed,
      visit: ask.visit,
      review: ask.review,
      onTyped: ask.onTyped,
      onSpeak: ask.speak,
      onType: ask.type,
      onSubmit: ask.submit,
    },
    viewPlan: () => {
      if (look.step === 'tweaks' && kept.length > 0) plan.viewPlan({ patch, moveSheet });
    },
    enter: plan.enter,
    join: (how: 'up' | 'in') => {
      if (onPlan) plan.join({ patch, moveSheet }, how);
    },
    planReady: kept.length > 0,
    retry: troubled ? ask.retry : plan.retryWins,
    example: troubled ? ask.example : plan.exampleWins,
  };
  const turner = { patch, moveSheet };
  const pages = {
    toSwaps: () => {
      if (onPlan) plan.backToSwaps(turner);
    },
    toPlan: () => {
      plan.viewPlan(turner);
    },
  };
  return {
    actions,
    toSwaps: pages.toSwaps,
    back: backTurn(look, { ...pages, toMeal: ask.back, asking: ask.voice.phase === 'idle' }),
    toggle: (id: string) => {
      plan.toggle(id, patch);
    },
  };
}

function backTurn(look: SceneLook, backs: Backs) {
  const asking = backs.asking && look.step === 'ask' && !look.thinking && look.meal > 0;
  const meals = !look.dayKnown && look.step !== 'plan' && look.step !== 'join';
  return { shown: !meals || look.meal > 0, ...backFrom(look.step, { ...backs, asking }) };
}

type Backs = { toSwaps: () => void; toPlan: () => void; toMeal: () => void; asking: boolean };

function backFrom(step: SceneLook['step'], backs: Backs) {
  if (step === 'join') return { ready: true, onPress: backs.toPlan };
  if (step === 'plan') return { ready: true, onPress: backs.toSwaps };
  return { ready: step === 'tweaks' || backs.asking, onPress: backs.toMeal };
}

function SceneStage() {
  const { actions, toSwaps, back, toggle } = useStage();
  return (
    <View style={{ flex: 1, overflow: 'hidden' }}>
      <ScreenBackground />
      <SceneColony />
      <SpokenWords />
      <SceneHeads />
      <PlanPage onSwaps={toSwaps} onPlan={actions.viewPlan} />
      <ScenePanel actions={actions} />
      <SceneMax />
      <SceneSay />
      <ChipLayer />
      <PlusLayer />
      <SwapsPage onSwaps={toSwaps} onPlan={actions.viewPlan}>
        {(settled) => (
          <CardLayer
            onToggle={(id) => {
              if (settled()) toggle(id);
            }}
          />
        )}
      </SwapsPage>
      <StepHeader back={back} />
    </View>
  );
}

export function OnboardingSceneScreen() {
  const { theme } = useThemeControls();
  return (
    <ThemeProvider initialPalette={theme.palette.name} initialSchemePreference="light">
      <FollowPalette name={theme.palette.name} />
      <LightScene />
    </ThemeProvider>
  );
}

function FollowPalette({ name }: { name: PaletteName }) {
  const { setPalette } = useThemeControls();
  useEffect(() => {
    setPalette(name);
  }, [name, setPalette]);
  return null;
}

function LightScene() {
  const scene = useSceneState();
  return (
    <SceneProvider value={scene}>
      <SceneStage />
    </SceneProvider>
  );
}
