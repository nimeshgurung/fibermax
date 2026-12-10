import { useNotice } from '@fibermax/design-system';
import { SurfaceDemo } from './SurfaceDemo.component';
import { sampleNotices } from './surfaces-preview.data';

export function NoticeDemo() {
  const notice = useNotice();
  const single = sampleNotices.map((request) => ({
    label: request.label,
    onPress: () => {
      notice.show(request.notice);
    },
  }));
  const queueAll = {
    label: 'Queue all three',
    onPress: () => {
      sampleNotices.forEach((request) => {
        notice.show(request.notice);
      });
    },
  };
  return (
    <SurfaceDemo
      title="Notice"
      caption="The island peek: a pill that drops from the top, stays long enough to read, then lifts away. VoiceOver reads it out and it waits longer while a screen reader is on. Tap to dismiss early; several queue up."
      actions={[...single, queueAll]}
    />
  );
}
