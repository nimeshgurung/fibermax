import { Text, space } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { ActionRow } from './ActionPill.component';
import type { PillAction } from './ActionPill.component';

type SurfaceDemoProps = {
  title: string;
  caption: string;
  children?: ReactNode;
  actions?: readonly PillAction[];
};

export function SurfaceDemo({ title, caption, children, actions }: SurfaceDemoProps) {
  return (
    <View style={{ gap: space.md }}>
      <View style={{ gap: space.xxs }}>
        <Text variant="title3">{title}</Text>
        <Text variant="footnote" color="textMuted">
          {caption}
        </Text>
      </View>
      {children}
      {actions ? <ActionRow actions={actions} /> : null}
    </View>
  );
}
