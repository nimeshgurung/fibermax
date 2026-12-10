import { withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { brandFont } from '../../shared/brand';
import { videoFormat } from '../../shared/format';
import { setColors, skinTones, span, type SetColors } from '../../shared/film';

type RecipeCardProps = { frame: number; palette: PaletteName };

const LINES = [
  '1 cup red lentils',
  '1 onion, 2 carrots',
  'Tin of tomatoes',
  'Simmer. Taste. Love.',
];

function Hand({ c, top }: { c: SetColors; top: number }) {
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 430,
          top: top + 60,
          width: 140,
          height: 1400,
          borderRadius: 60,
          background: c.cloth(1),
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 430,
          top,
          width: 140,
          height: 140,
          borderRadius: '50%',
          background: skinTones[2] ?? c.soft,
        }}
      />
    </>
  );
}

function Card({ c, top, tilt }: { c: SetColors; top: number; tilt: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 150,
        top,
        width: 780,
        height: 560,
        background: c.paper,
        borderRadius: 18,
        transform: `rotate(${tilt}deg)`,
        boxShadow: `0 30px 60px ${c.shadow}`,
        padding: '56px 60px',
        fontFamily: brandFont,
        color: c.ink,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          right: 70,
          top: 220,
          width: 190,
          height: 190,
          borderRadius: '50%',
          background: withAlpha(c.woodDeep, 0.22),
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 40,
          bottom: 30,
          width: 120,
          height: 100,
          borderRadius: '50%',
          background: withAlpha(c.woodDeep, 0.15),
        }}
      />
      <div style={{ fontSize: 76, fontWeight: 900, fontStyle: 'italic', letterSpacing: -1 }}>
        Gran's lentil soup
      </div>
      <div
        style={{
          height: 6,
          background: withAlpha(c.soft, 0.7),
          margin: '20px 0 30px',
          borderRadius: 3,
        }}
      />
      {LINES.map((line) => (
        <div
          key={line}
          style={{
            fontSize: 48,
            fontWeight: 700,
            fontStyle: 'italic',
            lineHeight: 1.45,
            opacity: 0.8,
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
}

export function RecipeCard({ frame, palette }: RecipeCardProps) {
  const c = setColors(palette);
  const { width, height } = videoFormat;
  const lift = span(frame, 6, 50);
  const cardY = 1500 - lift * 820;
  return (
    <AbsoluteFill style={{ background: c.wall }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <rect x={0} y={1180} width={width} height={height - 1180} fill={c.wood} />
        <rect x={80} y={1260} width={width - 160} height={520} rx={24} fill={c.woodDeep} />
        <rect
          x={120}
          y={1300}
          width={width - 240}
          height={440}
          rx={16}
          fill={withAlpha(c.dark, 0.55)}
        />
      </svg>
      <Hand c={c} top={cardY + 500} />
      <Card c={c} top={cardY} tilt={-4 + lift * 2} />
    </AbsoluteFill>
  );
}
