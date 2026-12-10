import { brandColors } from '../../shared/brand';
import { hsl, withAlpha } from '@fibermax/design-system/tokens';
import { Img, staticFile } from 'remotion';
import type { FoodState } from './food.motion';
import type { FoodKind } from './timeline.constants';

const foodSize = 440;

const plates: Partial<Record<FoodKind, string>> = {
  lentils: 'meals/lentils-rice-spinach.png',
  beans: 'meals/beans-avocado-sweetcorn.png',
};

const ink = {
  oat: hsl(38, 52, 82),
  oatShade: hsl(34, 40, 68),
  blueberry: hsl(232, 48, 36),
  shine: hsl(220, 60, 80),
  raspberry: hsl(350, 76, 54),
  raspberryDeep: hsl(348, 70, 40),
  leaf: hsl(132, 56, 42),
  shadow: withAlpha(hsl(200, 40, 12), 0.28),
};

const oatFlakes = Array.from({ length: 11 }, (_, index) => ({
  x: 78 + ((index * 53) % 150),
  y: 128 + ((index * 29) % 34),
  angle: index * 37,
}));

function Blueberry({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={ink.blueberry} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.25} fill={ink.shine} opacity={0.7} />
    </g>
  );
}

function Raspberry({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={24} fill={ink.raspberryDeep} />
      {[-10, 10].map((dx) =>
        [-10, 8].map((dy) => (
          <circle key={`${dx}-${dy}`} cx={x + dx} cy={y + dy} r={11} fill={ink.raspberry} />
        )),
      )}
    </g>
  );
}

function OatBowl() {
  const bowl = brandColors(1);
  return (
    <svg viewBox="0 0 300 300" width={foodSize} height={foodSize}>
      <ellipse cx={150} cy={150} rx={118} ry={34} fill={ink.oatShade} />
      {oatFlakes.map((flake) => (
        <ellipse
          key={flake.angle}
          cx={flake.x}
          cy={flake.y}
          rx={16}
          ry={9}
          transform={`rotate(${flake.angle} ${flake.x} ${flake.y})`}
          fill={ink.oat}
        />
      ))}
      <Blueberry x={120} y={128} r={18} />
      <Blueberry x={150} y={120} r={16} />
      <Raspberry x={186} y={130} />
      <path d="M154 108 C 170 80 196 78 206 92 C 186 104 170 108 154 108 Z" fill={ink.leaf} />
      <path d="M30 150 C 40 236 260 236 270 150 Z" fill={bowl.brand} />
      <path d="M44 172 C 70 214 230 214 256 172" stroke={bowl.deep} strokeWidth={6} fill="none" />
    </svg>
  );
}

function BerryHandful() {
  return (
    <svg viewBox="0 0 300 300" width={foodSize * 0.85} height={foodSize * 0.85}>
      <path d="M150 60 C 190 20 240 30 250 60 C 210 76 180 74 150 60 Z" fill={ink.leaf} />
      <Raspberry x={110} y={150} />
      <Raspberry x={190} y={176} />
      <Blueberry x={160} y={118} r={34} />
      <Blueberry x={90} y={210} r={30} />
      <Blueberry x={200} y={240} r={28} />
      <Blueberry x={140} y={200} r={36} />
    </svg>
  );
}

function Plate({ src }: { src: string }) {
  return (
    <div
      style={{
        width: foodSize,
        height: foodSize,
        borderRadius: '50%',
        overflow: 'hidden',
        boxShadow: `0 30px 60px ${ink.shadow}`,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.2)' }}
      />
    </div>
  );
}

function FoodArt({ kind }: { kind: FoodKind }) {
  const plate = plates[kind];
  if (plate) return <Plate src={plate} />;
  return kind === 'oats' ? <OatBowl /> : <BerryHandful />;
}

export function FoodView({ food }: { food: FoodState }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: food.x - foodSize / 2,
        top: food.y - foodSize / 2,
        width: foodSize,
        height: foodSize,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: food.opacity,
        transform: `rotate(${food.rotate}deg) scale(${food.scale})`,
        filter: `drop-shadow(0 24px 30px ${ink.shadow})`,
      }}
    >
      <FoodArt kind={food.kind} />
    </div>
  );
}
