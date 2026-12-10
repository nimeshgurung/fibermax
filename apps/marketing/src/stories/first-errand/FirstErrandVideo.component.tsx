import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Scene } from '../../shared/brand';
import type { ColourWave } from './colour-wave.utils';
import { colourWave } from './colour-wave.utils';
import type { ErrandLayout } from './errand.constants';
import { beats, errandLayout } from './errand.constants';
import { paper, veil } from './errand-tone.utils';
import { EndCard } from './EndCard.component';
import { JourneyOverlay } from './JourneyOverlay.component';
import { JourneyWorld } from './JourneyWorld.component';
import { clamp } from './max-motion.utils';

type WorldProps = { layout: ErrandLayout; frame: number; wave: ColourWave };

function WaveEdge({ layout, wave }: Omit<WorldProps, 'frame'>) {
  return (
    <svg width={layout.width} height={layout.height} style={{ position: 'absolute', inset: 0 }}>
      <circle
        cx={wave.x}
        cy={wave.y}
        r={wave.radius}
        fill="none"
        stroke={veil(paper, 0.55)}
        strokeWidth={18}
      />
    </svg>
  );
}

function ColouredWorld({ layout, frame, wave }: WorldProps) {
  const base = wave.settled ? wave.after : wave.before;
  return (
    <>
      <Scene progress={base}>
        <JourneyWorld layout={layout} frame={frame} progress={base} />
      </Scene>
      {wave.settled ? null : (
        <AbsoluteFill style={{ clipPath: `circle(${wave.radius}px at ${wave.x}px ${wave.y}px)` }}>
          <Scene progress={wave.after}>
            <JourneyWorld layout={layout} frame={frame} progress={wave.after} />
          </Scene>
          <WaveEdge layout={layout} wave={wave} />
        </AbsoluteFill>
      )}
    </>
  );
}

export function FirstErrandVideo() {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const layout = errandLayout(width, height);
  const wave = colourWave(frame, layout);
  const endCard = interpolate(frame, [beats.endCard, beats.endCard + 14], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {endCard < 1 ? (
        <>
          <ColouredWorld layout={layout} frame={frame} wave={wave} />
          <JourneyOverlay layout={layout} frame={frame} progress={wave.after} />
        </>
      ) : null}
      {endCard > 0 ? (
        <AbsoluteFill style={{ opacity: endCard }}>
          <EndCard layout={layout} age={frame - beats.endCard} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
}
