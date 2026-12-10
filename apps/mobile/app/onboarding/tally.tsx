import { PlaceholderScreen } from '@/shared/navigation';

export default function TallyStepRoute() {
  return (
    <PlaceholderScreen
      title="About 13 g on a normal day"
      actions={[
        { label: 'Find easy wins', href: '/onboarding/tweaks' },
        { label: 'Skip', href: '/today', mode: 'replace' },
      ]}
    />
  );
}
