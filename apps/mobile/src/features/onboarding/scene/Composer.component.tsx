import { tallySaidLength } from '@fibermax/api-contract';
import { cornerCurve, fontFamily, typeScale, useTheme } from '@fibermax/design-system';
import { useEffect, useRef } from 'react';
import type { ComponentRef } from 'react';
import { Keyboard, TextInput, View } from 'react-native';
import { dayMeals } from '../onboarding.constants';
import { ComposerButton } from './ComposerButton.component';
import type { ComposerMode } from './ComposerButton.component';
import { useScene } from './scene.context';

export type ComposerProps = {
  listening: boolean;
  busy: boolean;
  typed: string;
  onTyped: (said: string) => void;
  onSpeak: () => void;
  onType: () => void;
  onSubmit: () => void;
};

const MINIMUM_LETTERS = 2;
const FIELD = { height: 56, padLeft: 22, gap: 8, inset: 6 } as const;

function modeOf(typed: string, listening: boolean): ComposerMode {
  if (listening) return 'listening';
  return typed.length > 0 ? 'send' : 'mic';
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
  const { look } = useScene();
  const meal = dayMeals[look.meal];
  const style = typeScale.sceneLine;
  const mode = modeOf(typed, listening);
  const ready = typed.trim().length >= MINIMUM_LETTERS;
  const inputRef = useFocusWhenTyping(look.typing, busy);

  const submit = () => {
    if (!ready || busy) return;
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
      style={{
        alignSelf: 'stretch',
        flexDirection: 'row',
        alignItems: 'center',
        height: FIELD.height,
        paddingRight: FIELD.inset,
        borderRadius: FIELD.height / 2,
        borderCurve: cornerCurve,
        backgroundColor: color.surfaceVariant,
      }}
    >
      <TextInput
        ref={inputRef}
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
        placeholder={meal?.hint}
        placeholderTextColor={color.textMuted}
        style={{
          flex: 1,
          height: FIELD.height,
          paddingLeft: FIELD.padLeft,
          paddingRight: FIELD.gap,
          color: color.text,
          fontFamily: fontFamily[style.weight],
          fontSize: style.fontSize,
        }}
      />
      <ComposerButton mode={mode} disabled={busy || (mode === 'send' && !ready)} onPress={press} />
    </View>
  );
}
