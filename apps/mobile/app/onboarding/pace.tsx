import { PlaceholderScreen } from '@/shared/navigation';
import { updateProfile } from '@/shared/profile';

export default function PaceStepRoute() {
  return (
    <PlaceholderScreen
      title="How many new tweaks a week?"
      actions={[
        {
          label: 'Start my plan',
          href: '/today',
          mode: 'replace',
          before: () => {
            updateProfile({ onboarded: true });
          },
        },
      ]}
    />
  );
}
