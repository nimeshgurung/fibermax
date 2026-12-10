import { Text, layout, radius, space, useTheme } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';

type SpecimenProps = {
  title: string;
  note: string;
  children: ReactNode;
};

export function Specimen({ title, note, children }: SpecimenProps) {
  const { color } = useTheme();
  return (
    <View
      style={{
        gap: space.lg,
        padding: layout.cardPadding,
        borderRadius: radius.xl,
        borderCurve: 'continuous',
        backgroundColor: color.surface,
      }}
    >
      <View style={{ gap: space.xxxs }}>
        <Text variant="title3">{title}</Text>
        <Text variant="footnote" color="textMuted">
          {note}
        </Text>
      </View>
      {children}
    </View>
  );
}

type SpecimenRowProps = {
  label: string;
  children: ReactNode;
};

export function SpecimenRow({ label, children }: SpecimenRowProps) {
  return (
    <View style={{ gap: space.xs }}>
      <Text variant="caption1" color="textMuted">
        {label}
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space.sm }}>
        {children}
      </View>
    </View>
  );
}
