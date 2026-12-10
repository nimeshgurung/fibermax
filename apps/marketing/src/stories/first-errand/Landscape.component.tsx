import type { ErrandLayout } from './errand.constants';
import { world } from './errand.constants';
import { paper, tone, veil, vivid } from './errand-tone.utils';
import { bladeSpots, hillPath, pebbleSpots } from './landscape.utils';

type LandscapeProps = {
  layout: ErrandLayout;
  cam: number;
  progress: number;
  homeLight: number;
};

function Sky({ layout, cam, progress }: Omit<LandscapeProps, 'homeLight'>) {
  const sunX = layout.width * 0.78 - cam * 0.03;
  const sunY = layout.groundY * 0.27;
  const cloudShift = -cam * 0.1;
  const cloud = veil(paper, 0.5 + progress * 0.3);
  return (
    <>
      <defs>
        <radialGradient id="errand-sun-glow">
          <stop offset="0%" stopColor={veil(vivid('gold', 74), 0.15 + progress * 0.6)} />
          <stop offset="100%" stopColor={veil(vivid('gold', 74), 0)} />
        </radialGradient>
      </defs>
      <circle cx={sunX} cy={sunY} r={200 + progress * 170} fill="url(#errand-sun-glow)" />
      <circle cx={sunX} cy={sunY} r={96 + progress * 16} fill={tone('gold', 74, progress)} />
      {[
        [120, 0.62],
        [760, 0.42],
        [1500, 0.7],
        [2300, 0.5],
      ].map(([x = 0, y = 0]) => {
        const left = ((((x + cloudShift) % 2400) + 2400) % 2400) - 400;
        const top = layout.groundY * y;
        return (
          <g key={x} fill={cloud}>
            <ellipse cx={left} cy={top} rx={150} ry={54} />
            <ellipse cx={left + 90} cy={top - 34} rx={96} ry={66} />
            <ellipse cx={left + 190} cy={top} rx={120} ry={46} />
          </g>
        );
      })}
    </>
  );
}

function Burrow({ layout, cam, progress, homeLight }: LandscapeProps) {
  const x = world.door - cam;
  const r = world.doorRadius;
  const cy = layout.groundY - r + 24;
  const hole = r - 30;
  const leaf = hole * 0.18;
  const hinge = x - hole;
  return (
    <g>
      <defs>
        <radialGradient id="errand-home-glow" cx="50%" cy="62%" r="60%">
          <stop offset="0%" stopColor={veil(vivid('gold', 86, 96), homeLight)} />
          <stop offset="100%" stopColor={veil(vivid('gold', 58, 90), homeLight)} />
        </radialGradient>
      </defs>
      <ellipse
        cx={x}
        cy={layout.groundY + 60}
        rx={640}
        ry={680}
        fill={tone('green', 60, progress)}
      />
      <circle cx={x} cy={cy} r={r} fill={tone('gold', 48, progress)} />
      <circle cx={x} cy={cy} r={hole} fill={tone('teal', 18, progress * 0.4)} />
      <circle cx={x} cy={cy} r={hole} fill="url(#errand-home-glow)" />
      <ellipse
        cx={hinge + leaf * 0.7}
        cy={cy}
        rx={leaf}
        ry={hole}
        fill={tone('coral', 50, progress)}
      />
      <ellipse
        cx={hinge + leaf * 0.7}
        cy={cy}
        rx={leaf * 0.62}
        ry={hole * 0.8}
        fill={tone('coral', 62, progress)}
      />
      <circle cx={hinge + leaf * 1.2} cy={cy + 10} r={14} fill={tone('gold', 44, progress)} />
    </g>
  );
}

function Props({ layout, cam, progress }: Omit<LandscapeProps, 'homeLight'>) {
  const g = layout.groundY;
  const reach = g / 1500;
  return (
    <>
      {bladeSpots.map(([wx, tall, tip]) => {
        const x = wx - cam;
        const h = tall * reach;
        return (
          <path
            key={wx}
            d={`M ${x - 40} ${g + 20} C ${x - 34} ${g - h * 0.5} ${x + tip * 0.3} ${g - h * 0.82} ${x + tip} ${g - h} C ${x + tip * 0.5} ${g - h * 0.74} ${x + 30} ${g - h * 0.45} ${x + 40} ${g + 20} Z`}
            fill={tone(tall > 800 ? 'green' : 'sea', tall > 800 ? 46 : 54, progress)}
          />
        );
      })}
      {pebbleSpots.map(([wx, rx, ry]) => (
        <ellipse
          key={wx}
          cx={wx - cam}
          cy={g + 8}
          rx={rx}
          ry={ry}
          fill={tone('blue', 80, progress * 0.6)}
        />
      ))}
    </>
  );
}

export function Landscape(props: LandscapeProps) {
  const { layout, cam, progress } = props;
  const { width, height, groundY } = layout;
  const hills = { width, bottom: height, step: 520 };
  return (
    <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
      <Sky layout={layout} cam={cam} progress={progress} />
      <path
        d={hillPath({ ...hills, offset: cam * 0.25, baseY: groundY - 260, amp: 260, seed: 1 })}
        fill={tone('blue', 80, progress)}
      />
      <path
        d={hillPath({ ...hills, offset: cam * 0.55, baseY: groundY - 70, amp: 300, seed: 4 })}
        fill={tone('sea', 68, progress)}
      />
      <Burrow {...props} />
      <path
        d={hillPath({ ...hills, step: 900, offset: cam, baseY: groundY + 16, amp: 30, seed: 9 })}
        fill={tone('green', 58, progress)}
      />
      <Props layout={layout} cam={cam} progress={progress} />
    </svg>
  );
}
