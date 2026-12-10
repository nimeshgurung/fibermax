import { Text, space } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';

type StackedRowProps = {
  title: string;
  note?: string;
  children: ReactNode;
};

export function StackedRow({ title, note, children }: StackedRowProps) {
  return (
    <View style={{ padding: space.lg, gap: space.sm }}>
      <Text variant="body">{title}</Text>
      {children}
      {note ? (
        <Text variant="footnote" color="textMuted">
          {note}
        </Text>
      ) : null}
    </View>
  );
}
