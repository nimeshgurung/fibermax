import { fixedColors, mix, withAlpha } from '@fibermax/design-system';
import type { Theme } from '@fibermax/design-system';

export const sheetGeometry = {
  top: 70,
  corner: 38,
  handleWidth: 38,
  handleHeight: 5,
  closeSize: 38,
  rowMinHeight: 58,
  iconTile: 30,
  iconCorner: 9,
  groupCorner: 24,
  separatorInset: 56,
  quietSeparatorInset: 16,
  bodyBottom: 120,
} as const;

export const tileGeometry = {
  height: 92,
  corner: 22,
  mascot: 96,
  mascotSink: 6,
  groundHeight: 34,
  groundSink: 16,
  badge: 22,
  badgeInset: 7,
  ringGap: 2.5,
  ring: 5,
} as const;

const GLASS_SHEEN = 0.95;
const ICON_SHEEN = 0.35;

function lightTones({ color }: Theme) {
  return {
    dim: withAlpha(color.ink, 0.26),
    sheetTop: mix(color.tint, fixedColors.white, 0.5),
    sheetMid: mix(color.tint, color.sky, 0.35),
    sheetBottom: mix(color.tint, color.sky, 0.6),
    sheetSheen: withAlpha(fixedColors.white, GLASS_SHEEN),
    sheetShadow: withAlpha(color.ink, 0.16),
    group: withAlpha(fixedColors.white, 0.64),
    groupQuiet: withAlpha(fixedColors.white, 0.42),
    groupSheen: withAlpha(fixedColors.white, 0.85),
    closeFill: withAlpha(fixedColors.white, 0.62),
  };
}

export function settingsPaint(theme: Theme) {
  const { color } = theme;
  return {
    ...lightTones(theme),
    separator: withAlpha(color.ink, 0.13),
    hairline: withAlpha(color.ink, 0.12),
    handle: withAlpha(color.ink, 0.2),
    track: withAlpha(color.ink, 0.07),
    trackPressed: withAlpha(color.ink, 0.09),
    divider: withAlpha(color.ink, 0.16),
    rowPressed: withAlpha(color.ink, 0.06),
    iconSheen: withAlpha(fixedColors.white, ICON_SHEEN),
    quietIconFrom: mix(color.mute, fixedColors.white, 0.38),
    softShadow: withAlpha(color.ink, 0.1),
  };
}

export type SettingsPaint = ReturnType<typeof settingsPaint>;

export function tilePaint(swatch: string) {
  return {
    top: mix(fixedColors.white, swatch, 0.14),
    bottom: mix(fixedColors.white, swatch, 0.38),
    ground: mix(fixedColors.white, swatch, 0.55),
    edge: withAlpha(swatch, 0.4),
    ring: swatch,
    gap: fixedColors.white,
    badge: swatch,
  };
}
