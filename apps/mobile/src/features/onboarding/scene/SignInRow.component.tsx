import { Pressable, Text, hapticForInteraction } from '@fibermax/design-system';

export function SignInRow({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      feedback="button"
      haptic={hapticForInteraction.primaryAction}
      accessibilityRole="button"
      accessibilityLabel="Sign in"
      onPress={onPress}
      style={{
        height: 44,
        marginTop: 4,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 16,
      }}
    >
      <Text variant="sceneHint" color="textMuted">
        Already have an account?
      </Text>
      <Text variant="sceneHint" color="text">
        Sign in
      </Text>
    </Pressable>
  );
}
