import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTheme } from '../../theme';
import type { ColorRole } from '../../theme';

type BusySpinnerProps = {
  color: ColorRole;
};

export function BusySpinner({ color }: BusySpinnerProps) {
  const theme = useTheme();
  return (
    <View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center' }]}
    >
      <ActivityIndicator color={theme.color[color]} />
    </View>
  );
}
