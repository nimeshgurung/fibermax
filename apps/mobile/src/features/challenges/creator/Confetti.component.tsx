import { MicrobeGlyph, timingConfig, usePrefersReducedMotion } from '@fibermax/design-system';
import { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { seeded } from '../gut/crowd.utils';

type Piece = { key: number; kind: number; dx: number; dy: number; spin: number; length: number };

const PIECES = 36;
const LAUNCH_DELAY = 420;

function Bit({ piece }: { piece: Piece }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.set(withDelay(LAUNCH_DELAY, withTiming(1, timingConfig(piece.length, { easing: 'glide' }))));
  }, [piece.length, t]);
  const style = useAnimatedStyle(() => {
    const at = t.get();
    const rise = Math.min(1, at / 0.45);
    const fall = Math.max(0, (at - 0.45) / 0.55);
    return {
      opacity: at === 0 ? 0 : 1 - fall,
      transform: [
        { translateX: piece.dx * rise + piece.dx * 0.3 * fall },
        { translateY: piece.dy * rise + 260 * fall * fall },
        { rotate: `${piece.spin * at}deg` },
        { scale: 0.3 + 0.8 * rise - 0.3 * fall },
      ],
    };
  });
  return (
    <Animated.View style={[{ position: 'absolute', left: -11, top: -11 }, style]}>
      <MicrobeGlyph kind={piece.kind} size={22} plain />
    </Animated.View>
  );
}

export function Confetti({ x, y }: { x: number; y: number }) {
  const reduceMotion = usePrefersReducedMotion();
  const pieces = useMemo(
    () =>
      Array.from({ length: PIECES }, (_, key): Piece => {
        const random = seeded(key + 1);
        const angle = -Math.PI * random();
        const speed = 120 + random() * 140;
        return {
          key,
          kind: Math.floor(random() * 25),
          dx: Math.cos(angle) * speed,
          dy: Math.sin(angle) * speed,
          spin: (random() - 0.5) * 720,
          length: 1300 + random() * 600,
        };
      }),
    [],
  );
  if (reduceMotion) return null;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', zIndex: 27, left: x, top: y }}>
      {pieces.map((piece) => (
        <Bit key={piece.key} piece={piece} />
      ))}
    </View>
  );
}
