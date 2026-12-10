import { Pressable, Text, layout, radius, space, useTheme } from '@fibermax/design-system';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ActionList } from './ActionList.component';
import type { NavigationAction } from './navigation.types';
import { overlayExpandFromTop } from './navigation.motion';

type OverlayPlaceholderScreenProps = {
  title: string;
  actions: readonly NavigationAction[];
};

export function OverlayPlaceholderScreen({ title, actions }: OverlayPlaceholderScreenProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, paddingTop: insets.top + space.sm, paddingHorizontal: space.sm }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close"
        onPress={() => {
          router.back();
        }}
        style={[StyleSheet.absoluteFill, { backgroundColor: color.scrim }]}
      />
      <Animated.View
        entering={overlayExpandFromTop}
        accessibilityViewIsModal
        style={{
          transformOrigin: 'top',
          padding: layout.cardPadding,
          gap: space.lg,
          borderRadius: radius.xxl,
          borderCurve: 'continuous',
          backgroundColor: color.surfaceRaised,
        }}
      >
        <Text variant="title2">{title}</Text>
        <ActionList actions={actions} />
      </Animated.View>
    </View>
  );
}
