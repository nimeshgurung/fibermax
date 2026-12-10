import { Text, size, space, useTheme } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';

type DemoBlockProps = {
  title: string;
  caption: string;
  children: ReactNode;
};

export function DemoBlock({ title, caption, children }: DemoBlockProps) {
  return (
    <View style={{ gap: space.md }}>
      <View style={{ gap: space.xxs }}>
        <Text variant="headline">{title}</Text>
        <Text variant="footnote" color="textMuted">
          {caption}
        </Text>
      </View>
      {children}
    </View>
  );
}

type SpecRowsProps = {
  rows: Readonly<Record<string, number | string>>;
};

export function SpecRows({ rows }: SpecRowsProps) {
  const { color } = useTheme();
  return (
    <View style={{ borderTopWidth: size.border, borderColor: color.outline }}>
      {Object.entries(rows).map(([name, value]) => (
        <View
          key={name}
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingVertical: space.xs,
            borderBottomWidth: size.border,
            borderColor: color.outline,
          }}
        >
          <Text variant="footnote" color="textMuted">
            {name}
          </Text>
          <Text variant="footnote">{String(value)}</Text>
        </View>
      ))}
    </View>
  );
}
