import { PlaceholderScreen } from '@/shared/navigation';

export default function TweaksStepRoute() {
  return (
    <PlaceholderScreen
      title="Two easy tweaks"
      actions={[
        { label: 'Sounds good', href: '/onboarding/pace' },
        { label: 'Skip', href: '/today', mode: 'replace' },
      ]}
    />
  );
}
