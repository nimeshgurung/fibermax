import type { IconGlyph } from './icon.types';
import { interfaceGlyphs } from './interface-glyphs.data';
import { nibbleGlyphs } from './nibble-glyphs.data';
import { tabGlyphs } from './tab-glyphs.data';

export const iconGlyphs = {
  ...nibbleGlyphs,
  ...tabGlyphs,
  ...interfaceGlyphs,
} satisfies Record<string, IconGlyph>;

export type IconName = keyof typeof iconGlyphs;

export const iconNames = Object.keys(iconGlyphs) as readonly IconName[];
