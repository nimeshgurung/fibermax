import { familyColors, fixedColors, palettes, withAlpha } from '@fibermax/design-system/tokens';
import { interpolate, random, spring } from 'remotion';
import { Mascot } from '../../shared/brand';
import { videoFormat } from '../../shared/format';
import { beats, stage, storyPalette } from './stage.constants';

const fps = videoFormat.fps;
const swatches = familyColors(palettes[storyPalette], 1).families;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const burstOrigin = { x: stage.jarX, y: stage.bodyTop + 60 };
const heartPath = 'M0 14 C-26 -4 -20 -30 0 -16 C20 -30 26 -4 0 14Z';

type FrameProps = { frame: number };

function swatchColor(index: number): string {
  return swatches[index % swatches.length]?.microbe ?? fixedColors.white;
}

export function Burst({ frame }: FrameProps) {
  const since = frame - beats.finalLand;
  if (since < 0 || since > 60) return null;
  const travel = spring({ frame: since, fps, config: { damping: 18, stiffness: 70 } });
  const fade = interpolate(since, [24, 60], [1, 0], clamp);
  const ring = interpolate(since, [0, 26], [60, 620], clamp);
  return (
    <g>
      <circle
        cx={burstOrigin.x}
        cy={burstOrigin.y}
        r={ring}
        fill="none"
        stroke={withAlpha(fixedColors.white, interpolate(since, [0, 26], [0.9, 0], clamp))}
        strokeWidth={14}
      />
      {Array.from({ length: 18 }, (_, index) => {
        const angle = (index / 18) * Math.PI * 2 + random(`a${index}`) * 0.3;
        const reach = (260 + random(`d${index}`) * 260) * travel;
        const size = 10 + random(`s${index}`) * 16;
        return (
          <circle
            key={index}
            cx={burstOrigin.x + Math.cos(angle) * reach}
            cy={burstOrigin.y + Math.sin(angle) * reach * 0.9 - travel * 60}
            r={size * (1 - travel * 0.3)}
            fill={withAlpha(swatchColor(index), fade)}
          />
        );
      })}
    </g>
  );
}

export function Hearts({ frame }: FrameProps) {
  const since = frame - beats.hug - 16;
  if (since < 0) return null;
  return (
    <g>
      {[0, 1, 2].map((index) => {
        const local = since - index * 9;
        const rise = interpolate(local, [0, 80], [0, 1], clamp);
        const pop = spring({ frame: local, fps, config: { damping: 8, stiffness: 180 } });
        const x = stage.hugX - 300 + index * 300 + Math.sin(local / 7 + index) * 18;
        const y = 460 - (index % 2) * 90 - rise * 240;
        return (
          <path
            key={index}
            d={heartPath}
            transform={`translate(${x} ${y}) scale(${pop * (2.2 - (index % 2) * 0.5)})`}
            fill={withAlpha(swatches[6 - index * 2]?.chip ?? fixedColors.white, 1 - rise * 0.8)}
          />
        );
      })}
    </g>
  );
}

type ArmProps = { shoulderX: number; angle: number; reach: number; squeeze: number };

function Arm({ shoulderX, angle, reach, squeeze }: ArmProps) {
  const length = 300;
  const thickness = 128;
  const fur = 1000;
  return (
    <div
      style={{
        position: 'absolute',
        left: shoulderX,
        top: 1150 - thickness / 2,
        width: length,
        height: thickness,
        overflow: 'hidden',
        transformOrigin: '0% 50%',
        transform: `rotate(${angle + squeeze * Math.sign(angle - 90) * -6}deg) scaleX(${reach})`,
        maskImage: 'radial-gradient(closest-side, black 72%, transparent 100%)',
      }}
    >
      <Mascot
        pose="idle"
        size={fur}
        palette={storyPalette}
        style={{ position: 'absolute', left: length / 2 - fur / 2, top: thickness / 2 - fur * 0.8 }}
      />
    </div>
  );
}

type HugArmsProps = { reach: number; squeeze: number };

export function HugArms({ reach, squeeze }: HugArmsProps) {
  if (reach <= 0.01) return null;
  return (
    <>
      <Arm
        shoulderX={stage.jarX - stage.jarHalfWidth + 6}
        angle={24}
        reach={reach}
        squeeze={squeeze}
      />
      <Arm
        shoulderX={stage.jarX + stage.jarHalfWidth - 6}
        angle={156}
        reach={reach}
        squeeze={squeeze}
      />
    </>
  );
}
