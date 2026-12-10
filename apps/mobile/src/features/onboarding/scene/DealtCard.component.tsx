import type { Tweak } from '@fibermax/api-contract';
import {
  Pressable,
  cornerCurve,
  hapticForInteraction,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useImperativeHandle, useRef } from 'react';
import type { Ref } from 'react';
import { View, useWindowDimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import { cardFrame, cardMove, hiddenCard } from './card-frame.utils';
import type { CardPath } from './card-frame.utils';
import { FullFace, MiniFace } from './CardFace.component';
import { useScene } from './scene.context';
import type { CardHandle } from './scene.types';
import { placedBox, tween } from './tween.utils';
import { useCardColor } from './useChipColor.hook';

type DealtCardProps = {
  tweak: Tweak;
  skipped: boolean;
  toggleable: boolean;
  showMini: boolean;
  onToggle: () => void;
  ref: Ref<CardHandle>;
};

const CARD = { width: 350, radius: 26, mini: 44, miniRadius: 22, chip: 36 } as const;
const MS = { deal: 720, shrink: 620, up: 120, fly: 450, fade: 300 } as const;
const SKIPPED_FADE = 0.45;

function useCardSize() {
  const sizeRef = useRef({ full: 0, mini: 0 });
  const waitersRef = useRef<(() => void)[]>([]);
  const measured = () =>
    sizeRef.current.full > 0
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          waitersRef.current.push(resolve);
        });
  const measure = {
    full: (height: number) => {
      sizeRef.current.full = height;
      if (height > 0) {
        waitersRef.current.splice(0).forEach((resolve) => {
          resolve();
        });
      }
    },
    mini: (width: number) => {
      sizeRef.current.mini = width;
    },
  };
  return { sizeRef, measured, measure };
}

function useCardMoves(centre: number) {
  const { still } = useScene();
  const driver = useSharedValue(1);
  const path = useSharedValue<CardPath>(hiddenCard);
  const { sizeRef, measured, measure } = useCardSize();

  const go = (next: CardPath, ms: number) => {
    path.set(next);
    return tween(driver, ms, still);
  };
  const now = () => cardFrame(path.get(), 1);
  const from = () => {
    const a = now();
    return { ...hiddenCard, x0: a.x, y0: a.y, w0: a.w, h0: a.h, rad0: a.rad, full0: 0 };
  };

  const handle: CardHandle = {
    deal: async (chip, chipWidth, top, dir) => {
      await measured();
      const h0 = CARD.chip * chip.k;
      const h1 = sizeRef.current.full;
      return go(
        {
          ...hiddenCard,
          move: cardMove.deal,
          x0: chip.x,
          y0: chip.y,
          w0: chipWidth * chip.k,
          h0,
          rad0: h0 / 2,
          rot0: chip.rot,
          x1: centre,
          y1: top + h1 / 2,
          w1: CARD.width,
          h1,
          rad1: CARD.radius,
          dir,
        },
        MS.deal,
      );
    },
    shrink: (to) =>
      go(
        {
          ...from(),
          move: cardMove.shrink,
          x1: to.x,
          y1: to.y,
          w1: sizeRef.current.mini,
          h1: CARD.mini,
          rad1: CARD.miniRadius,
        },
        MS.shrink,
      ),
    fade: () => go({ ...path.get(), move: cardMove.fade }, MS.fade),
    fly: async (to) => {
      const a = from();
      const resting = { x1: a.x0, y1: a.y0, w1: a.w0, h1: a.h0, rad1: a.rad0 };
      await go({ ...a, ...resting, move: cardMove.up }, MS.up);
      await go({ ...a, move: cardMove.fly, y0: a.y0 - 6, x1: to.x, y1: to.y }, MS.fly);
    },
    height: () => sizeRef.current.full,
  };
  return { driver, path, measure, handle };
}

function cardShell(color: ReturnType<typeof useTheme>['color']) {
  return {
    position: 'absolute',
    left: 0,
    top: 0,
    overflow: 'hidden',
    borderCurve: cornerCurve,
    backgroundColor: color.surfaceRaised,
    boxShadow: [
      { offsetX: 0, offsetY: 12, blurRadius: 20, color: withAlpha(color.text, 0.13) },
      { offsetX: 0, offsetY: 1, blurRadius: 2, color: withAlpha(color.text, 0.08) },
    ],
  } as const;
}

export function DealtCard({ tweak, skipped, toggleable, showMini, onToggle, ref }: DealtCardProps) {
  const { color } = useTheme();
  const { width } = useWindowDimensions();
  const ink = useCardColor(tweak);
  const { driver, path, measure, handle } = useCardMoves(width / 2);
  useImperativeHandle(ref, () => handle);

  const frame = useDerivedValue(() => cardFrame(path.get(), driver.get()));
  const boxStyle = useAnimatedStyle(() => {
    const f = frame.get();
    return placedBox(f, f.rad, f.opacity);
  });
  const fullStyle = useAnimatedStyle(() => ({ opacity: frame.get().full }));
  const miniStyle = useAnimatedStyle(() => ({ opacity: frame.get().mini }));
  const bgStyle = useAnimatedStyle(() => ({ opacity: frame.get().bg }));

  return (
    <Animated.View
      pointerEvents={toggleable ? 'auto' : 'none'}
      style={[cardShell(color), boxStyle]}
    >
      <Pressable
        haptic={hapticForInteraction.selectionChange}
        disabled={!toggleable}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: !skipped, disabled: !toggleable }}
        accessibilityLabel={tweak.title}
        accessibilityHint="Keeps or skips this one"
        onPress={onToggle}
        style={{ flex: 1 }}
      >
        <Animated.View
          onLayout={({ nativeEvent }) => {
            measure.full(nativeEvent.layout.height);
          }}
          style={[{ position: 'absolute', left: 0, top: 0 }, fullStyle]}
        >
          <View style={{ opacity: skipped ? SKIPPED_FADE : 1 }}>
            <FullFace tweak={tweak} ink={ink} skipped={skipped} />
          </View>
        </Animated.View>
        {showMini ? (
          <Animated.View
            onLayout={({ nativeEvent }) => {
              measure.mini(nativeEvent.layout.width);
            }}
            style={[{ position: 'absolute', left: 0, top: 0 }, miniStyle]}
          >
            <MiniFace tweak={tweak} ink={ink} />
          </Animated.View>
        ) : null}
        <Animated.View
          pointerEvents="none"
          style={[{ position: 'absolute', inset: 0, backgroundColor: ink }, bgStyle]}
        />
      </Pressable>
    </Animated.View>
  );
}
