import { Text, layout, space, useTheme } from '@fibermax/design-system';
import { createURL } from 'expo-linking';
import { usePathname } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ActionList } from './ActionList.component';
import type { NavigationAction } from './navigation.types';

type PlaceholderScreenProps = {
  title: string;
  actions: readonly NavigationAction[];
};

export function PlaceholderScreen({ title, actions }: PlaceholderScreenProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  return (
    <ScrollView
      style={{ backgroundColor: color.background }}
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: 'center',
        paddingTop: insets.top + space.xxl,
        paddingBottom: insets.bottom + space.xxl,
        paddingHorizontal: layout.screenGutter,
        gap: layout.sectionGap,
      }}
    >
      <View style={{ gap: space.xs }}>
        <Text variant="largeTitle" align="center">
          {title}
        </Text>
        <Text variant="footnote" color="textMuted" align="center" selectable>
          {createURL(pathname)}
        </Text>
      </View>
      <ActionList actions={actions} />
    </ScrollView>
  );
}
