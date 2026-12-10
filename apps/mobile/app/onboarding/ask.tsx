import { PlaceholderScreen } from '@/shared/navigation';

export default function AskStepRoute() {
  return (
    <PlaceholderScreen
      title="What do you eat on a normal day?"
      actions={[
        { label: 'Next', href: '/onboarding/tally' },
        { label: 'Skip', href: '/today', mode: 'replace' },
      ]}
    />
  );
}
