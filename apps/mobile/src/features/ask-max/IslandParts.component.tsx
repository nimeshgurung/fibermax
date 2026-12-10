import {
  MascotPortrait,
  ambientDuration,
  familyColors,
  fixedColors,
  islandColors,
  mix,
  plantColours,
  timingConfig,
  usePrefersReducedMotion,
  useTheme,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import type { Swap } from './ask-max.data';
import { MicrobeGlyph } from './MicrobeGlyph.component';

const ART_SCALE = 2.5;
const ART_X = 0.51;
const ART_Y = 0.6;
const DOT_RISE = 0.35;
const DOT_FALL = 0.35;
const DOT_GAP = 150;

function useLoop(length: number, still: boolean, delay = 0, rest = 0) {
  const phase = useSharedValue(0);
  useEffect(() => {
    if (still) return undefined;
    const half = timingConfig((length - rest) / 2, { easing: 'cssEaseInOut' });
    phase.set(
      withDelay(
        delay,
        withRepeat(
          withSequence(withTiming(1, half), withTiming(0, half), withTiming(0, { duration: rest })),
          -1,
        ),
      ),
    );
    return () => {
      cancelAnimation(phase);
    };
  }, [delay, length, phase, rest, still]);
  return phase;
}

type MaxAvatarProps = { dimension: number; bob?: boolean };

export function MaxAvatar({ dimension, bob = false }: MaxAvatarProps) {
  const { palette } = useTheme();
  const still = usePrefersReducedMotion() || !bob;
  const phase = useLoop(ambientDuration.bob, still);
  const art = dimension * ART_SCALE;
  const bobStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -1.5 * phase.get() }, { rotate: `${-4 * phase.get()}deg` }],
  }));
  return (
    <View
      style={{
        width: dimension,
        height: dimension,
        borderRadius: dimension / 2,
        overflow: 'hidden',
        backgroundColor: mix(islandColors.avatarGround, palette.swatch, 0.34),
      }}
    >
      <Animated.View
        style={[
          {
            position: 'absolute',
            left: (dimension - art) * ART_X,
            top: (dimension - art) * ART_Y,
          },
          bobStyle,
        ]}
      >
        <MascotPortrait palette={palette} dimension={art} />
      </Animated.View>
    </View>
  );
}

function Dot({ index, size, still }: { index: number; size: number; still: boolean }) {
  const { palette } = useTheme();
  const rest = ambientDuration.dots * (1 - DOT_RISE - DOT_FALL);
  const phase = useLoop(ambientDuration.dots, still, index * DOT_GAP, rest);
  const style = useAnimatedStyle(() => ({
    opacity: still ? 1 : 0.3 + 0.7 * phase.get(),
    transform: [{ translateY: -3 * phase.get() }],
  }));
  return (
    <Animated.View
      style={[
        { width: size, height: size, borderRadius: size / 2, backgroundColor: palette.swatch },
        style,
      ]}
    />
  );
}

export function ThinkingDots({ size = 6.5, gap = 5 }: { size?: number; gap?: number }) {
  const still = usePrefersReducedMotion();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap }}>
      {[0, 1, 2].map((index) => (
        <Dot key={index} index={index} size={size} still={still} />
      ))}
    </View>
  );
}

const tileSizes = {
  card: {
    box: 48,
    corner: 17,
    glyph: 36,
    badge: 14,
    ring: 2.5,
    inset: -3,
    edge: islandColors.raised,
    fade: 1,
    glyphAlign: 'center',
    lift: 0,
  },
  row: {
    box: 40,
    corner: 14,
    glyph: 30,
    badge: 12,
    ring: 2.5,
    inset: -3,
    edge: islandColors.raised,
    fade: 1,
    glyphAlign: 'flex-start',
    lift: 3,
  },
  old: {
    box: 26,
    corner: 13,
    glyph: 20,
    badge: 10,
    ring: 2,
    inset: -2,
    edge: islandColors.surface,
    fade: 0.8,
    glyphAlign: 'center',
    lift: 0,
  },
} as const;

type PlantTileProps = { swap: Swap; size: keyof typeof tileSizes };

export function PlantTile({ swap, size }: PlantTileProps) {
  const { palette } = useTheme();
  const geometry = tileSizes[size];
  const swatches = familyColors(palette, 1).families;
  const chip = swatches[swap.kind % swatches.length]?.chip ?? palette.swatch;
  return (
    <View
      style={{
        width: geometry.box,
        height: geometry.box,
        marginTop: geometry.lift,
        borderRadius: geometry.corner,
        alignItems: geometry.glyphAlign,
        justifyContent: 'center',
        backgroundColor: mix(fixedColors.white, chip, 0.24),
        opacity: geometry.fade,
      }}
    >
      <MicrobeGlyph kind={swap.kind} dimension={geometry.glyph} />
      <View
        style={{
          position: 'absolute',
          right: geometry.inset,
          bottom: geometry.inset,
          width: geometry.badge,
          height: geometry.badge,
          borderRadius: geometry.badge / 2,
          backgroundColor: plantColours[swap.colour],
          boxShadow: [
            {
              offsetX: 0,
              offsetY: 0,
              blurRadius: 0,
              spreadDistance: geometry.ring,
              color: geometry.edge,
            },
          ],
        }}
      />
    </View>
  );
}
