import type { Tweak } from '@fibermax/api-contract';
import { Text, fixedColors, moodColors, useTheme, withAlpha } from '@fibermax/design-system';
import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { HabitPill } from './HabitPill.component';
import { SceneGlass } from './SceneGlass.component';
import { useScene } from './scene.context';
import { useSceneMute } from './useSceneMute.hook';
import { useReveal } from './useReveal.hook';
import { useTweenNumber } from './useTweenNumber.hook';

const VEIL_IN = { fadeIn: 350, moveIn: 750, easing: 'springy', out: 350 } as const;
const USUAL_IN = { fadeIn: 350, moveIn: 350, easing: 'cssEase', out: 0 } as const;
const VEIL = { tint: 0.3, box: 350, radius: 34, glass: 0.52, blur: 18 } as const;
const GLASS = { blur: 24 } as const;

function UsualLine({
  base,
  kept,
  shown,
}: {
  base: number;
  kept: readonly Tweak[];
  shown: boolean;
}) {
  const mute = useSceneMute();
  const { look } = useScene();
  const target = base + kept.slice(0, look.locked).reduce((total, tweak) => total + tweak.grams, 0);
  const grams = useTweenNumber(target, 380);
  const { fade } = useReveal(shown, USUAL_IN);
  const style = useAnimatedStyle(() => ({ opacity: fade.get() }));
  return (
    <Animated.View
      style={[
        { marginTop: 16, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'center' },
        style,
      ]}
    >
      <Text variant="usualLine" ink={mute}>
        Your usual day:{' '}
      </Text>
      <Text variant="usualLine" color="text">{`${base} g → `}</Text>
      <Text variant="usualFigure" color="deep">
        {String(grams)}
      </Text>
      <Text variant="usualLine" color="text">
        {' g'}
      </Text>
    </Animated.View>
  );
}

function GlassFace() {
  const edge = (offsetY: number, alpha: number, spreadDistance = 0) => ({
    inset: true,
    offsetX: 0,
    offsetY,
    blurRadius: 0,
    spreadDistance,
    color: withAlpha(fixedColors.white, alpha),
  });
  return (
    <>
      <SceneGlass blur={GLASS.blur} radius={VEIL.radius} />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: VEIL.radius,
          backgroundColor: withAlpha(fixedColors.white, VEIL.glass),
          boxShadow: [edge(1, 0.9), edge(-1, 0.25), edge(0, 0.55, 0.5)],
        }}
      />
    </>
  );
}

export function LaterVeil({ base, kept }: { base: number; kept: readonly Tweak[] }) {
  const { color, palette, progress } = useTheme();
  const tint = moodColors(palette, progress).tint;
  const { look } = useScene();
  const on = look.handoff === 'later';
  const { fade, move } = useReveal(on, VEIL_IN);
  const veilStyle = useAnimatedStyle(() => ({ opacity: fade.get() }));
  const boxStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: 18 * (1 - move.get()) }, { scale: 0.9 + 0.1 * move.get() }],
  }));

  return (
    <Animated.View
      pointerEvents={on ? 'auto' : 'none'}
      style={[
        {
          position: 'absolute',
          inset: 0,
          alignItems: 'center',
          justifyContent: 'center',
        },
        veilStyle,
      ]}
    >
      <SceneGlass blur={VEIL.blur} />
      <View
        pointerEvents="none"
        style={{ position: 'absolute', inset: 0, backgroundColor: withAlpha(tint, VEIL.tint) }}
      />
      <Animated.View
        accessibilityRole="summary"
        style={[
          {
            width: VEIL.box,
            paddingTop: 26,
            paddingHorizontal: 14,
            paddingBottom: 22,
            borderRadius: VEIL.radius,
            alignItems: 'stretch',
            boxShadow: [
              { offsetX: 0, offsetY: 12, blurRadius: 32, color: withAlpha(color.text, 0.14) },
              { offsetX: 0, offsetY: 1, blurRadius: 3, color: withAlpha(color.text, 0.08) },
            ],
          },
          boxStyle,
        ]}
      >
        <GlassFace />
        <Text variant="laterTitle" color="text" align="center">
          Three weeks later
        </Text>
        <View style={{ marginTop: 18, gap: 9 }}>
          {on
            ? kept.map((tweak, index) => (
                <HabitPill
                  key={tweak.id}
                  tweak={tweak}
                  index={index}
                  shown={look.pills}
                  locked={index < look.locked}
                />
              ))
            : null}
        </View>
        <UsualLine base={base} kept={kept} shown={look.pills} />
      </Animated.View>
    </Animated.View>
  );
}
