import { Pressable, Text, radius, withAlpha } from '@fibermax/design-system';
import { useChallengeInk } from './useChallengeInk.hook';

type PillButtonProps = {
  label: string;
  onPress: () => void;
  colour?: string;
  quiet?: boolean;
  tall?: boolean;
  disabled?: boolean;
};

export function PillButton({ label, onPress, colour, quiet, tall, disabled }: PillButtonProps) {
  const ink = useChallengeInk();
  const fill = colour ?? ink.deep;
  const look = quiet
    ? { fill: ink.faint, text: ink.ink, shadow: undefined }
    : {
        fill,
        text: ink.white,
        shadow: [{ offsetX: 0, offsetY: 4, blurRadius: 12, color: withAlpha(fill, 0.32) }],
      };
  const size = tall ? { height: 50, text: 16 } : { height: 40, text: 15 };
  return (
    <Pressable
      feedback="button"
      haptic="impactLight"
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={{
        height: size.height,
        paddingHorizontal: 18,
        borderRadius: radius.full,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: look.fill,
        boxShadow: look.shadow,
      }}
    >
      <Text variant="callout" ink={look.text} emphasized size={size.text} leading={18}>
        {label}
      </Text>
    </Pressable>
  );
}
