import { fixedColors } from '@fibermax/design-system/tokens';
import { Easing } from 'remotion';
import type { DayState } from './day-state.utils';
import { Land } from './Land.component';
import { Sky } from './Sky.component';
import { maxLayout, stageSize } from './timeline.constants';
import type { Levels } from './timeline.constants';
import { worldColors } from './world-colors.utils';

type WorldCanvasProps = { day: DayState };

type LayerProps = { levels: Levels; id: string; day: DayState };

const spread = Easing.bezier(0.4, 0.1, 0.4, 1);
const reach = 2300;

const blots: readonly (readonly [dx: number, dy: number, share: number])[] = [
  [0, 0, 1],
  [160, -300, 0.8],
  [-200, 220, 0.78],
  [-80, -480, 0.62],
  [240, 360, 0.6],
];

function WorldLayer({ levels, id, day }: LayerProps) {
  const colors = worldColors(levels);
  return (
    <g>
      <Sky
        colors={colors}
        id={id}
        frame={day.frame}
        sun={day.sun}
        moon={day.moon}
        cloud={day.cloud}
      />
      <Land colors={colors} id={id} frame={day.frame} />
    </g>
  );
}

type BlotsProps = { reveal: number; fill: string };

function Blots({ reveal, fill }: BlotsProps) {
  const reached = spread(reveal);
  return (
    <g filter="url(#paint-edge)">
      {blots.map(([dx, dy, share]) => (
        <circle
          key={`${dx}-${dy}`}
          cx={maxLayout.centerX + dx * reached}
          cy={maxLayout.belly + dy * reached}
          r={reached * reach * share}
          fill={fill}
        />
      ))}
    </g>
  );
}

function PaintMask({ reveal }: { reveal: number }) {
  return (
    <defs>
      <filter
        id="paint-edge"
        filterUnits="userSpaceOnUse"
        x={-300}
        y={-300}
        width={stageSize.width + 600}
        height={stageSize.height + 600}
      >
        <feTurbulence type="fractalNoise" baseFrequency={0.006} numOctaves={3} seed={7} />
        <feDisplacementMap
          in="SourceGraphic"
          scale={220}
          xChannelSelector="R"
          yChannelSelector="G"
        />
        <feGaussianBlur stdDeviation={9} />
      </filter>
      <mask
        id="paint-mask"
        maskUnits="userSpaceOnUse"
        x={0}
        y={0}
        width={stageSize.width}
        height={stageSize.height}
      >
        <Blots reveal={reveal} fill={fixedColors.white} />
      </mask>
    </defs>
  );
}

export function WorldCanvas({ day }: WorldCanvasProps) {
  const { base, top, reveal } = day.paint;
  const painting = reveal > 0 && reveal < 1;
  return (
    <svg
      width={stageSize.width}
      height={stageSize.height}
      viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
      style={{ position: 'absolute', inset: 0 }}
    >
      <WorldLayer levels={base} id="base" day={day} />
      {painting ? (
        <>
          <PaintMask reveal={reveal} />
          <g mask="url(#paint-mask)">
            <WorldLayer levels={top} id="top" day={day} />
          </g>
        </>
      ) : null}
    </svg>
  );
}
