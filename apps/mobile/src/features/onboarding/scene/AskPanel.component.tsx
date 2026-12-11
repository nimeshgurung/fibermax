import { Text } from '@fibermax/design-system';
import { View } from 'react-native';
import { useState } from 'react';
import Animated, { FadeInLeft, FadeInRight } from 'react-native-reanimated';
import { Composer } from './Composer.component';
import type { ComposerProps } from './Composer.component';
import { useScene } from './scene.context';
import { useSceneMute } from './useSceneMute.hook';

const SLIDE_IN_MS = 260;
const HINT = { gap: 12, height: 14 } as const;

export function AskPanel(props: ComposerProps) {
  const { look } = useScene();
  const mute = useSceneMute();
  const [turn, setTurn] = useState({ meal: look.meal, back: false });
  if (turn.meal !== look.meal) setTurn({ meal: look.meal, back: look.meal < turn.meal });
  const slideIn = (turn.back ? FadeInLeft : FadeInRight).duration(SLIDE_IN_MS);
  return (
    <Animated.View
      key={look.meal}
      entering={slideIn}
      style={{ alignSelf: 'stretch', alignItems: 'center' }}
    >
      <Composer {...props} />
      <View style={{ marginTop: HINT.gap, minHeight: HINT.height }}>
        <Text variant="sceneHint" ink={mute}>
          {look.hint}
        </Text>
      </View>
    </Animated.View>
  );
}
