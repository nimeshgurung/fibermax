import { brandFont } from '../../shared/brand';
import { storybookColors } from '../../shared/storybook';

export function Wordmark({ size }: { size: number }) {
  return (
    <div
      style={{
        fontFamily: brandFont,
        fontWeight: 900,
        fontSize: size,
        letterSpacing: -size * 0.03,
        lineHeight: 1,
        color: storybookColors.cobalt,
      }}
    >
      FiberMax
    </div>
  );
}
