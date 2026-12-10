import { Text, radius, useTheme } from '@fibermax/design-system';
import { SharedElement } from '@/shared/navigation';
import type { stickers } from './navigation-preview.data';
import { stickerTag } from './navigation-preview.data';

type StickerTileProps = {
  sticker: (typeof stickers)[number];
  edge: number;
};

export function StickerTile({ sticker, edge }: StickerTileProps) {
  const { color } = useTheme();
  return (
    <SharedElement
      tag={stickerTag(sticker.id)}
      style={{
        width: edge,
        height: edge,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: edge > 120 ? radius.xxl : radius.lg,
        borderCurve: 'continuous',
        backgroundColor: color[sticker.tone],
      }}
    >
      <Text variant={edge > 120 ? 'title1' : 'headline'} color={sticker.ink}>
        {sticker.name}
      </Text>
    </SharedElement>
  );
}
