import { Pressable, Text, useTheme } from '@fibermax/design-system';
import { router, usePathname } from 'expo-router';
import { View } from 'react-native';
import { askMicDisc, askPillGeometry, askPillGlass } from './ask-pill.styles';
import { MicGlyph } from './MicGlyph.component';

export function AskMaxPill() {
  const theme = useTheme();
  const asking = usePathname() === '/ask-max';
  return (
    <View
      pointerEvents="box-none"
      style={{
        opacity: asking ? 0 : 1,
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: askPillGeometry.bottom,
        alignItems: 'center',
      }}
    >
      <Pressable
        feedback="pill"
        accessibilityLabel="Ask Max"
        accessibilityHint="Ask a question about fibre"
        onPress={() => {
          router.push('/ask-max');
        }}
        style={{
          height: askPillGeometry.height,
          paddingLeft: askPillGeometry.textLeft,
          paddingRight: askPillGeometry.restPad,
          justifyContent: 'center',
          borderRadius: askPillGeometry.height / 2,
          ...askPillGlass(theme),
        }}
      >
        <View style={askMicDisc(theme)}>
          <MicGlyph />
        </View>
        <Text variant="pillLabel" ink={theme.color.ink}>
          Ask Max
        </Text>
      </Pressable>
    </View>
  );
}
