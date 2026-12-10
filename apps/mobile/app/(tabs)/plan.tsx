import { PlaceholderScreen } from '@/shared/navigation';

export default function PlanRoute() {
  return (
    <PlaceholderScreen
      title="Plan"
      actions={[
        { label: 'Ask Max', href: '/ask-max' },
        { label: 'Settings', href: '/settings' },
      ]}
    />
  );
}
