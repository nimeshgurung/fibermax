import { Text, cornerCurve, fontFamily, typeScale, useTheme } from '@fibermax/design-system';
import { Keyboard, TextInput, View } from 'react-native';
import { SceneButton } from './SceneButton.component';
import { SceneLink } from './SceneLink.component';
import { SceneMic } from './SceneMic.component';
import { useScene } from './scene.context';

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

const MINIMUM_LETTERS = 3;
const FIELD = { height: 54, padX: 20, width: 346 } as const;

function TypedField({
  typed,
  busy,
  onTyped,
  onSubmit,
}: Pick<AskPanelProps, 'typed' | 'busy' | 'onTyped' | 'onSubmit'>) {
  const { color } = useTheme();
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
        accessibilityLabel="What you eat on a normal day"
        placeholder="Porridge for breakfast, a sandwich at lunch…"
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
      <SceneButton label="Count my fibre" disabled={!ready} onPress={submit} />
    </View>
  );
}

export function AskPanel(props: AskPanelProps) {
  const { look } = useScene();
  if (look.typing) {
    return (
      <View style={{ alignItems: 'center' }}>
        <TypedField
          typed={props.typed}
          busy={props.busy}
          onTyped={props.onTyped}
          onSubmit={props.onSubmit}
        />
        <SceneLink label="Speak instead" hidden={props.busy} onPress={props.onSpeakInstead} />
      </View>
    );
  }
  return (
    <View style={{ alignItems: 'center' }}>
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
    </View>
  );
}
