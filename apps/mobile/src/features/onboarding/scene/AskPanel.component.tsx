import { Text, cornerCurve, fontFamily, typeScale, useTheme } from '@fibermax/design-system';
import { Keyboard, TextInput, View } from 'react-native';
import { useState } from 'react';
import Animated, { FadeInLeft, FadeInRight } from 'react-native-reanimated';
import { dayMeals, mealStep } from '../onboarding.constants';
import { SceneButton } from './SceneButton.component';
import { SceneLink } from './SceneLink.component';
import { SceneMic } from './SceneMic.component';
import { useScene } from './scene.context';
import { useSceneMute } from './useSceneMute.hook';

type AskPanelProps = {
  shown: boolean;
  listening: boolean;
  busy: boolean;
  typed: string;
  onTyped: (said: string) => void;
  onSpeak: () => void;
  onType: () => void;
  onSpeakInstead: () => void;
  onSubmit: () => void;
};

const MINIMUM_LETTERS = 2;
const SLIDE_IN_MS = 260;
const LABEL = { lift: -4, gap: 10 } as const;
const FIELD = { height: 54, padX: 20, width: 346 } as const;

function MealLabel({ meal }: { meal: number }) {
  const mute = useSceneMute();
  return (
    <View style={{ marginTop: LABEL.lift, marginBottom: LABEL.gap }}>
      <Text variant="sceneHint" ink={mute}>
        {mealStep(meal)}
      </Text>
    </View>
  );
}

function TypedField({
  typed,
  busy,
  onTyped,
  onSubmit,
}: Pick<AskPanelProps, 'typed' | 'busy' | 'onTyped' | 'onSubmit'>) {
  const { color } = useTheme();
  const { look } = useScene();
  const meal = dayMeals[look.meal];
  const style = typeScale.sceneLine;
  const ready = typed.trim().length >= MINIMUM_LETTERS && !busy;
  const submit = () => {
    if (!ready) return;
    Keyboard.dismiss();
    onSubmit();
  };
  return (
    <View style={{ alignItems: 'center' }}>
      <TextInput
        value={typed}
        onChangeText={onTyped}
        editable={!busy}
        autoFocus
        submitBehavior="submit"
        returnKeyType="done"
        onSubmitEditing={submit}
        accessibilityLabel={`What you have for ${meal?.name.toLowerCase() ?? 'the day'}`}
        placeholder={meal?.hint}
        placeholderTextColor={color.textMuted}
        style={{
          width: FIELD.width,
          height: FIELD.height,
          paddingHorizontal: FIELD.padX,
          borderRadius: FIELD.height / 2,
          borderCurve: cornerCurve,
          backgroundColor: color.surface,
          color: color.text,
          fontFamily: fontFamily[style.weight],
          fontSize: style.fontSize,
        }}
      />
      <SceneButton label="Feed Max" disabled={!ready} onPress={submit} />
    </View>
  );
}

export function AskPanel(props: AskPanelProps) {
  const { look } = useScene();
  const [turn, setTurn] = useState({ meal: look.meal, back: false });
  if (turn.meal !== look.meal) setTurn({ meal: look.meal, back: look.meal < turn.meal });
  const slideIn = (turn.back ? FadeInLeft : FadeInRight).duration(SLIDE_IN_MS);
  if (look.typing) {
    return (
      <Animated.View key={look.meal} entering={slideIn} style={{ alignItems: 'center' }}>
        <MealLabel meal={look.meal} />
        <TypedField
          typed={props.typed}
          busy={props.busy}
          onTyped={props.onTyped}
          onSubmit={props.onSubmit}
        />
        <SceneLink label="Speak instead" hidden={props.busy} onPress={props.onSpeakInstead} />
      </Animated.View>
    );
  }
  return (
    <Animated.View key={look.meal} entering={slideIn} style={{ alignItems: 'center' }}>
      <SceneMic
        shown={props.shown}
        listening={props.listening}
        busy={props.busy}
        onPress={props.onSpeak}
      />
      <View style={{ marginTop: 10, minHeight: 14 }}>
        <Text variant="sceneHint" color="text">
          {look.hint}
        </Text>
      </View>
      <SceneLink
        label="Type instead"
        hidden={props.listening || props.busy}
        onPress={props.onType}
      />
    </Animated.View>
  );
}
