import { Text, radius } from '@fibermax/design-system';
import { View } from 'react-native';
import { useChallengeInk } from './useChallengeInk.hook';

const SIZE = 38;

export function Avatar({ name, kind, you = false }: { name: string; kind: number; you?: boolean }) {
  const ink = useChallengeInk();
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        width: SIZE,
        height: SIZE,
        borderRadius: radius.full,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: ink.chip(kind),
        boxShadow: you
          ? [
              { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: 2.5, color: ink.white },
              { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: 4.5, color: ink.deep },
            ]
          : undefined,
      }}
    >
      <Text variant="headline" ink={ink.white} emphasized size={15} leading={18}>
        {name.charAt(0)}
      </Text>
    </View>
  );
}
