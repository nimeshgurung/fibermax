import { Button, space } from '@fibermax/design-system';
import { View } from 'react-native';

type TroubleActionsProps = {
  onRetry: () => void;
  onExample: () => void;
};

export function TroubleActions({ onRetry, onExample }: TroubleActionsProps) {
  return (
    <View style={{ alignSelf: 'stretch', gap: space.sm }}>
      <Button label="Try again" size="large" fullWidth onPress={onRetry} />
      <Button
        label="Use an example"
        variant="secondary"
        size="large"
        fullWidth
        onPress={onExample}
      />
    </View>
  );
}
