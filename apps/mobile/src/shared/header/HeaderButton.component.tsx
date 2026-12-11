import { Pressable, fixedColors, radius, useTheme, withAlpha } from '@fibermax/design-system';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { headerMetrics } from './header.constants';

const GLYPH = 22;
const BACK = 'M14.5 5.5L8 12l6.5 6.5';
const CLOSE = 'M6.5 6.5l11 11M17.5 6.5l-11 11';

function glassShadow(ink: string) {
  const white = fixedColors.white;
  return [
    { offsetX: 0, offsetY: 1, blurRadius: 0, color: withAlpha(white, 0.9), inset: true },
    { offsetX: 0, offsetY: -1, blurRadius: 0, color: withAlpha(white, 0.25), inset: true },
    {
      offsetX: 0,
      offsetY: 0,
      blurRadius: 0,
      spreadDistance: 0.5,
      color: withAlpha(white, 0.55),
      inset: true,
    },
    { offsetX: 0, offsetY: 12, blurRadius: 32, color: withAlpha(ink, 0.14) },
    { offsetX: 0, offsetY: 1, blurRadius: 3, color: withAlpha(ink, 0.08) },
  ];
}

type HeaderButtonProps = {
  label: string;
  onPress: () => void;
  children: ReactNode;
};

export function HeaderButton({ label, onPress, children }: HeaderButtonProps) {
  const { color } = useTheme();
  const size = headerMetrics.buttonSize;
  return (
    <Pressable
      feedback="icon"
      accessibilityLabel={label}
      onPress={onPress}
      style={{
        width: size,
        height: size,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        backgroundColor: withAlpha(fixedColors.white, headerMetrics.glassAlpha),
        boxShadow: glassShadow(color.ink),
      }}
    >
      {children}
    </Pressable>
  );
}

function Glyph({ d, width }: { d: string; width: number }) {
  const { color } = useTheme();
  return (
    <Svg width={GLYPH} height={GLYPH} viewBox="0 0 24 24" pointerEvents="none">
      <Path
        d={d}
        fill="none"
        stroke={color.ink}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function BackButton({ label }: { label: string }) {
  return (
    <HeaderButton
      label={label}
      onPress={() => {
        router.back();
      }}
    >
      <View style={{ marginLeft: -2 }}>
        <Glyph d={BACK} width={2.6} />
      </View>
    </HeaderButton>
  );
}

export function CloseButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <HeaderButton label={label} onPress={onPress}>
      <Glyph d={CLOSE} width={2.4} />
    </HeaderButton>
  );
}
