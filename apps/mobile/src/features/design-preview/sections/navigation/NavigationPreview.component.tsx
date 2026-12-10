import { Pressable, Text, layout, space } from '@fibermax/design-system';
import { createURL } from 'expo-linking';
import { router } from 'expo-router';
import { View } from 'react-native';
import { ActionList } from '@/shared/navigation';
import { deepLinkPaths, routeGroups, stickers } from './navigation-preview.data';
import { StickerTile } from './StickerTile.component';

const STICKER_EDGE = 96;

function SharedElementDemo() {
  return (
    <View style={{ gap: space.sm }}>
      <Text variant="headline">Shared element</Text>
      <Text variant="subheadline" color="textMuted">
        Tap a sticker. It flies into the next screen and back on swipe or Back.
      </Text>
      <View style={{ flexDirection: 'row', gap: space.md }}>
        {stickers.map((sticker) => (
          <Pressable
            key={sticker.id}
            accessibilityRole="button"
            accessibilityLabel={`Open ${sticker.name}`}
            onPress={() => {
              router.push({
                pathname: '/design-system/navigation/[sticker]',
                params: { sticker: sticker.id },
              });
            }}
          >
            <StickerTile sticker={sticker} edge={STICKER_EDGE} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function DeepLinks() {
  return (
    <View style={{ gap: space.xxs }}>
      <Text variant="headline">Deep links</Text>
      {deepLinkPaths.map((path) => (
        <Text key={path} variant="footnote" color="textMuted" selectable>
          {createURL(path)}
        </Text>
      ))}
    </View>
  );
}

export function NavigationPreview() {
  return (
    <View style={{ gap: layout.sectionGap }}>
      {routeGroups.map((group) => (
        <View key={group.title} style={{ gap: space.sm }}>
          <Text variant="headline">{group.title}</Text>
          <ActionList actions={group.actions} />
        </View>
      ))}
      <SharedElementDemo />
      <DeepLinks />
    </View>
  );
}
