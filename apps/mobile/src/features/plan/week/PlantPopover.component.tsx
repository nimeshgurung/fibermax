import {
  Text,
  nextFrame,
  foodColours,
  foodSwatch,
  keyframeValue,
  mix,
  duration,
  radius,
  timingConfig,
  useKeyframes,
} from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import type { EatenPlant } from '@/shared/plants';
import { capitalise } from '@/shared/plants';
import { butyrateNote, fibreFacts } from '../fibre-facts.data';
import type { FibreFact } from '../fibre-facts.data';
import { usePlanSurface } from '../plan-surface.context';
import { popoverClose, popoverOpen } from '../plan.motion';
import { splitItalics } from '../plan.utils';
import { usePlanInk } from '../usePlanInk.hook';
import type { PlanInk } from '../usePlanInk.hook';

export type PopoverExit = 'dismiss' | 'snap';

type PopoverSpot = { top: number; arrowX: number; below: boolean; height: number };

const INSET = 12;
const ARROW = 16;
const LINE_STEP = 45;
const FILL_SHARE = 0.11;
const NOTE_INK = 0.66;

type Face = { variant: 'footnote' | 'subheadline' | 'headline'; emphasized: boolean };

type RichProps = {
  text: string;
  ink: string;
  size: number;
  leading: number;
  face: Face;
  italicFace: Face;
};

function Rich({ text, ink, size, leading, face, italicFace }: RichProps) {
  return (
    <Text {...face} ink={ink} size={size} leading={leading} lineBreakStrategyIOS="standard">
      {splitItalics(text).map((part) =>
        part.italic ? (
          <Text key={part.text} {...italicFace} ink={ink} size={size} leading={leading} italic>
            {part.text}
          </Text>
        ) : (
          part.text
        ),
      )}
    </Text>
  );
}

type LineProps = { index: number; settled: boolean; children: ReactNode };

