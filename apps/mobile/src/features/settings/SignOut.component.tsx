import { Pressable, Text, useTheme } from '@fibermax/design-system';
import { router } from 'expo-router';
import { StyleSheet } from 'react-native';
import { resetToday } from '@/shared/meals';
import { resetProfile } from '@/shared/profile';
import { settingsPaint, sheetGeometry } from './settings.styles';
import { SettingsPanel } from './SettingsPanel.component';

type SignOutProps = { closeThen: (next: () => void) => void };

export function SignOut({ closeThen }: SignOutProps) {
  const paint = settingsPaint(useTheme());
  return (
    <SettingsPanel quiet>
      <Pressable
        feedback="none"
        accessibilityRole="button"
        accessibilityLabel="Sign out"
        onPress={() => {
          closeThen(() => {
            resetToday();
            resetProfile();
            router.replace('/onboarding');
          });
        }}
        style={({ pressed }) => [
          styles.row,
          pressed ? { backgroundColor: paint.rowPressed } : null,
        ]}
      >
        <Text variant="quietTitle" align="center">
          Sign out
        </Text>
      </Pressable>
    </SettingsPanel>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: sheetGeometry.rowMinHeight,
    justifyContent: 'center',
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
});
