import {
  IconButton,
  InlineConfirm,
  SettingsGroup,
  SettingsRow,
  Text,
  layout,
  space,
  useTheme,
} from '@fibermax/design-system';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { resetToday } from '@/shared/meals';
import { resetProfile } from '@/shared/profile';
import { LookSettings } from './LookSettings.component';
import { PlanSettings } from './PlanSettings.component';
import { closeScreen } from '@/shared/navigation';

function DemoSettings() {
  return (
    <SettingsGroup title="Demo">
      <SettingsRow
        icon="replay"
        title="Replay onboarding"
        subtitle="Meet Max again"
        onPress={() => {
          resetProfile();
          router.replace('/onboarding/ask');
        }}
      />
      <SettingsRow
        icon="sliders"
        title="Design system"
        subtitle="Every colour, type style and component"
        onPress={() => {
          closeScreen();
          router.push('/design-system');
        }}
      />
    </SettingsGroup>
  );
}

export function SettingsScreen() {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ backgroundColor: color.background }}
      contentContainerStyle={{
        paddingTop: space.xl,
        paddingHorizontal: layout.screenGutter,
        paddingBottom: insets.bottom + space.giant,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text variant="largeTitle" accessibilityRole="header">
          Settings
        </Text>
        <IconButton
          icon="close"
          variant="secondary"
          accessibilityLabel="Close settings"
          onPress={() => {
            closeScreen();
          }}
        />
      </View>
      <PlanSettings />
      <LookSettings />
      <SettingsGroup title="Today">
        <InlineConfirm
          icon="replay"
          title="Start today again"
          subtitle="Clear what you added today"
          prompt="This clears what you logged today. Your plan stays as it is."
          confirmLabel="Reset today"
          cancelLabel="Keep it"
          doneMessage="Done. Today is fresh."
          onConfirm={resetToday}
        />
      </SettingsGroup>
      <DemoSettings />
      <View style={{ paddingTop: space.xl }}>
        <Text variant="footnote" color="textMuted" align="center">
          Fibre figures are estimates. Not medical advice.
        </Text>
      </View>
    </ScrollView>
  );
}
