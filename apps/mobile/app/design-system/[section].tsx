import { PreviewSectionScreen } from '@/features/design-preview';
import { useLocalSearchParams } from 'expo-router';

export default function PreviewSectionRoute() {
  const { section } = useLocalSearchParams<{ section: string }>();
  return <PreviewSectionScreen sectionKey={section} />;
}
