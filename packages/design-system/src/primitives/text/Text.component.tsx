import { Text as NativeText } from 'react-native';
import type { TextProps as NativeTextProps } from 'react-native';
import { useTheme } from '../../theme';
import type { ColorRoles } from '../../theme';
import { fontFamily, typeScale } from '../../tokens';
import type { TypeScaleToken } from '../../tokens';

export type TextProps = Omit<NativeTextProps, 'style'> & {
  variant?: TypeScaleToken;
  color?: keyof ColorRoles;
  align?: 'auto' | 'left' | 'center' | 'right';
};

export function Text({ variant = 'body', color = 'text', align = 'auto', ...rest }: TextProps) {
  const theme = useTheme();
  const type = typeScale[variant];
  return (
    <NativeText
      {...rest}
      style={{
        fontFamily: fontFamily[type.weight],
        fontSize: type.fontSize,
        lineHeight: type.lineHeight,
        letterSpacing: type.letterSpacing,
        color: theme.color[color],
        textAlign: align,
      }}
    />
  );
}
