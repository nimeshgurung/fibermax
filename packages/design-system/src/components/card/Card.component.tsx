import type { ReactNode } from 'react';
import { View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import type { ColorRole } from '../../theme';
import { cornerCurve, layout, radius, size, space } from '../../tokens';
import type { RadiusToken, SpaceToken } from '../../tokens';
import { surfaceShadow } from '../surface-shadow';

export type CardElevation = 'flat' | 'low' | 'card' | 'floating';

export type CardTone = 'raised' | 'surface' | 'variant';

export type CardProps = {
  children: ReactNode;
  elevation?: CardElevation;
  tone?: CardTone;
  padding?: SpaceToken;
  corner?: RadiusToken;
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
};

const toneRole = {
  raised: 'surfaceRaised',
  surface: 'surface',
  variant: 'surfaceVariant',
} as const satisfies Record<CardTone, ColorRole>;

export function Card({
  children,
  elevation = 'card',
  tone = 'raised',
  padding,
  corner = 'xxl',
  onPress,
  accessibilityLabel,
  accessibilityHint,
  style,
}: CardProps) {
  const theme = useTheme();
  const surface: ViewStyle = {
    padding: padding === undefined ? layout.cardPadding : space[padding],
    borderRadius: radius[corner],
    borderCurve: cornerCurve,
    backgroundColor: theme.color[toneRole[tone]],
    boxShadow: surfaceShadow(elevation, theme),
    borderWidth: theme.scheme === 'dark' ? size.hairline : 0,
    borderColor: theme.color.outline,
  };
  if (!onPress) {
    return (
      <View
        accessible={accessibilityLabel !== undefined}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        style={[surface, style]}
      >
        {children}
      </View>
    );
  }
  return (
    <Pressable
      feedback="card"
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      style={[surface, style]}
    >
      {children}
    </Pressable>
  );
}
