import {
  Canvas,
  ColorMatrix,
  Fill,
  FilterMode,
  ImageShader,
  MipmapMode,
  Shader,
  Skia,
} from '@shopify/react-native-skia';
import { useDerivedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { rigFrame } from '../../motion';
import type { RigState } from '../../motion';
import { mascotRigAtlas } from './mascot-art.data';
import { RIG_ART, RIG_MARGIN, RIG_MARKS, RIG_SHADER } from './mascot-rig.constants';
import { useMascotImage } from './useMascotImage.hook';

const effect = Skia.RuntimeEffect.Make(RIG_SHADER);
const sampling = { filter: FilterMode.Linear, mipmap: MipmapMode.None };

type MascotRigProps = {
  rig: SharedValue<RigState>;
  dimension: number;
  tint: { grey: readonly number[]; colour: readonly number[] };
  saturation: SharedValue<number>;
};

const idleMarks = RIG_MARKS[0];

function marks(pose: number) {
  'worklet';
  const mark = RIG_MARKS[pose] ?? idleMarks;
  return {
    uEye0: [...mark.eyes[0]],
    uEye1: [...mark.eyes[1]],
    uEar0: [...mark.ears[0]],
    uEar1: [...mark.ears[1]],
    uEarLen: [...mark.earLength],
    uMouthAt: [...mark.mouth],
  };
}

export function MascotRig({ rig, dimension, tint, saturation }: MascotRigProps) {
  const atlas = useMascotImage(mascotRigAtlas);
  const tile = atlas ? atlas.height() : RIG_ART;
  const uniforms = useDerivedValue(() => {
    const f = rigFrame(rig.get());
    return {
      uTile: tile,
      uScale: dimension / RIG_ART,
      uOff: RIG_MARGIN * RIG_ART,
      uPose: f.pose,
      uBend: f.bend,
      uMouth: f.mouth,
      uPuff: f.puff,
      uEar: f.ears,
      uLook: f.look,
      uLid: f.lid,
      uGulp: f.gulp,
      ...marks(f.pose),
    };
  });
  const matrix = useDerivedValue(() => {
    const amount = saturation.get();
    return tint.grey.map((grey, cell) => grey + ((tint.colour[cell] ?? grey) - grey) * amount);
  });
  const size = dimension * (1 + 2 * RIG_MARGIN);
  const inset = -dimension * RIG_MARGIN;
  if (!effect || !atlas) return null;
  return (
    <Canvas
      pointerEvents="none"
      style={{ position: 'absolute', left: inset, top: inset, width: size, height: size }}
    >
      <Fill>
        <Shader source={effect} uniforms={uniforms}>
          <ImageShader image={atlas} tx="decal" ty="decal" fit="none" sampling={sampling} />
        </Shader>
        <ColorMatrix matrix={matrix} />
      </Fill>
    </Canvas>
  );
}
