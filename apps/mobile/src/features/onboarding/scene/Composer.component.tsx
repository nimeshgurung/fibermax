import { tallySaidLength } from '@fibermax/api-contract';
import { fontFamily, useTheme } from '@fibermax/design-system';
import { useEffect, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import { Keyboard, TextInput, View } from 'react-native';
import { dayMeals } from '../onboarding.constants';
import { AnswerLine } from './AnswerLine.component';
import { ComposerButton } from './ComposerButton.component';
import type { ComposerMode } from './ComposerButton.component';
import { useScene } from './scene.context';
import { useFedColors } from './useFedColors.hook';

export type ComposerProps = {
  listening: boolean;
  busy: boolean;
  typed: string;
  visit: string;
  review: boolean;
  onTyped: (said: string) => void;
  onSpeak: () => void;
  onType: () => void;
  onSubmit: () => void;
};

const MINIMUM_LETTERS = 2;
const FIELD = { height: 42, padLeft: 3, gap: 12, size: 19, fullAt: 24 } as const;

function modeOf(props: ComposerProps): ComposerMode {
  if (props.listening) return 'listening';
  return props.typed.length > 0 ? 'send' : 'mic';
}

function useFocusWhenTyping(typing: boolean, busy: boolean) {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  useEffect(() => {
    if (typing && !busy) inputRef.current?.focus();
  }, [busy, typing]);
  return inputRef;
}

export function Composer(props: ComposerProps) {
  const { typed, busy, listening } = props;
  const { color } = useTheme();
  const fed = useFedColors();
  const { look } = useScene();
  const meal = dayMeals[look.meal];
  const mode = modeOf(props);
  const [seed, setSeed] = useState({ visit: props.visit, text: typed });
  if (seed.visit !== props.visit) setSeed({ visit: props.visit, text: typed });
  const ready = typed.trim().length >= MINIMUM_LETTERS;
  const inputRef = useFocusWhenTyping(look.typing, busy);

  const submit = () => {
    if (busy || !ready) return;
    Keyboard.dismiss();
    inputRef.current?.clear();
    props.onSubmit();
  };
  const press = () => {
    if (mode === 'send') {
      submit();
      return;
    }
    Keyboard.dismiss();
    props.onSpeak();
  };

  return (
    <View
      style={{ alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', gap: FIELD.gap }}
    >
      <View style={{ flex: 1 }}>
        <TextInput
          key={seed.visit}
          ref={inputRef}
          defaultValue={seed.text}
          onChangeText={props.onTyped}
          onFocus={() => {
            if (!look.typing) props.onType();
          }}
          editable={!busy && !listening}
          maxLength={tallySaidLength.max}
          submitBehavior="submit"
          returnKeyType="done"
          onSubmitEditing={submit}
          accessibilityLabel={`What you have for ${meal?.name.toLowerCase() ?? 'the day'}`}
          placeholder={listening ? 'Listening…' : meal?.hint}
          placeholderTextColor={fed.mute}
          selectionColor={fed.deep}
          style={{
            height: FIELD.height,
            paddingLeft: FIELD.padLeft,
            color: color.text,
            fontFamily: fontFamily.bold,
            fontSize: FIELD.size,
          }}
        />
        <AnswerLine ratio={typed.trim().length / FIELD.fullAt} />
      </View>
      <ComposerButton mode={mode} disabled={busy || (mode === 'send' && !ready)} onPress={press} />
    </View>
  );
}
