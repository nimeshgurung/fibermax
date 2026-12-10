import {
  Mascot,
  Pressable,
  Text,
  cornerCurve,
  fixedColors,
  layout,
  radius,
  space,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { overlayExpandFromTop } from '@/shared/navigation';
import { questions } from './ask-max.utils';
import { IslandButton } from './IslandButton.component';
import { useAskMax } from './useAskMax.hook';
import { closeScreen } from '@/shared/navigation';

const MUTED_INK = 0.64;
const muted = withAlpha(fixedColors.white, MUTED_INK);

const close = () => {
  closeScreen();
};

function Menu({ onAsk }: { onAsk: (id: (typeof questions)[number]['id']) => void }) {
  return (
    <Animated.View entering={FadeIn} style={{ gap: space.md }}>
      <Text variant="title2" ink={fixedColors.white}>
        Ask me anything about fibre.
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
        {questions.map((entry) => (
          <IslandButton
            key={entry.id}
            label={entry.text}
            onPress={() => {
              onAsk(entry.id);
            }}
          />
        ))}
      </View>
    </Animated.View>
  );
}

function Reply({ asking }: { asking: ReturnType<typeof useAskMax> }) {
  const { answer } = asking;
  return (
    <View style={{ gap: space.md }}>
      <Text variant="subheadline" ink={muted}>{`“${asking.question}”`}</Text>
      {asking.phase === 'thinking' || !answer ? (
        <Text variant="title2" ink={muted} accessibilityLabel="Max is thinking">
          …
        </Text>
      ) : (
        <Animated.View entering={FadeIn} style={{ gap: space.sm }}>
          <Text variant="title2" ink={fixedColors.white}>
            {answer.headline}
          </Text>
          <Text variant="body" ink={muted}>
            {answer.detail}
          </Text>
          <View style={{ flexDirection: 'row', gap: space.sm, paddingTop: space.xs }}>
            <IslandButton label="Ask another" onPress={asking.again} />
            <IslandButton label="Thanks, Max" primary onPress={close} />
          </View>
        </Animated.View>
      )}
    </View>
  );
}

export function AskMaxScreen() {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const asking = useAskMax();
  return (
    <View style={{ flex: 1, paddingTop: insets.top + space.xs, paddingHorizontal: space.sm }}>
      <Pressable
        feedback="none"
        accessibilityLabel="Close"
        onPress={close}
        style={[StyleSheet.absoluteFill, { backgroundColor: color.scrim }]}
      />
      <Animated.View
        entering={overlayExpandFromTop}
        accessibilityViewIsModal
        style={{
          transformOrigin: 'top',
          padding: layout.cardPadding,
          gap: space.md,
          borderRadius: radius.xxl,
          borderCurve: cornerCurve,
          backgroundColor: fixedColors.black,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
          <Mascot size="small" pose={asking.phase === 'thinking' ? 'open' : 'idle'} />
          <Text variant="headline" ink={muted}>
            Max
          </Text>
        </View>
        {asking.phase === 'menu' ? <Menu onAsk={asking.ask} /> : <Reply asking={asking} />}
      </Animated.View>
    </View>
  );
}
