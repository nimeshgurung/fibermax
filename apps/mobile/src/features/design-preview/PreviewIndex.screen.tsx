import { Pressable, Text, layout, radius, space, useTheme } from '@fibermax/design-system';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { previewSections } from './preview-sections.data';

export function PreviewIndexScreen() {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ backgroundColor: color.background }}
      contentContainerStyle={{
        paddingTop: insets.top + space.xxl,
        paddingBottom: insets.bottom + space.xxl,
        paddingHorizontal: layout.screenGutter,
        gap: space.md,
      }}
    >
      <Text variant="largeTitle">Design system</Text>
      {previewSections.map((section) => (
        <Pressable
          key={section.key}
          accessibilityRole="button"
          onPress={() => {
            router.push({ pathname: '/design-system/[section]', params: { section: section.key } });
          }}
          style={{
            padding: layout.cardPadding,
            borderRadius: radius.lg,
            borderCurve: 'continuous',
            backgroundColor: color.surfaceRaised,
          }}
        >
          <View style={{ gap: space.xxs }}>
            <Text variant="headline">{section.title}</Text>
            <Text variant="subheadline" color="textMuted">
              {section.summary}
            </Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}
