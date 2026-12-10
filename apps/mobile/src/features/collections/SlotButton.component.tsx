import {
  MicrobeGlyph,
  Pressable,
  Text,
  TickMark,
  foodColours,
  foodSwatch,
  mix,
  radius,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import type { Theme } from '@fibermax/design-system';
import type { ViewStyle } from 'react-native';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { newSlotPop } from './collections.motion';
import type {
  CircleKind,
  CollectionSet,
  SetSlot,
  SlotFace,
  SlotFill,
  SlotHue,
} from './collections.types';
import { circleKind, labelTone, slotFaceOf, slotHueOf, slotState } from './collections.utils';
import { SlotRing } from './SlotRing.component';
import { usePopIn } from './usePopIn.hook';

const CIRCLE = 52;
const GLYPH = 36;
const NUMBER_SHARE = 0.62;

const glyphFades = {
  faded: { opacity: 0.22, filter: [{ grayscale: 1 }] },
  part: { opacity: 0.75 },
  full: {},
  empty: {},
} as const satisfies Record<string, ViewStyle>;

function resolveHue(hue: SlotHue, theme: Theme): string {
  if (hue.from === 'food') return foodColours[hue.colour];
  return hue.from === 'family' ? foodSwatch(theme.family, hue.kind).chip : theme.color.deep;
}

function circleStyle(kind: CircleKind, hue: string, surface: string): ViewStyle {
  const looks: Record<CircleKind, ViewStyle> = {
    solid: {
      backgroundColor: hue,
      boxShadow: [{ offsetX: 0, offsetY: 5, blurRadius: 12, color: withAlpha(hue, 0.35) }],
    },
    full: { backgroundColor: mix(surface, hue, 0.17) },
    part: { backgroundColor: mix(surface, hue, 0.09) },
    ringed: {},
    dashed: { borderWidth: 2, borderStyle: 'dashed', borderColor: withAlpha(hue, 0.38) },
  };
  return looks[kind];
}

function UnknownFace() {
  const { color } = useTheme();
  return (
    <Text variant="headline" emphasized ink={withAlpha(color.ink, 0.2)} size={17} leading={17}>
      ?
    </Text>
  );
}

function TickFace({ light }: { light: boolean }) {
  const { color } = useTheme();
  const tick = light ? withAlpha(color.ink, 0.55) : color.surfaceRaised;
  return <TickMark size={20} colour={tick} variant="set" strokeWidth={3.2} />;
}

function FaceView({ face }: { face: SlotFace }) {
  if (face.show === 'tick') return <TickFace light={face.light} />;
  if (face.show === 'glyph') {
    return (
      <View style={glyphFades[face.fade]}>
        <MicrobeGlyph kind={face.kind} size={GLYPH} plain />
      </View>
    );
  }
  return face.show === 'unknown' ? <UnknownFace /> : null;
}

type SlotButtonProps = {
  set: CollectionSet;
  slot: SetSlot;
  fill: SlotFill;
  open: boolean;
  width: number;
  popDelay: number | null;
  onPress: (hue: string) => void;
};

export function SlotButton({ set, slot, fill, open, width, popDelay, onPress }: SlotButtonProps) {
  const theme = useTheme();
  const { color } = theme;
  const hue = resolveHue(slotHueOf(set, slot, fill), theme);
  const popStyle = usePopIn(newSlotPop, popDelay);
  const number = mix(color.ink, color.deep, NUMBER_SHARE);
  const kind = circleKind(set, fill);
  const tones = { number, ink: color.ink, mute: color.mute };
  const ringed = kind === 'ringed' || kind === 'part';
  return (
    <View style={{ width }}>
      <Pressable
        feedback="plant"
        accessibilityLabel={`${slot.label}, ${slotState(fill)}`}
        accessibilityState={{ expanded: open }}
        onPress={() => {
          onPress(hue);
        }}
        style={{ alignItems: 'center', gap: 7, paddingVertical: 2 }}
      >
        <Animated.View
          style={[
            {
              width: CIRCLE,
              height: CIRCLE,
              borderRadius: radius.full,
              alignItems: 'center',
              justifyContent: 'center',
              outlineColor: color.deep,
              outlineStyle: 'solid',
              outlineWidth: Number(open) * 2.5,
              outlineOffset: 3,
            },
            circleStyle(kind, hue, color.surfaceRaised),
            popStyle,
          ]}
        >
          <FaceView face={slotFaceOf(set, slot, fill)} />
          {ringed ? <SlotRing fill={fill} hue={hue} number={number} /> : null}
        </Animated.View>
        <Text
          variant="caption2"
          align="center"
          ink={tones[labelTone(open, fill.status)]}
          size={11.5}
          leading={13.8}
        >
          {slot.label}
        </Text>
      </Pressable>
    </View>
  );
}
