import { countWithUnit, pressScale, size, space, Text } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import { DemoBlock, SpecRows } from './DemoBlock.component';
import { ButtonSample, CardSample, DisabledSample, IconSample } from './PressSamples.component';

export function PressScaleDemo() {
  const [presses, setPresses] = useState(0);
  const countPress = () => {
    setPresses((count) => count + 1);
  };

  return (
    <DemoBlock
      title="Press feedback"
      caption="Each size springs down to its own scale. The dashed square is the 44 pt touch area the small button still catches."
    >
      <SpecRows rows={{ ...pressScale, minimumTouch: size.touchTarget }} />
      <Text
        variant="footnote"
        color="textMuted"
      >{`Pressed ${countWithUnit(presses, 'times')}`}</Text>
      <ButtonSample onPress={countPress} />
      <CardSample onPress={countPress} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.xl }}>
        <IconSample onPress={countPress} />
        <DisabledSample onPress={countPress} />
      </View>
    </DemoBlock>
  );
}
