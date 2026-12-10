import { PlaceholderScreen } from '@/shared/navigation';

export default function TodayRoute() {
  return (
    <PlaceholderScreen
      title="Today"
      actions={[
        { label: 'Photo', href: '/camera' },
        { label: 'Ask Max', href: '/ask-max' },
        { label: 'Settings', href: '/settings' },
        { label: 'Design system', href: '/design-system', mode: 'dismissTo' },
      ]}
    />
  );
}