function Line({ index, settled, children }: LineProps) {
  const t = useSharedValue(Number(settled));
  useEffect(() => {
    if (settled) return undefined;
    return nextFrame(() => {
      t.set(
        withDelay(
          popoverOpen.lineDelay + index * LINE_STEP,
          withTiming(1, timingConfig(popoverOpen.lineLength, { easing: 'cssEaseOut' })),
        ),
      );
    });
  }, [index, settled, t]);
  const style = useAnimatedStyle(() => ({
    opacity: t.get(),
    transform: [{ translateY: (1 - t.get()) * popoverOpen.lineRise }],
  }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

function Head({ plant, chip, early }: { plant: EatenPlant; chip: string; early: boolean }) {
  const ink = usePlanInk();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
      <View
        style={{
          width: 9,
          height: 9,
          borderRadius: radius.full,
          backgroundColor: plant.colour ? foodColours[plant.colour] : chip,
        }}
      />
      <Text variant="footnote" emphasized ink={ink.number} size={13} leading={13}>
        {capitalise(plant.name)}
      </Text>
      {early ? (
        <View
          style={{
            marginLeft: 'auto',
            paddingVertical: 4,
            paddingHorizontal: 8,
            borderRadius: radius.full,
            backgroundColor: ink.fade(ink.card, 0.75),
          }}
        >
          <Text
            variant="caption2"
            emphasized
            ink={ink.tinted(ink.ink, 0.66)}
            size={10.5}
            leading={10.5}
          >
            Early evidence
          </Text>
        </View>
      ) : null}
    </View>
  );
}

function factLines(ink: PlanInk, fact: FibreFact, chip: string) {
  return [
    {
      key: 'fibre',
      node: (
        <View style={{ marginTop: 9 }}>
          <Rich
            text={fact.fibre}
            ink={ink.ink}
            size={15.5}
            leading={20.15}
            face={{ variant: 'subheadline', emphasized: true }}
            italicFace={{ variant: 'headline', emphasized: false }}
          />
        </View>
      ),
    },
    {
      key: 'feeds',
      node: (
        <View style={{ marginTop: 5 }}>
          <Rich
            text={fact.feeds}
            ink={ink.fade(ink.ink, 0.78)}
            size={14}
            leading={19.6}
            face={{ variant: 'subheadline', emphasized: false }}
            italicFace={{ variant: 'headline', emphasized: false }}
          />
        </View>
      ),
    },
    {
      key: 'note',
      node: (
        <View
          style={{
            marginTop: 11,
            paddingTop: 10,
            borderTopWidth: 1.5,
            borderTopColor: ink.fade(chip, 0.16),
          }}
        >
          <Rich
            text={butyrateNote}
            ink={mix(ink.tinted(chip, FILL_SHARE), ink.ink, NOTE_INK)}
            size={12.5}
            leading={17.5}
            face={{ variant: 'footnote', emphasized: false }}
            italicFace={{ variant: 'footnote', emphasized: false }}
          />
        </View>
      ),
    },
  ];
}

function Arrow({ spot, fill }: { spot: PopoverSpot; fill: string }) {
  return (
    <View
      style={{
        position: 'absolute',
        left: spot.arrowX - ARROW / 2,
        [spot.below ? 'top' : 'bottom']: -6,
        width: ARROW,
        height: ARROW,
        backgroundColor: fill,
        borderRadius: 4,
        transform: [{ rotate: '45deg' }],
      }}
    />
  );
}

function useOpenStyle(closing: PopoverExit | null, onGone?: () => void) {
  const settled = closing !== null;
  const open = useKeyframes(Number(settled));
  const close = useKeyframes(0);
  const [measured, setMeasured] = useState(settled);
  const { play } = open;
  const { play: playClose } = close;
  useEffect(() => {
    if (measured && !settled) play(popoverOpen.play);
  }, [measured, settled, play]);
  useEffect(() => {
    if (!closing) return undefined;
    playClose({ ...popoverClose.play, length: closing });
    const timer = setTimeout(() => {
      onGone?.();
    }, duration[closing]);
    return () => {
      clearTimeout(timer);
    };
  }, [closing, onGone, playClose]);
  const style = useAnimatedStyle(() => {
    const t = open.progress.get();
    const out = close.progress.get();
    const shown = keyframeValue(t, popoverOpen.opacity.offsets, popoverOpen.opacity.values);
    const fading = keyframeValue(out, popoverClose.opacity.offsets, popoverClose.opacity.values);
    const grow = keyframeValue(t, popoverOpen.scale.offsets, popoverOpen.scale.values);
    const shrink = keyframeValue(out, popoverClose.scale.offsets, popoverClose.scale.values);
    return {
      opacity: Number(measured) * shown * fading,
      transform: [{ scale: grow * shrink }],
    };
  });
  const onMeasured = () => {
    setMeasured(true);
  };
  return { style, onMeasured };
}

type PlantPopoverProps = {
  plant: EatenPlant;
  spot: PopoverSpot;
  closing: PopoverExit | null;
  onMeasure: (height: number) => void;
  onGone?: () => void;
};

export function PlantPopover({ plant, spot, closing, onMeasure, onGone }: PlantPopoverProps) {
  const ink = usePlanInk();
  const opening = useOpenStyle(closing, onGone);
  const { markInside } = usePlanSurface();
  const fact = fibreFacts[plant.kind];
  if (!fact) return null;
  const chip = foodSwatch(ink.theme.family, plant.kind).chip;
  const fill = ink.tinted(chip, FILL_SHARE);
  const lines = [
    { key: 'head', node: <Head plant={plant} chip={chip} early={fact.early} /> },
    ...factLines(ink, fact, chip),
  ];
  return (
    <Animated.View
      accessibilityRole="summary"
      accessibilityLabel={capitalise(plant.name)}
      pointerEvents={closing ? 'none' : 'auto'}
      onStartShouldSetResponderCapture={markInside}
      onLayout={(event) => {
        if (!closing) onMeasure(event.nativeEvent.layout.height);
        opening.onMeasured();
      }}
      style={[
        {
          position: 'absolute',
          zIndex: 6,
          left: INSET,
          right: INSET,
          top: spot.top,
          paddingTop: 15,
          paddingHorizontal: 18,
          paddingBottom: 14,
          borderRadius: 24,
          backgroundColor: fill,
          transformOrigin: `${spot.arrowX}px ${spot.below ? -8 : spot.height + 8}px`,
          boxShadow: [
            { offsetX: 0, offsetY: 20, blurRadius: 44, color: ink.fade(ink.ink, 0.2) },
            { offsetX: 0, offsetY: 2, blurRadius: 6, color: ink.fade(ink.ink, 0.08) },
            {
              offsetX: 0,
              offsetY: 0,
              blurRadius: 0,
              spreadDistance: 0.5,
              color: ink.fade(ink.ink, 0.07),
            },
          ],
        },
        opening.style,
      ]}
    >
      <Arrow spot={spot} fill={fill} />
      {lines.map((line, index) => (
        <Line key={line.key} index={index} settled={closing !== null}>
          {line.node}
        </Line>
      ))}
    </Animated.View>
  );
}
