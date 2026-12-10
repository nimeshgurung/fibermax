import { Button, Text } from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import { useRef } from 'react';
import { View } from 'react-native';
import { OnboardingStage } from './OnboardingStage.component';
import { SpeakButton } from './SpeakButton.component';
import { TroubleActions } from './TroubleActions.component';
import { TypedDay } from './TypedDay.component';
import { useAskStep } from './useAskStep.hook';
import type { VoicePhase } from './voice/useLiveVoice.hook';

const SPEAK_HINT: Record<VoicePhase, string> = {
  idle: 'Speak',
  connecting: 'Getting ready…',
  listening: 'Listening… tap when you’re done',
  finishing: 'Got it',
};

function SaidSoFar({ words }: { words: string }) {
  if (!words) return null;
  return (
    <Text variant="title2" align="center" accessibilityLiveRegion="polite">
      {words}
    </Text>
  );
}

export function AskStepScreen() {
  const maxRef = useRef<MascotHandle>(null);
  const step = useAskStep(maxRef);
  const thinking = step.tally === 'loading';
  const shownWords = step.voice.phase === 'idle' ? step.lastSaid : step.voice.words;

  if (step.tally === 'failed') {
    return (
      <OnboardingStage line={step.line} pose={step.pose} maxRef={maxRef}>
        <TroubleActions onRetry={step.retry} onExample={step.example} />
      </OnboardingStage>
    );
  }

  if (step.mode === 'typing') {
    return (
      <OnboardingStage line={step.line} pose={step.pose} maxRef={maxRef} maxSize="small">
        <TypedDay busy={thinking} onSubmit={step.send} onCancel={step.speakInstead} />
      </OnboardingStage>
    );
  }

  return (
    <OnboardingStage
      line={step.line}
      pose={step.pose}
      maxRef={maxRef}
      top={<SaidSoFar words={shownWords} />}
    >
      <SpeakButton
        listening={step.voice.phase === 'listening'}
        busy={thinking || step.voice.phase === 'connecting' || step.voice.phase === 'finishing'}
        level={step.voice.level}
        hint={thinking ? 'Counting…' : SPEAK_HINT[step.voice.phase]}
        onPress={step.speak}
      />
      <View style={{ alignSelf: 'center' }}>
        <Button
          label="Type instead"
          variant="plain"
          size="compact"
          disabled={step.voice.phase !== 'idle' || thinking}
          onPress={step.type}
        />
      </View>
    </OnboardingStage>
  );
}
