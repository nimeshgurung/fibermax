import { Text, fontFamily, useTheme } from '@fibermax/design-system';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Stop, Text as SvgText } from 'react-native-svg';
import { kindChipColour } from '../food-kinds.utils';
import { sceneLayout } from '../onboarding.motion';
import { plusTheseLabel } from '../onboarding.utils';
import { useScene } from './scene.context';
import { useReveal } from './useReveal.hook';
import { useSceneMute } from './useSceneMute.hook';
import { useTweenNumber } from './useTweenNumber.hook';

const HEAD_IN = { fadeIn: 350, moveIn: 600, easing: 'overshoot', out: 250 } as const;
const ARROW_IN = { fadeIn: 350, moveIn: 600, easing: 'bounce', out: 250 } as const;
const FIGURE = { size: 54, minWidth: 54 * 1.1, baseline: 45.9, tracking: -1.89 } as const;
const GRADIENT_KINDS = [2, 10] as const;
const GRADIENT_ANGLE = (100 * Math.PI) / 180;
const GRADIENT = { sin: Math.sin(GRADIENT_ANGLE), cos: Math.cos(GRADIENT_ANGLE) } as const;

function Head({ on, children, sub }: { on: boolean; children: ReactNode; sub: string }) {
  const mute = useSceneMute();
  const { fade, move } = useReveal(on, HEAD_IN);
  const style = useAnimatedStyle(() => ({
    opacity: fade.get(),
    transform: [{ translateY: 12 * (1 - move.get()) }, { scale: 0.94 + 0.06 * move.get() }],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      accessibilityElementsHidden={!on}
      importantForAccessibility={on ? 'auto' : 'no-hide-descendants'}
      style={[
        { position: 'absolute', left: 0, right: 0, top: sceneLayout.headTop, alignItems: 'center' },
        style,
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 2 }}>{children}</View>
      <View style={{ marginTop: 9 }}>
        <Text variant="sceneCaption" ink={mute}>
          {sub}
        </Text>
      </View>
    </Animated.View>
  );
}

function Figure({ value }: { value: number }) {
  return (
    <View style={{ minWidth: FIGURE.minWidth, alignItems: 'flex-end' }}>
      <Text variant="sceneFigure" color="text">
        {String(value)}
      </Text>
    </View>
  );
}

function Unit() {
  return (
    <View style={{ marginLeft: 3 }}>
      <Text variant="sceneUnit" color="text">
        g
      </Text>
    </View>
  );
}

function GradientFigure({ value }: { value: number }) {
  const { palette } = useTheme();
  const [box, setBox] = useState<{ width: number; height: number }>({
    width: FIGURE.minWidth,
    height: FIGURE.size,
  });
  const [from, to] = GRADIENT_KINDS.map((kind) => kindChipColour(palette, kind));
  const text = String(value);
  const reach = (Math.abs(box.width * GRADIENT.sin) + Math.abs(box.height * GRADIENT.cos)) / 2;
  const middle = { x: box.width / 2, y: box.height / 2 };
  return (
    <View
      onLayout={({ nativeEvent }) => {
        setBox({ width: nativeEvent.layout.width, height: nativeEvent.layout.height });
      }}
      style={{ minWidth: FIGURE.minWidth, alignItems: 'flex-end' }}
    >
      <Text variant="sceneFigure" ink="transparent">
        {text}
      </Text>
      <Svg
        width={box.width}
        height={box.height}
        style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
      >
        <Defs>
          <LinearGradient
            id="onboarding-grams"
            gradientUnits="userSpaceOnUse"
            x1={middle.x - reach * GRADIENT.sin}
            y1={middle.y + reach * GRADIENT.cos}
            x2={middle.x + reach * GRADIENT.sin}
            y2={middle.y - reach * GRADIENT.cos}
          >
            <Stop offset={0} stopColor={from} />
            <Stop offset={1} stopColor={to} />
          </LinearGradient>
        </Defs>
        <SvgText
          transform={[{ translateX: box.width }, { translateY: FIGURE.baseline }]}
          textAnchor="end"
          fontFamily={fontFamily.bold}
          fontSize={FIGURE.size}
          letterSpacing={FIGURE.tracking}
          fontFeatureSettings="'tnum'"
          fill="url(#onboarding-grams)"
        >
          {text}
        </SvgText>
      </Svg>
    </View>
  );
}

function Arrow({ on }: { on: boolean }) {
  const mute = useSceneMute();
  const { fade, move } = useReveal(on, ARROW_IN);
  const style = useAnimatedStyle(() => ({
    opacity: fade.get(),
    transform: [{ translateX: -10 * (1 - move.get()) }],
  }));
  return (
    <Animated.View style={[{ alignSelf: 'center', marginLeft: 12, marginRight: 8 }, style]}>
      <Svg width={30} height={30} viewBox="0 0 24 24" fill="none">
        <Path
          d="M4 12h15M13 6l6 6-6 6"
          stroke={mute}
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </Animated.View>
  );
}

export function SceneHeads({ base, kept }: { base: number; kept: number }) {
  const mute = useSceneMute();
  const { look } = useScene();
  const tally = useTweenNumber(look.tallyGrams, 420);
  const grams = useTweenNumber(look.gramsTo, 500);
  return (
    <>
      <Head on={look.head === 'tally'} sub="on a normal day">
        <View style={{ marginRight: 5 }}>
          <Text variant="scenePrefix" ink={mute}>
            About
          </Text>
        </View>
        <View
          accessible={look.head === 'tally'}
          accessibilityLabel={look.head === 'tally' ? `${look.tallyGrams} grams` : undefined}
        >
          <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
            <Figure value={tally} />
            <Unit />
          </View>
        </View>
      </Head>
      <Head on={look.head === 'grams'} sub={plusTheseLabel(kept)}>
        <Figure value={base} />
        <Unit />
        <Animated.View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
          <Arrow on={look.arrow} />
          <View
            accessible={look.head === 'grams'}
            accessibilityLabel={look.head === 'grams' ? `${look.gramsTo} grams` : undefined}
            style={{ flexDirection: 'row', alignItems: 'baseline' }}
          >
            <GradientFigure value={grams} />
            <Unit />
          </View>
        </Animated.View>
      </Head>
    </>
  );
}
