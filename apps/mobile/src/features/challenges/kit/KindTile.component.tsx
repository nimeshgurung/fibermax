import { GlyphTile } from '@fibermax/design-system';
import { useChallengeInk } from './useChallengeInk.hook';

const GLYPH_SHARE = 0.72;

type KindTileProps = { kind: number; size?: number; empty?: boolean; wash?: number };

export function KindTile({ kind, size = 44, empty = false }: KindTileProps) {
  const ink = useChallengeInk();
  return (
    <GlyphTile
      kind={kind}
      size={size}
      glyphSize={Math.round(size * GLYPH_SHARE)}
      background={empty ? ink.white : ink.tileWash(kind)}
      dimmed={empty}
      style={
        empty
          ? {
              borderWidth: 2,
              borderStyle: 'dashed',
              borderColor: ink.theme.color.outlineStrong,
            }
          : undefined
      }
    />
  );
}
