import './mascot.styles.css';

export type MascotPose = 'idle' | 'open' | 'joy' | 'tired';

type MascotProps = {
  pose: MascotPose;
  className?: string;
  label?: string;
  eager?: boolean;
};

const MASCOT_PIXELS = 480;

export function Mascot({ pose, className, label, eager = false }: MascotProps) {
  return (
    <img
      className={className ? `mascot ${className}` : 'mascot'}
      src={`/mascot/${pose}.webp`}
      width={MASCOT_PIXELS}
      height={MASCOT_PIXELS}
      alt={label ?? ''}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  );
}
