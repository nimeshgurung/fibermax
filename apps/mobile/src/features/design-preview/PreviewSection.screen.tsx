import { Pressable, Text, layout, space, useTheme } from '@fibermax/design-system';
import { router } from 'expo-router';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { previewSections } from './preview-sections.data';

type PreviewSectionScreenProps = {
  sectionKey: string;
};

export function PreviewSectionScreen({ sectionKey }: PreviewSectionScreenProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const section = previewSections.find((candidate) => candidate.key === sectionKey);
  return (
    <ScrollView
      style={{ backgroundColor: color.background }}
      contentContainerStyle={{
        paddingTop: insets.top + space.lg,
        paddingBottom: insets.bottom + space.xxl,
        paddingHorizontal: layout.screenGutter,
        gap: space.xl,
      }}
    >
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          router.back();
        }}
      >
        <Text variant="callout" color="primaryStrong">
          Back
        </Text>
      </Pressable>
      <Text variant="largeTitle">{section?.title ?? 'Not found'}</Text>
      {section ? <section.Content /> : null}
    </ScrollView>
  );
}
