import { withAlpha } from '@fibermax/design-system/tokens';
import { interpolate } from 'remotion';
import { brandColors, Mascot } from '../../shared/brand';
import { drops, jarTilt, stickerPose, worldProgress } from './drops.utils';
import { JarBack, JarFront } from './Jar.component';
import { hugReach, hugSqueeze, maxPlacement } from './max-motion.utils';
import type { MaxPlacement } from './max-motion.utils';
import { Burst, Hearts, HugArms } from './Payoff.component';
import { beats, stage, storyPalette } from './stage.constants';
import { Sticker } from './Sticker.component';

const layer = { position: 'absolute', inset: 0, overflow: 'visible' } as const;

type FrameProps = { frame: number };

function Stickers({ frame }: FrameProps) {
  return (
    <g>
      {drops.map((drop) => {
        const pose = stickerPose(drop, frame);
        return pose ? <Sticker key={drop.index} food={drop.food} {...pose} /> : null;
      })}
    </g>
  );
}

function GroundShadows({ frame, max }: FrameProps & { max: MaxPlacement }) {
  const ink = brandColors(1, storyPalette).ink;
  const glow = interpolate(frame, [beats.finalLand, beats.finalLand + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tint = brandColors(1, storyPalette).tint;
  return (
    <g>
      <defs>
        <radialGradient id="thirty-plants-glow">
          <stop offset="0%" stopColor={withAlpha(tint, 0.95 * glow)} />
          <stop offset="100%" stopColor={withAlpha(tint, 0)} />
        </radialGradient>
      </defs>
      <circle cx={stage.jarX} cy={stage.bodyTop + 300} r={720} fill="url(#thirty-plants-glow)" />
      <ellipse
        cx={stage.jarX}
        cy={stage.ground + 6}
        rx={stage.jarHalfWidth + 40}
        ry={30}
        fill={withAlpha(ink, 0.12)}
      />
      <ellipse
        cx={max.x}
        cy={stage.ground + 4}
        rx={max.size * 0.26 * Math.max(0, 1 - max.lift / 400)}
        ry={20}
        fill={withAlpha(ink, 0.14)}
      />
    </g>
  );
}

function MaxFigure({ max }: { max: MaxPlacement }) {
  return (
    <Mascot
      pose={max.pose}
      size={max.size}
      palette={storyPalette}
      style={{
        position: 'absolute',
        left: max.x - max.size / 2,
        top: stage.ground - max.size * 0.96 - max.lift,
        transformOrigin: '50% 96%',
        transform: `rotate(${max.rotation}deg) scale(${max.scaleX}, ${max.scaleY})`,
      }}
    />
  );
}

export function Stage({ frame }: FrameProps) {
  const progress = worldProgress(frame);
  const max = maxPlacement(frame);
  const squeeze = hugSqueeze(frame);
  const hugTilt = interpolate(frame, [beats.hug, beats.hug + 20], [0, -1.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const jarTransform = [
    `rotate(${jarTilt(frame) + hugTilt} ${stage.jarX} ${stage.ground})`,
    `translate(${stage.jarX} ${stage.ground})`,
    `scale(${1 - squeeze * 0.025} ${1 + squeeze * 0.01})`,
    `translate(${-stage.jarX} ${-stage.ground})`,
  ].join(' ');
  return (
    <div style={{ ...layer, width: stage.width, height: stage.height }}>
      <svg width={stage.width} height={stage.height} style={layer}>
        <GroundShadows frame={frame} max={max} />
      </svg>
      {max.behind ? <MaxFigure max={max} /> : null}
      <svg width={stage.width} height={stage.height} style={layer}>
        <g transform={jarTransform}>
          <JarBack progress={progress} />
          <Stickers frame={frame} />
          <JarFront progress={progress} />
        </g>
      </svg>
      {max.behind ? null : <MaxFigure max={max} />}
      <HugArms reach={hugReach(frame)} squeeze={squeeze} />
      <svg width={stage.width} height={stage.height} style={layer}>
        <Burst frame={frame} />
        <Hearts frame={frame} />
      </svg>
    </div>
  );
}
