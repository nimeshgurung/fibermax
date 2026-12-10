import { TabBar, tabPreset } from '@/shared/navigation';
import { todayStartFoods } from '@/features/today';
import { useFibreTheme } from '@/shared/meals';
import { Tabs } from 'expo-router/js-tabs';

export default function TabsLayout() {
  useFibreTheme(todayStartFoods);
  return (
    <Tabs screenOptions={tabPreset} tabBar={TabBar}>
      <Tabs.Screen name="today" options={{ title: 'Today' }} />
      <Tabs.Screen name="plan" options={{ title: 'Plan' }} />
      <Tabs.Screen name="collections" options={{ title: 'Collections' }} />
    </Tabs>
  );
}
