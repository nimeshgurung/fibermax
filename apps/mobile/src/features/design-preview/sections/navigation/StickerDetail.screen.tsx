import { Text, layout, space, useTheme } from '@fibermax/design-system';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ActionList } from '@/shared/navigation';
import { findSticker } from './navigation-preview.data';
import { StickerTile } from './StickerTile.component';

const HERO_EDGE = 240;

type StickerDetailScreenProps = {
  stickerId: string;
};

export function StickerDetailScreen({ stickerId }: StickerDetailScreenProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const sticker = findSticker(stickerId);
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        gap: layout.sectionGap,
        paddingTop: insets.top + space.giant,
        paddingHorizontal: layout.screenGutter,
        backgroundColor: color.background,
      }}
    >
      {sticker ? <StickerTile sticker={sticker} edge={HERO_EDGE} /> : null}
      <Text variant="title2" align="center">
        {sticker ? `${sticker.name}: ${sticker.fibre} of fibre` : 'Not found'}
      </Text>
      <View style={{ alignSelf: 'stretch' }}>
        <ActionList actions={[{ label: 'Back', mode: 'back' }]} />
      </View>
    </View>
  );
}
