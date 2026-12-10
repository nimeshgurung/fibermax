import { fixedColors, withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { brandColors, brandFont, Caption } from '../../shared/brand';
import { videoFormat } from '../../shared/format';
import { pop, SetMax, span } from '../../shared/film';
import { endLine } from './timeline.data';

type FinaleProps = { frame: number; palette: PaletteName };

const file = (name: string) => staticFile(`films/never-alone/${name}`);

const crowd = [
  { sprite: 6, x: 318, y: 1150, wide: 156, late: 14, side: 1 },
  { sprite: 3, x: 770, y: 1158, wide: 128, late: 18, side: -1 },
  { sprite: 1, x: 168, y: 1240, wide: 226, late: 6, side: 1 },
  { sprite: 4, x: 902, y: 1246, wide: 282, late: 10, side: -1 },
] as const;

const treats = [
  { name: 'felt-chickpea-1', x: 150, size: 74, speed: 15, from: -260, blur: 2.5 },
  { name: 'felt-seed-pumpkin', x: 930, size: 88, speed: 17, from: -520, blur: 3 },
  { name: 'felt-chickpea-3', x: 760, size: 46, speed: 11, from: -120, blur: 0.6 },
  { name: 'felt-seed-sunflower', x: 320, size: 52, speed: 12, from: -700, blur: 0.8 },
  { name: 'felt-chickpea-2', x: 610, size: 40, speed: 10, from: -980, blur: 0.5 },
  { name: 'felt-seed-flax', x: 1010, size: 60, speed: 14, from: -1300, blur: 2 },
  { name: 'felt-chickpea-1', x: 60, size: 50, speed: 12, from: -1250, blur: 0.8 },
] as const;

const MAX_GRADE = 'brightness(1.04) saturate(1.02) sepia(0.1) blur(0.4px)';
const FAN_GRADE = 'brightness(1.05) sepia(0.12)';
export const finaleMax = { x: 540, y: 1240, size: 440 };

function Fan({ frame, fan }: { frame: number; fan: (typeof crowd)[number] }) {
  const grow = pop(frame, fan.late, 13);
  if (grow <= 0) return null;
  const beat = (frame + fan.x * 0.05) / 4.6;
  const hop = Math.max(0, Math.sin(beat)) * fan.wide * 0.08;
  const shade = fan.wide * 0.8;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: fan.x - shade / 2,
          top: fan.y - shade * 0.13,
          width: shade,
          height: shade * 0.2,
          borderRadius: '50%',
          opacity: Math.min(1, grow),
          background: `radial-gradient(closest-side, ${withAlpha(fixedColors.black, 0.32)}, ${withAlpha(fixedColors.black, 0)})`,
        }}
      />
      <Img
        src={file(`microbe-lit-${fan.sprite}.webp`)}
        style={{
          position: 'absolute',
          left: fan.x - fan.wide / 2,
          bottom: videoFormat.height - fan.y + hop,
          width: fan.wide,
          transformOrigin: '50% 100%',
          transform: `scale(${fan.side * grow}, ${grow}) rotate(${Math.sin(beat * 0.5) * 5}deg)`,
          filter: FAN_GRADE,
        }}
      />
    </>
  );
}

function Treats({ frame }: { frame: number }) {
  return (
    <>
      {treats.map((treat) => (
        <Img
          key={`${treat.name}-${treat.x}`}
          src={file(`${treat.name}.webp`)}
          style={{
            position: 'absolute',
            left: treat.x - treat.size / 2,
            top: treat.from + frame * treat.speed,
            width: treat.size,
            transform: `rotate(${frame * treat.speed * 0.5 + treat.x}deg)`,
            filter: `blur(${treat.blur}px) saturate(1.3)`,
          }}
        />
      ))}
    </>
  );
}

function Lockup({ frame, palette }: FinaleProps) {
  const color = brandColors(1, palette);
  const title = span(frame, 4, 16);
  const line = pop(frame, 14, 14);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: 296,
          left: 65,
          right: 65,
          textAlign: 'center',
          fontFamily: brandFont,
          fontWeight: 900,
          fontSize: 176,
          letterSpacing: -5,
          lineHeight: 1,
          color: color.ink,
          opacity: title,
          transform: `translateY(${(1 - title) * 36}px)`,
          textShadow: `0 0 60px ${withAlpha(fixedColors.white, 0.9)}, 0 0 18px ${withAlpha(fixedColors.white, 0.7)}`,
        }}
      >
        Fiber<span style={{ color: color.deep }}>Max</span>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 482,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: Math.min(1, line),
          transform: `scale(${line})`,
        }}
      >
        <div
          style={{
            background: withAlpha(fixedColors.white, 0.94),
            borderRadius: 48,
            padding: '24px 46px',
            boxShadow: `0 18px 50px ${withAlpha(fixedColors.black, 0.14)}`,
          }}
        >
          <Caption text={endLine} size="title" palette={palette} style={{ fontSize: 72 }} />
        </div>
      </div>
    </>
  );
}

export function Finale({ frame, palette }: FinaleProps) {
  return (
    <AbsoluteFill style={{ background: brandColors(1, palette).ink }}>
      <Img
        src={file('gut-lit.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          transformOrigin: '40% 62%',
          transform: `scale(${1.3 + frame * 0.0012})`,
          filter: 'blur(9px) brightness(1.08) saturate(1.15)',
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 34% at 50% 24%, ${withAlpha(fixedColors.white, 0.6)} 0%, ${withAlpha(fixedColors.white, 0)} 100%)`,
        }}
      />
      {crowd.map((fan) => (
        <Fan key={fan.sprite} frame={frame} fan={fan} />
      ))}
      <SetMax
        move="cheer"
        frame={Math.max(0, frame - 6)}
        at={finaleMax}
        palette={palette}
        grade={MAX_GRADE}
      />
      <Treats frame={frame} />
      <Lockup frame={frame} palette={palette} />
    </AbsoluteFill>
  );
}
