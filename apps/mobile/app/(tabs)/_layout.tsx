import { TabBar, tabPreset } from '@/shared/navigation';
import { useFibreTheme } from '@/shared/meals';
import { Tabs } from 'expo-router/js-tabs';

export default function TabsLayout() {
  useFibreTheme();
  return (
    <Tabs screenOptions={tabPreset} tabBar={TabBar}>
      <Tabs.Screen name="today" options={{ title: 'Today' }} />
      <Tabs.Screen name="plan" options={{ title: 'Plan' }} />
      <Tabs.Screen name="collections" options={{ title: 'Collections' }} />
      <Tabs.Screen name="challenges" options={{ title: 'Challenges' }} />
    </Tabs>
  );
}
