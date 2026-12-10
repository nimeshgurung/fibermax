import { Button, Card, Mascot, Screen, SpeechBubble, space } from '@fibermax/design-system';
import type { MascotHandle, MascotPose } from '@fibermax/design-system';
import type { ReactNode, Ref } from 'react';
import { View } from 'react-native';
import { useOnboardingExit } from './useOnboardingExit.hook';

type OnboardingStageProps = {
  line: string;
  pose: MascotPose;
  maxSize?: 'small' | 'regular';
  maxRef?: Ref<MascotHandle>;
  top?: ReactNode;
  children: ReactNode;
};

export function OnboardingStage({
  line,
  pose,
  maxSize = 'regular',
  maxRef,
  top,
  children,
}: OnboardingStageProps) {
  const { skip } = useOnboardingExit();
  return (
    <Screen gap="md">
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <Button
          label="Skip"
          variant="plain"
          size="compact"
          accessibilityHint="Starts with an example day instead"
          onPress={skip}
        />
      </View>
      <View style={{ flex: 1, justifyContent: 'center', gap: space.lg }}>{top}</View>
      <View style={{ alignItems: 'center', gap: space.sm }}>
        <View style={{ zIndex: 1 }}>
          <SpeechBubble text={line} />
        </View>
        <Mascot ref={maxRef} pose={pose} size={maxSize} />
      </View>
      <Card elevation="floating" padding="xl">
        <View style={{ alignItems: 'center', gap: space.md }}>{children}</View>
      </Card>
    </Screen>
  );
}
