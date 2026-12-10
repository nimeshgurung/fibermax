import { fixedColors, withAlpha } from '@fibermax/design-system';
import type { Theme } from '@fibermax/design-system';
import { Platform } from 'react-native';
import type { ViewStyle } from 'react-native';

const WEB = Platform.OS === 'web';
const MIC = 40;

export const askPillGeometry = {
  bottom: 98,
  height: 52,
  mic: MIC,
  micLeft: 6,
  textLeft: 56,
  restPad: 20,
} as const;

const white = (alpha: number) => withAlpha(fixedColors.white, alpha);

export function askPillGlass({ color }: Theme): ViewStyle {
  return {
    backgroundColor: white(WEB ? 0.52 : 0.86),
    boxShadow: [
      { offsetX: 0, offsetY: 1, blurRadius: 0, color: white(0.9), inset: true },
      { offsetX: 0, offsetY: -1, blurRadius: 0, color: white(0.25), inset: true },
      {
        offsetX: 0,
        offsetY: 0,
        blurRadius: 0,
        spreadDistance: 0.5,
        color: white(0.55),
        inset: true,
      },
      { offsetX: 0, offsetY: 12, blurRadius: 32, color: withAlpha(color.ink, 0.14) },
      { offsetX: 0, offsetY: 1, blurRadius: 3, color: withAlpha(color.ink, 0.08) },
    ],
    ...(WEB ? { backdropFilter: 'blur(24px) saturate(1.9)' } : {}),
  };
}

export function askMicDisc({ color }: Theme): ViewStyle {
  return {
    position: 'absolute',
    left: askPillGeometry.micLeft,
    top: '50%',
    marginTop: -MIC / 2,
    width: MIC,
    height: MIC,
    borderRadius: MIC / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: `linear-gradient(135deg, ${color.brand}, ${color.deep})`,
    boxShadow: [{ offsetX: 0, offsetY: 4, blurRadius: 12, color: withAlpha(color.deep, 0.32) }],
  };
}
