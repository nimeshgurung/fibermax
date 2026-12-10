import { IconButton } from '@fibermax/design-system';
import { router } from 'expo-router';

export function SettingsButton() {
  return (
    <IconButton
      icon="gear"
      variant="secondary"
      accessibilityLabel="Settings"
      onPress={() => {
        router.push('/settings');
      }}
    />
  );
}
