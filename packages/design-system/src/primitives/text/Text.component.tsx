import { Text as NativeText } from 'react-native';
import type { TextProps as NativeTextProps } from 'react-native';
import { useTheme } from '../../theme';
import type { ColorRoles } from '../../theme';
import type { TypeScaleToken } from '../../tokens';
import { useTypeStyle } from './useTypeStyle.hook';

type ScaleControlledProps =
  | 'style'
  | 'allowFontScaling'
  | 'maxFontSizeMultiplier'
  | 'minimumFontScale'
  | 'adjustsFontSizeToFit';

export type TextColor = keyof ColorRoles;

export type TextAlign = 'auto' | 'left' | 'center' | 'right';

export type TextProps = Omit<NativeTextProps, ScaleControlledProps> & {
  variant?: TypeScaleToken;
  color?: TextColor;
  ink?: string;
  align?: TextAlign;
  emphasized?: boolean;
  tabularNumbers?: boolean;
  italic?: boolean;
  size?: number;
  leading?: number;
  tracking?: number;
};

export function Text({
  variant = 'body',
  color = 'text',
  ink,
  align = 'auto',
  emphasized = false,
  tabularNumbers = false,
  italic = false,
  size,
  leading,
  tracking,
  accessibilityRole,
  ...rest
}: TextProps) {
  const theme = useTheme();
  const type = useTypeStyle(variant, { emphasized, tabularNumbers, size, leading, tracking });
  return (
    <NativeText
      {...rest}
      accessibilityRole={accessibilityRole ?? (type.heading ? 'header' : undefined)}
      allowFontScaling={type.allowFontScaling}
      maxFontSizeMultiplier={type.maxFontSizeMultiplier}
      style={[
        type.style,
        { color: ink ?? theme.color[color], textAlign: align },
        italic ? { fontStyle: 'italic' } : null,
      ]}
    />
  );
}
