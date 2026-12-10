import { PlaceholderScreen } from '@/shared/navigation';
import { resetProfile } from '@/shared/profile';

export default function SettingsRoute() {
  return (
    <PlaceholderScreen
      title="Settings"
      actions={[
        {
          label: 'Replay onboarding',
          href: '/onboarding/ask',
          mode: 'replace',
          before: resetProfile,
        },
        { label: 'Done', mode: 'back' },
      ]}
    />
  );
}
