import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { cornerCurve, radius, size, space } from '../../tokens';
import { surfaceShadow } from '../surface-shadow';
import { settingsRowGeometry } from './settings-row.utils';

export type SettingsGroupProps = {
  children: ReactNode;
  title?: string;
  footer?: string;
};

function GroupNote({ text, header }: { text: string; header: boolean }) {
  return (
    <View style={{ paddingHorizontal: settingsRowGeometry.inset }}>
      <Text
        variant="footnote"
        color="textMuted"
        emphasized={header}
        accessibilityRole={header ? 'header' : undefined}
      >
        {text}
      </Text>
    </View>
  );
}

export function SettingsGroup({ children, title, footer }: SettingsGroupProps) {
  const theme = useTheme();
  const shape = { borderRadius: radius.xl, borderCurve: cornerCurve } as const;
  return (
    <View style={{ gap: space.xs, paddingTop: space.lg }}>
      {title ? <GroupNote text={title} header /> : null}
      <View
        style={[
          shape,
          { backgroundColor: theme.color.surfaceRaised, boxShadow: surfaceShadow('low', theme) },
        ]}
      >
        <View style={[shape, { overflow: 'hidden' }]}>
          <View style={{ marginBottom: -size.hairline }}>{children}</View>
        </View>
      </View>
      {footer ? <GroupNote text={footer} header={false} /> : null}
    </View>
  );
}
