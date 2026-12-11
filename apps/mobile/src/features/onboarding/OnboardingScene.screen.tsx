import { ScreenBackground, ThemeProvider, useThemeControls } from '@fibermax/design-system';
import type { PaletteName } from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import { useOnboardingState } from './onboarding.store';
import { keptTweaks } from './onboarding.utils';
import { PlanStage, SceneCast } from './scene/PlanStage.component';
import { CardLayer, ChipLayer, SceneColony } from './scene/SceneLayers.component';
import { SceneHeads } from './scene/SceneHeads.component';
import { SceneMax, SceneSay } from './scene/SceneMax.component';
import { ScenePanel } from './scene/ScenePanel.component';
import { SceneProvider, useScene, useSceneState } from './scene/scene.context';
import { SpokenWords } from './scene/SpokenWords.component';
import { useAskFlow } from './scene/useAskFlow.hook';
import { usePlanFlow } from './scene/usePlanFlow.hook';
import { useOpening } from './scene/useSceneScript.hook';
import { useThinking } from './useThinking.hook';

function SceneStage() {
  const scene = useScene();
  const { look, patch, maxRef } = scene;
  const { draft } = useOnboardingState();
  const { setProgress } = useThemeControls();
  const ask = useAskFlow();
  const plan = usePlanFlow(ask.play);
  const kept = keptTweaks(draft.tweaks ?? [], draft.skipped);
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
      onTyped: ask.onTyped,
      onSpeak: ask.speak,
      onType: ask.type,
      onSpeakInstead: ask.speakInstead,
      onSubmit: ask.submit,
    },
    viewPlan: () => {
      plan.viewPlan(patch);
    },
    enter: plan.enter,
    planReady: kept.length > 0,
    retry: look.trouble === 'tally' ? ask.retry : plan.retryWins,
    example: look.trouble === 'tally' ? ask.example : plan.exampleWins,
  };

  return (
    <View style={{ flex: 1, overflow: 'hidden' }}>
      <ScreenBackground />
      <SceneColony />
      <SpokenWords foods={draft.foods} />
      <SceneHeads />
      <PlanStage
        onBack={() => {
          plan.backToSwaps(patch);
        }}
      />
      <ScenePanel actions={actions} />
      <SceneCast>
        <SceneMax />
        <SceneSay />
        <ChipLayer />
        <CardLayer
          onToggle={(id) => {
            plan.toggle(id, patch);
          }}
        />
      </SceneCast>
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
