import { useTheme } from '@fibermax/design-system';
import { View } from 'react-native';

export default function HomeRoute() {
  const { color } = useTheme();
  return <View style={{ flex: 1, backgroundColor: color.background }} />;
}
