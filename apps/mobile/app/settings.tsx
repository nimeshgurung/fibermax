import { PlaceholderScreen } from '@/shared/navigation';

export default function SettingsRoute() {
  return (
    <PlaceholderScreen
      title="Settings"
      actions={[
        { label: 'Replay onboarding', href: '/onboarding/ask', mode: 'replace' },
        { label: 'Done', mode: 'back' },
      ]}
    />
  );
}
