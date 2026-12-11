import { useState } from 'react';
import Animated, { FadeInLeft, FadeInRight } from 'react-native-reanimated';
import { Composer } from './Composer.component';
import type { ComposerProps } from './Composer.component';
import { DaySoFar } from './DaySoFar.component';
import { useScene } from './scene.context';

const SLIDE_IN_MS = 260;

export function AskPanel(props: ComposerProps) {
  const { look } = useScene();
  const [turn, setTurn] = useState({ meal: look.meal, back: false });
  if (turn.meal !== look.meal) setTurn({ meal: look.meal, back: look.meal < turn.meal });
  const slideIn = (turn.back ? FadeInLeft : FadeInRight).duration(SLIDE_IN_MS);
  return (
    <Animated.View
      key={`${look.meal}:${props.review ? 'day' : 'ask'}`}
      entering={slideIn}
      style={{ alignSelf: 'stretch' }}
    >
      {props.review ? (
        <DaySoFar meal={look.meal} busy={props.busy} onNext={props.onSubmit} />
      ) : (
        <Composer {...props} />
      )}
    </Animated.View>
  );
}
