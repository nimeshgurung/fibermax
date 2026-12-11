import {
  Pressable,
  Text,
  hapticForInteraction,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';

type SceneButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  gap?: number;
  quiet?: boolean;
  wide?: boolean;
};

const GO = {
  height: 54,
  minWidth: 230,
  padX: 34,
  shadowY: 10,
  shadowBlur: 24,
  shadowAlpha: 0.22,
} as const;
const DISABLED_FADE = 0.4;

export function SceneButton({
  label,
  onPress,
  disabled = false,
  gap = 16,
  quiet = false,
  wide = false,
}: SceneButtonProps) {
  const { color } = useTheme();
  return (
    <Pressable
      haptic={hapticForInteraction.primaryAction}
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={{
        marginTop: gap,
        alignSelf: wide ? 'stretch' : 'auto',
        minWidth: GO.minWidth,
        height: GO.height,
        paddingHorizontal: GO.padX,
        borderRadius: GO.height / 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: quiet ? color.surfaceVariant : color.text,
        opacity: disabled ? DISABLED_FADE : 1,
        boxShadow: quiet
          ? undefined
          : [
              {
                offsetX: 0,
                offsetY: GO.shadowY,
                blurRadius: GO.shadowBlur,
                color: withAlpha(color.text, GO.shadowAlpha),
              },
            ],
      }}
    >
      <Text variant="sceneAction" ink={quiet ? color.text : color.surfaceRaised}>
        {label}
      </Text>
    </Pressable>
  );
}
