import { PlaceholderScreen } from '@/shared/navigation';

export default function CollectionsRoute() {
  return (
    <PlaceholderScreen
      title="Collections"
      actions={[
        { label: 'Ask Max', href: '/ask-max' },
        { label: 'Settings', href: '/settings' },
      ]}
    />
  );
}
