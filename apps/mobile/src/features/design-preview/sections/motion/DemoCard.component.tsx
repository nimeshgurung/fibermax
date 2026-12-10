import { Text, layout, radius, space, useTheme } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { PreviewButton } from './PreviewButton.component';

type DemoAction = { label: string; onPress: () => void };

type DemoCardProps = {
  title: string;
  caption: string;
  children: ReactNode;
  actions?: readonly DemoAction[];
};

export function DemoCard({ title, caption, children, actions = [] }: DemoCardProps) {
  const { color } = useTheme();
  return (
    <View
      style={{
        gap: space.md,
        padding: layout.cardPadding,
        borderRadius: radius.lg,
        borderCurve: 'continuous',
        backgroundColor: color.surfaceRaised,
      }}
    >
      <View style={{ gap: space.xxs }}>
        <Text variant="headline">{title}</Text>
        <Text variant="footnote" color="textMuted">
          {caption}
        </Text>
      </View>
      {children}
      {actions.length > 0 ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
          {actions.map((action) => (
            <PreviewButton key={action.label} label={action.label} onPress={action.onPress} />
          ))}
        </View>
      ) : null}
    </View>
  );
}
