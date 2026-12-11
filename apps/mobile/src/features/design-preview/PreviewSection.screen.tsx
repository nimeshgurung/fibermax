import { layout, space } from '@fibermax/design-system';
import { HeaderScreen } from '@/shared/header';
import { previewSections } from './preview-sections.data';

type PreviewSectionScreenProps = {
  sectionKey: string;
};

const SECTION_CONTENT = { paddingHorizontal: layout.screenGutter, gap: space.xl } as const;

export function PreviewSectionScreen({ sectionKey }: PreviewSectionScreenProps) {
  const section = previewSections.find((candidate) => candidate.key === sectionKey);
  return (
    <HeaderScreen
      title={section?.title ?? 'Not found'}
      back="Design system"
      contentStyle={SECTION_CONTENT}
    >
      {section ? <section.Content /> : null}
    </HeaderScreen>
  );
}
