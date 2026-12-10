import {
  Button,
  cornerCurve,
  fontFamily,
  maxFontSizeMultiplier,
  radius,
  size,
  space,
  typeScale,
  useTheme,
} from '@fibermax/design-system';
import { useState } from 'react';
import { TextInput, View } from 'react-native';

type TypedDayProps = {
  busy: boolean;
  onSubmit: (said: string) => void;
  onCancel: () => void;
};

const MINIMUM_LETTERS = 3;
const FIELD_LINES = 3;

export function TypedDay({ busy, onSubmit, onCancel }: TypedDayProps) {
  const { color } = useTheme();
  const [said, setSaid] = useState('');
  const style = typeScale.body;
  const ready = said.trim().length >= MINIMUM_LETTERS;
  const submit = () => {
    if (ready && !busy) onSubmit(said);
  };
  return (
    <View style={{ alignSelf: 'stretch', gap: space.md }}>
      <TextInput
        value={said}
        onChangeText={setSaid}
        editable={!busy}
        autoFocus
        multiline
        submitBehavior="submit"
        returnKeyType="done"
        onSubmitEditing={submit}
        accessibilityLabel="What you eat on a normal day"
        placeholder="Porridge for breakfast, a sandwich at lunch…"
        placeholderTextColor={color.textMuted}
        maxFontSizeMultiplier={maxFontSizeMultiplier(style)}
        style={{
          minHeight: style.lineHeight * FIELD_LINES + space.md * 2,
          paddingHorizontal: space.lg,
          paddingVertical: space.md,
          borderRadius: radius.lg,
          borderCurve: cornerCurve,
          borderWidth: size.border,
          borderColor: color.outline,
          backgroundColor: color.surface,
          color: color.text,
          fontFamily: fontFamily[style.weight],
          fontSize: style.fontSize,
          lineHeight: style.lineHeight,
          textAlignVertical: 'top',
        }}
      />
      <Button
        label="Count my fibre"
        size="large"
        fullWidth
        disabled={!ready}
        loading={busy}
        onPress={submit}
      />
      <View style={{ alignSelf: 'center' }}>
        <Button
          label="Speak instead"
          variant="plain"
          size="compact"
          disabled={busy}
          onPress={onCancel}
        />
      </View>
    </View>
  );
}
