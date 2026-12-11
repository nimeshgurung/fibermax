import { tallySaidLength } from '@fibermax/api-contract';
import { cornerCurve, fontFamily, typeScale, useTheme } from '@fibermax/design-system';
import { useEffect, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import { Keyboard, TextInput, View } from 'react-native';
import { dayMeals } from '../onboarding.constants';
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
const FIELD = { height: 60, padLeft: 22, gap: 8, inset: 6, edge: 1.5, size: 16.5 } as const;

function modeOf(props: ComposerProps): ComposerMode {
  if (props.review) return 'next';
  if (props.listening) return 'listening';
  return props.typed.length > 0 ? 'send' : 'mic';
}

function placeholderFor(props: ComposerProps, hint: string | undefined) {
  if (props.review) return 'Nothing added';
  return props.listening ? 'Listening…' : hint;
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
  const style = typeScale.sceneLine;
  const mode = modeOf(props);
  const [seed, setSeed] = useState({ visit: props.visit, text: typed });
  if (seed.visit !== props.visit) setSeed({ visit: props.visit, text: typed });
  const ready = typed.trim().length >= MINIMUM_LETTERS;
  const inputRef = useFocusWhenTyping(look.typing, busy);

  const submit = () => {
    if (busy || (!ready && !props.review)) return;
    Keyboard.dismiss();
    inputRef.current?.clear();
    props.onSubmit();
  };
  const press = () => {
    if (mode === 'send' || mode === 'next') {
      submit();
      return;
    }
    Keyboard.dismiss();
    props.onSpeak();
  };

  return (
    <View
      style={{
        alignSelf: 'stretch',
        flexDirection: 'row',
        alignItems: 'center',
        height: FIELD.height,
        paddingRight: FIELD.inset,
        borderRadius: FIELD.height / 2,
        borderCurve: cornerCurve,
        borderWidth: FIELD.edge,
        borderColor: look.typing && !props.review ? fed.deep : fed.soft,
        backgroundColor: fed.tint,
      }}
    >
      <TextInput
        key={seed.visit}
        ref={inputRef}
        defaultValue={seed.text}
        onChangeText={props.onTyped}
        onFocus={() => {
          if (!look.typing) props.onType();
        }}
        editable={!busy && !listening && !props.review}
        maxLength={tallySaidLength.max}
        submitBehavior="submit"
        returnKeyType="done"
        onSubmitEditing={submit}
        accessibilityLabel={`What you have for ${meal?.name.toLowerCase() ?? 'the day'}`}
        placeholder={placeholderFor(props, meal?.hint)}
        placeholderTextColor={fed.mute}
        selectionColor={fed.deep}
        style={{
          flex: 1,
          alignSelf: 'stretch',
          paddingLeft: FIELD.padLeft,
          paddingRight: FIELD.gap,
          color: color.text,
          fontFamily: fontFamily[style.weight],
          fontSize: FIELD.size,
        }}
      />
      <ComposerButton mode={mode} disabled={busy || (mode === 'send' && !ready)} onPress={press} />
    </View>
  );
}
