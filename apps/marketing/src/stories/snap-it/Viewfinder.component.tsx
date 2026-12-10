import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { brandColors } from '../../shared/brand';

type ViewfinderProps = {
  size: number;
  reveal: number;
  dim: number;
  flash: number;
  press?: number;
  showShutter?: boolean;
};

const cornerLength = 120;
const cornerRadius = 64;
const stroke = 11;

function cornerPath(size: number): string {
  const s = stroke / 2;
  const r = cornerRadius;
  return `M ${s} ${cornerLength} L ${s} ${r} C ${s} ${r * 0.38} ${r * 0.38} ${s} ${r} ${s} L ${cornerLength} ${s} M ${size - cornerLength} ${s} L ${size - r} ${s} C ${size - r * 0.38} ${s} ${size - s} ${r * 0.38} ${size - s} ${r} L ${size - s} ${cornerLength}`;
}

function Shutter({ top, press }: { top: number; press: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top,
        width: 104,
        height: 104,
        marginLeft: -52,
        borderRadius: 52,
        border: `7px solid ${fixedColors.white}`,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 78,
          height: 78,
          borderRadius: 39,
          background: fixedColors.white,
          transform: `scale(${1 - 0.18 * press})`,
        }}
      />
    </div>
  );
}

export function Viewfinder({
  size,
  reveal,
  dim,
  flash,
  press = 0,
  showShutter = true,
}: ViewfinderProps) {
  const ink = brandColors(0).ink;
  const path = cornerPath(size);
  const scale = 1.22 - 0.22 * reveal - 0.03 * press;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: cornerRadius,
          boxShadow: `0 0 0 3000px ${withAlpha(ink, 0.52 * dim)}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: cornerRadius,
          background: fixedColors.white,
          opacity: flash,
        }}
      />
      <svg
        width={size}
        height={size}
        style={{
          position: 'absolute',
          inset: 0,
          opacity: Math.min(1, reveal),
          transform: `scale(${scale})`,
        }}
      >
        <path
          d={path}
          fill="none"
          stroke={fixedColors.white}
          strokeWidth={stroke}
          strokeLinecap="round"
        />
        <path
          d={path}
          fill="none"
          stroke={fixedColors.white}
          strokeWidth={stroke}
          strokeLinecap="round"
          transform={`rotate(180 ${size / 2} ${size / 2})`}
        />
      </svg>
      {showShutter ? (
        <div style={{ opacity: Math.min(1, reveal) }}>
          <Shutter top={size + 34} press={press} />
        </div>
      ) : null}
    </div>
  );
}
