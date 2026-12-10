import {
  Pressable,
  Text,
  TextScaleProvider,
  contentSizeCategories,
  layout,
  radius,
  space,
  useTheme,
} from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import { NumeralSamples } from './NumeralSamples.component';
import { TextBehaviours } from './TextBehaviours.component';
import { TextSizeStepper } from './TextSizeStepper.component';
import { TypeRoles } from './TypeRoles.component';

const DEFAULT_CATEGORY = contentSizeCategories.findIndex((category) => category.fontScale === 1);

type EmphasisToggleProps = {
  emphasized: boolean;
  onToggle: () => void;
};

function EmphasisToggle({ emphasized, onToggle }: EmphasisToggleProps) {
  const { color } = useTheme();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: emphasized }}
      onPress={onToggle}
      style={{
        alignSelf: 'flex-start',
        paddingHorizontal: space.lg,
        paddingVertical: space.sm,
        borderRadius: radius.full,
        backgroundColor: emphasized ? color.primaryStrong : color.surfaceRaised,
      }}
    >
      <Text variant="headline" color={emphasized ? 'onPrimary' : 'text'}>
        Emphasized
      </Text>
    </Pressable>
  );
}

export function TypePreview() {
  const [categoryIndex, setCategoryIndex] = useState(DEFAULT_CATEGORY);
  const [emphasized, setEmphasized] = useState(false);
  const fontScale = contentSizeCategories[categoryIndex]?.fontScale ?? 1;
  return (
    <View style={{ gap: layout.sectionGap }}>
      <View style={{ gap: space.md }}>
        <TextSizeStepper index={categoryIndex} onChange={setCategoryIndex} />
        <EmphasisToggle
          emphasized={emphasized}
          onToggle={() => {
            setEmphasized((current) => !current);
          }}
        />
      </View>
      <TextScaleProvider fontScale={fontScale}>
        <View style={{ gap: layout.sectionGap }}>
          <TypeRoles emphasized={emphasized} />
          <NumeralSamples />
          <TextBehaviours />
        </View>
      </TextScaleProvider>
    </View>
  );
}
