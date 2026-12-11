import { Pressable, Text, layout, radius, space, useTheme } from '@fibermax/design-system';
import { router } from 'expo-router';
import { View } from 'react-native';
import { HeaderScreen } from '@/shared/header';
import { previewSections } from './preview-sections.data';

const INDEX_CONTENT = { paddingHorizontal: layout.screenGutter, gap: space.md } as const;

export function PreviewIndexScreen() {
  const { color } = useTheme();
  return (
    <HeaderScreen title="Design system" back="Back" contentStyle={INDEX_CONTENT}>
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
    </HeaderScreen>
  );
}
